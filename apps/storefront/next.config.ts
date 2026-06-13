import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Transpile workspaces so eslint and tsc can read them.
  transpilePackages: ["@brandforge/brand-tokens"],
  // Multi-tenant images cap — Phase 1: keep allow-list simple.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  experimental: {
    // Required by some Tailwind v4 + Next 15 setups.
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
