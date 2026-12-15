# BSO Fintax: SEO Strategy and Launch Checklist

|             |                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| **Status**  | Technical foundation built (this document, v1.0). Content, local SEO and migration steps need the client. |
| **Owner**   | Usama (Jeftrend)                                                                                          |
| **Related** | `PROJECT_DOCUMENTATION.md` section 14 and Phase 2 work package 7                                          |

SEO for a firm like this has four layers. Each one depends on the one before it, so work in this order:
**1. Technical foundation** (can search engines read and trust the site) →
**2. On-page** (does each page match what people search) →
**3. Local and authority** (why should Google rank this firm over others) →
**4. Content and measurement** (keep growing and prove it works).

---

## 1. What is in place now (technical foundation)

| Area                                   | Implementation                                                                                                                                           | File                                                      |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Launch switch                          | `ALLOW_INDEXING=true` turns indexing on. Anything else keeps the site hidden (meta noindex, `X-Robots-Tag` header, `robots.txt` disallow).               | `lib/seo.ts`, `next.config.ts`, `robots.ts`, `layout.tsx` |
| Titles and descriptions                | Unique per page. Pattern: `Page title \| BSO Fintax`, 60 characters or fewer in total. Written for the 6 categories and all 27 services.                 | `lib/seo-copy.ts`, `lib/seo.ts`                           |
| Canonical URLs                         | Every page. The home page declares its own in `app/page.tsx`.                                                                                            | `buildMetadata()` in `lib/seo.ts`                         |
| Open Graph and Twitter                 | Title, description, `en_GB` locale, generated 1200x630 share image.                                                                                      | `lib/seo.ts`, `opengraph-image.tsx`, `twitter-image.tsx`  |
| `sitemap.xml`                          | 38 indexable URLs. Booking, checkout and API are excluded.                                                                                               | `sitemap.ts`                                              |
| `robots.txt`                           | Live mode allows everything except `/api/` and lists the sitemap.                                                                                        | `robots.ts`                                               |
| Structured data (JSON-LD)              | `AccountingService` + `WebSite` on every page. `BreadcrumbList` on category and service pages. `Service` on service pages. All built from `lib/site.ts`. | `lib/structured-data.ts`, `components/json-ld.tsx`        |
| Keep transactional pages out of search | Booking, free-consultation and checkout pages carry `noindex, follow`.                                                                                   | `buildMetadata({ index: false })`                         |
| Language                               | `lang="en-GB"`, `og:locale en_GB`.                                                                                                                       | `layout.tsx`                                              |

**Verified by a production build:** 38 sitemap URLs, all titles unique and within 60 characters, every service has custom copy, checkout is `noindex`, demo mode sends `noindex` in the meta tag, the header and `robots.txt`.

### The launch switch (most important step)

1. In Vercel, add `ALLOW_INDEXING=true` for the **Production** environment only. Never for Preview.
2. Set `NEXT_PUBLIC_SITE_URL` to the real domain, with `https://` and no trailing slash.
3. Redeploy. Pages are static, so the variable is read at build time.
4. Check: `/robots.txt` shows `Allow: /` and a `Sitemap:` line, and "View source" on the home page shows `index, follow`.

The demo at `bso-client.vercel.app` must stay hidden until then, so it never competes with the firm's real site.

---

## 2. Keyword and page map

One main search intent per page. Do not let two pages target the same phrase (they compete with each other).
These are starting hypotheses. **Validate each one with Google Search Console and a keyword tool before writing final copy. No search volumes are assumed here.**

| Page                                                 | Primary intent                                    | Supporting phrases to cover naturally                                         |
| ---------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------- |
| Home                                                 | accountants in [Spelthorne / Sunbury / Staines]   | chartered certified accountants, small business accountant, free consultation |
| `/services/taxation/vat`                             | VAT registration and returns accountant           | VAT return help, VAT registration threshold, flat rate scheme                 |
| `/services/taxation/personal-tax`                    | Self Assessment accountant                        | tax return for landlords, directors tax return                                |
| `/services/taxation/payroll-cis`                     | CIS and payroll accountant                        | CIS returns contractors, RTI submissions                                      |
| `/services/taxation/mtd`                             | Making Tax Digital help                           | MTD for Income Tax, MTD software                                              |
| `/services/business-advisory/accounting-bookkeeping` | bookkeeping and accounts for small business       | year-end accounts, management accounts                                        |
| `/services/business-advisory/startups`               | accountant for startups                           | startup tax advice, SEIS and EIS                                              |
| `/services/corporate-services/company-formation`     | company formation UK                              | register a limited company, formation for non-residents                       |
| `/services/corporate-services/ir35`                  | IR35 status advice                                | off-payroll working rules, contractor tax                                     |
| `/services/islamic-finance/zakat`                    | zakat calculation help (UK)                       | zakat on savings, zakat on business assets, zakat calculator                  |
| `/services/global/setting-up-in-the-uk`              | set up a company in the UK as an overseas founder | UK bank account for overseas company                                          |
| `/tools/vat-calculator`                              | UK VAT calculator                                 | add VAT, remove VAT, VAT rates UK                                             |

**Opportunity worth testing first:** Islamic Finance and Zakat. It is the firm's differentiator and probably has fewer strong competitors than generic "accountant near me". A zakat calculator tool (like the VAT calculator) would attract links and searches.

---

## 3. On-page rules

- **One H1 per page** that names the service plainly. Already true everywhere.
- **Titles:** service name + what the visitor gets. Keep the keyword near the start.
- **Descriptions:** 110 to 155 characters, state the benefit, never promise results, prices or savings.
- **Unique copy per service.** Today every service page reuses its category's "How we help" bullets and "How it works" steps, and shares the same templated FAQ wording. Search engines treat that as thin or duplicate content. Each service needs its own real copy (what is covered, who it suits, deadlines, what the client must provide, 4 to 6 FAQs that are specific to that service). This is the biggest on-page gap and needs the firm's input.
- **Internal links:** service pages link to 3 related services. Add contextual links in body copy (e.g. VAT page → MTD page → VAT calculator) and link the top services from the footer.
- **The Compliance category has no service pages.** Either add them (confirmation statements, annual accounts, Companies House filings) or fold it into another category. A category page with nothing beneath it is thin.
- **Images:** the site uses inline SVG illustrations (good for speed). Real team and office photos with descriptive alt text will help trust and local relevance.

---

## 4. Structured data rules

- All markup is generated from `lib/site.ts`. Replace the placeholder address, phone and social links there and the markup follows.
- **Do not add `aggregateRating` or `Review` markup** until the page shows real, verifiable client reviews. The current testimonials are placeholders. Fake review markup can trigger a manual action.
- **FAQPage markup is deliberately not added.** Google limits FAQ rich results to a small set of authoritative sites, so it adds nothing for an accountancy firm.
- Validate after launch with Google's Rich Results Test and validator.schema.org.

---

## 5. Local SEO (usually the biggest win for a firm like this)

Most searches that bring in clients are local ("accountant near me", "accountants in Sunbury"). These need work outside the code:

1. **Google Business Profile.** Claim and verify it. Primary category "Accountant". Add services, hours, photos, and the booking link.
2. **NAP consistency.** Name, Address, Phone must be identical on the website, Google Business Profile, Companies House and every directory. The placeholder address is in **Feltham (TW14)**, which is not in Spelthorne, while the site says Spelthorne. Confirm the real address and the real service area before launch, then set the title and copy to match.
3. **Citations.** Consistent listings on Yell, Bing Places, Apple Business Connect, Facebook, LinkedIn and accountancy directories (ACCA / ICAEW "find an accountant" if the firm is a member).
4. **Reviews.** A simple process to ask happy clients for Google reviews. Reply to every review. Show real ones on the site.
5. **Local pages (later, only if real).** Pages like "Accountants in Staines" help only if they carry genuine local content. Avoid copy-pasted pages with the town name swapped, which Google treats as doorway pages.

---

## 6. Content plan: the Insights section (Phase 2 package 4)

Informational searches ("VAT registration threshold", "how to claim R&D relief") bring people in before they are ready to hire. Accountancy is a "your money" topic, so Google looks hard for real expertise (E-E-A-T):

- A **named author** with credentials, a **"last reviewed" date** and links to GOV.UK sources on every article.
- Update articles every tax year. Stale tax figures hurt trust and rankings.
- Each article links to the matching service page and the booking page.

Starter topics (check demand first): VAT registration and thresholds · Self Assessment deadlines and penalties · Making Tax Digital explained · Limited company or sole trader · How zakat is calculated on savings and business assets · IR35 for contractors · Setting up a UK company as an overseas founder · Corporation tax rates and deadlines.

Add `Article` structured data when the blog is built.

---

## 7. Migration from the old WordPress site (Phase 2 package 7)

The old site has existing rankings, so moving carelessly can lose them.

1. **Crawl the old site** before anything changes (Screaming Frog or similar) and export every URL.
2. **Remove spam.** The old site shows signs of injected content. Do not redirect spam URLs to the new site. Let them return 404 or 410.
3. **Map every real old URL to its new equivalent** and add them to `redirects()` in `next.config.ts` as permanent (301) redirects. Example: `/taxation/taxation-vat/` → `/services/taxation/vat`.
4. Keep the **same domain**. If the domain changes, use Search Console's Change of Address tool.
5. After launch, submit `sitemap.xml`, then watch the Pages report for 404s and fix any missed redirects within the first two weeks.

---

## 8. Performance and Core Web Vitals

Google uses Core Web Vitals as a ranking signal (small, but a tie-breaker between similar pages). Targets are already in the project docs: LCP under 2.5 s, CLS under 0.1, INP under 200 ms.

- **The home page is now a server component** (`components/home-page.tsx`). Only the interactive parts are small client components, so the rest of the page ships no JavaScript. Mobile Lighthouse Performance went from 65 to 95 on 15 December 2026, together with serving the hero image through `next/image`. Scores and history are in [`SEO_TOOLS_AND_REPORTS.md`](SEO_TOOLS_AND_REPORTS.md).
- **`/services` is still a fully client component.** It can be restructured the same way (a server page with small client islands) if its scores need it. It is listed as an optional next step.
- Run PageSpeed Insights (mobile) on the home page, one service page and the VAT calculator on the live domain after launch (`npm run report:pagespeed -- https://your-site`). Record the scores in `SEO_TOOLS_AND_REPORTS.md`.
- Real-user data: enable Vercel Speed Insights, or read the Core Web Vitals report in Search Console once there is traffic.

---

## 9. Known limitations of the current build

- **`/services` has no canonical tag of its own.** It is a client component, so it cannot export metadata, and a layout-level canonical would wrongly apply to other pages. It is fixed by the same server/client split described in section 8. (The home page already has its canonical since the split.)
- **`sitemap.xml` has no `lastmod` dates.** Google ignores them unless accurate. Add them when a CMS provides real edit dates.
- **Placeholder content stays noindexed** by design. Do not flip `ALLOW_INDEXING` until the real copy is in.

---

## 10. Trust, claims and compliance

- **Home page statistics** ("10+ years", "500+ clients", "£2.4m tax saved", "98% filed on time") and the testimonials are placeholders. Do not publish figures the firm cannot prove. Misleading claims breach advertising rules, and the firm's professional body may have its own rules on how members describe themselves. Use real numbers or remove them.
- **Credentials.** The site says "Chartered Certified Accountants". Confirm the firm's actual membership and regulatory status and show the registration number and professional body logo on the About page.
- **Privacy policy, terms and cookie consent** are required before adding analytics or ad tags (UK GDPR and PECR). Google Search Console needs none of these.
- **Residency and domicile service:** the UK domicile rules changed in April 2025. Have the firm review that page's copy before launch.
- **Insolvency and sponsor licence services:** confirm what the firm is authorised to advise on and word the copy to match.

---

## 11. Measurement

| Tool                                                     | Purpose                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------- |
| Google Search Console (Domain property, verified by DNS) | Queries, pages, indexing, Core Web Vitals, sitemap status         |
| Bing Webmaster Tools                                     | Import from Search Console in one click                           |
| GA4 or Vercel Analytics                                  | Traffic and conversions (needs the cookie consent decision first) |
| Google Business Profile insights                         | Calls, direction requests, profile views                          |

**Conversions to track:** free consultation submitted, paid appointment started, contact form submitted, phone link clicked.
**Monthly KPIs:** impressions and clicks by page group (services, tools, insights), average position for the primary keywords in section 2, number of indexed pages, enquiries from organic search.

---

## 12. Launch-day checklist

- [ ] Real domain connected, HTTPS working, `www` / non-`www` redirects to one version
- [ ] `NEXT_PUBLIC_SITE_URL` set to that domain; `ALLOW_INDEXING=true` set for **Production only**; redeployed
- [ ] `/robots.txt` allows crawling and lists the sitemap; page source shows `index, follow`
- [ ] Real address, phone, hours, social links in `lib/site.ts` (then JSON-LD is correct automatically)
- [ ] Placeholder statistics, testimonials and "demonstration website" notices removed
- [ ] Redirect map from the old site live and tested
- [ ] Search Console verified, `sitemap.xml` submitted; Bing Webmaster imported
- [ ] Google Business Profile verified and matching the website exactly
- [ ] Rich Results Test passes on the home page, a category page and a service page
- [ ] PageSpeed Insights (mobile) recorded for 3 key pages
- [ ] Privacy policy, terms and cookie consent live
