import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Pin the workspace root — a stray lockfile in the home dir otherwise
  // confuses Next's auto-detection.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
