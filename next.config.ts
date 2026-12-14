import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 defaults: static shell + streamed dynamic content (see docs/architecture/TECHNICAL_DECISIONS.md).
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // All project docs live in docs/ (only CLAUDE.md at root), so Next must not generate AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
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
