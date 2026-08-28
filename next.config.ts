import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // static export for GitHub Pages — the whole site is client-side
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
