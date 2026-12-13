import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { demoLink, GOKBORU, GOKBORU_MEDIA, IS_DEMO_LIVE, steamStoreUrl, steamWidgetUrl } from "../config/gokboru";
import { gokboruCopy, gokboruCopyTr } from "../data/gokboru";
import { PAGE_META, SITE_URL, absoluteUrl, usePageMeta } from "../seo";
import WishlistButton from "../components/WishlistButton";
import LoopVideo from "../components/LoopVideo";
import TrailerFacade from "../components/TrailerFacade";
import Gallery from "../components/Gallery";
import SteamWidget from "../components/SteamWidget";
import { highPriority } from "../utils";
import { responsive } from "../images";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h2 id={`${id}-title`} className="mb-6 text-2xl font-bold tracking-tight text-white md:mb-8 md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function OptionalLink({ href, label, pending }: { href: string | null; label: string; pending: string }) {
  if (!href) {
    return (
      <span className="inline-flex min-h-[44px] cursor-not-allowed items-center rounded-full border border-gray-700 px-6 py-3 text-sm font-bold text-gray-400">
        {pending}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-secondary"
    >
      {label}
    </a>
  );
}

function jsonLd(isTr: boolean) {
  const copy = isTr ? gokboruCopyTr : gokboruCopy;
  const store = steamStoreUrl();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: copy.name,
    description: copy.tagline,
    url: absoluteUrl(isTr ? PAGE_META.gokboruTr.path : PAGE_META.gokboru.path),
    image: absoluteUrl(GOKBORU_MEDIA.keyArt),
    gamePlatform: "PC",
    operatingSystem: "Windows",
    genre: ["Action", "Roguelite", "Arcade", "Top-Down", "Mythology", "Indie"],
    applicationCategory: "Game",
    author: { "@type": "Organization", name: "IYI Studios", url: SITE_URL },
    publisher: { "@type": "Organization", name: "IYI Studios", url: SITE_URL },
  };
  if (store) data.sameAs = [store];
  if (GOKBORU.trailerYoutubeId) {
    data.trailer = {
      "@type": "VideoObject",
      name: `${copy.name} trailer`,
      description: copy.tagline,
      thumbnailUrl: absoluteUrl(GOKBORU_MEDIA.trailerPoster),
      embedUrl: `https://www.youtube-nocookie.com/embed/${GOKBORU.trailerYoutubeId}`,
      uploadDate: "2026-10-30",
    };
  }
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Gokboru({ lang = "en" }: { lang?: "en" | "tr" }) {
  const isTr = lang === "tr";
  usePageMeta(isTr ? PAGE_META.gokboruTr : PAGE_META.gokboru);
  const copy = isTr ? gokboruCopyTr : gokboruCopy;
  const demoHref = demoLink(isTr ? "demo_bar_tr" : "demo_bar");

  return (
    <div className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(isTr) }} />

      {/* Header: key art, logo, wishlist */}
      <section className="relative flex min-h-[70svh] md:min-h-[max(78svh,46vw)] items-end justify-center overflow-hidden">
        <img
          {...responsive(GOKBORU_MEDIA.keyArt, "100vw")}
          alt=""
          width={1920}
          height={1080}
          {...highPriority}
          className="absolute inset-0 h-full w-full object-cover object-top opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-iyiblack via-iyiblack/40 to-transparent" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-14 pt-36 text-center md:pb-16 md:pt-48">
          <h1 className="mb-6 w-full">
            <span className="sr-only">Gökbörü</span>
            <img
              {...responsive(GOKBORU_MEDIA.logo, "(min-width: 768px) 512px, 85vw")}
              alt="Gökbörü"
              width={1280}
              height={487}
              className="mx-auto h-auto w-full max-w-md md:max-w-lg drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)]"
            />
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-gray-200 md:text-xl leading-relaxed">{copy.tagline}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <WishlistButton
              campaign={isTr ? "gokboru_page_tr" : "gokboru_page"}
              size="lg"
              label={isTr ? "Steam'de İstek Listesine Ekle" : "Wishlist on Steam"}
            />
            {IS_DEMO_LIVE && demoHref && (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/20 motion-safe:hover:scale-105"
              >
                {isTr ? "Ücretsiz Demoyu Oyna" : "Play Free Demo"}
              </a>
            )}
          </div>
          <div className="mt-4 text-sm font-medium text-gray-300">
            <span>
              {IS_DEMO_LIVE
                ? isTr
                  ? `${GOKBORU.demoStatusTr} · ${GOKBORU.releaseWindowTr}`
                  : `${GOKBORU.demoStatusEn} · ${GOKBORU.releaseWindow}`
                : isTr
                  ? `Ücretsiz demo: çok yakında · ${GOKBORU.releaseWindowTr}`
                  : `Free demo: coming soon · ${GOKBORU.releaseWindow}`}
            </span>
          </div>
        </div>
      </section>

      <Section id="trailer" title={isTr ? "Fragman" : "Trailer"}>
        <TrailerFacade
          posterSrc={GOKBORU_MEDIA.trailerPoster}
          title={isTr ? "Gökbörü Fragmanı" : "Gökbörü Trailer"}
        />
      </Section>

      <Section id="features" title={isTr ? "Özellikler" : "Features"}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {copy.features.map((f) => (
            <li
              key={f.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-800 bg-gray-900/90 transition-all duration-300 hover:border-purple-500/50 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)]"
            >
              {"placeholder" in f && f.placeholder ? (
                <div className="bg-black aspect-video w-full rounded-t-xl" aria-hidden="true" />
              ) : "video" in f && f.video ? (
                <div className="relative aspect-video w-full overflow-hidden bg-black/60">
                  <LoopVideo
                    src={f.video}
                    poster={"poster" in f ? f.poster : undefined}
                    label={f.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                </div>
              ) : "poster" in f && f.poster ? (
                <div className="relative aspect-video w-full overflow-hidden bg-black/60">
                  <img
                    src={f.poster}
                    alt={f.title}
                    width={1920}
                    height={1080}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  {f.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {f.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="world" title={copy.world.heading}>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-gray-300">
          {copy.world.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      {(GOKBORU.bossRevealYoutubeId || GOKBORU.visualUpdateYoutubeId) && (
        <div className="container mx-auto grid max-w-6xl gap-12 px-4 py-12 md:py-16 lg:grid-cols-2 lg:gap-8">
          {GOKBORU.bossRevealYoutubeId && (
            <section id="boss-reveal" aria-labelledby="boss-reveal-title">
              <h2 id="boss-reveal-title" className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
                {isTr ? "Boss Tanıtımı" : "Boss Reveal"}
              </h2>
              <p className="mb-6 leading-relaxed text-gray-300">
                {isTr
                  ? "Her diyar Türk mitolojisinden efsanevi bir figürle yüzleşmeyle son bulur: Tepegöz, Alkarısı, Karabasan, Abra & Yutpa, Kara Şaman, Temir Han ve Erlik Han."
                  : "Every realm culminates in a showdown against a legendary figure from Turkic mythology—Tepegöz, Alkarısı, Karabasan, Abra & Yutpa, Kara Şaman, Temir Han and Erlik Han."}
              </p>
              <TrailerFacade
                videoId={GOKBORU.bossRevealYoutubeId}
                posterSrc={GOKBORU_MEDIA.bossRevealPoster}
                title={isTr ? "Gökbörü — Boss Tanıtımı" : "Gökbörü — Boss Reveal"}
              />
            </section>
          )}

          {GOKBORU.visualUpdateYoutubeId && (
            <section id="visual-update" aria-labelledby="visual-update-title">
              <h2 id="visual-update-title" className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
                {isTr ? "Görsel Güncelleme & Oynanabilir Kut'lar" : "Visual Update & Playable Boons"}
              </h2>
              <p className="mb-6 leading-relaxed text-gray-300">
                {isTr
                  ? "Yenilenen görsel atmosferi, ilahi Kut sistemini, Deflect ve Dash mekaniklerini ve taktiksel arena güçlendirmelerini izleyin."
                  : "See the overhauled visual atmosphere, divine Boons (Kut System), Deflect and Dash mechanics, and tactical arena power-ups in action."}
              </p>
              <TrailerFacade
                videoId={GOKBORU.visualUpdateYoutubeId}
                posterSrc={GOKBORU_MEDIA.visualUpdatePoster}
                title={isTr ? "Gökbörü — Görsel Güncelleme Fragmanı" : "Gökbörü — Visual Update Trailer"}
              />
            </section>
          )}
        </div>
      )}

      <Section id="screenshots" title={isTr ? "Ekran Görüntüleri" : "Screenshots"}>
        <Gallery images={GOKBORU_MEDIA.screenshots} name={copy.name} />
      </Section>

      <Section
        id="steam"
        title={
          IS_DEMO_LIVE
            ? isTr
              ? "Steam'de İstek Listesine Ekle & Demoyu Oyna"
              : "Wishlist & Play Demo on Steam"
            : isTr
              ? "Steam'de İstek Listesine Ekle"
              : "Wishlist on Steam"
        }
      >
        <div className="max-w-2xl space-y-6">
          <SteamWidget />
          {!steamWidgetUrl() && (
            <WishlistButton
              campaign={isTr ? "gokboru_page_tr" : "gokboru_page"}
              label={isTr ? "Steam'de İstek Listesine Ekle" : "Wishlist on Steam"}
            />
          )}
        </div>
      </Section>

      <Section id="requirements" title={isTr ? "Sistem Gereksinimleri" : "System requirements"}>
        <div className="overflow-x-auto rounded-xl border border-gray-800">
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">Gökbörü system requirements</caption>
            <thead className="bg-gray-900 text-gray-200">
              <tr>
                <th scope="col" className="p-4 font-bold">
                  <span className="sr-only">Component</span>
                </th>
                {copy.systemRequirements.columns.map((c) => (
                  <th key={c} scope="col" className="p-4 font-bold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.systemRequirements.rows.map((row) => (
                <tr key={row.label} className="border-t border-gray-800">
                  <th scope="row" className="p-4 font-medium text-gray-200">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className="p-4 text-gray-300">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <div className="container mx-auto grid max-w-6xl gap-12 px-4 py-12 md:py-16 lg:grid-cols-2 lg:gap-8">
        <section id="community" aria-labelledby="community-title">
          <h2 id="community-title" className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {isTr ? "Topluluk & Kapalı Playtest" : "Community & Closed Playtest"}
          </h2>
          <p className="mb-6 max-w-xl leading-relaxed text-gray-300">
            {isTr
              ? "Geliştirme sürecini takip edin, teorilerinizi paylaşın ve Discord üzerinden davet usulü yürütülen kapalı playtest'lere katılın."
              : "Follow development, share your theories and join our invite-only closed playtests on Discord."}
          </p>
          <OptionalLink
            href={GOKBORU.discordUrl}
            label={isTr ? "Kapalı Playtest'e Katıl (Discord)" : "Join Closed Playtest (Discord)"}
            pending={isTr ? "Discord — yakında" : "Discord — coming soon"}
          />
        </section>

        <section id="press" aria-labelledby="press-title">
          <h2 id="press-title" className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {isTr ? "Basın & İçerik Üreticileri" : "Press & Creators"}
          </h2>
          <p className="mb-6 max-w-xl leading-relaxed text-gray-300">
            {isTr
              ? "Basın mensupları ve yayıncılar için logolar, ana görseller, ekran görüntüleri, bilgi föyü ve inceleme anahtarı talebi."
              : "Logos, key art, screenshots, fact sheet, and review key requests for press and content creators."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to={isTr ? "/tr/press" : "/press"} className="btn-secondary">
              {isTr ? "Basın Kiti Sayfası" : "Open Press Kit"}
            </Link>
            <Link to={isTr ? "/tr/creators" : "/creators"} className="btn-secondary">
              {isTr ? "İçerik Üreticisi Paketi" : "Creators Kit"}
            </Link>
            <OptionalLink
              href={GOKBORU.pressKitUrl}
              label={isTr ? "ZIP İndir" : "Download ZIP"}
              pending={isTr ? "Basın kiti — yakında" : "Press kit — coming soon"}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
