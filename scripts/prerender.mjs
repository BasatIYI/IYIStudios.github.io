// Turns the SPA build into static HTML per route so that content and
// per-page meta tags are visible to crawlers and link-preview bots.
// Runs after `vite build` (client, dist/) and `vite build --ssr` (dist-ssr/).
// Also writes legacy redirect pages, sitemap.xml and robots.txt.

import { execSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { llmsTxt, robotsTxt, webManifest } from "./site-files.mjs";

const DIST = "dist";
const { render, PRERENDER_ROUTES, LEGACY_REDIRECTS, SITE_URL, absoluteUrl } = await import(
  pathToFileURL(join("dist-ssr", "entry-server.js")).href
);

const template = readFileSync(join(DIST, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html is missing the <!--app-head--> / <!--app-html--> markers");
}

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// GitHub Pages answers /tr with a 301 to /tr/ (it is served from tr/index.html), so the
// public URL of such routes is the trailing-slash one. Use it for canonical, hreflang,
// og:url and the sitemap so crawlers never see a redirecting URL.
const DIRECTORY_URLS = new Set(
  PRERENDER_ROUTES.filter((r) => r.file.endsWith("/index.html") && r.url !== "/").map((r) => r.url),
);
const publicPath = (path) => (DIRECTORY_URLS.has(path) ? `${path}/` : path);
const publicUrl = (path) => absoluteUrl(publicPath(path));

// Real pixel size of the social image, so og:image:width/height are never wrong.
const imageSizes = new Map();
async function imageSize(path) {
  if (!imageSizes.has(path)) {
    const { width, height } = await sharp(join(DIST, path)).metadata();
    imageSizes.set(path, { width, height });
  }
  return imageSizes.get(path);
}

const LOCALES = { en: "en_US", tr: "tr_TR" };

function headTags(meta, size, preload) {
  const url = publicUrl(meta.path);
  const image = absoluteUrl(meta.image);
  const otherLocales = (meta.alternates ?? [])
    .filter((alt) => LOCALES[alt.lang] && alt.lang !== meta.lang)
    .map((alt) => LOCALES[alt.lang]);
  const tags = [
    `<title>${attr(meta.title)}</title>`,
    `<meta name="description" content="${attr(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    ...(meta.noindex ? [] : [`<link rel="canonical" href="${url}" />`]),
    ...(meta.alternates ?? []).map(
      (alt) => `<link rel="alternate" hreflang="${alt.lang}" href="${publicUrl(alt.path)}" />`,
    ),
    ...(preload ? [preload] : []),
    `<meta property="og:type" content="website" />`,
    ...(LOCALES[meta.lang] ? [`<meta property="og:locale" content="${LOCALES[meta.lang]}" />`] : []),
    ...otherLocales.map((l) => `<meta property="og:locale:alternate" content="${l}" />`),
    `<meta property="og:title" content="${attr(meta.title)}" />`,
    `<meta property="og:description" content="${attr(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${size.width}" />`,
    `<meta property="og:image:height" content="${size.height}" />`,
    `<meta property="og:image:alt" content="${attr(meta.title)}" />`,
    ...(meta.video
      ? [
          `<meta property="og:video" content="${absoluteUrl(meta.video)}" />`,
          `<meta property="og:video:type" content="video/mp4" />`,
          `<meta property="og:video:width" content="1920" />`,
          `<meta property="og:video:height" content="1080" />`,
        ]
      : []),
    `<meta name="twitter:title" content="${attr(meta.title)}" />`,
    `<meta name="twitter:description" content="${attr(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${attr(meta.title)}" />`,
  ];
  return tags.join("\n  ");
}

function write(file, html) {
  const path = join(DIST, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
  console.log("prerendered", path);
}

// Preload the first high-priority <img> (the LCP candidate) of a rendered page.
function lcpPreload(body) {
  const img = body.match(/<img\b[^>]*\bfetchpriority="high"[^>]*>/);
  if (!img) return null;
  const get = (name) => img[0].match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
  const src = get("src");
  if (!src) return null;
  const srcset = get("srcSet") ?? get("srcset");
  const sizes = get("sizes");
  return [
    `<link rel="preload" as="image" href="${src}"`,
    srcset ? ` imagesrcset="${srcset}"` : "",
    sizes ? ` imagesizes="${sizes}"` : "",
    ` fetchpriority="high" />`,
  ].join("");
}

for (const { url, file, meta } of PRERENDER_ROUTES) {
  const body = render(url);
  const size = await imageSize(meta.image);
  let html = template
    .replace("<!--app-head-->", headTags(meta, size, meta.noindex ? null : lcpPreload(body)))
    .replace("<!--app-html-->", body);
  if (meta.lang) {
    html = html.replace('<html lang="en">', `<html lang="${meta.lang}">`);
  }
  write(file, html);
}

for (const { from, to } of LEGACY_REDIRECTS) {
  const target = absoluteUrl(to);
  write(
    from,
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Moved</title>
  <link rel="canonical" href="${target}" />
  <meta name="robots" content="noindex" />
  <meta http-equiv="refresh" content="0; url=${to}" />
  <script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
</head>
<body><p>This page has moved to <a href="${to}">${target}</a>.</p></body>
</html>
`,
  );
}

// lastmod = date of the commit being deployed (the whole site is rebuilt from it).
// Falls back to the build date when git is unavailable.
let lastmod = new Date().toISOString().slice(0, 10);
try {
  lastmod = execSync("git log -1 --format=%cs", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || lastmod;
} catch {
  /* keep build date */
}

const indexable = PRERENDER_ROUTES.filter((r) => !r.meta.noindex);
const sitemapEntry = (r) => {
  const links = (r.meta.alternates ?? [])
    .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${publicUrl(alt.path)}" />`)
    .join("\n");
  return `  <url>\n    <loc>${publicUrl(r.meta.path)}</loc>\n    <lastmod>${lastmod}</lastmod>${links ? "\n" + links : ""}\n  </url>`;
};
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexable.map(sitemapEntry).join("\n")}
  <url>\n    <loc>${SITE_URL}/privacy-policies/</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>
</urlset>
`,
);

const facts = JSON.parse(readFileSync("marketing-facts.json", "utf8"));
writeFileSync(join(DIST, "robots.txt"), robotsTxt(SITE_URL));
writeFileSync(join(DIST, "llms.txt"), llmsTxt({ siteUrl: SITE_URL, facts, routes: indexable, publicUrl }));
writeFileSync(join(DIST, "site.webmanifest"), webManifest());
console.log("wrote dist/sitemap.xml, robots.txt, llms.txt, site.webmanifest");

rmSync("dist-ssr", { recursive: true, force: true });
