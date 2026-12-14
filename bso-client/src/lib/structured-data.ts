import { absoluteUrl } from "@/lib/seo";
import { contact, postal, site, socials } from "@/lib/site";

/**
 * Schema.org structured data (JSON-LD). Everything here is built from lib/site.ts, so replacing
 * the placeholder contact details updates the markup too.
 *
 * Do NOT add aggregateRating or Review markup until the firm has real, verifiable reviews on
 * the page. Marking up invented testimonials breaks Google's guidelines and risks a manual action.
 */

export const organizationId = () => `${absoluteUrl("/")}#organization`;

const organization = () => ({
  "@type": "AccountingService",
  "@id": organizationId(),
  name: site.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/brand/bso-fintax-logo.png"),
  description: `${site.tagline} serving ${site.area}.`,
  telephone: contact.phone.replace(/[^+\d]/g, ""),
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: postal.street,
    addressLocality: postal.locality,
    postalCode: postal.postcode,
    addressCountry: postal.country,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Spelthorne" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  sameAs: socials.map((s) => s.href),
});

const website = () => ({
  "@type": "WebSite",
  "@id": `${absoluteUrl("/")}#website`,
  name: site.name,
  url: absoluteUrl("/"),
  inLanguage: "en-GB",
  publisher: { "@id": organizationId() },
});

/** Site-wide graph: the firm and the website. Rendered once, in the root layout. */
export const siteJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [organization(), website()],
});

export type Crumb = { name: string; path: string };

/** Breadcrumb trail. Must match the breadcrumb a visitor sees on the page. */
export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

/** One service offered by the firm. */
export const serviceJsonLd = (service: { name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.description,
  url: absoluteUrl(service.path),
  provider: { "@id": organizationId() },
  areaServed: { "@type": "Country", name: "United Kingdom" },
});
