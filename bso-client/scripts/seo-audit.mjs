// Quick SEO check for the running site. No dependencies (Node 18+).
//
//   1. Start the site in "live" mode (so it is allowed to be indexed):
//        Windows (cmd):   set ALLOW_INDEXING=true&& set NEXT_PUBLIC_SITE_URL=https://www.example.com&& npm run build&& npm start
//   2. In a second terminal:
//        npm run seo:audit                       (checks http://localhost:3000)
//        npm run seo:audit -- https://your-site  (checks a deployed site)
//
// It reads /sitemap.xml and checks every page in it. Exit code 1 if anything fails.

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const results = [];
const out = (line) => process.stdout.write(line + "\n");
const check = (name, ok, detail = "") => results.push({ name, ok, detail });

async function get(path, init = {}) {
  const res = await fetch(base + path, { redirect: "manual", ...init });
  return { res, text: res.status === 200 ? await res.text() : "" };
}
const attr = (html, re) => html.match(re)?.[1] ?? "";
const tag = (html, name, key = "name") =>
  attr(html, new RegExp(`<meta[^>]+${key}="${name}"[^>]+content="([^"]*)"`, "i")) ||
  attr(html, new RegExp(`<meta[^>]+content="([^"]*)"[^>]+${key}="${name}"`, "i"));

const sm = await fetch(base + "/sitemap.xml");
const xml = await sm.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check("sitemap.xml loads and lists pages", sm.ok && urls.length > 0, `${urls.length} URLs`);

const robots = await (await fetch(base + "/robots.txt")).text();
const live = !/Disallow:\s*\/\s*$/m.test(robots);
check("robots.txt allows crawling (live mode)", live, live ? "" : "site is in demo mode (noindex)");
check("robots.txt lists the sitemap", /Sitemap:/i.test(robots));

const titles = new Map();
const descs = new Map();
let withOgImage = 0;
for (const url of urls) {
  const path = new URL(url).pathname;
  const { res, text: html } = await get(path);
  const where = path || "/";
  check(`${where} returns 200`, res.status === 200, String(res.status));
  if (res.status !== 200) continue;
  const title = attr(html, /<title>([^<]*)<\/title>/i);
  const desc = tag(html, "description");
  const canonical = attr(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i);
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  check(`${where} title 15-60 chars`, title.length >= 15 && title.length <= 60, `${title.length}`);
  check(
    `${where} description 70-160 chars`,
    desc.length >= 70 && desc.length <= 160,
    `${desc.length}`,
  );
  check(`${where} has a canonical`, Boolean(canonical));
  check(`${where} exactly one h1`, h1s === 1, `${h1s}`);
  check(`${where} is indexable`, !/noindex/i.test(tag(html, "robots")));
  const ogImage = tag(html, "og:image", "property");
  const twImage = tag(html, "twitter:image");
  if (ogImage && twImage) withOgImage++;
  check(`${where} has og:image and twitter:image`, Boolean(ogImage && twImage));
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  let ldOk = lds.length > 0;
  for (const m of lds) {
    try {
      JSON.parse(m[1]);
    } catch {
      ldOk = false;
    }
  }
  check(`${where} has valid JSON-LD`, ldOk, `${lds.length} blocks`);
  titles.set(title, (titles.get(title) ?? 0) + 1);
  descs.set(desc, (descs.get(desc) ?? 0) + 1);
}
check(
  "all titles are unique",
  [...titles.values()].every((n) => n === 1),
);
check(
  "all descriptions are unique",
  [...descs.values()].every((n) => n === 1),
);

const nf = await get("/this-page-does-not-exist");
check("unknown URL returns 404", nf.res.status === 404, String(nf.res.status));
// With Cache Components these pages are streamed, so Next.js answers 200 and adds a noindex tag
// instead of a 404. Either way the URL stays out of Google, so both are accepted.
for (const path of ["/services/taxation/not-a-real-service", "/services/not-a-real-category"]) {
  const r = await get(path);
  const hidden = r.res.status === 404 || /noindex/i.test(tag(r.text, "robots"));
  check(`unknown URL ${path} is a 404 or noindex`, hidden, String(r.res.status));
}
for (const [from, to] of [
  ["/about-us/", "/about"],
  ["/taxation/taxation-vat/", "/services/taxation/vat"],
  ["/cloud-accounting/", "/services/business-advisory/cloud-accounting"],
]) {
  const r = await get(from);
  const loc = r.res.headers.get("location") ?? "";
  check(
    `old URL ${from} redirects once to ${to}`,
    r.res.status === 308 && new URL(loc, base).pathname === to,
    `${r.res.status} ${loc}`,
  );
}

const failed = results.filter((r) => !r.ok);
for (const r of failed) out(`FAIL  ${r.name}${r.detail ? "  (" + r.detail + ")" : ""}`);
out(
  `\n${results.length - failed.length} of ${results.length} checks passed, ${withOgImage}/${urls.length} pages have share images.`,
);
process.exit(failed.length ? 1 : 0);
