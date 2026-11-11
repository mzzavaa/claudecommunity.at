-- D1 schema for the voting API. Apply once:
--   npx wrangler@4.154.0 d1 execute claudecommunity-votes --remote --file=worker/schema.sql
-- One row per vote. The primary key makes a second vote for the same session
-- from the same voter a no-op (INSERT OR IGNORE).
CREATE TABLE IF NOT EXISTS votes (
  round      TEXT NOT NULL,
  session    TEXT NOT NULL,
  voter_hash TEXT NOT NULL,
  created    TEXT NOT NULL,
  PRIMARY KEY (round, session, voter_hash)
);
