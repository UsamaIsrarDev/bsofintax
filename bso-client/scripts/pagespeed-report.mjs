// PageSpeed Insights report for a deployed site. No dependencies (Node 18+).
//
//   npm run report:pagespeed -- https://your-site          (6 key pages, mobile and desktop)
//   npm run report:pagespeed -- https://your-site --all    (every page in /sitemap.xml)
//
// PageSpeed Insights cannot reach localhost, so the site must be public (a Vercel URL works).
// Optional: set PAGESPEED_API_KEY (a free Google Cloud API key) to avoid the shared rate limit.
//   Windows (cmd):   set PAGESPEED_API_KEY=your-key&& npm run report:pagespeed -- https://your-site
//
// Writes reports/pagespeed/<date>/: one JSON per page and device, and summary.md.
// Exit code 1 if any page could not be tested.

import { mkdir, writeFile } from "node:fs/promises";

const args = process.argv.slice(2);
const all = args.includes("--all");
const base = (args.find((a) => !a.startsWith("--")) ?? "").replace(/\/$/, "");
const apiKey = process.env.PAGESPEED_API_KEY ?? "";
const endpoint =
  process.env.PAGESPEED_API_ENDPOINT ??
  "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const categories = ["performance", "accessibility", "best-practices", "seo"];
const strategies = ["mobile", "desktop"];
const keyPages = [
  "/",
  "/about",
  "/services",
  "/services/taxation",
  "/services/taxation/vat",
  "/contact",
];

const out = (line) => process.stdout.write(line + "\n");

if (!/^https?:\/\//.test(base) || /^https?:\/\/(localhost|127\.|\[::1\])/.test(base)) {
  out("Usage: npm run report:pagespeed -- https://your-public-site [--all]");
  out("PageSpeed Insights cannot test localhost. Use a deployed address.");
  process.exit(1);
}
if (!apiKey) {
  out("Note: no PAGESPEED_API_KEY set. This works, but Google may rate-limit you (HTTP 429).");
}

let paths = keyPages;
if (all) {
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (paths.length === 0) {
    out("No URLs found in " + base + "/sitemap.xml");
    process.exit(1);
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runPsi(pageUrl, strategy) {
  const params = new URLSearchParams({ url: pageUrl, strategy });
  for (const c of categories) params.append("category", c);
  if (apiKey) params.set("key", apiKey);

  let lastError = "";
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(`${endpoint}?${params}`, { signal: AbortSignal.timeout(120_000) });
      if (res.ok) return await res.json();
      lastError = `HTTP ${res.status}`;
      if (res.status !== 429 && res.status < 500) {
        const body = await res.json().catch(() => null);
        if (body?.error?.message) lastError += `: ${body.error.message}`;
        break;
      }
    } catch (e) {
      lastError = e?.name === "TimeoutError" ? "timed out" : String(e?.message ?? e);
    }
    await sleep(attempt * 4000);
  }
  throw new Error(lastError);
}

const score = (lh, id) => Math.round((lh.categories?.[id]?.score ?? 0) * 100);
const metric = (lh, id) => lh.audits?.[id]?.displayValue ?? "n/a";

// Real-user numbers from the Chrome UX Report. Only exists once the page has enough visits.
function fieldData(data) {
  const exp = data.loadingExperience;
  const m = exp?.metrics;
  if (!m) return "none yet";
  const parts = [];
  const lcp = m.LARGEST_CONTENTFUL_PAINT_MS?.percentile;
  const inp = m.INTERACTION_TO_NEXT_PAINT?.percentile;
  const cls = m.CUMULATIVE_LAYOUT_SHIFT_SCORE?.percentile;
  if (lcp != null) parts.push(`LCP ${(lcp / 1000).toFixed(1)} s`);
  if (inp != null) parts.push(`INP ${inp} ms`);
  if (cls != null) parts.push(`CLS ${(cls / 100).toFixed(2)}`);
  const verdict = exp.overall_category ? `${exp.overall_category}: ` : "";
  return `${verdict}${parts.join(", ")}${exp.origin_fallback ? " (whole site)" : ""}`;
}

const date = new Date().toISOString().slice(0, 10);
const dir = `reports/pagespeed/${date}`;
await mkdir(dir, { recursive: true });

const rows = { mobile: [], desktop: [] };
let failures = 0;
let lighthouseVersion = "";

for (const path of paths) {
  for (const strategy of strategies) {
    const pageUrl = base + path;
    try {
      const data = await runPsi(pageUrl, strategy);
      const lh = data.lighthouseResult;
      lighthouseVersion = lh.lighthouseVersion ?? lighthouseVersion;
      const slug = path === "/" ? "home" : path.replace(/^\//, "").replace(/\//g, "-");
      await writeFile(`${dir}/${slug}-${strategy}.json`, JSON.stringify(data, null, 2));

      const blocked = lh.audits?.["is-crawlable"]?.score === 0;
      const seo = `${score(lh, "seo")}${blocked ? " (noindex)" : ""}`;
      rows[strategy].push(
        `| \`${path}\` | ${score(lh, "performance")} | ${score(lh, "accessibility")} | ${score(lh, "best-practices")} | ${seo} | ${metric(lh, "largest-contentful-paint")} | ${metric(lh, "total-blocking-time")} | ${metric(lh, "cumulative-layout-shift")} | ${fieldData(data)} | [open](https://pagespeed.web.dev/analysis?url=${encodeURIComponent(pageUrl)}&form_factor=${strategy}) |`,
      );
      out(`OK    ${strategy.padEnd(7)} ${path}  (performance ${score(lh, "performance")})`);
    } catch (e) {
      failures++;
      rows[strategy].push(`| \`${path}\` | failed: ${e.message} | | | | | | | | |`);
      out(`FAIL  ${strategy.padEnd(7)} ${path}  (${e.message})`);
    }
    await sleep(500);
  }
}

const header =
  "| Page | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS | Real users (field data) | Full report |\n" +
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |";
const md = [
  "# PageSpeed Insights report",
  "",
  `- **Site:** ${base}`,
  `- **Tested:** ${new Date().toISOString()}`,
  lighthouseVersion ? `- **Lighthouse:** ${lighthouseVersion}` : "",
  "",
  'Scores are out of 100. "(noindex)" means the page tells search engines not to index it, which is expected while the site is a demo. "Real users" comes from Google\'s Chrome UX Report and shows "none yet" until the site has enough visitors.',
  "",
  "## Mobile",
  "",
  header,
  ...rows.mobile,
  "",
  "## Desktop",
  "",
  header,
  ...rows.desktop,
  "",
].join("\n");
await writeFile(`${dir}/summary.md`, md);

out(`\nReport written to ${dir}/summary.md`);
if (failures > 0) {
  out(`${failures} test(s) failed.`);
  process.exit(1);
}
