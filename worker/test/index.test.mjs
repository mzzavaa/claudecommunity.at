// Tests for the voting Worker with Node's built-in test runner. No dependencies.
// Run: make worker-test   (node --test worker/test/)
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import worker, { resetCache } from "../src/index.js";

const ORIGIN = "https://claudecommunity.at";
const VOTER_A = "3f2b8c1e-9d4a-4b6e-8f10-2a3b4c5d6e7f";
const VOTER_B = "a1b2c3d4-e5f6-4a7b-9c8d-0e1f2a3b4c5d";

// Minimal in-memory stand-in for the D1 calls the Worker makes.
function fakeDB() {
  const rows = [];
  return {
    rows,
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async run() {
              const [round, session, voter_hash, created] = args;
              if (rows.some((r) => r.round === round && r.session === session && r.voter_hash === voter_hash)) {
                return { meta: { changes: 0 } };
              }
              rows.push({ round, session, voter_hash, created });
              return { meta: { changes: 1 } };
            },
            async all() {
              if (sql.includes("GROUP BY")) {
                const counts = {};
                for (const r of rows.filter((r) => r.round === args[0])) counts[r.session] = (counts[r.session] ?? 0) + 1;
                return { results: Object.entries(counts).map(([session, n]) => ({ session, n })) };
              }
              return {
                results: rows.filter((r) => r.round === args[0] && r.voter_hash === args[1]).map((r) => ({ session: r.session })),
              };
            },
          };
        },
      };
    },
  };
}

let env;
let list;
beforeEach(() => {
  resetCache();
  list = { round: "2027-01", open: true, sessions: [{ id: "101", title: "A", abstract: "a" }, { id: "102", title: "B", abstract: "b" }] };
  globalThis.fetch = async () => new Response(JSON.stringify(list), { status: 200 });
  env = { DB: fakeDB(), ALLOWED_ORIGIN: ORIGIN, VOTER_SALT: "test-salt", SESSIONS_URL: `${ORIGIN}/vote/sessions.json` };
});

function post(path, body, origin = ORIGIN) {
  return worker.fetch(
    new Request(`https://vote.example${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(origin ? { Origin: origin } : {}) },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    env,
  );
}

test("a first vote counts, a second vote from the same voter does not", async () => {
  assert.equal((await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A })).status, 200);
  const again = await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A });
  assert.equal(again.status, 409);
  assert.deepEqual(await again.json(), { error: "already_voted" });
  assert.equal(env.DB.rows.length, 1);
});

test("results give counts and only this voter's own sessions", async () => {
  await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A });
  await post("/vote", { round: "2027-01", session: "102", voter: VOTER_A });
  await post("/vote", { round: "2027-01", session: "101", voter: VOTER_B });
  const res = await post("/results", { round: "2027-01", voter: VOTER_B });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.deepEqual(body.counts, { 101: 2, 102: 1 });
  assert.deepEqual(body.mine, ["101"]);
});

test("the raw voter id is never stored", async () => {
  await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A });
  const stored = JSON.stringify(env.DB.rows);
  assert.ok(!stored.includes(VOTER_A));
  assert.match(env.DB.rows[0].voter_hash, /^[0-9a-f]{64}$/);
});

test("unknown sessions, other rounds and closed rounds are refused", async () => {
  assert.equal((await post("/vote", { round: "2027-01", session: "999", voter: VOTER_A })).status, 404);
  assert.equal((await post("/vote", { round: "2026-11", session: "101", voter: VOTER_A })).status, 409);
  resetCache();
  list.open = false;
  assert.equal((await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A })).status, 409);
  assert.equal(env.DB.rows.length, 0);
});

test("requests from another origin, without origin, or with bad input are refused", async () => {
  assert.equal((await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A }, "https://evil.example")).status, 403);
  assert.equal((await post("/vote", { round: "2027-01", session: "101", voter: VOTER_A }, null)).status, 403);
  assert.equal((await post("/vote", { round: "2027-01", session: "101", voter: "not-a-uuid" })).status, 400);
  assert.equal((await post("/vote", "{broken")).status, 400);
  assert.equal((await post("/vote", "x".repeat(2000))).status, 400);
  assert.equal(env.DB.rows.length, 0);
});

test("preflight and other methods", async () => {
  const pre = await worker.fetch(new Request("https://vote.example/vote", { method: "OPTIONS" }), env);
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  const get = await worker.fetch(new Request("https://vote.example/results", { headers: { Origin: ORIGIN } }), env);
  assert.equal(get.status, 405);
});
