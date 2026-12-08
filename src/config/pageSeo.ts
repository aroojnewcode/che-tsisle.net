/** Unique titles, meta descriptions (≤150 chars), on-page H1 / lead per route. */
export interface PageSeoEntry {
  title: string;
  description: string;
  /** On-page H1 when a layout reads from PAGE_SEO; many pages use i18n/product copy instead. */
  h1: string;
  /** Visible intro under H1 where the layout supports it. */
  lead?: string;
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'The Isle Evrima Cheats 2026 | Dinosaur ESP, Soft Aim & Status',
    description:
      'The Isle Evrima cheats for Steam PC: dinosaur ESP, world ESP, Pro soft aim & 2D radar. Check live loader status after EAC—compare Lite vs Pro.',
    h1: 'The Isle Cheats',
    lead:
      'The Isle Evrima cheats on this site are built for grow-and-hunt loops on Steam official servers: entity ESP for players and dinos, world ESP for water and carcasses, Pro soft aim when you need it. Check live status, pick a tier, checkout when the loader is online.',
  },
  '/products/the-isle-cheats/': {
    title: 'Buy The Isle Evrima Cheats | Lite ESP & Pro Soft Aim',
    description:
      'Buy The Isle Evrima cheats—Lite dino ESP & radar, Pro soft aim & bone select. Partner checkout, portal keys. See live price before you pay.',
    h1: 'Buy The Isle Cheats',
    lead:
      'Compare The Isle Evrima cheat tiers side by side — Lite for dinosaur ESP, entity tags, and 2D radar; Pro adds soft aim, FOV smoothing, and optional bite-radius helpers. Utilities and live prices are on each card before you pay.',
  },
  '/products/the-isle-cheats/lite/': {
    title: 'The Isle Lite Cheats | Dinosaur ESP & 2D Radar (Evrima)',
    description:
      'The Isle Lite: player & dino ESP, world resource ESP, 2D radar & stream-proof overlay on Evrima. External loader, no soft aim. Check status, then buy.',
    h1: 'The Isle Lite Hacks',
    lead:
      'Lite is our Evrima awareness pack — dinosaur ESP and player ESP with distance and species filters, plus world ESP for water, carcasses, and plants when the build exposes them. External loader, no soft aim; ideal if you only want map reads while you grow.',
  },
  '/products/the-isle-cheats/pro/': {
    title: 'The Isle Pro Cheats | Soft Aim + Full Dinosaur ESP',
    description:
      'The Isle Pro = every Lite ESP module + soft aim, smoothing, bone select & bite-radius reads. Stream-proof external loader for Evrima on Steam Windows.',
    h1: 'The Isle Pro Hacks',
    lead:
      'Pro ships the full Lite dinosaur ESP stack and adds combat modules — soft aim with FOV circle, smoothing, and bone select (including head-dot style locks when you tune for ambush bites). Same external loader; check status after EAC updates.',
  },
  '/products/the-isle-cheats/unlock-all/': {
    title: 'The Isle Skin Changer | Local Cosmetic Preview Tool',
    description:
      'Preview The Isle skins on your client only—cosmetic module, limits explained. Standalone checkout; others still see your real Steam inventory online.',
    h1: 'The Isle Skin Changer',
    lead:
      'Scroll skins and patterns on your own screen before you commit in The Isle—cosmetic preview only, not a combat tier. Read what survives patch week; other players still see your real Steam inventory online.',
  },
  '/products/the-isle-cheats/hwid-spoofer/': {
    title: 'The Isle HWID Spoofer | Recover From EAC Hardware Bans',
    description:
      'Reset HWID after The Isle / EAC hardware bans. Portal spoofer workflow, Discord help & realistic outcomes—when fresh Steam accounts die on login.',
    h1: 'The Isle HWID Spoofer',
    lead:
      'When EAC hardware-banned your PC and fresh Steam accounts die on login, this spoofer walks you through a reset—not a match cheat. Follow the portal steps, one change at a time, and keep Discord tickets honest about what you already tried.',
  },
  '/products/the-isle-cheats/ugc/': {
    title: 'The Isle UGC Tools | Steam & EAC Ban Appeal Hub',
    description:
      'Organize Steam & EAC ban appeals for The Isle—case notes, templates & tracking. Not guaranteed unban; pair with HWID help if hardware is flagged.',
    h1: 'The Isle UGC',
    lead:
      'UGC is paperwork for appeals when The Isle or Steam access is restricted—templates, notes, and status tracking, not ESP. Outcomes still depend on Valve and EAC review, not checkout magic.',
  },
  '/products/the-isle-cheats/utilities/': {
    title: 'The Isle Utilities | HWID Spoofer, UGC & Skin Compare',
    description:
      'Compare HWID spoofer vs UGC vs skin preview—features, checkout links & when each utility fits your ban type. Non-combat tools on che-tsisle.net.',
    h1: 'The Isle Cheats Utilities — HWID Spoofer & UGC',
    lead:
      'Stuck after a hardware flag or account lock on The Isle? This table lines up HWID spoofer, UGC appeals, and skin preview so you buy the fix that matches the problem—not Lite ESP by mistake.',
  },
  '/blog/': {
    title: 'The Isle Cheats Guides 2026 | ESP, Soft Aim & EAC Help',
    description:
      'The Isle Evrima guides—ESP setup, soft aim tuning, patch day, HWID reset, Lite vs Pro & checkout. Built for Steam PC buyers on che-tsisle.net.',
    h1: 'The Isle Cheats & Hack Guides',
    lead:
      'Guides written after real patch weeks on Evrima—ESP setup, soft aim tuning, Lite vs Pro, and what to do when EAC screams on launch. Read one before checkout so you are not guessing in a nest firefight at 2 a.m.',
  },
  '/forum/': {
    title: 'The Isle Cheats Forum | Tier Picks, ESP & EAC Q&A',
    description:
      'Q&A for The Isle cheats—ESP presets, soft aim smoothing, EAC errors & Lite vs Pro picks. Forum threads link to full guides on che-tsisle.net.',
    h1: 'The Isle Cheats Forum',
    lead:
      'Quick threads from people actually playing The Isle—tier picks, overlay tweaks, patch-day panics, and HWID headaches—with links to the long guides when you need steps, not opinions.',
  },
  '/reviews/': {
    title: 'The Isle Cheats Reviews 2026 | Lite, Pro & Utilities',
    description:
      'Illustrative notes on The Isle Lite, Pro & utilities—patch speed, support tone & Evrima sessions. Not third-party verified purchase reviews.',
    h1: 'The Isle Cheats Reviews',
    lead:
      'Illustrative buyer-style notes about ESP and soft aim on Evrima — not verified third-party purchase reviews. Stars help you sort; they are not a ban-proof promise.',
  },
  '/faq/': {
    title: 'The Isle Cheats FAQ | Ban Risk, Tiers & Checkout',
    description:
      'FAQ before you buy The Isle cheats—Steam reqs, EAC ban risk, loader delivery, HWID spoofer, Lite vs Pro & refunds in plain language.',
    h1: 'The Isle Cheats FAQ',
    lead:
      'Straight answers before you spend money on The Isle tiers—Windows and Steam setup, what “online” on the status banner means, EAC risk in plain language, and when HWID or UGC is the right move.',
  },
  '/terms/': {
    title: 'The Isle Cheats Terms of Sale | License & Refunds',
    description:
      'Terms for The Isle software on che-tsisle.net—personal use, delivery, refunds, ban disclaimer & acceptable use. Read before checkout or inject.',
    h1: 'The Isle Cheats Terms of Sale',
    lead: 'The rules for buying and using software from che-tsisle.net, including refunds and account risk on Steam.',
  },
  '/about/': {
    title: 'About The Isle Cheats | che-tsisle.net Evrima Store',
    description:
      'About che-tsisle.net: Lite & Pro The Isle Evrima cheats, utilities, honest loader status after EAC patches & Discord buyer support on Steam Windows.',
    h1: 'About The Isle Cheats, The Isle Cheats Store',
    lead:
      'We ship Lite and Pro for The Isle on Steam PC, post honest loader status after EAC updates, and keep setup docs tied to what Evrima actually does in hunts, nests, and pack fights.',
  },
  '/status/': {
    title: 'The Isle Cheats Live Status | Loader Online & EAC Updates',
    description:
      'Live The Isle loader status—Evrima & Horde tests: online, updating or offline. Check before checkout or inject after Easy Anti-Cheat patches.',
    h1: 'Live status',
    lead:
      'Green means our build matched a recent Steam Evrima client (and Horde testing branch when noted)—not risk-free play. After Easy Anti-Cheat patches, wait here until Lite, Pro, and utilities show online before you inject.',
  },
  '/support/': {
    title: 'The Isle Cheats Support | Discord Loader & Checkout Help',
    description:
      'Discord support for The Isle loaders—EAC errors, HWID spoofer setup, portal access & tiers. Open a ticket with order email & Evrima build number.',
    h1: 'The Isle Cheats Support',
    lead:
      'Open a Discord ticket with your tier, Windows build, and The Isle game version—we troubleshoot portal access, loader errors, and post-patch installs without twenty-message ping-pong.',
  },
  '/privacy/': {
    title: 'Privacy Policy | che-tsisle.net Data & Cookies',
    description:
      'How che-tsisle.net uses cookies, analytics, Discord tickets & checkout partners—and what we keep when you browse, buy or contact support.',
    h1: 'Privacy Policy, Data, Cookies & Checkout',
    lead: 'What we collect when you visit, buy, or contact support—and how long we keep it.',
  },
  '/404/': {
    title: 'Page Not Found | The Isle Cheats on che-tsisle.net',
    description:
      'Page not found on che-tsisle.net. Go to The Isle products, Evrima guides, live loader status or support—Lite, Pro & utilities one click away.',
    h1: 'The Isle Cheats page not found',
    lead: 'That URL is gone or moved. Head home or open the products hub for Lite, Pro, and utilities.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}

export function getPageLead(pathname: string): string | undefined {
  const entry = getPageSeoEntry(pathname);
  return entry?.lead ?? entry?.description;
}