import { mediaLibrary, mediaById, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — only approved 2026 Supabase The Isle captures (no legacy RDR stills). */
export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('isle-cheats-showcase')),
  vehicleEsp: fromMedia(mediaById('isle-skin-changer')),
  combatOverlay: fromMedia(mediaById('isle-nest-site')),
  aimAssistFov: fromMedia(mediaById('isle-gameplay-hunt')),
  airEsp: fromMedia(mediaById('isle-gameplay-pvp')),
  groundEsp: fromMedia(mediaById('isle-gameplay-pack')),
  mapOverlayIcon: fromMedia(mediaById('isle-gameplay-hook')),
  hackResources: fromMedia(mediaById('isle-gameplay-pvp')),
  menuVisuals: fromMedia(mediaById('isle-cheats-showcase')),
  menuWorld: fromMedia(mediaById('isle-gameplay-hunt')),
  menuAimAssist: fromMedia(mediaById('isle-gameplay-hook')),
  menuMisc: fromMedia(mediaById('isle-nest-site')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = mediaLibrary.filter((m) => m.hero).map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  mediaLibrary.map((m) => [m.src, m.alt]),
);