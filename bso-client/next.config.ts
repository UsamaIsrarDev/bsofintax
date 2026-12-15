import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-redirects";

// Same switch as lib/seo.ts (the config file cannot use the "@/" alias).
const indexingEnabled = process.env.ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  // The old WordPress URLs all end in a slash. Without this, Next.js first strips the slash
  // (one redirect) and only then applies our redirect (a second one). With it, old links take
  // one hop. /x and /x/ both load, which is safe because every page declares a canonical URL.
  skipTrailingSlashRedirect: true,
  // While the site is a demo, also tell crawlers "noindex" in a header. It covers every URL,
  // including files and images that have no <meta> tag.
  async headers() {
    if (indexingEnabled) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // Old WordPress URLs to their new homes (see src/lib/legacy-redirects.ts).
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
  // Hero pictures come from Unsplash and are resized and converted by next/image.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
    qualities: [70],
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
