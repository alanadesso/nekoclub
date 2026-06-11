#!/usr/bin/env node
/**
 * find-images.mjs — query Wikimedia Commons for emoji-placeholder entries
 * across the NekoClub data files and write a review sheet to
 * docs/image-candidates.md.
 *
 * Run from the repo root:
 *   node web/scripts/find-images.mjs
 *
 * Requires internet access (queries commons.wikimedia.org). No API key needed.
 * Results are candidates only — a human must verify licence + subject match
 * before applying them as static edits.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "../..");
const OUT_FILE = resolve(REPO_ROOT, "docs/image-candidates.md");

const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const UA = "NekoClub-find-images/1.0 (https://nekoclub.vercel.app; wave2c image scan)";

// ---------------------------------------------------------------------------
// Entries to search — file, display name, Commons search query.
// These are the emoji-placeholder (no image) entries across the data files.
// ---------------------------------------------------------------------------

/** @type {Array<{ file: string; name: string; query: string }>} */
const ENTRIES = [
  // plants.ts — all entries (image fields not yet in type; add after review)
  { file: "plants.ts", name: "True lily",          query: "Lilium lily plant flower" },
  { file: "plants.ts", name: "Easter lily",         query: "Lilium longiflorum easter lily" },
  { file: "plants.ts", name: "Tiger lily",          query: "Lilium lancifolium tiger lily" },
  { file: "plants.ts", name: "Daylily",             query: "Hemerocallis daylily flower" },
  { file: "plants.ts", name: "Sago palm",           query: "Cycas revoluta sago palm" },
  { file: "plants.ts", name: "Tulip",               query: "Tulipa tulip flower" },
  { file: "plants.ts", name: "Hyacinth",            query: "Hyacinthus orientalis hyacinth flower" },
  { file: "plants.ts", name: "Daffodil",            query: "Narcissus daffodil flower" },
  { file: "plants.ts", name: "Amaryllis",           query: "Hippeastrum amaryllis flower" },
  { file: "plants.ts", name: "Azalea",              query: "Azalea rhododendron flower" },
  { file: "plants.ts", name: "Rhododendron",        query: "Rhododendron flower plant" },
  { file: "plants.ts", name: "Oleander",            query: "Nerium oleander flower" },
  { file: "plants.ts", name: "Foxglove",            query: "Digitalis foxglove flower" },
  { file: "plants.ts", name: "Yew",                 query: "Taxus yew plant" },
  { file: "plants.ts", name: "English ivy",         query: "Hedera helix ivy plant" },
  { file: "plants.ts", name: "Pothos",              query: "Epipremnum aureum pothos plant" },
  { file: "plants.ts", name: "Philodendron",        query: "Philodendron plant houseplant" },
  { file: "plants.ts", name: "Dieffenbachia",       query: "Dieffenbachia dumb cane plant" },
  { file: "plants.ts", name: "Peace lily",          query: "Spathiphyllum peace lily plant" },
  { file: "plants.ts", name: "Calla lily",          query: "Zantedeschia calla lily" },
  { file: "plants.ts", name: "Aloe vera",           query: "Aloe vera plant succulent" },
  { file: "plants.ts", name: "Cyclamen",            query: "Cyclamen persicum flower" },
  { file: "plants.ts", name: "Autumn crocus",       query: "Colchicum autumnale autumn crocus" },
  { file: "plants.ts", name: "Chrysanthemum",       query: "Chrysanthemum flower plant" },
  { file: "plants.ts", name: "Hydrangea",           query: "Hydrangea macrophylla flower" },
  { file: "plants.ts", name: "Mistletoe",           query: "Viscum album mistletoe plant" },
  { file: "plants.ts", name: "Holly",               query: "Ilex aquifolium holly plant" },
  { file: "plants.ts", name: "Poinsettia",          query: "Euphorbia pulcherrima poinsettia" },
  { file: "plants.ts", name: "Christmas cactus",    query: "Schlumbergera christmas cactus plant" },
  { file: "plants.ts", name: "Jade plant",          query: "Crassula ovata jade plant succulent" },
  { file: "plants.ts", name: "Begonia",             query: "Begonia flower plant" },
  { file: "plants.ts", name: "Caladium",            query: "Caladium bicolor plant" },
  { file: "plants.ts", name: "Kalanchoe",           query: "Kalanchoe blossfeldiana flower" },
  { file: "plants.ts", name: "ZZ plant",            query: "Zamioculcas zamiifolia ZZ plant" },
  { file: "plants.ts", name: "Cannabis",            query: "Cannabis sativa leaf plant" },
  { file: "plants.ts", name: "Spider plant",        query: "Chlorophytum comosum spider plant" },
  { file: "plants.ts", name: "Catnip",              query: "Nepeta cataria catnip herb" },
  { file: "plants.ts", name: "Cat grass",           query: "cat grass wheat grass plant" },
  { file: "plants.ts", name: "Boston fern",         query: "Nephrolepis exaltata boston fern" },
  { file: "plants.ts", name: "Areca palm",          query: "Dypsis lutescens areca palm" },
  { file: "plants.ts", name: "Parlor palm",         query: "Chamaedorea elegans parlor palm" },
  { file: "plants.ts", name: "Phalaenopsis orchid", query: "Phalaenopsis orchid flower" },
  { file: "plants.ts", name: "African violet",      query: "Saintpaulia african violet flower" },
  { file: "plants.ts", name: "Hibiscus",            query: "Hibiscus rosa-sinensis flower" },
  { file: "plants.ts", name: "Petunia",             query: "Petunia flower plant" },
  { file: "plants.ts", name: "Snapdragon",          query: "Antirrhinum snapdragon flower" },
  { file: "plants.ts", name: "Sunflower",           query: "Helianthus annuus sunflower" },
  { file: "plants.ts", name: "Marigold (calendula)", query: "Calendula officinalis marigold flower" },
  { file: "plants.ts", name: "Rose",                query: "Rosa rose flower plant" },
  { file: "plants.ts", name: "Zinnia",              query: "Zinnia flower plant" },
  { file: "plants.ts", name: "Echeveria",           query: "Echeveria succulent plant" },
  { file: "plants.ts", name: "Haworthia",           query: "Haworthia succulent plant" },
  { file: "plants.ts", name: "Lavender oil",        query: "Lavandula lavender plant" },
  // foods.ts — missing images
  { file: "foods.ts", name: "Alcohol",              query: "alcoholic drink wine glass" },
  // legends.ts — emoji-only entries
  { file: "legends.ts", name: "Maru",               query: "Maru cat Scottish Fold" },
  { file: "legends.ts", name: "Nyan Cat",           query: "Nyan Cat meme rainbow" },
  { file: "legends.ts", name: "Creme Puff",         query: "oldest cat world record" },
  { file: "legends.ts", name: "Memory (song)",      query: "Cats musical West End theatre" },
  { file: "legends.ts", name: "Garfield",           query: "Garfield cat comic strip" },
  { file: "legends.ts", name: "Sylvester",          query: "Sylvester cat Looney Tunes" },
  // famousCats.ts — emoji-only entries
  { file: "famousCats.ts", name: "Evie",            query: "Cabinet Office cat Downing Street" },
  { file: "famousCats.ts", name: "Choupette",       query: "Choupette Birman cat Lagerfeld" },
  { file: "famousCats.ts", name: "CC (Copy Cat)",   query: "first cloned cat CC copycat" },
  { file: "famousCats.ts", name: "Félicette",       query: "Félicette space cat France 1963" },
  { file: "famousCats.ts", name: "Hamilton",        query: "Hamilton hipster cat moustache" },
  { file: "famousCats.ts", name: "Maru cat",        query: "Maru Scottish Fold Japan YouTube" },
  { file: "famousCats.ts", name: "Nala Cat",        query: "Nala Cat Siamese Instagram" },
  { file: "famousCats.ts", name: "Smoothie",        query: "Smoothie British Longhair cat" },
  { file: "famousCats.ts", name: "Henri le Chat Noir", query: "Henri le Chat Noir tuxedo cat" },
  { file: "famousCats.ts", name: "Snoopybabe",      query: "Snoopybabe exotic shorthair Chengdu" },
  { file: "famousCats.ts", name: "Colonel Meow",    query: "Colonel Meow Himalayan cat long fur" },
  { file: "famousCats.ts", name: "Creme Puff",      query: "Creme Puff oldest cat Austin Texas" },
  // catArt.ts — text-only entries (PD works)
  { file: "catArt.ts", name: "Cats Forming Characters (Namazu)", query: "Utagawa Kuniyoshi cats catfish characters woodblock" },
  { file: "catArt.ts", name: "Interior scenes with family cat",  query: "Édouard Vuillard interior cat painting" },
  { file: "catArt.ts", name: "Cat Catching a Bird",              query: "Picasso cat catching bird 1939 painting" },
  { file: "catArt.ts", name: "Old Possum's Book of Practical Cats", query: "TS Eliot Old Possum book cats" },
  { file: "catArt.ts", name: "The Cat that Walked by Himself",   query: "Kipling cat walked himself Just So Stories illustration" },
  { file: "catArt.ts", name: "I Am a Cat (Sōseki)",              query: "Natsume Soseki I am a cat book" },
  { file: "catArt.ts", name: "Le Chat (Baudelaire)",             query: "Baudelaire Les Fleurs du mal book" },
  { file: "catArt.ts", name: "La Chatte (Colette)",              query: "Colette La Chatte novel book" },
  { file: "catArt.ts", name: "Kafka on the Shore (Murakami)",    query: "Haruki Murakami Kafka on the Shore book" },
  // meaningsOfCat.ts — entries that could have images (non-cat CAT meanings)
  { file: "meaningsOfCat.ts", name: "CAT scan",           query: "CT scan computed tomography medical" },
  { file: "meaningsOfCat.ts", name: "Caterpillar Inc",    query: "Caterpillar excavator construction machine" },
  { file: "meaningsOfCat.ts", name: "Jaguar car",         query: "Jaguar car automobile" },
  { file: "meaningsOfCat.ts", name: "Catamaran",          query: "catamaran sailboat boat" },
];

// ---------------------------------------------------------------------------
// Commons API helpers
// ---------------------------------------------------------------------------

/** @param {string} url @param {RequestInit} [init] */
async function fetchJson(url, init = {}) {
  try {
    const res = await fetch(url, {
      ...init,
      headers: { "User-Agent": UA, ...(init.headers ?? {}) },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/**
 * Search Commons and return up to srlimit=5 candidates with imageinfo.
 * @param {string} query
 * @returns {Promise<Array<{title:string; url:string|null; thumbUrl:string|null; licence:string; descUrl:string|null; artist:string}>>}
 */
async function searchCommons(query) {
  const searchParams = new URLSearchParams({
    action: "query",
    list: "search",
    srsearch: query,
    srnamespace: "6",
    srlimit: "5",
    format: "json",
    origin: "*",
  });
  const search = await fetchJson(`${COMMONS_API}?${searchParams}`);
  const hits = search?.query?.search ?? [];
  if (hits.length === 0) return [];

  const titles = hits.map((h) => h.title).join("|");
  const infoParams = new URLSearchParams({
    action: "query",
    titles,
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "640",
    format: "json",
    origin: "*",
  });
  const info = await fetchJson(`${COMMONS_API}?${infoParams}`);
  const pages = Object.values(info?.query?.pages ?? {});

  return pages
    .map((page) => {
      const ii = page?.imageinfo?.[0];
      const meta = ii?.extmetadata ?? {};
      const licence = meta.LicenseShortName?.value ?? "unknown";
      const artist = (meta.Artist?.value ?? "").replace(/<[^>]+>/g, "").trim();
      return {
        title: page.title ?? "",
        thumbUrl: ii?.thumburl ?? null,
        url: ii?.descriptionurl ?? null,
        licence,
        artist,
      };
    })
    .filter((c) => c.title);
}

function isFreelicence(licence) {
  const l = licence.toLowerCase();
  return (
    l.includes("cc0") ||
    l.includes("public domain") ||
    l.includes("pd") ||
    l.includes("cc by") ||
    l.includes("cc-by") ||
    l === "ogl v1.0" ||
    l === "ogl v3.0"
  );
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const sections = {};
  let total = 0;
  let ok = 0;

  for (const entry of ENTRIES) {
    process.stdout.write(`  ${entry.file} / ${entry.name}… `);
    const candidates = await searchCommons(entry.query);
    total++;
    const free = candidates.filter((c) => isFreelicence(c.licence));
    if (free.length > 0) ok++;
    const display = candidates.slice(0, 3);
    if (!sections[entry.file]) sections[entry.file] = [];
    sections[entry.file].push({ ...entry, candidates: display });
    process.stdout.write(`${candidates.length} found, ${free.length} free\n`);
  }

  // Build markdown
  const lines = [
    "# Image candidates for Wave 2c",
    "",
    `> Generated by \`web/scripts/find-images.mjs\` — review before applying.`,
    `> Only apply images where licence is **PD/CC0/CC BY/CC BY-SA** and the subject`,
    `> clearly matches. Entries with no free match stay emoji-only (fail-soft).`,
    "",
    `**${ok}/${total}** entries have at least one free candidate.`,
    "",
  ];

  for (const [file, entries] of Object.entries(sections)) {
    lines.push(`## ${file}`, "");
    for (const entry of entries) {
      lines.push(`### ${entry.name}`);
      lines.push(`Query: \`${entry.query}\``);
      if (entry.candidates.length === 0) {
        lines.push("_No candidates found._");
      } else {
        for (const c of entry.candidates) {
          const free = isFreelicence(c.licence) ? "✅ FREE" : "❌ non-free";
          lines.push(`- **${c.title}** — ${c.licence} ${free}`);
          if (c.artist) lines.push(`  - Artist: ${c.artist}`);
          if (c.url) lines.push(`  - Commons page: ${c.url}`);
          if (c.thumbUrl) lines.push(`  - Thumb URL: ${c.thumbUrl}`);
        }
      }
      lines.push("");
    }
  }

  mkdirSync(resolve(REPO_ROOT, "docs"), { recursive: true });
  writeFileSync(OUT_FILE, lines.join("\n"), "utf8");
  console.log(`\nWrote ${OUT_FILE}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
