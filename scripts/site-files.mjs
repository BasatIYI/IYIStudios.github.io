// Text files for crawlers and AI tools, generated at build time by scripts/prerender.mjs:
// robots.txt, llms.txt and the web app manifest. Facts come from marketing-facts.json.

// Search and AI crawlers that are explicitly welcome. Everything else falls under "*".
// Both search/answer bots and model-training bots are allowed on purpose: the studio
// wants to be found and cited. To opt out of training only, move the entries marked
// "training" to a `Disallow: /` group.
const SEARCH_BOTS = ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot"];
const AI_ANSWER_BOTS = [
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT user-initiated fetches
  "Claude-SearchBot", // Claude search
  "Claude-User", // Claude user-initiated fetches
  "PerplexityBot",
  "Perplexity-User",
];
const AI_TRAINING_BOTS = [
  "GPTBot", // training
  "ClaudeBot", // training
  "Google-Extended", // training (Gemini)
  "Applebot-Extended", // training
];

export function robotsTxt(siteUrl) {
  const group = (title, bots) => `# ${title}\n${bots.map((b) => `User-agent: ${b}`).join("\n")}\nAllow: /\n`;
  return [
    "# IYI Studios — all crawlers may fetch every page. Pages are prerendered HTML.",
    "# AI summary of the site: " + `${siteUrl}/llms.txt`,
    "",
    "User-agent: *",
    "Allow: /",
    "",
    group("Search engines", SEARCH_BOTS),
    group("AI search and assistants", AI_ANSWER_BOTS),
    group("AI model training", AI_TRAINING_BOTS),
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}

const STEAM_LANGUAGES = "English, French, Italian, German, Spanish, Russian, Turkish, Arabic, Azerbaijani, Kazakh, Uzbek";

const find = (routes, path) => routes.find((r) => r.meta.path === path);

export function llmsTxt({ siteUrl, facts, routes, publicUrl }) {
  const { demo, launch, store } = facts;
  const link = (path, label, note) => {
    const route = find(routes, path);
    return `- [${label}](${publicUrl(path)})${note ? `: ${note}` : route ? `: ${route.meta.description}` : ""}`;
  };
  return `# IYI Studios

> IYI Studios is an independent game studio. Its main project is Gökbörü, a 3D territory-capture arcade action roguelite rooted in Turkic mythology, coming to PC (Steam) in ${launch.date}. The studio also publishes the mobile games Galaxy Go, Color Sticks, Rolldrop and Tetrigun and the WIMC and WIMB apps. The site is available in English and Turkish.

## Gökbörü (PC, Steam)

- Genre: 3D arcade action roguelite with territory capture: draw a line, close the loop and crush every demon caught inside.
- Setting: Turkic mythology. Heroes Kızagan and Baybörü fight Erlik, Lord of the Underworld, and his shadow demons.
- Demo: ${demo.statusTextEn}. Demo 2.0 covers the Prologue and Chapter 1, with the bosses Erlik Han and Peri Kızı. Steam demo page: ${demo.storeUrl}
- Full release: ${launch.date} (Early Access: ${launch.earlyAccess ? "yes" : "no"}). Price: ${launch.price}.
- Game facts: ${launch.boons} Boons, ${launch.synergies} synergies, ${launch.permanentUpgrades} permanent upgrades, ${launch.bosses} bosses.
- Steam languages live: ${STEAM_LANGUAGES} (11).
- Steam store page: https://store.steampowered.com/app/${store.appId}/Gokboru/

## Pages

${link("/gokboru", "Gökbörü")}
${link("/games", "Games & Apps")}
${link("/press", "Press kit and fact sheet")}
${link("/creators", "Creators kit")}
${link("/links", "Official links")}
${link("/devlog", "Development log")}
${link("/tr", "Turkish home page", "same content in Turkish; every page has a /tr counterpart")}

## Optional

- [Sitemap](${siteUrl}/sitemap.xml)
- [Privacy policies](${siteUrl}/privacy-policies/)
- Discord: https://discord.gg/wbyRSjavpX
- YouTube: https://www.youtube.com/@iyigames6606
- X: https://x.com/IYIStudios
`;
}

export function webManifest() {
  return (
    JSON.stringify(
      {
        name: "IYI Studios",
        short_name: "IYI Studios",
        start_url: "/",
        display: "browser",
        background_color: "#0a0a0a",
        theme_color: "#0a0a0a",
        icons: [
          { src: "/optimized/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/optimized/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      null,
      2,
    ) + "\n"
  );
}
