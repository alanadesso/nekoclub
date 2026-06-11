import Database from "better-sqlite3";
import path from "node:path";

// Web only READS, server-side at build time. The committed SQLite database
// lives at web/data/nekoclub.db (written by the Python agents). Fail-soft:
// if the file is missing, every query function returns [] so a fresh checkout
// still builds — pages show their "run the agents" empty state.
let db: Database.Database | null | undefined;

function getDb(): Database.Database | null {
  if (db !== undefined) return db;
  try {
    db = new Database(path.join(process.cwd(), "data/nekoclub.db"), {
      readonly: true,
      fileMustExist: true,
    });
  } catch {
    db = null;
  }
  return db;
}

// Mirrors db/schema.sql.
export type Item = {
  id: number;
  source: string;
  external_id: string;
  title: string;
  url: string;
  thumbnail: string | null;
  media_type: "image" | "video" | "gif" | null;
  embed_html: string | null;
  author: string | null;
  permalink: string | null;
  width: number | null;
  height: number | null;
};

export type ScoredItem = {
  item_id: number;
  viral_potential: number | null;
  family_friendly: boolean | null;
  ai_title: string | null;
  ai_blurb: string | null;
  safe: boolean | null;
  items: Item;
};

export type Article = {
  id: number;
  slug: string;
  title: string;
  body_md: string;
  source_url: string;
  created_at: string;
};

export type News = {
  id: number;
  external_id: string;
  headline: string;
  summary_md: string;
  source_name: string | null;
  source_url: string;
  published_at: string | null;
  created_at: string;
};

type FeedRow = {
  item_id: number;
  viral_potential: number | null;
  family_friendly: number | null;
  ai_title: string | null;
  ai_blurb: string | null;
  safe: number | null;
  id: number;
  source: string;
  external_id: string;
  title: string;
  url: string;
  thumbnail: string | null;
  media_type: Item["media_type"];
  embed_html: string | null;
  author: string | null;
  permalink: string | null;
  width: number | null;
  height: number | null;
};

// The Living Feed, split by media type so photos (/), videos (/videos) and
// GIFs each get their own surface. Safe + family-friendly only, highest
// virality first.
export function getScoredFeed(mediaType: "image" | "video" | "gif"): ScoredItem[] {
  const conn = getDb();
  if (!conn) return [];
  const rows = conn
    .prepare(
      `SELECT s.item_id, s.viral_potential, s.family_friendly, s.ai_title, s.ai_blurb, s.safe,
              i.id, i.source, i.external_id, i.title, i.url, i.thumbnail, i.media_type,
              i.embed_html, i.author, i.permalink, i.width, i.height
       FROM item_scores s
       JOIN items i ON i.id = s.item_id
       WHERE s.safe = 1 AND s.family_friendly = 1 AND i.media_type = ?
       ORDER BY s.viral_potential DESC`,
    )
    .all(mediaType) as FeedRow[];
  return rows.map((r) => ({
    item_id: r.item_id,
    viral_potential: r.viral_potential,
    family_friendly: r.family_friendly == null ? null : r.family_friendly === 1,
    ai_title: r.ai_title,
    ai_blurb: r.ai_blurb,
    safe: r.safe == null ? null : r.safe === 1,
    items: {
      id: r.id,
      source: r.source,
      external_id: r.external_id,
      title: r.title,
      url: r.url,
      thumbnail: r.thumbnail,
      media_type: r.media_type,
      embed_html: r.embed_html,
      author: r.author,
      permalink: r.permalink,
      width: r.width,
      height: r.height,
    },
  }));
}

export function getArticles(): Article[] {
  const conn = getDb();
  if (!conn) return [];
  return conn
    .prepare("SELECT * FROM articles ORDER BY created_at DESC")
    .all() as Article[];
}

export function getNews(): News[] {
  const conn = getDb();
  if (!conn) return [];
  return conn
    .prepare(
      "SELECT * FROM news ORDER BY published_at IS NULL, published_at DESC LIMIT 60",
    )
    .all() as News[];
}

// Archive: all items, newest-first, paginated. Safe + family-friendly scored
// items are shown first, then any remaining items without scores.
export function getAllItems(offset = 0, limit = 48): Item[] {
  const conn = getDb();
  if (!conn) return [];
  try {
    return conn
      .prepare(
        `SELECT i.id, i.source, i.external_id, i.title, i.url, i.thumbnail,
                i.media_type, i.embed_html, i.author, i.permalink, i.width, i.height
         FROM items i
         LEFT JOIN item_scores s ON s.item_id = i.id
         ORDER BY i.id DESC
         LIMIT ? OFFSET ?`,
      )
      .all(limit, offset) as Item[];
  } catch {
    return [];
  }
}

export function countItems(): number {
  const conn = getDb();
  if (!conn) return 0;
  try {
    const row = conn.prepare("SELECT COUNT(*) as n FROM items").get() as { n: number } | undefined;
    return row?.n ?? 0;
  } catch {
    return 0;
  }
}
