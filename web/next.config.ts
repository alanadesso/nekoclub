import type { NextConfig } from "next";
import { resolve } from "node:path";

// Single source of truth: load the shared root .env (also used by the Python
// agents) into this server process. Tolerant: on Vercel there is no ../.env —
// env vars come from the dashboard instead.
try {
  process.loadEnvFile(resolve(process.cwd(), "../.env"));
} catch {
  // No root .env — fine; nothing here is required to build.
}

const nextConfig: NextConfig = {
  // better-sqlite3 is a native Node addon — keep it external to the bundle.
  serverExternalPackages: ["better-sqlite3"],
  images: {
    // PoC: serve remote cat images as-is (no sharp dependency), allow any https host.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
