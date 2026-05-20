import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // PoC: serve remote cat images as-is (no sharp dependency), allow any https host.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
