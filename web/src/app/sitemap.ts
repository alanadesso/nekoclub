import type { MetadataRoute } from "next";
import { BREEDS } from "@/lib/breeds";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Feed pages refresh with every agent run; weekly pages get occasional content
// edits; the rest is evergreen reference.
const DAILY = ["", "/videos", "/news"];
const WEEKLY = ["/japan", "/catdle", "/gear", "/brands", "/archive"];

// High-value pages get a priority bump; hidden/no-index routes are excluded:
// /litterbox (easter-egg tracker, noindex) and /random (force-dynamic spinner,
// noindex — indexing a random snapshot as canonical makes no sense).
const HIGH_PRIORITY: Record<string, number> = {
  "": 1,
  "/videos": 0.9,
  "/news": 0.9,
  "/japan": 0.8,
  "/gear": 0.9,
  "/brands": 0.8,
  "/breeds": 0.8,
  "/archive": 0.7,
  "/can-cats-eat": 0.8,
  "/quiz": 0.8,
  "/catdle": 0.8,
  "/about": 0.7,
};

const STATIC_ROUTES = [
  // feeds + curated content
  "",
  "/videos",
  "/news",
  "/japan",
  "/archive",
  // games
  "/games",
  "/catdle",
  "/quiz",
  // monetisation
  "/gear",
  "/brands",
  "/disclosure",
  // tools & micro-apps
  "/breeds",
  "/cat-years",
  "/can-cats-eat",
  "/body-language",
  "/legends",
  "/sounds",
  "/names",
  "/plants",
  "/coats",
  "/zodiac",
  "/tools",
  "/tools/food-cost",
  "/tools/kitten-growth",
  "/tools/pregnancy",
  "/tools/vaccinations",
  "/tools/first-aid",
  "/tools/adoption",
  "/tools/cat-cafe-finder",
  // culture hub + sub-pages
  "/culture",
  "/culture/idioms",
  "/culture/meanings",
  "/culture/famous",
  "/culture/science",
  "/culture/art",
  "/culture/music",
  "/culture/screen",
  "/culture/big-cats",
  "/culture/calendar",
  // directory
  "/links",
  // about
  "/about",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: (DAILY.includes(path)
      ? "daily"
      : WEEKLY.includes(path)
        ? "weekly"
        : "monthly") as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: HIGH_PRIORITY[path] ?? 0.6,
  }));

  // Individual breed pages — evergreen, monthly
  const breedEntries = BREEDS.map((b) => ({
    url: `${BASE}/breeds/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticEntries, ...breedEntries];
}
