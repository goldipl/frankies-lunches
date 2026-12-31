import type { NextConfig } from "next";

// Set by the GitHub Pages workflow. The site is served from a subfolder there,
// as plain files with no Next.js server behind them.
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  ...(pagesBasePath !== undefined && {
    output: "export",
    basePath: pagesBasePath,
    images: { unoptimized: true },
  }),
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
