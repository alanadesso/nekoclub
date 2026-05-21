# Row Level Security (deploy prerequisite)

**Status: scaffolded, NOT applied.** RLS is intentionally **OFF** while this is a
localhost PoC. The SQL in [`rls.sql`](./rls.sql) is ready to apply, but you should
run it **only when you are about to expose the Supabase anon key publicly** — e.g.
a Vercel/Fly deploy. Until then, nothing here changes your current setup.

## Why it matters
The web app connects with the **anon (publishable) key**, which ships to the
browser. With RLS off, anyone who finds that key can read **and write** every
table. For a public site you must turn RLS on and allow only what the site needs:
**public read, no public write.**

## What `rls.sql` does
- Enables RLS on `items`, `item_scores`, `articles`, `news`.
- Adds **SELECT-only** policies for `anon` + `authenticated` (`using (true)` =
  all rows readable).
- Adds **no** write policies → anon/authenticated cannot insert/update/delete.

It does **not** affect the agents: they write with the **service_role** key, which
bypasses RLS entirely. So `scout`/`judge`/`japan`/`news` keep working unchanged.

## Apply (only at deploy time)
1. Open the Supabase project → **SQL Editor**.
2. Paste the contents of `rls.sql` and run it. (It's idempotent — safe to re-run.)

## Verify
- **Reads still work:** load the site (or run a `select` with the anon key) — feed,
  `/news`, `/japan` should still render.
- **Writes are blocked for anon:** with the anon key, an
  `insert into news (...) values (...)` should fail with a row-level-security error.
- **Agents still work:** re-run `make news` (uses service_role) — it should still
  upsert rows.

## Rollback (back to PoC behavior)
```sql
alter table items       disable row level security;
alter table item_scores disable row level security;
alter table articles    disable row level security;
alter table news        disable row level security;
```
(Optionally `drop policy ...` the four read policies; disabling RLS is enough to
restore open access.)
