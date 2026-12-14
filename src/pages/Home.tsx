import { useState } from "react";
import { Link } from "react-router-dom";
import { AppleIcon, EpicGamesIcon, GamepadIcon, GooglePlayIcon, SteamIcon } from "../components/icons";
import WishlistButton from "../components/WishlistButton";
import TrailerFacade from "../components/TrailerFacade";
import Modal from "../components/Modal";
import { demoLink, GOKBORU, GOKBORU_MEDIA, IS_DEMO_LIVE } from "../config/gokboru";
import { gokboruCopy, gokboruCopyTr } from "../data/gokboru";
import { PAGE_META, SITE_URL, usePageMeta } from "../seo";
import { highPriority } from "../utils";
import { SITE, STORE_ROW } from "../config/site";
import { responsive } from "../images";

const stores = [
  { name: "Google Play", Icon: GooglePlayIcon, size: "h-6", href: STORE_ROW.stores.googlePlay },
  { name: "App Store", Icon: AppleIcon, size: "h-7", href: STORE_ROW.stores.appStore },
  { name: "Steam", Icon: SteamIcon, size: "h-7", href: STORE_ROW.stores.steam },
  { name: "Epic Games", Icon: EpicGamesIcon, size: "h-7", href: STORE_ROW.stores.epic },
].filter((s): s is typeof s & { href: string } => s.href !== null);

function StoreRow() {
  // A single store logo is just a second wishlist button; show the row once there is a real choice.
  if (STORE_ROW.mode === "hidden" || stores.length < 2) return null;
  return (
    <nav aria-label="Find our games on" className="bg-iyiblack border-y border-gray-800/30 py-4 md:py-8">
      <ul className="container mx-auto px-2 md:px-4 flex flex-wrap justify-center items-center gap-6 sm:gap-12 md:gap-20">
        {stores.map(({ name, Icon, size, href }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener"
              className="flex flex-col items-center gap-3 rounded p-2 text-gray-300 hover:text-white transition-colors group"
            >
              <Icon className={`${size} w-auto`} />
              <span className="text-[11px] font-bold tracking-widest uppercase group-hover:text-blue-300 transition-colors">
                {name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function WatchTrailerButton({ isTr = false }: { isTr?: boolean }) {
  const [open, setOpen] = useState(false);

  if (!GOKBORU.trailerYoutubeId) {
    return (
      <Link
        to={isTr ? "/tr/gokboru" : "/gokboru"}
        className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-sm font-bold text-gray-200 underline decoration-gray-500 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
      >
        {isTr ? "Gökbörü'yü Keşfet" : "Explore Gökbörü"}
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-sm font-bold text-gray-200 underline decoration-gray-500 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
      >
        <svg className="h-4 w-4 text-purple-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
        {isTr ? "Fragmanı İzle" : "Watch Trailer"}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label={isTr ? "Gökbörü fragmanı" : "Gökbörü trailer"}>
        <div className="w-full max-w-5xl">
          <TrailerFacade
            autoLoad
            posterSrc={GOKBORU_MEDIA.trailerPoster}
            title={isTr ? "Gökbörü fragmanı" : "Gökbörü trailer"}
          />
        </div>
      </Modal>
    </>
  );
}

function organizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "IYI Studios",
    url: SITE_URL,
    logo: `${SITE_URL}/media/branding/companylogo.png`,
    description: "Independent game studio creating games with soul and atmosphere.",
    sameAs: [
      "https://store.steampowered.com/app/4886790/Gokboru/",
      "https://discord.gg/wbyRSjavpX",
      "https://www.youtube.com/@iyigames6606",
      "https://x.com/IYIStudios",
      "https://www.instagram.com/iyistudios",
      "https://www.facebook.com/iyigamesmete",
    ],
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Home({ lang = "en" }: { lang?: "en" | "tr" }) {
  const isTr = lang === "tr";
  usePageMeta(isTr ? PAGE_META.homeTr : PAGE_META.home);
  const copy = isTr ? gokboruCopyTr : gokboruCopy;
  const demoHref = demoLink(isTr ? "demo_bar_tr" : "demo_bar");

  return (
    <div className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd() }} />

      {/* Gökbörü hero */}
      <section className="relative flex min-h-[75svh] md:min-h-[max(78svh,46vw)] items-end justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            {...responsive(GOKBORU_MEDIA.keyArt, "100vw")}
            alt=""
            width={1920}
            height={1080}
            {...highPriority}
            className="h-full w-full object-cover object-top opacity-80"
          />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-iyiblack via-iyiblack/55 to-iyiblack/10" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-12 pt-36 text-center md:pb-16 md:pt-52">
          <h1 className="mb-5 w-full">
            <span className="sr-only">Gökbörü</span>
            <Link
              to={isTr ? "/tr/gokboru" : "/gokboru"}
              className="group mx-auto block w-full max-w-md rounded-lg md:max-w-xl"
            >
              <img
                {...responsive(GOKBORU_MEDIA.logo, "(min-width: 768px) 576px, 85vw")}
                alt="Gökbörü"
                width={1280}
                height={487}
                className="h-auto w-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)] transition duration-300 group-hover:brightness-125 group-focus-visible:brightness-125 motion-safe:group-hover:scale-[1.02]"
              />
            </Link>
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-gray-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] md:text-2xl leading-relaxed">
            {copy.tagline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <WishlistButton
              campaign={isTr ? "hero_tr" : "hero"}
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
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-gray-300 font-medium">
            <span>
              {IS_DEMO_LIVE
                ? isTr
                  ? `${GOKBORU.demoStatusTr} · ${GOKBORU.releaseWindowTr}`
                  : `${GOKBORU.demoStatusEn} · ${GOKBORU.releaseWindow}`
                : isTr
                  ? `Ücretsiz demo: çok yakında · ${GOKBORU.releaseWindowTr}`
                  : `Free demo: coming soon · ${GOKBORU.releaseWindow}`}
            </span>
            <span aria-hidden="true" className="text-gray-600">•</span>
            <WatchTrailerButton isTr={isTr} />
          </div>

        </div>
      </section>

      <StoreRow />

      <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 id="about-title" className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">
            {isTr ? "IYI Studios Hakkında" : "About IYI Studios"}
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-gray-300">
            {isTr ? (
              <>
                <p>
                  IYI Studios, Türkiye merkezli bağımsız bir oyun stüdyosudur. Galaxy Go, Color Sticks, Rolldrop ve Tetrigun
                  gibi hızlı oynanabilen mobil oyunlardan, ilk büyük PC oyunumuz olan Gökbörü'ye kadar ruhu ve atmosferi olan
                  yapımlar üretiyoruz.
                </p>
                <p>Ayrıca WIMC ve WIMB gibi kullanıcı gizliliğine tam saygılı bağımsız uygulamalar geliştiriyoruz.</p>
                <p>Mobil ve PC için sürükleyici dijital deneyimler geliştiriyoruz.</p>
              </>
            ) : (
              <>
                <p>
                  IYI Studios is an independent game studio from Türkiye. We make games with soul and atmosphere—from
                  pick-up-and-play mobile titles like Galaxy Go, Color Sticks, Rolldrop and Tetrigun to Gökbörü, our
                  first major PC game.
                </p>
                <p>We also build small, privacy-friendly apps such as WIMC and WIMB.</p>
                <p>Creating immersive digital experiences for mobile and PC.</p>
              </>
            )}
          </div>
          <Link to={isTr ? "/tr/games" : "/games"} className="btn-secondary mt-8">
            <GamepadIcon className="h-5 w-5" />
            {isTr ? "Oyunlar & Uygulamalar" : "Games & Apps"}
          </Link>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-white/10 bg-gradient-to-b from-iyiblack to-gray-900 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 id="contact-title" className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">
            {isTr ? "Basın & İletişim" : "Press & Contact"}
          </h2>
          <p className="mb-8 max-w-2xl text-lg text-gray-300 leading-relaxed">
            {isTr
              ? "Basın, ortaklıklar veya içerik üretici erişimi için bizimle iletişime geçin. Basın kitimiz logolar, ana görseller ve ekran görüntüleri içerir."
              : "For press, partnerships or creator access, get in touch. Our press kit has logos, key art and screenshots."}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {SITE.contactEmail ? (
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="btn-primary"
              >
                {SITE.contactEmail}
              </a>
            ) : (
              <span className="inline-flex min-h-[44px] items-center rounded-full border border-gray-700 px-6 py-3 text-sm font-bold text-gray-400">
                {isTr ? "İletişim e-postası — yakında" : "Contact email — coming soon"}
              </span>
            )}
            <Link
              to={isTr ? "/tr/press" : "/press"}
              className="btn-secondary"
            >
              {isTr ? "Basın Kiti" : "Press Kit"}
            </Link>
            <Link
              to={isTr ? "/tr/creators" : "/creators"}
              className="btn-secondary"
            >
              {isTr ? "İçerik Üreticileri" : "Creators"}
            </Link>
            {GOKBORU.discordUrl && (
              <a
                href={GOKBORU.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {isTr ? "Kapalı Playtest'e Katıl (Discord)" : "Join Closed Playtest (Discord)"}
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
