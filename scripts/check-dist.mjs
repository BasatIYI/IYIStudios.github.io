// Post-build audit of dist/: every prerendered page must carry its SEO head tags,
// every internal link/asset must resolve to a file, and the sitemap must match the pages.
// Mirrors GitHub Pages lookup: /x -> x, x.html, x/index.html.
//
//   node scripts/check-dist.mjs        (exit code 1 on any error)

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const SITE = "https://www.iyistudios.com";
const errors = [];
const warnings = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const rel = clean.replace(/^\//, "");
  const candidates = [rel, `${rel}.html`, join(rel, "index.html")];
  return candidates.some((c) => existsSync(join(DIST, c)) && statSync(join(DIST, c)).isFile());
}

const htmlFiles = [...walk(DIST)].filter((f) => f.endsWith(".html") && !f.includes(`${DIST}\\privacy-policies`) && !f.includes(`${DIST}/privacy-policies`));
const meta = (html, re) => html.match(re)?.[1];
let pages = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const name = file.replace(/\\/g, "/");
  const redirect = /<title>Moved<\/title>/.test(html);
  pages++;

  if (!redirect) {
    const noindex = /<meta name="robots" content="noindex"/.test(html);
    if (!meta(html, /<title>([^<]+)<\/title>/)) fail(name, "missing <title>");
    if (!meta(html, /<meta name="description" content="([^"]+)"/)) fail(name, "missing meta description");
    if ((html.match(/<title>/g) ?? []).length !== 1) fail(name, "duplicate <title>");
    if ((html.match(/<meta property="og:type"/g) ?? []).length > 1) fail(name, "duplicate og:type");
    if (!noindex) {
      const canonical = meta(html, /<link rel="canonical" href="([^"]+)"/);
      if (!canonical) fail(name, "missing canonical");
      else if (!canonical.startsWith(SITE)) fail(name, `canonical not on ${SITE}: ${canonical}`);
      if (!/<link rel="alternate" hreflang="x-default"/.test(html)) fail(name, "missing hreflang x-default");
      for (const tag of ["og:title", "og:description", "og:url", "og:image", "og:locale"]) {
        if (!html.includes(`<meta property="${tag}"`)) fail(name, `missing ${tag}`);
      }
      for (const tag of ["twitter:title", "twitter:description", "twitter:image", "twitter:card"]) {
        if (!html.includes(`<meta name="${tag}"`)) fail(name, `missing ${tag}`);
      }
      if (!/<h1[\s>]/.test(html)) warnings.push(`${name}: no <h1> in prerendered HTML`);
      if (!/<div id="root"><[a-z]/.test(html)) fail(name, "empty prerendered body");
    }
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x27;/g, "'"));
      } catch (e) {
        fail(name, `invalid JSON-LD: ${e.message}`);
      }
    }
  }

  // Internal references: href, src, poster, srcset, preload hints.
  const refs = new Set();
  for (const m of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) refs.add(m[1]);
  for (const m of html.matchAll(/\b(?:srcSet|srcset|imagesrcset)="([^"]+)"/g)) {
    for (const part of m[1].split(",")) refs.add(part.trim().split(/\s+/)[0]);
  }
  for (const ref of refs) {
    if (!ref || /^(https?:|mailto:|tel:|data:|#|javascript:)/.test(ref)) continue;
    const path = ref.startsWith(SITE) ? ref.slice(SITE.length) || "/" : ref;
    if (!path.startsWith("/")) continue;
    if (path === "/" || resolves(path)) continue;
    // The 404 page is rendered at /404, so its language switcher points at /tr/404 (owned by Design).
    if (name.endsWith("/404.html")) warnings.push(`${name}: unresolved reference ${ref}`);
    else fail(name, `broken internal reference ${ref}`);
  }
}

// Sitemap must list existing pages, with hreflang alternates, and no redirecting URLs.
const sitemap = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const path = loc.slice(SITE.length) || "/";
  if (!resolves(path)) fail("sitemap.xml", `${loc} does not resolve to a file`);
}
if (!sitemap.includes("hreflang=")) fail("sitemap.xml", "no hreflang alternates");
if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)) fail("sitemap.xml", "no valid lastmod");

for (const f of ["robots.txt", "llms.txt", "site.webmanifest", "404.html"]) {
  if (!existsSync(join(DIST, f))) fail(f, "missing from dist");
}
const robots = existsSync(join(DIST, "robots.txt")) ? readFileSync(join(DIST, "robots.txt"), "utf8") : "";
for (const bot of ["Googlebot", "Bingbot", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
  if (!robots.includes(`User-agent: ${bot}`)) fail("robots.txt", `${bot} not listed`);
}
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("robots.txt", "missing Sitemap line");

// Weight report.
let total = 0;
for (const f of walk(DIST)) total += statSync(f).size;
const big = [...walk(DIST)].map((f) => [f, statSync(f).size]).filter(([f, s]) => s > 5 * 1024 * 1024 && !f.endsWith(".mp4") && !f.endsWith(".zip"));
for (const [f, s] of big) warnings.push(`${f.replace(/\\/g, "/")}: ${(s / 1024 / 1024).toFixed(1)} MB image/asset`);

console.log(`checked ${pages} html pages, ${locs.length} sitemap URLs · dist ${(total / 1024 / 1024).toFixed(0)} MB`);
for (const w of warnings) console.log("warn  ", w);
for (const e of errors) console.log("ERROR ", e);
if (errors.length) {
  console.log(`\n${errors.length} error(s)`);
  process.exit(1);
}
console.log("dist check passed");
