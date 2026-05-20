import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Web only READS, server-side. URL + anon key come from the shared root .env
// (loaded by next.config.ts). Created lazily so a build without env vars is fine.
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error("Missing Supabase env. Copy .env.example to .env (repo root) and fill it in.");
  }
  client = createClient(url, anonKey);
  return client;
}

// Mirrors supabase/schema.sql.
export type Item = {
  id: number;
  source: string;
  external_id: string;
  title: string;
  url: string;
  thumbnail: string | null;
  media_type: "image" | "video" | null;
  embed_html: string | null;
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
