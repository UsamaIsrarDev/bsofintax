/**
 * Permanent (308) redirects from the old WordPress site (bso-ft.co.uk) to the new URLs, so links
 * and search rankings carry over at launch. Built from the live site's menu on 14 Dec 2026.
 *
 * Only real pages are listed. The old site also holds hundreds of spam posts (casino articles
 * injected by a hack). Those are deliberately NOT redirected: they should return 404.
 *
 * Imported by next.config.ts, so keep this file free of "@/" aliases and other imports.
 * Sources are written without a trailing slash; Next.js treats "/x" and "/x/" the same.
 */
export const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/about-us", destination: "/about" },
  { source: "/contact-us", destination: "/contact" },

  // Taxation
  { source: "/taxation", destination: "/services/taxation" },
  { source: "/taxation/taxation-vat", destination: "/services/taxation/vat" },
  { source: "/taxation/taxation-payrollcis", destination: "/services/taxation/payroll-cis" },
  { source: "/taxation/personal-tax", destination: "/services/taxation/personal-tax" },
  { source: "/taxation/corporation-tax", destination: "/services/taxation/corporation-tax" },
  { source: "/taxation/cgt", destination: "/services/taxation/cgt" },
  { source: "/taxation/property-advisor", destination: "/services/taxation/property-advisory" },
  { source: "/taxation/residency", destination: "/services/taxation/residency" },
  { source: "/taxation/rd-tax-relief", destination: "/services/taxation/rd-tax-relief" },
  { source: "/taxation/mtd-services", destination: "/services/taxation/mtd" },

  // Business advisory
  { source: "/business-advisory", destination: "/services/business-advisory" },
  {
    source: "/business-advisory/accounting-bookkeeping",
    destination: "/services/business-advisory/accounting-bookkeeping",
  },
  {
    source: "/business-advisory/cfo-services",
    destination: "/services/business-advisory/cfo-services",
  },
  {
    source: "/business-advisory/due-diligence",
    destination: "/services/business-advisory/due-diligence",
  },
  {
    source: "/business-advisory/risk-management",
    destination: "/services/business-advisory/risk-management",
  },
  {
    source: "/business-advisory/seis-and-eis",
    destination: "/services/business-advisory/seis-eis",
  },
  {
    source: "/business-advisory/startups-business-advice",
    destination: "/services/business-advisory/startups",
  },
  { source: "/cloud-accounting", destination: "/services/business-advisory/cloud-accounting" },

  // Islamic finance
  { source: "/islamic-finance", destination: "/services/islamic-finance" },
  { source: "/zakat", destination: "/services/islamic-finance/zakat" },

  // Compliance
  { source: "/compliance", destination: "/services/compliance" },

  // Corporate services (company formation lived under business-advisory on the old site)
  { source: "/corporate-services", destination: "/services/corporate-services" },
  {
    source: "/business-advisory/company-formation",
    destination: "/services/corporate-services/company-formation",
  },
  { source: "/umbrella-company", destination: "/services/corporate-services/umbrella-company" },
  {
    source: "/company-restoration",
    destination: "/services/corporate-services/company-restoration",
  },
  { source: "/nominee-director", destination: "/services/corporate-services/nominee-director" },
  // "corporate-payrol" is a typo on the old site; it is the live URL, so it is the one to redirect.
  { source: "/corporate-payrol", destination: "/services/corporate-services/corporate-payroll" },
  { source: "/ir35", destination: "/services/corporate-services/ir35" },
  { source: "/insolvency-services", destination: "/services/corporate-services/insolvency" },

  // Global (these three lived under corporate-services on the old site)
  { source: "/global", destination: "/services/global" },
  { source: "/global-2", destination: "/services/global" },
  {
    source: "/corporate-services/international-market-expansion",
    destination: "/services/global/international-expansion",
  },
  {
    source: "/corporate-services/setting-up-in-the-uk",
    destination: "/services/global/setting-up-in-the-uk",
  },
  {
    source: "/corporate-services/licensed-sponsor-registration",
    destination: "/services/global/licensed-sponsor-registration",
  },

  // /book-an-appointment keeps the same URL on the new site, so it needs no redirect.
];
