/** Approved The Isle screenshots — one WebP set under /images/blog/ (no duplicate /images/hero/). */
export const mediaLibrary = [
  {
    "id": "isle-cheats-showcase",
    "hero": true,
    "src": "/images/blog/isle-cheats-showcase.webp",
    "alt": "The Isle Evrima cheat showcase — ESP overlay and undetected loader on Steam PC",
    "caption": "Evrima showcase",
    "captionDesc": "Full HUD with player and dino ESP"
  },
  {
    "id": "isle-gameplay-hook",
    "hero": true,
    "src": "/images/blog/isle-gameplay-hook.webp",
    "alt": "The Isle cheat menu and ESP toggles in a live Evrima session",
    "caption": "Loader UI",
    "captionDesc": "Showcase build with overlay active"
  },
  {
    "id": "isle-gameplay-hunt",
    "hero": true,
    "src": "/images/blog/isle-gameplay-hunt.webp",
    "alt": "Nighttime forest scene in The Isle with ESP overlay on surrounding threats",
    "caption": "Forest ESP",
    "captionDesc": "Night hunt with awareness overlay"
  },
  {
    "id": "isle-gameplay-pvp",
    "hero": true,
    "src": "/images/blog/isle-gameplay-pvp.webp",
    "alt": "Jungle hunt in The Isle with tactical ESP HUD on a carnivore target",
    "caption": "Jungle PvP",
    "captionDesc": "Root ambush with distance tags"
  },
  {
    "id": "isle-gameplay-pack",
    "hero": true,
    "src": "/images/blog/isle-gameplay-pack.webp",
    "alt": "Dinosaur valley in The Isle with tactical ESP markers on players",
    "caption": "Valley awareness",
    "captionDesc": "Open terrain ESP readouts"
  },
  {
    "id": "isle-nest-site",
    "hero": true,
    "src": "/images/blog/isle-nest-site.webp",
    "alt": "The Isle gameplay screenshot with ESP boxes in a contested area",
    "caption": "Live session",
    "captionDesc": "ESP during a pack fight"
  },
  {
    "id": "isle-skin-changer",
    "hero": true,
    "src": "/images/blog/isle-skin-changer.webp",
    "alt": "The Isle cheat client showcase with ESP and module toggles",
    "caption": "HUD modules",
    "captionDesc": "Tactical overlay and menu options"
  }
] as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) {
    throw new Error(`Unknown media id: ${id}`);
  }
  return hit;
}

/** Hero carousel — skip marketing showcase still; first gameplay frame leads. */
export const heroMediaLibrary = mediaLibrary.filter((m) => m.hero).slice(1);
export const blogMediaLibrary = mediaLibrary;
