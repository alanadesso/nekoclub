import type { MetadataRoute } from "next";

const BASE = "http://localhost:3000";

const DAILY = ["", "/videos", "/news"];

const STATIC_ROUTES = [
  // existing
  "",
  "/videos",
  "/news",
  "/japan",
  "/breeds",
  "/cat-years",
  "/can-cats-eat",
  "/body-language",
  "/legends",
  "/sounds",
  "/quiz",
  "/catdle",
  // new — A (tools & micro-apps)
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
  // new — B (culture hub + sub-pages)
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
  // new — C & D
  "/brands",
  "/links",
  "/disclosure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: DAILY.includes(path) ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
