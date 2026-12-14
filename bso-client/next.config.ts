import type { NextConfig } from "next";

// Same switch as lib/seo.ts (the config file cannot use the "@/" alias).
const indexingEnabled = process.env.ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  // While the site is a demo, also tell crawlers "noindex" in a header. It covers every URL,
  // including files and images that have no <meta> tag.
  async headers() {
    if (indexingEnabled) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
