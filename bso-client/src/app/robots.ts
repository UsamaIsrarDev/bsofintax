import type { MetadataRoute } from "next";
import { absoluteUrl, indexingEnabled } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Demo, previews and local: keep every crawler out (see ALLOW_INDEXING in lib/seo.ts).
  if (!indexingEnabled) return { rules: { userAgent: "*", disallow: "/" } };

  // Live site. Booking and checkout pages are kept out of search with a noindex tag on the page
  // itself, not here: a page blocked in robots.txt can never show its noindex tag to Google.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
