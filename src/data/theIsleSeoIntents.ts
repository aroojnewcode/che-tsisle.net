import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const THE_ISLE_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'loader status, last update, undetected, testing, detected, patch notes, EAC, EOS, /status/the-isle',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'dinosaur ESP, dino ESP, entity ESP, world ESP, resource ESP, carnivore ESP, herbivore ESP, wallhack, 2D radar, nesting grounds',
    path: '/products/the-isle-cheats/lite/',
    note: 'Awareness tier; no soft aim.',
  },
  {
    id: 'pro-aim',
    terms: 'aim assist, silent aim, memory aim, trigger, no stamina drain, internal, external, streamproof',
    path: '/products/the-isle-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms: 'skin changer, cosmetic preview, unlock all',
    path: '/products/the-isle-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms: 'HWID spoofer, built-in spoofer, hardware ban, EAC HWID',
    path: '/products/the-isle-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'account recovery, appeal, ban dispute, UGC',
    path: '/products/the-isle-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms: 'buy The Isle cheats, checkout, Digiseller-style secure checkout',
    path: '/products/the-isle-cheats/',
    note: 'On-site /go/* hops to partner checkout.',
  },
  {
    id: 'blog-aim',
    terms: 'aim assist settings, silent vs soft aim',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms: 'ESP overview',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-loot',
    terms: 'world ESP, resource ESP, loot ESP, water, carcasses',
    path: '/blog/loot/',
    note: 'World/resource overlays and map context.',
  },
  {
    id: 'blog-evrima-legacy',
    terms: 'Evrima vs Legacy, Horde testing branch, Steam branch',
    path: '/blog/evrima-vs-legacy/',
    note: 'Informational branch compatibility; one canonical URL.',
  },
  {
    id: 'blog-eac',
    terms: 'EAC errors, patch day',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-safe',
    terms: 'are cheats safe, ban risk',
    path: '/blog/are-the-isle-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'info-speed',
    terms: 'speed hack (informational — official anti-cheat warnings)',
    path: '/blog/are-the-isle-cheats-safe/',
    note: 'Do not sell speed hacks as a product line.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` only — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'The Isle Evrima cheats',
    'dinosaur ESP',
    'world ESP',
    'soft aim',
    'loader status',
    'HWID spoofer',
    'Steam PC',
  ],
  '/status/': [
    'The Isle loader status',
    'last update',
    'undetected',
    'testing',
    'detected',
    'EAC patch notes',
    'EOS update',
  ],
  '/products/the-isle-cheats/': [
    'buy The Isle Evrima cheats',
    'Lite vs Pro',
    'checkout',
    'cheats price',
    'instant delivery',
  ],
  '/products/the-isle-cheats/lite/': [
    'dinosaur ESP',
    'entity ESP',
    'world ESP',
    'resource ESP',
    'carnivore ESP',
    'herbivore ESP',
    '2D radar',
    'streamproof',
  ],
  '/products/the-isle-cheats/pro/': [
    'The Isle aimbot',
    'soft aim',
    'aim assist',
    'bone select',
    'bite radius',
    'head dot',
    'external cheat',
    'streamproof',
  ],
  '/products/the-isle-cheats/unlock-all/': [
    'The Isle skin changer',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/the-isle-cheats/hwid-spoofer/': [
    'The Isle HWID spoofer',
    'built-in spoofer',
    'hardware ban',
    'EAC spoofer',
  ],
  '/products/the-isle-cheats/ugc/': ['The Isle UGC', 'account recovery', 'ban appeal'],
  '/products/the-isle-cheats/utilities/': [
    'HWID spoofer',
    'UGC',
    'skin changer bundle',
  ],
  '/blog/': ['The Isle guides', 'ESP', 'patch day', 'EAC'],
  '/faq/': ['The Isle FAQ', 'ban risk', 'EAC', 'checkout'],
  '/reviews/': ['The Isle reviews', 'Lite', 'Pro', 'HWID spoofer'],
};

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  const terms = PAGE_META_KEYWORDS[path];
  if (!terms?.length) return undefined;
  return terms.join(', ');
}