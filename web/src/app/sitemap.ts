import type { MetadataRoute } from "next";

const BASE = "http://localhost:3000";
const ROUTES = ["", "/news", "/japan", "/breeds", "/cat-years", "/can-cats-eat", "/body-language", "/legends", "/sounds", "/quiz", "/catdle"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/news" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
