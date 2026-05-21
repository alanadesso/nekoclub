-- NekoClub — Row Level Security (PUBLIC-DEPLOY ONLY).
--
-- ⚠️ Do NOT run this for localhost PoC work. The PoC intentionally leaves RLS
-- OFF (see schema.sql). Apply this file ONLY when you are about to expose the
-- Supabase anon key publicly (e.g. a Vercel deploy). See RLS.md for the why,
-- how-to-apply, how-to-verify, and rollback.
--
-- Safe by design:
--   • The web app reads with the ANON key (SELECT only) → covered by the read
--     policies below.
--   • The agents write with the SERVICE_ROLE key, which BYPASSES RLS entirely →
--     enabling RLS does NOT affect scout/judge/japan/news.
--   • No INSERT/UPDATE/DELETE policies are created ⇒ anon/authenticated cannot
--     write; only service_role can.
--
-- Idempotent: re-running drops and recreates the policies.

alter table items       enable row level security;
alter table item_scores enable row level security;
alter table articles    enable row level security;
alter table news        enable row level security;

drop policy if exists "public read items"       on items;
drop policy if exists "public read item_scores" on item_scores;
drop policy if exists "public read articles"    on articles;
drop policy if exists "public read news"        on news;

create policy "public read items"       on items       for select to anon, authenticated using (true);
create policy "public read item_scores" on item_scores for select to anon, authenticated using (true);
create policy "public read articles"    on articles    for select to anon, authenticated using (true);
create policy "public read news"        on news        for select to anon, authenticated using (true);
