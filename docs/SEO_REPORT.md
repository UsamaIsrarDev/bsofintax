# BSO Fintax: SEO Test Report

|            |                                                                                                                                                                                                                                                                         |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Date**   | 15 December 2026                                                                                                                                                                                                                                                        |
| **Tested** | `bsofintax_1.zip` (the project as uploaded), then the same project with three fixes applied                                                                                                                                                                             |
| **Method** | Ran the site locally and crawled every page in `sitemap.xml` (38 pages) plus the booking pages, the 404 page, `robots.txt`, share images and 3 sample old URLs. Run once in demo mode and once in live mode (`ALLOW_INDEXING=true`, domain `https://www.bso-ft.co.uk`). |
| **Tool**   | `bso-client/scripts/seo-audit.mjs` (`npm run seo:audit`). You can re-run it any time.                                                                                                                                                                                   |

## 1. Result in one line

**Technically the site is in very good shape: 273 of 314 automated checks passed as uploaded (87%), and all 314 pass (100%) once three small fixes are applied.**

Passing these checks means the site is _ready to be ranked_. It does not mean it _will_ rank. Ranking also depends on real content, local signals (Google Business Profile, reviews) and links, which no code test can measure. Those are in section 5.

| Area                                | As uploaded                       | With the 3 fixes              |
| ----------------------------------- | --------------------------------- | ----------------------------- |
| Crawling and indexing control       | Pass, except home canonical       | Pass                          |
| Titles, descriptions, headings      | Pass                              | Pass                          |
| Social sharing images               | **Fail** (1 of 38 pages)          | Pass (38 of 38)               |
| Structured data (JSON-LD)           | Pass                              | Pass                          |
| Old-site redirects                  | **Not applied**                   | Pass (36 URLs, one hop each)  |
| Demo protection (site stays hidden) | Pass                              | Pass                          |
| Content depth and duplication       | Pass, with notes                  | Pass, with notes              |
| Speed and Core Web Vitals           | Not measured here (see section 6) | Measured later, see section 6 |

## 2. What failed, and the fix

These three are all fixed in `seo-fixes.zip`.

1. **Share images missing on 37 of 38 pages.** Only the home page had `og:image` and `twitter:image`. Every other page sets its own `openGraph` object, and that replaces the image Next.js attaches by default. Pasting a service page link into WhatsApp, LinkedIn or X would show no picture. _Fix:_ `lib/seo.ts` now names the share image explicitly on every page.
2. **Home page had no canonical tag.** It is a client component, so it could not export metadata. _Fix:_ the page moved to `components/home-page.tsx` and a thin server `page.tsx` adds the canonical.
3. **Old WordPress URLs were not redirected.** In the uploaded copy, `/about-us/` ends on a 404. _Fix:_ `lib/legacy-redirects.ts` (36 permanent redirects) wired into `next.config.ts`. After the fix every old URL, with or without a trailing slash, redirects once to a page that loads.

## 3. What already passes

| Check                                                                                                                                                  | Result |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `robots.txt` (live) allows crawling, blocks `/api/`, lists the sitemap                                                                                 | Pass   |
| `sitemap.xml` has 38 absolute URLs on the right domain, with no booking or checkout pages                                                              | Pass   |
| Demo mode: `robots.txt` disallows all, `X-Robots-Tag: noindex, nofollow` header, `noindex` meta tag                                                    | Pass   |
| Booking, free consultation and checkout pages are `noindex, follow`                                                                                    | Pass   |
| Unknown URL returns a real 404 with `noindex`                                                                                                          | Pass   |
| Internal links: 40 distinct links checked, none broken                                                                                                 | Pass   |
| Every page has a self-referencing absolute canonical (home fixed, see above)                                                                           | Pass   |
| Titles: all unique, all 60 characters or fewer                                                                                                         | Pass   |
| Descriptions: all unique, all 70 to 160 characters                                                                                                     | Pass   |
| Exactly one `h1` on every page, sensible `h2` structure                                                                                                | Pass   |
| `lang="en-GB"`, viewport tag, `og:locale en_GB`                                                                                                        | Pass   |
| JSON-LD parses on every page: `AccountingService` and `WebSite` everywhere, `BreadcrumbList` on category and service pages, `Service` on service pages | Pass   |
| Generated share image loads (PNG, 1200x630)                                                                                                            | Pass   |
| Logo `alt` text present                                                                                                                                | Pass   |

## 4. Content check

| Measure                               | Result                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------- |
| Words per page                        | Median 430, range 294 to 1,196                                              |
| Service pages (27)                    | 410 to 472 words each                                                       |
| Near-duplicate pages                  | None. Most similar pair shares 46% of its wording, and no pair is above 50% |
| Shared template text on service pages | About 40% of each page                                                      |
| Thin pages (under 300 words)          | `/contact` only (294), which is normal for a contact page                   |

**Reading:** the service pages are different enough that Google should not treat them as duplicates, but they follow one template. For competitive searches such as "VAT accountant", 450 words is thin. Plan to grow the main service pages to 700 to 1,000 words of real, specific content.

## 5. Needs the client (cannot be fixed in code)

| Item                                                                                                                                               | Why it matters                                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Real address.** The placeholder is in Feltham. The old site says Sunbury-on-Thames and "the Spelthorne area".                                    | It feeds the JSON-LD and must match their Google Business Profile exactly.                                                 |
| **Placeholder numbers and testimonials.** "500+ clients", "£2.4m tax saved", five placeholder testimonials.                                        | Unverifiable claims can harm trust, and Google may treat fake review-style content as misleading. Use real ones or remove. |
| **Social profile links.** The old site uses `facebook.com/BSOFintaxLimited` and `twitter.com/BSOFINTAX`. `lib/site.ts` has different placeholders. | They feed `sameAs` in the JSON-LD.                                                                                         |
| **Real per-service copy.**                                                                                                                         | See section 4.                                                                                                             |
| **Privacy policy, terms, cookie consent.**                                                                                                         | Needed before adding analytics. The old site uses Google Tag Manager `GTM-NJ4FGV8Q`.                                       |
| **Google Business Profile, reviews, citations.**                                                                                                   | The biggest factor for local rankings.                                                                                     |
| **Credentials.** Professional body and registration number on the About page.                                                                      | Trust signal for accountancy searches.                                                                                     |

**The old site is hacked.** `bso-ft.co.uk` serves about 100 spam casino posts in several languages, plus hidden casino links on the home page. This hurts the firm's reputation in Google today. The redirect map deliberately does not redirect any of those URLs. The client should clean the old site (or take it offline when the new one launches) and check Search Console for a security warning.

## 6. Other improvements, in priority order

1. **Hero images.** The home hero uses Unsplash photos as CSS background images. Search engines cannot index them as images, they come from a third-party server, and they are likely the largest-content element on the page (affects Largest Contentful Paint). Prefer `next/image` with local files and `priority` on the first one. _Update, 15 December 2026: done. The hero is now served with `next/image` (priority, responsive sizes, AVIF/WebP). The photos still come from Unsplash, so local files remain a nice-to-have._
2. **Not measured here: speed and Core Web Vitals.** I cannot run Lighthouse in my environment, and I tested on the development server. Run Lighthouse on a production build (section 7) before launch. Target 90 or above for Performance and SEO on mobile. _Update, 15 December 2026: measured. Home page mobile Performance is 95 on a local production build and 93 on the Vercel demo, with SEO at 100 in live mode. Results and how to re-run them are in [`SEO_TOOLS_AND_REPORTS.md`](SEO_TOOLS_AND_REPORTS.md)._
3. **Trailing-slash duplicates.** `/about` and `/about/` both load because of `skipTrailingSlashRedirect`. This is safe because every page has a canonical, but check in Search Console after launch that Google picks the version without the slash.
4. **Insights blog.** Not built yet. It is the main way to grow traffic beyond the service pages.
5. **Unknown service URLs return 200, not 404 (production build only).** With Cache Components these pages are streamed, so a made-up address such as `/services/taxation/not-real` answers 200, and Next.js adds `noindex` to the page. Google will not index it, so this is harmless for SEO, and the audit accepts either answer. Unknown URLs elsewhere (such as the old spam pages) return a real 404. The usual fix, `dynamicParams = false`, is not allowed with Cache Components.
6. **Share-image URLs in production: confirmed.** On a production build the share image URL uses the real domain (for example `https://www.bso-ft.co.uk/opengraph-image`). In development it shows `localhost`, which is expected.

## 7. How to test it yourself

### A. Automated check (2 minutes)

From `bso-client`, in a command prompt:

```
set ALLOW_INDEXING=true&& set NEXT_PUBLIC_SITE_URL=https://www.bso-ft.co.uk&& npm run build&& npm start
```

In a second terminal:

```
npm run seo:audit
```

You want `315 of 315 checks passed` (the number grows if you add pages). Any `FAIL` line names the page and the problem. You can also point it at a deployed site: `npm run seo:audit -- https://your-preview-url`. Note that a Vercel preview is in demo mode, so it correctly reports that crawling is blocked.

### B. By hand with the browser

- **View source** (Ctrl+U) on any page and search for `canonical`, `og:image`, `application/ld+json` and `robots`.
- **Chrome DevTools > Lighthouse:** run it on a production build, mobile mode, and read the Performance, Accessibility, Best Practices and SEO scores.

### C. Free online tools (after the site is deployed publicly)

| Tool                                                           | What it checks                                                                                                   |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Google Rich Results Test (search.google.com/test/rich-results) | Whether your JSON-LD is eligible and error-free                                                                  |
| Schema Markup Validator (validator.schema.org)                 | JSON-LD syntax                                                                                                   |
| PageSpeed Insights (pagespeed.web.dev)                         | Real-world speed and Core Web Vitals                                                                             |
| LinkedIn Post Inspector and Facebook Sharing Debugger          | How a link looks when shared                                                                                     |
| Google Search Console                                          | Add the property, submit `sitemap.xml`, use URL Inspection on key pages, watch Page indexing and Core Web Vitals |
| Screaming Frog SEO Spider (free up to 500 URLs)                | A full independent crawl for broken links, titles and redirect chains                                            |

### D. Redirects

```
curl -I https://www.bso-ft.co.uk/taxation/taxation-vat/
```

You want one `308` with `location: /services/taxation/vat`, not two.

## 8. Launch checklist (short)

1. Apply `seo-fixes.zip` and confirm `npm run seo:audit` passes on a production build.
2. Get the client's real address, claims, testimonials, copy and social links, and update `lib/site.ts`, `lib/content.ts` and the home page.
3. In Vercel, set `ALLOW_INDEXING=true` and the real `NEXT_PUBLIC_SITE_URL` for **Production only**, then redeploy.
4. Check `/robots.txt` and the home page source.
5. Submit the sitemap in Search Console, and use URL Inspection on the home page and the top services.
6. Set up Google Business Profile and request first reviews.
7. Re-run `seo:audit`, Lighthouse and the Rich Results Test on the live domain.
