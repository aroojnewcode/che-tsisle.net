/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-the-isle-cheats': {
    title: 'What Are The Isle Cheats? ESP & Loaders Explained',
    description:
      'Learn what The Isle cheats are on Steam PC—external loaders vs fake trainer codes—and when Lite ESP or Pro soft aim fits your Evrima play style.',
  },
  'the-isle-aimbot-esp-explained': {
    title: 'The Isle Soft Aim vs ESP | How Modules Differ',
    description:
      'Soft aim, player ESP & timing helpers on Evrima—FOV, smoothing & visibility filters explained for pack fights, nest pushes & solo grow routes.',
  },
  'undetected-the-isle-cheats': {
    title: 'Undetected The Isle Cheats? EAC Labels Decoded',
    description:
      'What “undetected” means with Easy Anti-Cheat on The Isle—status lines, patch-day pauses & honest ban risk. No “unbannable forever” marketing fluff.',
  },
  'the-isle-cheats-official-servers': {
    title: 'The Isle Cheats on Official Servers | Preset Guide',
    description:
      'ESP distance, aim smoothing & radar presets for official Evrima—squad hunts vs solo grows. Tighten overlays before you queue public servers.',
  },
  'are-the-isle-cheats-safe': {
    title: 'Are The Isle Cheats Safe? EAC Ban Risk Before Buy',
    description:
      'EAC bans, player reports & what che-tsisle.net status really means—buyer checklist without “100% safe” lies. Read before you inject on Evrima.',
  },
  'cheat-codes': {
    title: 'The Isle Cheat Codes? Why Console Tricks Fail Online',
    description:
      'No official cheat menu on live The Isle servers—why console codes fail online & what private ESP / soft aim loaders actually change on Steam Evrima.',
  },
  'console-tips': {
    title: 'The Isle PC Tips vs Real Cheats | Steam Evrima',
    description:
      'Legit graphics & control tweaks vs third-party The Isle hacks—what helps FPS & awareness without tripping Easy Anti-Cheat on Steam Windows.',
  },
  'use-codes': {
    title: 'Activate The Isle Cheats After Checkout | Portal Setup',
    description:
      'Portal login, loader order, first hunt test & preset saves—post-payment setup for The Isle ESP & soft aim without leaked or sketchy downloads.',
  },
  features: {
    title: 'The Isle Cheats Features | Lite ESP vs Pro Soft Aim',
    description:
      'Full Lite vs Pro module list in plain English—dino ESP, radar, soft aim, bone select & utilities—so you pick the right tier before checkout.',
  },
  'console-cmds': {
    title: 'The Isle Admin Commands vs Paid Cheats on Steam',
    description:
      'Private host admin tools ≠ live Evrima hacks—why buyers use external ESP & soft aim loaders on official Steam servers instead of console fantasy.',
  },
  'lite-vs-pro': {
    title: 'The Isle Lite vs Pro | Which Evrima Tier to Buy?',
    description:
      'ESP-only Lite vs Pro soft aim in simple terms—who should upgrade, realistic modules & links to buy each tier after you check live loader status.',
  },
  elite: {
    title: 'The Isle Elite Tier Retired | Lite vs Pro Redirect',
    description:
      'Elite tier was retired on che-tsisle.net—compare Lite dinosaur ESP & Pro soft aim instead, with checkout links & current module tables.',
  },
  aimbot: {
    title: 'The Isle Aimbot Searches | Use Pro Soft Aim Guide',
    description:
      'Shoppers type aimbot—tune Pro soft aim instead: FOV, bone select, smoothing & visibility checks that look human on official Evrima servers.',
  },
  esp: {
    title: 'The Isle Dinosaur ESP Guide | Wallhack-Style Lite',
    description:
      'Set up player & dino ESP on Lite—boxes, distance, growth/stamina when supported & world ESP links. Stream-proof tips for busy nest fights.',
  },
  fov: {
    title: 'The Isle Soft Aim FOV vs Camera Zoom | Tune It Right',
    description:
      'Targeting FOV is not camera zoom—set soft aim cones, ESP range & minimap radar on Evrima without killing FPS or snapping like obvious aimbot.',
  },
  skins: {
    title: 'The Isle Skin Changer Guide | Local Preview Only',
    description:
      'Buy the skin changer for client-side previews—what you see vs what other players see online on Steam Evrima. Limits explained before checkout.',
  },
  'patch-day': {
    title: 'The Isle Patch Day Checklist | EAC & Loader Status',
    description:
      'After EAC or game patches: check status, verify Steam files, pause inject & read Discord #status—do not blind-launch The Isle cheats on patch day.',
  },
  hwid: {
    title: 'The Isle HWID Spoofer Guide | After EAC Hardware Ban',
    description:
      'HWID ban signs, cleanup order, fresh Steam account tests & when to run the spoofer before relaunching The Isle on the same Windows PC.',
  },
  'buy-guide': {
    title: 'How to Buy The Isle Evrima Cheats Safely | Checkout',
    description:
      'Step-by-step: pick Lite or Pro, pay on partner checkout, portal delivery & first-session test on Steam Evrima—status check included.',
  },
  bones: {
    title: 'The Isle Bone Select & Bite Radius on Pro | Tune Bites',
    description:
      'Head vs body locks, bite-radius rings & hotkey profiles for carnivore PvP on Evrima—pair with soft aim FOV from our Pro combat guide.',
  },
  'evrima-vs-legacy': {
    title: 'The Isle Evrima vs Legacy | Which Branch for Cheats?',
    description:
      'Steam branch differences for loaders—why che-tsisle.net targets Evrima first & when Horde testing branch shows on the live status page.',
  },
  'eac-error': {
    title: 'The Isle EAC Error Fix | Before You Blame Cheats',
    description:
      'Easy Anti-Cheat init failures (E-0501-style), drivers, overlays & Steam verify steps—try these fixes before buying HWID or UGC recovery tools.',
  },
  external: {
    title: 'External The Isle Cheats & Loader | Evrima Explained',
    description:
      'What external cheat & external loader mean on Steam Evrima—portal updates, no game-folder patches & how Lite vs Pro gates modules.',
  },
  'stream-proof': {
    title: 'Stream-Proof The Isle ESP | OBS & Capture Cards',
    description:
      'Hide overlays from OBS, Discord share & capture cards while keeping on-screen ESP—stream-proof toggle workflow for The Isle creators.',
  },
  'map-overlay': {
    title: 'The Isle 2D Radar & Map Overlay ESP | Lite Setup',
    description:
      'Minimap radar, distance rings & entity dots—map overlay vs on-screen ESP for carnivore chases & herbivore escapes on official Evrima.',
  },
  loot: {
    title: 'The Isle World ESP | Water, Carcasses & Plants',
    description:
      'Resource ESP for survival routing—filter water, carcasses & plants on Evrima without drowning in dots. Lite awareness module walkthrough.',
  },
  vehicles: {
    title: 'The Isle Pack Movement ESP | Radar Routing Reads',
    description:
      'Read fleeing herds & rival packs on radar—distance, species filters & river crossings on Evrima. Movement ESP, not vehicle mods from other games.',
  },
  cameras: {
    title: 'The Isle Nest & Cave ESP | Line-of-Sight Tips',
    description:
      'See nest mouths & cave angles before you burn stamina—ESP filters plus world markers on Lite for safer ambushes on official Evrima servers.',
  },
  recoil: {
    title: 'The Isle Bite Smoothing on Pro | Not Gun Recoil Myths',
    description:
      'Soft aim smoothing & stamina-aware bites on Pro—tune profiles for dinosaur PvP instead of shooter recoil myths. Conservative defaults inside.',
  },
  roles: {
    title: 'The Isle Species ESP Filters | Herbivore & Carnivore',
    description:
      'Color herbivores, carnivores & squadmates on Evrima—party checks & target priority so overlays stay readable in chaotic nest fights.',
  },
  money: {
    title: 'The Isle Fast Growth Hacks? Myths vs Real World ESP',
    description:
      'Infinite growth scams fail on live servers—how Lite world ESP helps you route water & carcasses without malware “free cheat” download traps.',
  },
  dupe: {
    title: 'The Isle Dupe Glitch Rumors | Fact Check for Buyers',
    description:
      'Unverified dupe clips vs server-side checks—why scam posts spread on Discord & what legitimate Lite/Pro modules actually do on Steam Evrima.',
  },
  free: {
    title: 'Free The Isle Cheats? GitHub & itch.io Download Risks',
    description:
      'Why “free The Isle hack” zips steal accounts—use official checkout, portal loaders & post-patch status checks on che-tsisle.net instead.',
  },
  steam: {
    title: 'Steam The Isle Cheats Setup | Windows & Evrima Branch',
    description:
      'Steam Evrima cheats need Win 10/11, EAC on & the right game branch—external loader basics before your first Lite ESP or Pro soft aim session.',
  },
  settings: {
    title: 'The Isle Cheat Settings | ESP, Soft Aim & Radar Defaults',
    description:
      'Starter presets for player ESP, world ESP, soft aim FOV & radar scale—safe first-hunt defaults after you install the portal loader on Steam PC.',
  },
  'the-isle-aimbot-silent-magic-bullet': {
    title: 'The Isle Silent Aim & Magic Bullet Myths | Support',
    description:
      'Silent aim hype vs server validation on The Isle—why “magic bullet” claims break on Evrima & what realistic Pro soft aim can actually do.',
  },
  'the-isle-scent-aim': {
    title: 'The Isle World ESP + Soft Aim Combo | Grow Routes',
    description:
      'Pair world ESP with soft aim for grow routes—distance caps, pack awareness & squad comms during nesting-ground fights. Support notes for buyers.',
  },
  'the-isle-esp-wallhack': {
    title: 'Buy The Isle ESP for Evrima Hunts | Lite Wallhack Guide',
    description:
      'What Lite ESP shows in nesting grounds—how to buy on che-tsisle.net & when to add Pro soft aim later. Support article; primary guide is /blog/esp/.',
  },
  'the-isle-auto-parry-scripts': {
    title: 'The Isle Melee Timing vs Pro Soft Aim | Close Fights',
    description:
      'Melee timing script rumors vs Pro soft aim on Evrima—what to enable in close bites & when to stay off during heavy Easy Anti-Cheat weeks.',
  },
  'the-isle-map-pvp': {
    title: 'The Isle Map Biomes, PvP & ESP Presets by Play Style',
    description:
      'Different ESP ranges & aim smoothing per biome & party PvP on Evrima—preset ideas for open plains, forests & nest-heavy official servers.',
  },
  'the-isle-anti-cheat-undetected': {
    title: 'The Isle Undetected Hacks? Kernel EAC Reality Check',
    description:
      'Kernel EAC plus server checks on The Isle—what cheats can still do, what gets blocked & how che-tsisle.net status labels update after patches.',
  },
  'the-isle-cheats-aimbot-esp': {
    title: 'Buy The Isle Cheats: ESP + Soft Aim Buyer Path',
    description:
      'Featured path: check status → pick Lite or Pro → checkout → tune presets before public hunts on Steam Evrima. One guide, fewer mistakes.',
  },
  'the-isle-accounts': {
    title: 'The Isle Banned Account? HWID, Steam ID & UGC Help',
    description:
      'Hardware vs account bans on The Isle—new Steam IDs, spoofer timing & UGC appeals before you buy Lite or Pro cheats again on the same PC.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}