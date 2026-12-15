# BSO Fintax: SEO, Lighthouse and PageSpeed reports

How to produce the reports, the results so far, and the professional tools to add as the site goes live.
Run every command from `bso-client`.

## 1. Reports built into the project

| Report                                            | Command                                               | Needs                       | Output                                         |
| ------------------------------------------------- | ----------------------------------------------------- | --------------------------- | ---------------------------------------------- |
| SEO audit (titles, canonicals, redirects, schema) | `npm run seo:audit`                                   | A running site              | Pass/fail list in the terminal                 |
| Lighthouse, mobile                                | `npm run report:lighthouse`                           | Chrome, Node 22.19 or newer | `reports/lighthouse/mobile/` and `summary.md`  |
| Lighthouse, desktop                               | `npm run report:lighthouse:desktop`                   | Same                        | `reports/lighthouse/desktop/` and `summary.md` |
| PageSpeed Insights (Google's servers)             | `npm run report:pagespeed -- https://your-site`       | A public URL                | `reports/pagespeed/<date>/summary.md` + JSON   |
| PageSpeed, whole sitemap                          | `npm run report:pagespeed -- https://your-site --all` | A public URL                | Same, for every page (38 pages, takes a while) |

Notes:

- `report:lighthouse` builds the site in **live mode** (`ALLOW_INDEXING=true`) so the SEO score is meaningful, starts it, tests 6 key pages 3 times each, and keeps the median run. Stop `npm run dev` first, because the test server uses port 3000. The live-mode build is for testing only. Vercel builds its own copy when you deploy.
- Lighthouse and PageSpeed Insights both use Lighthouse, but PageSpeed Insights also shows **real-user data** from the Chrome UX Report. That only appears once the live site has enough visitors.
- A free Google Cloud API key (`PAGESPEED_API_KEY`) avoids the shared rate limit on PageSpeed Insights. Without it the script still works.
- Generated files go to `reports/`, which Git ignores. To keep a report for the client or the project history, copy the files you want into `docs/reports/<date>/` and commit them.
- On every pull request, GitHub Actions (`.github/workflows/lighthouse.yml`) runs Lighthouse and attaches the reports to the run as a download called `lighthouse-reports`. The score thresholds only warn, so they never block a merge. A Lighthouse score varies by a few points between runs, so look at the trend, not one number.

## 2. Results so far (15 December 2026)

Mobile, Lighthouse 13.5.0, Moto G Power emulation, slow 4G throttling, home page.

| Test                                                | Performance | Accessibility | Best Practices | SEO | LCP   | TBT      | CLS |
| --------------------------------------------------- | ----------- | ------------- | -------------- | --- | ----- | -------- | --- |
| Local build, before the speed work                  | 65          | 97            | 100            | 100 | 4.6 s | 720 ms   | 0   |
| Local build, hero image served with `next/image`    | 73          | 97            | 100            | 100 | 2.1 s | 1,520 ms | 0   |
| Local build, home page split into server and client | 95          | 97            | 100            | 100 | 2.9 s | 70 ms    | 0   |
| Vercel demo (`bso-client.vercel.app`)               | 93          | 97            | 100            | 69  | 2.0 s | 270 ms   | 0   |

- The Vercel SEO score of 69 has one cause: "Page is blocked from indexing". That is the demo protection working as designed. It goes to 100 when `ALLOW_INDEXING=true` is set for Production at launch.
- Accessibility 97 has one open item: touch targets that are too small or too close together.
- Lighthouse numbers move between runs (the TBT of 1,520 ms above was a noisy run). Re-test on the live domain after launch.

## 3. Professional tools to add

The built-in reports cover the technical side. These cover search visibility, which only exists after launch.

### Free and essential (set up at launch)

| Tool                         | What it gives you                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Google Search Console**    | The source of truth: indexing status, search queries, clicks, rankings, Core Web Vitals from real users          |
| **PageSpeed Insights**       | Lab score plus real-user Core Web Vitals (the script above automates it)                                         |
| **Google Rich Results Test** | Confirms the structured data is valid and eligible for rich results                                              |
| **Bing Webmaster Tools**     | Same as Search Console for Bing; can import your Search Console setup                                            |
| **Google Business Profile**  | Local search and Google Maps. This matters most for an accountancy firm serving a local area                     |
| **Looker Studio (free)**     | Client-friendly dashboard that connects Search Console and Google Analytics 4 and can be shared as a link or PDF |

### Professional crawl and audit tools

| Tool                          | Best for                                                                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Screaming Frog SEO Spider** | The industry-standard crawler. Free up to 500 URLs, which covers this site. Exports broken links, redirect chains, duplicate titles                           |
| **Sitebulb**                  | Crawler with clear, prioritised, client-ready reports                                                                                                         |
| **Semrush** or **Ahrefs**     | Site audit, keyword research, rank tracking and competitor analysis. Pick one, they overlap. Ahrefs also offers a free Webmaster Tools tier for sites you own |
| **WebPageTest**               | Deep performance analysis: waterfall, filmstrip, real devices, different locations                                                                            |
| **GTmetrix**                  | Simple performance reports that clients find easy to read                                                                                                     |
| **BrightLocal**               | Local SEO: local rank tracking, citations and review monitoring                                                                                               |
| **Vercel Speed Insights**     | Real-user speed data from your own visitors, collected on the Vercel deployment (a small add-on package)                                                      |

### What to run, and when

| When                        | What                                                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Before launch               | `npm run seo:audit`, `npm run report:lighthouse`, a Screaming Frog crawl of the live-mode build                             |
| Launch day                  | Set `ALLOW_INDEXING=true`, add the site to Search Console and Bing, submit `/sitemap.xml`, test key pages with Rich Results |
| First month                 | `npm run report:pagespeed -- https://www.bso-ft.co.uk`, check Search Console for indexing errors every week                 |
| Monthly after that          | Search Console performance report, PageSpeed report, one Screaming Frog crawl, a Looker Studio dashboard for the client     |
| When SEO becomes a retainer | Add Semrush or Ahrefs for rank tracking and competitor reports, and BrightLocal for local search                            |
