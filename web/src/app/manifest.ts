import type { MetadataRoute } from "next";

// PWA web app manifest — makes Android/desktop "Install app" and iOS
// Add-to-Home-Screen present NekoClub with proper name, colors, and icons.
// Deliberately no service worker: the site is static and rebuilt daily,
// so offline caching would add staleness risk for little gain.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NekoClub — the home for cat people",
    short_name: "NekoClub",
    description:
      "An AI-curated cat feed, worldwide cat news, games, tools, and a breed encyclopedia.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7f0",
    theme_color: "#D1126B",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
