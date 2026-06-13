import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@brandforge/brand-tokens"],
};

export default nextConfig;
