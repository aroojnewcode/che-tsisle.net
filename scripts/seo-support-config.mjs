/**
 * Single source for supportOf blog slugs + forum threads that canonicalize to guides.
 * Used by audit-seo-duplicates.mjs after build.
 */
export const BLOG_SUPPORT_OF = [
  { slug: 'undetected-the-isle-cheats', canonical: '/blog/are-the-isle-cheats-safe/' },
  { slug: 'elite', canonical: '/blog/lite-vs-pro/' },
  { slug: 'the-isle-aimbot-silent-magic-bullet', canonical: '/blog/aimbot/' },
  { slug: 'the-isle-scent-aim', canonical: '/blog/loot/' },
  { slug: 'the-isle-esp-wallhack', canonical: '/blog/esp/' },
  { slug: 'the-isle-anti-cheat-undetected', canonical: '/blog/are-the-isle-cheats-safe/' },
];

/** Forum thread slugs that mirror a blog guide (detail pages are noindex). */
export const FORUM_MIRROR_THREADS = [
  { slug: 'esp-include', canonical: '/blog/esp/' },
  { slug: 'esp-setup', canonical: '/blog/esp/' },
  { slug: 'fov-settings', canonical: '/blog/fov/' },
  { slug: 'aim-smooth', canonical: '/blog/aimbot/' },
  { slug: 'shot-timing-drill', canonical: '/blog/bones/' },
  { slug: 'elite-tools', canonical: '/blog/lite-vs-pro/' },
  { slug: 'lite-pro', canonical: '/blog/lite-vs-pro/' },
  { slug: 'skin-info', canonical: '/blog/skins/' },
  { slug: 'eac-init', canonical: '/blog/eac-error/' },
  { slug: 'ext-loader', canonical: '/blog/external/' },
  { slug: 'stream-check', canonical: '/blog/stream-proof/' },
  { slug: 'hwid-check', canonical: '/blog/hwid/' },
  { slug: 'pre-install', canonical: '/blog/features/' },
  { slug: 'choose-tier', canonical: '/blog/buy-guide/' },
  { slug: 'after-patch', canonical: '/blog/patch-day/' },
  { slug: 'lite-or-pro', canonical: '/blog/lite-vs-pro/' },
  { slug: 'aim-drill-safe', canonical: '/blog/cheat-codes/' },
  { slug: 'aim-drill-host', canonical: '/blog/cheat-codes/' },
  { slug: 'practice-console', canonical: '/blog/console-tips/' },
  { slug: 'admin-official', canonical: '/blog/use-codes/' },
];