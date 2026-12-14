import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { categories } from "@/lib/services";

// Only pages that should appear in search. Booking, checkout and API routes are left out on
// purpose. lastModified is omitted until a CMS can supply real dates: Google ignores the field
// when it is not accurate, so a made-up date adds nothing. priority and changeFrequency are
// ignored by Google, so they are not set either.
const staticPaths = ["/", "/about", "/contact", "/services", "/tools/vat-calculator"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...categories.map((c) => `/services/${c.slug}`),
    ...categories.flatMap((c) => c.services.map((s) => `/services/${c.slug}/${s.slug}`)),
  ];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
