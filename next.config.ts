import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  /* addresses of the site before this design */
  async redirects() {
    return [
      { source: "/:lang(en|fr)/method", destination: "/:lang/approach", permanent: true },
      { source: "/:lang(en|fr)/services/operational-audit", destination: "/:lang/services#diagnostic", permanent: true },
      { source: "/:lang(en|fr)/services/business-systems", destination: "/:lang/solutions/business-systems", permanent: true },
      { source: "/:lang(en|fr)/services/automation-applied-ai", destination: "/:lang/solutions/ai-automation", permanent: true },
      { source: "/:lang(en|fr)/services/data-business-intelligence", destination: "/:lang/solutions/data-bi", permanent: true },
      { source: "/:lang(en|fr)/services/run-and-improve", destination: "/:lang/solutions/managed-services", permanent: true },
      { source: "/:lang(en|fr)/industries/distribution-commerce", destination: "/:lang/industries/distribution", permanent: true },
      { source: "/:lang(en|fr)/industries/real-estate", destination: "/:lang/industries/construction", permanent: true },
    ];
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
