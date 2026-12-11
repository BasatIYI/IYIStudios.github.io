// JSON-LD builders (schema.org). Pure functions: no React, safe for SSR/prerender.
// All facts come from marketing-facts.json and src/config/gokboru.ts; nothing is invented
// (no ratings, review counts, prices, awards or download numbers).
import { GOKBORU, GOKBORU_MEDIA, STEAM_LANGUAGES, steamStoreUrl } from "../config/gokboru";
import { PAGE_META, SITE_URL, absoluteUrl } from "../seo";
import { faqItems } from "./gokboru";

type Lang = "en" | "tr";

const STUDIO_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const GAME_ID = `${SITE_URL}/gokboru#videogame`;

const SOCIAL_PROFILES = [
  "https://store.steampowered.com/app/4886790/Gokboru/",
  "https://discord.gg/wbyRSjavpX",
  "https://www.youtube.com/@iyigames6606",
  "https://x.com/IYIStudios",
  "https://www.instagram.com/iyistudios",
  "https://www.facebook.com/iyigamesmete",
];

/** Safe to embed inside <script type="application/ld+json">. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

const organization = (lang: Lang) => ({
  "@type": "Organization",
  "@id": STUDIO_ID,
  name: "IYI Studios",
  alternateName: "IYI Games",
  url: SITE_URL,
  logo: `${SITE_URL}/media/branding/companylogo.png`,
  description:
    lang === "tr"
      ? "IYI Studios, Gökbörü'yü, mobil oyunları ve uygulamaları geliştiren bağımsız bir oyun stüdyosudur."
      : "IYI Studios is an independent game studio that makes Gökbörü, mobile games and apps.",
  sameAs: SOCIAL_PROFILES,
});

/** Organization + WebSite graph for the home page. */
export function organizationJsonLd(lang: Lang = "en") {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      organization(lang),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "IYI Studios",
        inLanguage: ["en", "tr"],
        publisher: { "@id": STUDIO_ID },
      },
    ],
  });
}

function gameNode(lang: Lang) {
  const meta = lang === "tr" ? PAGE_META.gokboruTr : PAGE_META.gokboru;
  const store = steamStoreUrl();
  const demoUrl = GOKBORU.demoStoreUrl;
  const node: Record<string, unknown> = {
    "@type": "VideoGame",
    "@id": GAME_ID,
    name: "Gökbörü",
    url: absoluteUrl(meta.path),
    description: meta.description,
    image: absoluteUrl(GOKBORU_MEDIA.keyArt),
    genre: ["Action", "Roguelite", "Arcade", "Indie"],
    keywords:
      "3D arcade action roguelite, territory capture, Turkic mythology, Turkish mythology, Steam demo, Gökbörü",
    gamePlatform: "PC",
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "Game",
    inLanguage: STEAM_LANGUAGES.map((l) => l.code),
    author: { "@id": STUDIO_ID },
    publisher: { "@id": STUDIO_ID },
    sameAs: [store, demoUrl].filter(Boolean),
  };
  if (GOKBORU.trailerYoutubeId) {
    node.trailer = {
      "@type": "VideoObject",
      name: "Gökbörü trailer",
      description: meta.description,
      thumbnailUrl: absoluteUrl(GOKBORU_MEDIA.trailerPoster),
      embedUrl: `https://www.youtube-nocookie.com/embed/${GOKBORU.trailerYoutubeId}`,
      uploadDate: "2026-10-30",
    };
  }
  return node;
}

/** Breadcrumb trail: Home > (Gökbörü) > page. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage from the same copy that is rendered on screen (must match visible text). */
export function faqJsonLd(lang: Lang) {
  return {
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqItems[lang].map((q) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: { "@type": "Answer", text: q.a },
    })),
  };
}

/** Gökbörü page graph: VideoGame + studio + breadcrumbs. Add FAQ only if the FAQ is rendered. */
export function gokboruJsonLd(lang: Lang = "en", opts: { faq?: boolean } = {}) {
  const home = lang === "tr" ? { name: "IYI Studios", path: "/tr" } : { name: "IYI Studios", path: "/" };
  const page = { name: "Gökbörü", path: lang === "tr" ? PAGE_META.gokboruTr.path : PAGE_META.gokboru.path };
  const graph: unknown[] = [
    gameNode(lang),
    organization(lang),
    breadcrumbJsonLd([home, page]),
  ];
  if (opts.faq) graph.push(faqJsonLd(lang));
  return serializeJsonLd({ "@context": "https://schema.org", "@graph": graph });
}

/** Breadcrumbs for secondary pages (games, links, creators, press, devlog). */
export function pageBreadcrumbJsonLd(lang: Lang, pageName: string, pagePath: string) {
  const home = lang === "tr" ? { name: "IYI Studios", path: "/tr" } : { name: "IYI Studios", path: "/" };
  return serializeJsonLd({
    "@context": "https://schema.org",
    ...breadcrumbJsonLd([home, { name: pageName, path: pagePath }]),
  });
}
