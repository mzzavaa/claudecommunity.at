// Voting API for claudecommunity.at: a Cloudflare Worker with a D1 database.
// No dependencies. Deploy steps: README.md, "Community voting".
//
// POST /vote     {round, session, voter}  one vote per session and voter
// POST /results  {round, voter?}          vote counts, plus the sessions this voter voted for
//
// What is stored: round, session id, a salted SHA-256 hash of the random voter
// id from the visitor's cookie, and the time. No IP address, no user agent.
//
// The list of sessions that can be voted on comes from the published site
// (SESSIONS_URL, written by Hugo from data/sessions.json). Votes for unknown
// sessions, for another round or for a closed round are refused.

const ROUND = /^[A-Za-z0-9_-]{1,32}$/;
const SESSION = /^[A-Za-z0-9_-]{1,64}$/;
const VOTER = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const MAX_BODY = 1024;
const LIST_TTL_MS = 5 * 60 * 1000;

let listCache = { at: 0, data: null };

export function resetCache() {
  listCache = { at: 0, data: null };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function readBody(request) {
  const text = await request.text();
  if (text.length > MAX_BODY) return null;
  try {
    const body = JSON.parse(text);
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

async function hashVoter(env, voter) {
  const bytes = new TextEncoder().encode(`${env.VOTER_SALT}:${voter}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function sessionList(env) {
  if (listCache.data && Date.now() - listCache.at < LIST_TTL_MS) return listCache.data;
  const res = await fetch(env.SESSIONS_URL, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`sessions list: HTTP ${res.status}`);
  const data = await res.json();
  listCache = { at: Date.now(), data };
  return data;
}

async function vote(request, env, cors) {
  const body = await readBody(request);
  if (!body) return json({ error: "bad_request" }, 400, cors);
  const { round, session, voter } = body;
  if (!ROUND.test(round ?? "") || !SESSION.test(session ?? "") || !VOTER.test(voter ?? "")) {
    return json({ error: "bad_request" }, 400, cors);
  }
  const list = await sessionList(env);
  if (list.round !== round || !list.open) return json({ error: "closed" }, 409, cors);
  if (!list.sessions.some((s) => s.id === session)) return json({ error: "unknown_session" }, 404, cors);

  const result = await env.DB.prepare(
    "INSERT OR IGNORE INTO votes (round, session, voter_hash, created) VALUES (?, ?, ?, ?)",
  )
    .bind(round, session, await hashVoter(env, voter), new Date().toISOString())
    .run();
  if (result.meta.changes === 0) return json({ error: "already_voted" }, 409, cors);
  return json({ ok: true }, 200, cors);
}

async function results(request, env, cors) {
  const body = await readBody(request);
  if (!body || !ROUND.test(body.round ?? "")) return json({ error: "bad_request" }, 400, cors);
  if (body.voter !== undefined && !VOTER.test(body.voter)) return json({ error: "bad_request" }, 400, cors);

  const counts = {};
  const rows = await env.DB.prepare("SELECT session, COUNT(*) AS n FROM votes WHERE round = ? GROUP BY session")
    .bind(body.round)
    .all();
  for (const r of rows.results) counts[r.session] = r.n;

  let mine = [];
  if (body.voter) {
    const own = await env.DB.prepare("SELECT session FROM votes WHERE round = ? AND voter_hash = ?")
      .bind(body.round, await hashVoter(env, body.voter))
      .all();
    mine = own.results.map((r) => r.session);
  }
  return json({ counts, mine }, 200, cors);
}

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "method" }, 405, cors);
    // Browsers always send Origin on a cross-origin POST. Refuse anything else.
    if (request.headers.get("Origin") !== env.ALLOWED_ORIGIN) return json({ error: "origin" }, 403, cors);

    const { pathname } = new URL(request.url);
    try {
      if (pathname === "/vote") return await vote(request, env, cors);
      if (pathname === "/results") return await results(request, env, cors);
      return json({ error: "not_found" }, 404, cors);
    } catch (err) {
      console.error(err);
      return json({ error: "server" }, 500, cors);
    }
  },
};
