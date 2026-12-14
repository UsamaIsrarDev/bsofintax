import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Search engines may index the site only when ALLOW_INDEXING=true.
 * Set it in Vercel for the Production environment only, at launch. Everywhere else (previews,
 * local, the demo) the site stays hidden: noindex meta tag, X-Robots-Tag header and robots.txt.
 * The pages are static, so redeploy after changing the variable.
 */
export const indexingEnabled = process.env.ALLOW_INDEXING === "true";

/** Turns a path such as "/services/taxation/vat" into a full URL on the public domain. */
export const absoluteUrl = (path = "/") => new URL(path, `${site.url}/`).toString();

type PageSeo = {
  /** Page title without the site name; the layout template adds "| BSO Fintax". */
  title: string;
  /** Aim for 120 to 155 characters. */
  description: string;
  /** Path of this page, e.g. "/about". Becomes the canonical URL. */
  path: string;
  /** Pass false for pages that should never appear in search (booking, checkout). */
  index?: boolean;
};

/**
 * One place that builds the title, description, canonical, Open Graph and Twitter tags, so every
 * page is consistent. Pages that set their own `openGraph` would replace the layout's whole
 * object, which is why this helper repeats siteName and locale.
 */
export function buildMetadata({ title, description, path, index = true }: PageSeo): Metadata {
  const shareTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: site.name,
      url: path,
      title: shareTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
