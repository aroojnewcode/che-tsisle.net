import type { IconName } from "../components/icons/types";
import {
  blogPostPath,
  normalizeInternalPath,
  productPath,
  ROUTES,
} from "../utils/path";
export type FaqTopic =
  | "all"
  | "plans"
  | "esp"
  | "scripts"
  | "safety"
  | "products"
  | "blog"
  | "setup";
export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}
function a(text: string): string {
  return text;
}
function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}
/** Plain tier names, avoid repeating the same anchor text across many FAQ answers. */ const lite = "Lite";
const pro = "Pro";
const productsHub = link("The Isle cheat products hub", ROUTES.products);
const productsHubAlt = link("main The Isle products catalog", ROUTES.products);
const productsHubGuides = link(
  "tier pages on the products hub",
  ROUTES.products,
);
const hwid = link("HWID Spoofer utility page", productPath("hwid-spoofer"));
const hwidAlt = link(
  "hardware ID spoofer listing",
  productPath("hwid-spoofer"),
);
const ugc = link("UGC appeal workspace", productPath("ugc"));
const ugcAlt = link("UGC ban-appeal tool page", productPath("ugc"));
const ugcInit = link("UGC recovery options", productPath("ugc"));
const skin = link("The Isle skin changer", "/go/skin-changer/");
const skinAlt = link("Pro tier (combat modules)", productPath("pro"));
const faqPage = link("pre-purchase FAQ hub", ROUTES.faq);
const faqPageAlt = link("complete buying FAQ index", ROUTES.faq);
const blog = link("The Isle buy guides archive", ROUTES.blog);
const litePage = link("Lite ESP and map overlay tier page", ROUTES.productsLite);
const proPage = link("Pro aim assist tier page", ROUTES.productsPro);
const guideFeatures = link(
  "The Isle cheats features guide",
  blogPostPath("features"),
);
const guideLiteVsPro = link("Lite vs Pro guide", blogPostPath("lite-vs-pro"));
const guideEsp = link("ESP and map overlay setup guide", blogPostPath("esp"));
const guideLoot = link("world and resource ESP guide", blogPostPath("loot"));
const guideEvrima = link("Evrima vs Legacy guide", blogPostPath("evrima-vs-legacy"));
const guidePatch = link(
  "The Isle patch day checklist",
  blogPostPath("patch-day"),
);
const guideBuy = link(
  "how to buy The Isle cheats in 2026",
  blogPostPath("buy-guide"),
);
const guideExternal = link("external cheat guide", blogPostPath("external"));
const guideStream = link(
  "stream-proof setup guide",
  blogPostPath("stream-proof"),
);
const guideAdmin = link(
  "practice-mode and dev commands guide",
  blogPostPath("cheat-codes"),
);
const guideHwid = link(
  "HWID spoofer vs new account guide",
  blogPostPath("hwid"),
);
const guideEacInit = link(
  "Easy Anti-Cheat (EAC) failed to initialize troubleshooting guide",
  blogPostPath("eac-error"),
);
const guideRecoil = link("aim assist and soft aim guide", blogPostPath("aimbot"));
export const siteFaqs: SiteFaqItem[] = [
  {
    id: "status",
    topic: "setup",
    icon: "faqStatus",
    q: "Where do I check if The Isle cheats are online?",
    a: a(
      "The status line is on che-tsisle.net and in the Discord #status channel. Always check it after a The Isle update, a major patch, or a Easy Anti-Cheat (EAC) update.",
    ),
  },
  {
    id: "after-buy",
    topic: "setup",
    icon: "faqAfterBuy",
    q: "What happens after I buy?",
    a: a(
      "Your portal unlocks the loader, setup guide and config library via our checkout. Follow the guide before launching The Isle, and start the loader before the game so Easy Anti-Cheat (EAC) sees a clean launch order.",
    ),
  },
  {
    id: "ban-risk",
    topic: "safety",
    icon: "faqBanRisk",
    q: "Can I get banned using The Isle cheats?",
    a: a(
      "Yes, any third-party software carries risk. Easy Anti-Cheat (EAC), server-side checks and admin reports all evolve, and The Isle bans can follow your Steam account and hardware. Read the current status and accept the risk before use.",
    ),
  },
  {
    id: "platforms",
    topic: "setup",
    icon: "faqPlatforms",
    q: "Which platforms are supported?",
    a: a(
      "The Isle on Steam forPC, Windows 10/11 64-bit only. The Isle console editions, macOS and Linux are not supported.",
    ),
  },
  {
    id: "license-move",
    topic: "setup",
    icon: "faqLicenseMove",
    q: "Can I move my license to a new PC?",
    a: a(
      "Yes, use the HWID reset in your portal or open a Discord ticket. Limits depend on your tier.",
    ),
  },
  {
    id: "products-page",
    topic: "products",
    icon: "faqProductsPage",
    q: "Where are products and utilities listed?",
    a: `${productsHub} lists ${link("The Isle Cheats in the catalog", productPath("pro"))}, ${link("HWID Spoofer in the catalog", productPath("hwid-spoofer"))}, and ${link("UGC in the catalog", productPath("ugc"))} with feature lists and checkout via our partner.`,
  },
  {
    id: "what-is-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "What is The Isle ESP and what does it show?",
    a: `Entity ESP on ${lite} draws players and dinosaurs with boxes, names, distance, and diet or species tags when the build supports them. Optional readouts include growth, stamina, and bleed indicators — not magic stats on every species. World ESP for water and carcasses lives in the ${guideLoot}; setup defaults are in the ${guideEsp}. ${pro} adds soft aim on top of the same overlay stack.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "growth-stamina-bleed-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "Does Lite show growth, stamina, or bleed on dinosaurs?",
    a: `When the current Evrima build exposes those fields, Lite can tag growth percent, stamina, and bleeding on players and AI dinos you are allowed to see. Values disappear after patches if offsets move — check ${link("live status", ROUTES.status)} before you rely on a slider. Tune distance caps so growth ESP does not clutter your nest screen.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "evrima-legacy-branch",
    topic: "setup",
    icon: "faqPlatforms",
    q: "Do your cheats work on Evrima and Legacy?",
    a: `We test for Steam Evrima first. Legacy is a different client with different memory layouts — do not assume a Lite or Pro license hops branches. Read the ${guideEvrima} and ${link("Steam setup guide", blogPostPath("steam"))} before checkout. Horde testing branch support is announced on ${link("status", ROUTES.status)} when it applies.`,
  },
  {
    id: "cheats-price-checkout",
    topic: "plans",
    icon: "faqProductsPage",
    q: "Where do I see The Isle cheats price?",
    a: `Term length and price appear on partner checkout when you click Get access from ${productsHub} — we do not keep fixed dollar amounts in guides because offers change. The ${guideBuy} walks tier choice first; ${guideLiteVsPro} explains modules before you pay.`,
  },
  {
    id: "lifetime-license",
    topic: "plans",
    icon: "faqEliteSlots",
    q: "Do you sell lifetime The Isle cheats?",
    a: a(
      "We sell tier access through partner checkout. If a lifetime or long-term option appears there, it applies to that checkout only — we do not promise lifetime updates or undetected status. Re-check status after every EAC patch regardless of term length.",
    ),
  },
  {
    id: "esp-vs-scripts",
    topic: "esp",
    icon: "faqEspVsScripts",
    q: "What is the difference between ESP and aim assist?",
    a: `ESP and map overlay are information overlays, they never move your mouse. Aim assist, Soft Aim and Shot timing assist are aim assist modules on ${pro} and ${pro}. You can run ESP-only on ${lite} and keep a much quieter footprint in a match.`,
  },
  {
    id: "which-tier-esp",
    topic: "plans",
    icon: "faqWhichTierEsp",
    q: "Which tier do I need for ESP only?",
    a: `${lite} is awareness only: Player ESP, Player and squad ESP, map overlay, FOV hack and stream-proof overlay. ${pro} adds Aim assist, Soft Aim and Shot timing assist. ${pro} adds farm helpers, Skin preview and priority patches.`,
    scopes: ["lite"],
  },
  {
    id: "which-tier-scripts",
    topic: "scripts",
    icon: "faqWhichTierScripts",
    q: "Which tier includes Aim assist and Shot timing assist?",
    a: `${pro} ships soft aim / precision aim assist, target select, stamina drain helpers and shot timing assist. ${pro} includes everything in Pro plus loot farm helpers and Skin preview. ${lite} has no aim assist, it is overlay only.`,
    scopes: ["pro"],
  },
  {
    id: "aim-modes",
    topic: "scripts",
    icon: "faqEspVsScripts",
    q: "Aim assist or Soft Aim, which should I use?",
    a: `Hard aim assist snaps aim and shot placement more aggressively and looks obvious in replays. Soft Aim only nudges shot placement toward the target with smoothing, which looks closer to a human. Start with Soft Aim, a small FOV and a humanized smoothing value. See the ${guideRecoil}.`,
    scopes: ["pro"],
  },
  {
    id: "no-shot timing",
    topic: "scripts",
    icon: "faqWhichTierScripts",
    q: "How does shot timing assist work in The Isle?",
    a: `Shot timing assist compensates forgunfight variance with per-weapon profiles, rifle, carnivore, ambush bite and sub-adult bite presets. Keep compensation below 100% so shots still look natural, and test each lineup in free roam before risking a livehunts and pack fights queue.`,
    scopes: ["pro"],
  },
  {
    id: "rank-lite-vs-pro",
    topic: "plans",
    icon: "faqRankTiers",
    q: "How do you rank Lite vs Pro?",
    a: `${lite} is ESP and map overlay. ${pro} adds soft aim, timing helpers, farm helpers, and cosmetic previews. Compare in ${guideLiteVsPro}, then checkout on ${litePage} or ${proPage}.`,
  },
  {
    id: "elite-slots",
    topic: "plans",
    icon: "faqEliteSlots",
    q: "When are Pro checkout slots limited?",
    a: `Slot caps keep patch delivery fast after The Isle or Easy Anti-Cheat updates. check status at /status/ before checkout, or read ${guideLiteVsPro}.`,
    scopes: ["pro"],
  },
  {
    id: "stream-proof",
    topic: "esp",
    icon: "faqStreamProof",
    q: "Can OBS capture my overlay?",
    a: `Stream-proof mode on ${pro} hides overlays from OBS, Discord share and capture cards. Record a short local test before going live. Full steps are in the ${guideStream}.`,
  },
  {
    id: "undetected",
    topic: "safety",
    icon: "faqUndetected",
    q: "Are The Isle hacks guaranteed?",
    a: a(
      "No. Online is a point-in-time label on the homepage status banner, not a permanent guarantee. Re-check after every The Isle or The Isle patch. Stop if status shows updating, testing or detected, and never play on your main account while status is unclear.",
    ),
  },
  {
    id: "esp-safer",
    topic: "safety",
    icon: "faqEspSafer",
    q: "Is ESP-only safer than aim assist?",
    a: a(
      "ESP is quieter than an obvious aim assist or perfect green-timing pattern in a replay, but it is still a cheat. Opponents, clips and Easy Anti-Cheat (EAC) do not ignore overlays because aim assist is off. Conservative presets and sensible reaction timing reduce reports.",
    ),
  },
  {
    id: "hwid-when",
    topic: "products",
    icon: "faqHwidWhen",
    q: "When do I need the HWID Spoofer?",
    a: `Use ${hwid} when a fresh Steam account gets blocked instantly on one PC but works on another, a hardware-level restriction. It is not for account-only bans; see ${ugcAlt} forappeal workflows instead.`,
    scopes: ["hwid-spoofer"],
  },
  {
    id: "hwid-after-ban",
    topic: "safety",
    icon: "faqHwidWhen",
    q: "Do I need a new account and a spoofer after an game ban?",
    a: `Usually both: a new Steam account with The Isle, plus ${hwidAlt} if the ban is tied to your hardware. Read the ${guideHwid} before buying anything, and never reuse the banned account on your main PC.`,
  },
  {
    id: "ugc-what",
    topic: "products",
    icon: "faqUgcWhat",
    q: "What is UGC?",
    a: `${ugc} (Unban & Governance Control) is an appeal workspace for EAC and game bans and Steam restrictions, custom workflows and case tracking, not a guaranteed unban service.`,
    scopes: ["ugc"],
  },
  {
    id: "skin-changer",
    topic: "products",
    icon: "faqSkinChanger",
    q: "Does Skin preview modify my Steam inventory?",
    a: `${skin} previews character skins and cosmetics, decals and cosmetic packs locally on your client. Other players see your real inventory. Skin preview ships with ${pro}, see the ${guideLiteVsPro} forwhat is included.`,
    scopes: ["pro"],
  },
  {
    id: "external-loader",
    topic: "products",
    icon: "faqExternalLoader",
    q: "Is the loader injected into the The Isle install?",
    a: `The Isle Cheats runs external with cloud config sync, no files are written into the The Isle install directory. Easy Anti-Cheat (EAC) risk still applies. See the ${guideExternal} and ${productsHubAlt}.`,
  },
  {
    id: "blog-vs-cheats",
    topic: "blog",
    icon: "faqBlogVsCheats",
    q: "Are practice-mode commands the same as The Isle cheats?",
    a: `No. Built-in practice/admin commands only work where you have host rights. Paid The Isle cheats are separate products forlive hunts and pack fights, see the ${proPage} and the ${guideAdmin}.`,
  },
  {
    id: "blog-setup",
    topic: "blog",
    icon: "faqBlogSetup",
    q: "Where do blog setup guides point forpurchase?",
    a: `Guides link to tier pages and ${productsHubGuides}. Checkout runs through our secure partner, never paste loader files from random Discord DMs. Walkthrough: ${guideBuy}.`,
  },
  {
    id: "compare-plans",
    topic: "plans",
    icon: "faqComparePlans",
    q: "Where do I compare plans side by side?",
    a: `Each cheat tier page includes a compare table. This FAQ page collects product, cheat and blog answers in one place, and the ${guideFeatures} maps every module to a tier.`,
  },
  {
    id: "who-lite",
    topic: "plans",
    icon: "faqWhoLite",
    q: "Who should stay on Lite?",
    a: `Players who only want ESP, map overlay, and stream-proof options without aim assist. Use ${litePage} and stay on ${lite}.`,
    scopes: ["lite"],
  },
  {
    id: "who-pro",
    topic: "plans",
    icon: "faqWhoPro",
    q: "Who should buy Pro?",
    a: `Buyers who want soft aim, timing helpers, farm modules, and skin previews on top of Lite ESP. See ${guideLiteVsPro}, then checkout on ${proPage}.`,
    scopes: ["pro"],
  },
  {
    id: "eac-update",
    topic: "safety",
    icon: "faqEacUpdate",
    q: "What should I do after a Easy Anti-Cheat (EAC) or The Isle update?",
    a: a(
      "Check che-tsisle.net status and Discord #status. Do not launch until the banner shows online. Reload your loader, then use conservative presets and test in free roam first. The The Isle patch day checklist covers the full routine.",
    ),
  },
  {
    id: "eac-init",
    topic: "setup",
    icon: "faqEacUpdate",
    q: "Easy Anti-Cheat (EAC) says it failed to initialize, is that a ban?",
    a: `Usually not. It is most often a broken Easy Anti-Cheat (EAC) install, a service conflict or a blocked driver. Verify The Isle files in Steam, reinstall Easy Anti-Cheat (EAC) from the The Isle install and restart before assuming a ban. See the ${guideEacInit}; if it is a real ban, check ${ugcInit}.`,
  },
  {
    id: "discord-help",
    topic: "setup",
    icon: "faqDiscordHelp",
    q: "How do I get install help?",
    a: a(
      "Open Discord after purchase with your order email, Windows version and The Isle client build. Staff walk through loader setup live.",
    ),
  },
  {
    id: "server-types",
    topic: "plans",
    icon: "faqServerModes",
    q: "Do tiers work on hunts, pack hunts and free roam?",
    a: `Yes, ${lite} and ${pro} include presets for hunts, pack hunts and free roam in the portal. Tune ESP distance, aim FOV and smoothing before your first lane duel or objective push.`,
  },
  {
    id: "zoom-hack",
    topic: "esp",
    icon: "faqZoomHack",
    q: "Which tier includes FOV Hack?",
    a: `FOV Hack ships on ${lite} and carries through ${pro}. A wider field of view helps in urban map fights and wide corner peeks, but keep it near the default range so the server does not flag it.`,
    scopes: ["lite"],
  },
  {
    id: "vehicle-esp",
    topic: "esp",
    icon: "faqWhatIsEsp",
    q: "What does player and squad ESP highlight on Evrima?",
    a: `Players, squadmates, species filters, water and carcass markers when supported — filtered by distance so nests stay readable. Lite and Pro include entity ESP; the ${link("dinosaur ESP guide", blogPostPath("esp"))} covers sane defaults.`,
    scopes: ["lite", "pro"],
  },
  {
    id: "auto-farm",
    topic: "scripts",
    icon: "faqAutoFarm",
    q: "Which tier includes loot farm helpers?",
    a: `Loot farm helpers ship on ${pro}. ${lite} stays ESP-only without farm automation.`,
    scopes: ["pro"],
  },
  {
    id: "private-cheats",
    topic: "safety",
    icon: "faqPrivateCheats",
    q: "What are private The Isle cheats?",
    a: a(
      "Private means per-user keys and maintained builds, not public zip packs. The Isle Cheats ships portal delivery for ESP, aim assist and map overlay tiers.",
    ),
  },
  {
    id: "faq-more",
    topic: "all",
    icon: "faqMore",
    q: "Where is the full FAQ?",
    a: `This site includes landing FAQs and per-page sections. See the ${faqPage} forall product, cheat and blog answers, or read ${blog} fordeep guides.`,
  },
];
export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) =>
    [
      "status",
      "after-buy",
      "ban-risk",
      "platforms",
      "license-move",
      "products-page",
    ].includes(f.id),
  );
}
export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs.filter((f) => f.topic !== "all");
}
/** Shared FAQ block copy + filters (home, /faq/, products, blog). */ export const SITE_FAQ_SECTION_COPY =
  {
    eyebrow: "The Isle topics",
    title: "Browse The Isle cheat answers by category",
    subtitle:
      "Filter The Isle plans, ESP, aim assist, products, setup and buy-guide answers.",
  } as const;
export const SITE_FAQ_FILTER_TOPICS: FaqTopic[] = [
  "all",
  "plans",
  "esp",
  "scripts",
  "safety",
  "products",
  "blog",
  "setup",
];
/** Section copy when FAQ list is scoped to the current page (not /faq/). */ export const CONTEXTUAL_FAQ_SECTION_COPY =
  {
    eyebrow: "FAQ",
    title: "Questions about this page",
    subtitle:
      "Answers tied to what you are reading, visit the FAQ page forevery topic.",
  } as const;
export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ["all"];
  for(const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== "all" && present.has(topic)) topics.push(topic);
  }
  return topics;
}
export function getProductFaqs(
  slug: string,
  kind: "tier" | "utility",
): SiteFaqItem[] {
  const general = siteFaqs.filter(
    (f) =>
      !f.scopes &&
      ["setup", "safety", "plans", "esp", "scripts"].includes(f.topic),
  );
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const tierCompare = siteFaqs.filter((f) =>
    ["rank-lite-vs-pro", "compare-plans", "undetected", "eac-update"].includes(
      f.id,
    ),
  );
  const combined =
    kind === "tier"
      ? [...scoped, ...tierCompare, ...general.slice(0, 8)]
      : [...scoped, ...general.slice(0, 6)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
const blogTopicFaqs: Record<string, SiteFaqItem[]> = {
  Guides: [
    {
      id: "blog-guide-start",
      topic: "blog",
      icon: "faqBlogGuideStart",
      q: "Should I use practice-mode commands in live Story or hunts and pack fights?",
      a: a(
        "No. free roam-mode and offline trainer tools only work when you host free roam offline. Livehunts and pack fights, hunts and pack fights need separate The Isle cheats from che-tsisle.net tiers, and carries ban risk.",
      ),
    },
    {
      id: "blog-guide-tier",
      topic: "blog",
      icon: "faqBlogGuideTier",
      q: "Which tier matches this guide?",
      a: `ESP and map overlay guides → ${lite}. Aim assist and shot timing guides → ${pro}. Farm helpers and Skin preview topics → ${pro}.`,
    },
    {
      id: "blog-guide-status",
      topic: "blog",
      icon: "faqBlogGuideStatus",
      q: "Is this guide still valid after a patch?",
      a: a(
        "Check the article date and the status line. Patch-day articles note when modules change, Discord #status has the latest build notes after each The Isle update or major patch.",
      ),
    },
  ],
  Setup: [
    {
      id: "blog-setup-loader",
      topic: "blog",
      icon: "faqBlogSetupLoader",
      q: "Where do I download the loader?",
      a: a(
        "Only from your operator portal after checkout, not from third-party links in comments or DMs.",
      ),
    },
    {
      id: "blog-setup-lobby",
      topic: "blog",
      icon: "faqBlogSetupLobby",
      q: "Should I test in the free roam first?",
      a: a(
        "Yes. Load conservative presets in free roam or low-pop bot matches before busy hunts, pack hunts and PvPs. Tune aim FOV, smoothing and ESP distance caps over several sessions.",
      ),
    },
  ],
  Features: [
    {
      id: "blog-features-modules",
      topic: "blog",
      icon: "faqBlogGuideTier",
      q: "Are all modules in this article on every tier?",
      a: `No. Lite is ESP, map overlay and FOV only; ${pro} adds Aim assist, Soft Aim and Shot timing assist; ${pro} adds farm helpers and Skin preview. Check the compare table before checkout.`,
    },
  ],
  Updates: [
    {
      id: "blog-updates-eac",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "How fast do builds update after a The Isle patch?",
      a: `Pro builds get priority delivery when slots are open; Lite follows once the build is verified. Do not launch until the banner is green, see the ${guidePatch}.`,
    },
  ],
  Troubleshooting: [
    {
      id: "blog-trouble-eac",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "Is a Easy Anti-Cheat (EAC) error always a ban?",
      a: a(
        "No. Start with Steam file verification, a Easy Anti-Cheat (EAC) reinstall and a clean restart. A ban message names the account or hardware; startup errors usually do not.",
      ),
    },
  ],
  Security: [
    {
      id: "blog-sec-eac",
      topic: "blog",
      icon: "faqBlogSecVac",
      q: "Does this article guarantee Online status?",
      a: a(
        "No article replaces the status line. Online is a point-in-time label, stop if status shows updating or detected.",
      ),
    },
  ],
};
const defaultBlogFaqs: SiteFaqItem[] = [
  {
    id: "blog-default-1",
    topic: "blog",
    icon: "faqBlogDefaspecial1",
    q: "Are blog guides official product documentation?",
    a: `Articles explain workflows and link to Lite and Pro and the ${link("checkout-ready products overview", ROUTES.products)}. Feature lists on product pages are authoritative forcheckout.`,
  },
  {
    id: "blog-default-2",
    topic: "blog",
    icon: "faqBlogDefaspecial2",
    q: "Need help applying this guide?",
    a: a(
      "Open Discord with your order email and the article slug. Staff reference the same portal presets mentioned in guides.",
    ),
  },
  {
    id: "blog-default-3",
    topic: "blog",
    icon: "faqBlogDefaspecial3",
    q: "Will settings in this article work next patch?",
    a: a(
      "Check status after The Isle update. Portal presets update with patch notes, reload configs instead of copying old sliders.",
    ),
  },
];
export function getBlogFaqs(tag: string, slug: string): SiteFaqItem[] {
  const topicFaqs = blogTopicFaqs[tag] ?? [];
  const slugHints: SiteFaqItem[] = [];
  if (
    slug.includes("map-hack") ||
    slug.includes("esp") ||
    slug.includes("map-overlay") ||
    slug.includes("zoom")
  ) {
    slugHints.push({
      id: "blog-slug-esp",
      topic: "esp",
      icon: "faqBlogSlugEsp",
      q: "Which tier covers ESP and map overlay from this article?",
      a: `${lite} includes Player ESP, Player and squad ESP, map overlay and FOV hack. ${pro} adds aim assist on the same overlay stack.`,
    });
  }
  if (
    slug.includes("script") ||
    slug.includes("combo") ||
    slug.includes("shot timing") ||
    slug.includes("aim")
  ) {
    slugHints.push({
      id: "blog-slug-scripts",
      topic: "scripts",
      icon: "faqBlogSlugScripts",
      q: "Which tier includes the aim assist and shot timing modules in this article?",
      a: `${pro} and ${pro} ship soft aim, target select and shot timing assist. ${lite} is ESP and map overlay only.`,
    });
  }
  if (slug.includes("hwid") || slug.includes("ban") || slug.includes("eac")) {
    slugHints.push({
      id: "blog-slug-hwid",
      topic: "products",
      icon: "faqBlogSlugHwid",
      q: "Does this article replace HWID or UGC products?",
      a: `Recovery and Easy Anti-Cheat (EAC) guides complement ${link("HWID recovery product details", productPath("hwid-spoofer"))} and ${link("UGC case-tracking page", productPath("ugc"))}, read product pages for workflow scope and realistic outcomes.`,
    });
  }
  if (slug.includes("stream")) {
    slugHints.push({
      id: "blog-slug-stream",
      topic: "esp",
      icon: "faqStreamProof",
      q: "Does stream-proof mode hide everything from OBS?",
      a: `It hides the cheat overlay on supported capture methods. Always record a local test with your exact OBS scene first, see the ${guideStream}.`,
    });
  }
  if (slug.includes("skin")) {
    slugHints.push({
      id: "blog-slug-skin",
      topic: "products",
      icon: "faqSkinChanger",
      q: "Do other players see my changed skins?",
      a: `No. ${skinAlt} is a local preview on your client; other players see your real inventory.`,
    });
  }
  return [...slugHints, ...topicFaqs, ...defaultBlogFaqs].slice(0, 8);
}
export const compareRows = [
  {
    feature: "Player ESP (boxes, names, stamina)",
    icon: "comparePlayerEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Player outlines & crew tags",
    icon: "skeletonEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Role & opponent ESP",
    icon: "lootEsp" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Map overlay",
    icon: "compareMinimapHack" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "FOV camera hack",
    icon: "compareZoomHack" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Stream Proof overlay",
    icon: "compareStreamproof" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Cloud config backup",
    icon: "compareCloudBackup" as const,
    lite: true,
    pro: true,
  },
  {
    feature: "Precision aim assist / soft aim",
    icon: "featureAimAssist" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Soft Aim (smoothed)",
    icon: "softAim" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Target select (head/chest/body)",
    icon: "boneSelect" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Shot FOV & target selector",
    icon: "compareTargetSelector" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Shot timing / power-bar assist",
    icon: "noRecoil" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Playstyle profiles (hunts, pack hunts, free roam)",
    icon: "stepCrosshair" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "Timed shot helper",
    icon: "triggerBot" as const,
    lite: false,
    pro: true,
  },
  {
    feature: "loot farm helpers",
    icon: "compareAutoFarm" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Full minimap overlay suite",
    icon: "uavMapOverlay" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Skin preview (Unlock All)",
    icon: "compareSkinChanger" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Priority patch queue",
    icon: "comparePriorityPatch" as const,
    lite: false,
    pro: false,
  },
  {
    feature: "Direct Discord support",
    icon: "compareDevSupport" as const,
    lite: false,
    pro: false,
  },
];
