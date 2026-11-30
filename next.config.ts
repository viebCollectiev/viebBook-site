import type { NextConfig } from "next";

// Served from GitHub Pages at /viebBook-site; override with PAGES_BASE_PATH="" for a root deploy.
const basePath = process.env.PAGES_BASE_PATH ?? "/viebBook-site";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
