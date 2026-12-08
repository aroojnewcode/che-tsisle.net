/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Admin Commands on Official The Isle Servers?',
    description:
      'Do admin-style commands work on live EAC servers vs private practice? Thread summary + links to legit The Isle ESP setup guides on che-tsisle.net.',
  },
  'practice-console': {
    title: 'Forum: The Isle Practice Mode vs Real Cheats',
    description:
      'Separate offline drills from paid ESP loaders—how forum readers test aim & awareness safely before enabling modules on official Evrima hunts.',
  },
  'aim-drill-safe': {
    title: 'Forum: Soft Aim Drills Without Obvious Reports',
    description:
      'Community smoothing, FOV & bite-timing tips so The Isle soft aim stays subtle in carnivore vs herbivore fights on Steam official servers.',
  },
  'after-patch': {
    title: 'Forum: After a The Isle Patch—Status & Loader Check',
    description:
      'Post-update checklist: status banner, loader version, EAC errors & when to wait before launching The Isle cheats again on Steam Evrima.',
  },
  'lite-or-pro': {
    title: 'Forum: Lite or Pro for First-Time The Isle Buyers?',
    description:
      'ESP-only Lite vs Pro soft aim debate—thread links to tier comparison, upgrade path & live loader status before you checkout on che-tsisle.net.',
  },
  'aim-drill-host': {
    title: 'Forum: Private Sessions for The Isle Aim Practice',
    description:
      'Host low-pressure aim drills before enabling full Pro presets on public Evrima servers—forum tips for solo & small-group test nests.',
  },
  'esp-include': {
    title: 'Forum: What The Isle Lite Player ESP Includes',
    description:
      'Boxes, species filters, distance & stamina readouts—what Lite ESP shows in hunts vs modules that need Pro soft aim on Steam Evrima.',
  },
  'esp-setup': {
    title: 'Forum: First The Isle ESP Overlay Setup Steps',
    description:
      'New-buyer walkthrough: loader order, opacity, distance caps & squad filters before your first pack hunt on official The Isle Evrima servers.',
  },
  'fov-settings': {
    title: 'Forum: Best Soft Aim FOV for The Isle PvP',
    description:
      'Soft aim cone sizes that avoid snap-lock looks—pair targeting FOV with sensitivity & ESP range on carnivore ambush presets.',
  },
  'aim-smooth': {
    title: 'Forum: The Isle Soft Aim Smoothing Explained',
    description:
      'What smoothing sliders do in Pro aim assist—delay, humanization & reducing obvious lock-on in nest fights & open-plains chases on Evrima.',
  },
  'shot-timing-drill': {
    title: 'Forum: Bite Timing Drills on The Isle Pro',
    description:
      'Practice profiles for timing helpers—stay believable in party queue while testing Pro assist features on Steam official Evrima servers.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro—When to Upgrade Tools',
    description:
      'World ESP, radar & skin preview vs Pro soft aim—community weighs full mod menu depth for daily Evrima play & patch-week maintenance.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro Explained in Plain Terms',
    description:
      'Short tier thread—ESP-only vs aim assist, pricing sense & when HWID utilities beat buying another combat tier on The Isle Steam PC.',
  },
  'skin-info': {
    title: 'Forum: The Isle Skin Changer—What You Actually Get',
    description:
      'Client preview vs in-match cosmetics—how skin preview checkout ties to standalone unlock-all & what other players still see online.',
  },
  'eac-init': {
    title: 'Forum: The Isle EAC Failed to Initialize—Fix First',
    description:
      'Easy Anti-Cheat startup errors, antivirus blocks & verify-files steps—rule out install issues before assuming an EAC hardware ban on Steam.',
  },
  'ext-loader': {
    title: 'Forum: External The Isle Loader—How It Works',
    description:
      'External process overlays & why loaders update after EAC patches—buyer education thread linked to the full external cheat guide.',
  },
  'stream-check': {
    title: 'Forum: Hide The Isle ESP from OBS & Discord Share',
    description:
      'Stream-proof mode tests—OBS, Discord screenshare & capture card checks so ESP stays off recordings during The Isle hunt streams.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban or Bad Install? New Account vs Spoofer',
    description:
      'Hardware-flag symptoms, spoofer cleanup order & when to open HWID support tickets before rebuying The Isle Lite or Pro on the same PC.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing The Isle Cheats',
    description:
      'Pre-install checklist: live status, tier choice, EAC acceptance, Discord support & avoiding random third-party loader download links.',
  },
  'choose-tier': {
    title: 'Forum: Which The Isle Cheats Tier Should I Buy?',
    description:
      'ESP-only Lite vs Pro soft aim advice—links to products hub, Lite vs Pro guide & live status before partner checkout on che-tsisle.net.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}