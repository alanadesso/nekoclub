-- NekoClub PoC schema — the contract shared by agents (write) and web (read).
-- Run this once in the Supabase SQL editor. Localhost PoC: RLS left off.
-- Before any PUBLIC deploy, enable RLS — see rls.sql + RLS.md (not applied here).
-- Changing this file is a breaking change to BOTH halves.

create table if not exists items (
  id          bigint generated always as identity primary key,
  source      text not null,            -- thecatapi | youtube
  external_id text not null,
  title       text not null,
  url         text not null,            -- image url or youtube watch url
  thumbnail   text,
  media_type  text,                     -- image | video
  embed_html  text,                     -- oEmbed iframe (video only)
  created_at  timestamptz default now(),
  unique (source, external_id)
);

create table if not exists item_scores (
  item_id         bigint primary key references items on delete cascade,
  viral_potential int,                  -- 0-100
  family_friendly boolean,
  ai_title        text,                 -- <= 8 words
  ai_blurb        text,                 -- <= 200 chars, original wording
  safe            boolean,
  scored_at       timestamptz default now()
);

create table if not exists articles (   -- recreated Japanese post
  id         bigint generated always as identity primary key,
  slug       text unique not null,
  title      text not null,
  body_md    text not null,             -- ORIGINAL English, never a verbatim translation
  source_url text not null,             -- cited + linked
  created_at timestamptz default now()
);

create table if not exists news (       -- worldwide cat news, AI-summarised (wholesome only)
  id           bigint generated always as identity primary key,
  external_id  text not null unique,    -- Google News guid
  headline     text not null,           -- ORIGINAL AI headline, never copied
  summary_md   text not null,           -- ORIGINAL short summary, never copied
  source_name  text,                    -- publisher
  source_url   text not null,           -- link out (never rehost the article body)
  published_at timestamptz,
  created_at   timestamptz default now()
);
