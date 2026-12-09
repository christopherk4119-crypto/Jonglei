/**
 * Fails the build if the generated output would point Google at the wrong host.
 * Runs automatically after `next build` (see package.json).
 *
 * Errors:   localhost · .vercel.app · bortown.ca (outside redirect rules) ·
 *           missing / relative / off-host canonical · sitemap or robots on the wrong host
 * Warnings: titles over 60 chars, descriptions outside 120–155 chars
 */
import fs from "node:fs";
import path from "node:path";
import { site } from "../lib/site";
import { routes } from "../lib/routes";

const OUT = path.join(process.cwd(), ".next", "server", "app");
const errors: string[] = [];
const warnings: string[] = [];

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const files = walk(OUT).filter((f) => /\.(html|body|rsc|meta)$/.test(f));
if (!files.length) {
  console.error("check-domain: no build output found in .next/server/app — run next build first.");
  process.exit(1);
}

const banned: [RegExp, string][] = [
  [/localhost/i, "localhost"],
  [/\.vercel\.app/i, ".vercel.app"],
  [/bortown\.ca/i, "bortown.ca"],
];

for (const f of files) {
  const rel = path.relative(OUT, f);
  const text = fs.readFileSync(f, "utf8");
  for (const [re, label] of banned) if (re.test(text)) errors.push(`${rel}: contains "${label}"`);
}

// Canonical + title + description on every indexable page
const pages = walk(OUT).filter((f) => f.endsWith(".html") && !/_not-found|404|500/.test(f));
for (const f of pages) {
  const rel = path.relative(OUT, f);
  const html = fs.readFileSync(f, "utf8");
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canon) errors.push(`${rel}: missing canonical`);
  else if (canon !== site.domain && !canon.startsWith(`${site.domain}/`)) errors.push(`${rel}: canonical not absolute on ${site.domain} → ${canon}`);
  const og = [...html.matchAll(/property="og:image" content="([^"]+)"/g)].map((m) => m[1]);
  if (!og.length) errors.push(`${rel}: missing og:image`);
  for (const o of og) if (!o.startsWith(`${site.domain}/`)) errors.push(`${rel}: og:image off-host → ${o}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.replace(/&amp;/g, "&") ?? "";
  if (title.length > 60) warnings.push(`${rel}: title ${title.length} chars → ${title}`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.replace(/&amp;/g, "&").replace(/&#x27;/g, "'") ?? "";
  if (desc.length < 120 || desc.length > 155) warnings.push(`${rel}: description ${desc.length} chars`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) errors.push(`${rel}: expected exactly one <h1>`);
}

// Every route in the route list must have been built
const built = new Set(pages.map((f) => "/" + path.relative(OUT, f).replace(/\.html$/, "").replace(/^index$/, "")));
for (const r of routes()) if (!built.has(r.path)) errors.push(`route ${r.path} is in the sitemap but wasn't prerendered`);

// robots + sitemap host
const robots = path.join(OUT, "robots.txt.body");
if (fs.existsSync(robots)) {
  const t = fs.readFileSync(robots, "utf8");
  const lines = t.split("\n").filter((l) => /^sitemap:/i.test(l));
  if (lines.length !== 1 || !lines[0].includes(`${site.domain}/sitemap.xml`)) errors.push("robots.txt: needs exactly one Sitemap line on the canonical host");
  if (/^host:/im.test(t)) errors.push("robots.txt: remove the Host: line");
  if (/^disallow:\s*\S/im.test(t)) errors.push("robots.txt: unexpected Disallow");
}
const sitemap = path.join(OUT, "sitemap.xml.body");
if (fs.existsSync(sitemap)) {
  const locs = [...fs.readFileSync(sitemap, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const l of locs) if (!l.startsWith(`${site.domain}/`)) errors.push(`sitemap.xml: off-host URL ${l}`);
}

for (const w of warnings) console.warn(`⚠  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✗  ${e}`);
  console.error(`\ncheck-domain: ${errors.length} problem(s). Fix before deploying.`);
  process.exit(1);
}
console.log(`✓ check-domain: ${pages.length} pages, canonicals on ${site.domain}, no stray hosts.`);
