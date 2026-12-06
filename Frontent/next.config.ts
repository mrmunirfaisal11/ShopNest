import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  // Cache Components is intentionally not enabled: Redux Toolkit reads
  // Math.random() while creating the store, which Cache Components treats as
  // an unstable value during prerendering. Standard Next.js rendering keeps
  // the storefront prerenderable and works correctly with Redux SSR.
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
