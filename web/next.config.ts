import type { NextConfig } from "next";
import { resolve } from "node:path";

// Single source of truth: load the shared root .env (also used by the Python
// agents) into this server process. Supabase is read server-side only.
try {
  process.loadEnvFile(resolve(process.cwd(), "../.env"));
} catch {
  // No root .env yet — getSupabase() will report the missing values at request time.
}

const nextConfig: NextConfig = {
  images: {
    // PoC: serve remote cat images as-is (no sharp dependency), allow any https host.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
