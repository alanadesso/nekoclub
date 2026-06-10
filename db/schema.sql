-- NekoClub schema — the contract shared by agents (write) and web (read).
-- SQLite: the database file lives at web/data/nekoclub.db and is committed.
-- Applied idempotently on every agent connect (agents/newsroom/db.py).
-- Changing this file is a breaking change to BOTH halves.

CREATE TABLE IF NOT EXISTS items (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  source      TEXT NOT NULL,            -- thecatapi | youtube | tiktok | instagram | pinterest | reddit | giphy
  external_id TEXT NOT NULL,
  title       TEXT NOT NULL,
  url         TEXT NOT NULL,            -- image/gif url or video watch url
  thumbnail   TEXT,
  media_type  TEXT,                     -- image | video | gif
  embed_html  TEXT,                     -- oEmbed iframe / blockquote (video only)
  author      TEXT,                     -- e.g. "u/someone", channel/creator name
  permalink   TEXT,                     -- canonical page on the source site
  width       INTEGER,
  height      INTEGER,
  created_at  TEXT DEFAULT (datetime('now')),
  UNIQUE (source, external_id)
);

CREATE TABLE IF NOT EXISTS item_scores (
  item_id         INTEGER PRIMARY KEY REFERENCES items(id) ON DELETE CASCADE,
  viral_potential INTEGER,              -- 0-100
  family_friendly INTEGER,              -- boolean 0/1
  ai_title        TEXT,                 -- <= 8 words
  ai_blurb        TEXT,                 -- <= 200 chars, original wording
  safe            INTEGER,              -- boolean 0/1
  scored_at       TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS articles (   -- recreated Japanese post
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  slug       TEXT UNIQUE NOT NULL,
  title      TEXT NOT NULL,
  body_md    TEXT NOT NULL,             -- ORIGINAL English, never a verbatim translation
  source_url TEXT NOT NULL,             -- cited + linked
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS news (       -- worldwide cat news, AI-summarised (wholesome only)
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  external_id  TEXT NOT NULL UNIQUE,    -- Google News guid
  headline     TEXT NOT NULL,           -- ORIGINAL AI headline, never copied
  summary_md   TEXT NOT NULL,           -- ORIGINAL short summary, never copied
  source_name  TEXT,                    -- publisher
  source_url   TEXT NOT NULL,           -- link out (never rehost the article body)
  published_at TEXT,                    -- ISO8601
  created_at   TEXT DEFAULT (datetime('now'))
);
