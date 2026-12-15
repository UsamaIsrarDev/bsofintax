// Turns the Lighthouse CI output into one readable table: reports/lighthouse/summary.md
// Run after `npm run report:lighthouse` (it is chained there). No dependencies (Node 18+).

import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.join("reports", "lighthouse");
const out = (line) => process.stdout.write(line + "\n");

let devices = [];
try {
  devices = (await readdir(root, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
} catch {
  out("No reports found. Run npm run report:lighthouse first.");
  process.exit(1);
}

const pct = (n) => Math.round((n ?? 0) * 100);
const sections = [];

for (const device of devices) {
  let manifest;
  try {
    manifest = JSON.parse(await readFile(path.join(root, device, "manifest.json"), "utf8"));
  } catch {
    continue;
  }
  const rows = manifest
    .filter((run) => run.isRepresentativeRun)
    .map((run) => {
      const page = new URL(run.url).pathname;
      const s = run.summary ?? {};
      const file = path.basename(run.htmlPath ?? "");
      return `| \`${page}\` | ${pct(s.performance)} | ${pct(s.accessibility)} | ${pct(s["best-practices"])} | ${pct(s.seo)} | [open](./${device}/${file}) |`;
    });
  if (rows.length === 0) continue;
  sections.push(
    `## ${device[0].toUpperCase()}${device.slice(1)}\n\n` +
      "| Page | Performance | Accessibility | Best Practices | SEO | Full report |\n" +
      "| --- | --- | --- | --- | --- | --- |\n" +
      rows.join("\n"),
  );
}

if (sections.length === 0) {
  out("No Lighthouse results found in " + root);
  process.exit(1);
}

const md = [
  "# Lighthouse report",
  "",
  `Generated ${new Date().toISOString()} on a local production build in live mode. Each page was tested several times and the median run is shown. Scores are out of 100.`,
  "",
  sections.join("\n\n"),
  "",
].join("\n");
await writeFile(path.join(root, "summary.md"), md);
out("Summary written to " + path.join(root, "summary.md"));
