import sharp from 'sharp';
import fs, { writeFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pngSrc = path.join(root, 'assets/brand-logo.png');
const webpSrc = path.join(root, 'assets/brand-logo.webp');
const src = fs.existsSync(pngSrc) ? pngSrc : webpSrc;

/** Strip near-black pixels so the mark works on any page background. */
async function logoWithTransparentBg(inputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const threshold = 42;
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = channels > 3 ? data[i + 3] : 255;
    if (a < 8) {
      data[i + 3] = 0;
      continue;
    }
    if (r <= threshold && g <= threshold && b <= threshold) {
      data[i + 3] = 0;
    }
  }

  return sharp(data, { raw: { width, height, channels } });
}

/** Crop to visible pixels so the skull fills the canvas instead of sitting tiny in a 900px square. */
async function cropToContent(pngPipeline) {
  const { data, info } = await pngPipeline
    .clone()
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels;
      if (data[i + 3] > 20) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }
  if (maxX <= minX || maxY <= minY) return pngPipeline;
  const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.04);
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const w = Math.min(width - left, maxX - minX + 1 + pad * 2);
  const h = Math.min(height - top, maxY - minY + 1 + pad * 2);
  return sharp(
    await pngPipeline.clone().extract({ left, top, width: w, height: h }).png().toBuffer(),
  );
}

/** Transparent tile: centered mark only (no colored background). */
async function resizeLogo(pngPipeline, size, markScale = 0.9) {
  const inner = Math.max(8, Math.round(size * markScale));
  return pngPipeline
    .clone()
    .resize(inner, inner, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: Math.floor((size - inner) / 2),
      bottom: Math.ceil((size - inner) / 2),
      left: Math.floor((size - inner) / 2),
      right: Math.ceil((size - inner) / 2),
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .sharpen()
    .png();
}

const stripped = await logoWithTransparentBg(src);
const base = await cropToContent(stripped);
const basePng = await base.png().toBuffer();
const baseSharp = sharp(basePng);

await baseSharp.clone().toFile(path.join(root, 'public/forum-logo.png'));
await baseSharp
  .clone()
  .resize(512, 512, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile(path.join(root, 'public/logo.png'));

const sizes = [
  ['favicon-16.png', 16],
  ['favicon-32.png', 32],
  ['favicon-48.png', 48],
  ['apple-touch-icon.png', 180],
  ['android-chrome-192.png', 192],
  ['android-chrome-512.png', 512],
];

for (const [name, size] of sizes) {
  const scale = size <= 32 ? 0.94 : 0.9;
  await (await resizeLogo(baseSharp, size, scale)).toFile(path.join(root, `public/${name}`));
}

function pngToIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let offset = 6 + count * 16;
  const entries = [];
  for (const png of pngBuffers) {
    const w = png.readUInt32BE(16);
    const h = png.readUInt32BE(20);
    const meta = Buffer.alloc(16);
    meta[0] = w >= 256 ? 0 : w;
    meta[1] = h >= 256 ? 0 : h;
    meta.writeUInt16LE(1, 4);
    meta.writeUInt16LE(32, 6);
    meta.writeUInt32LE(png.length, 8);
    meta.writeUInt32LE(offset, 12);
    entries.push(meta);
    offset += png.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

const p16 = await (await resizeLogo(baseSharp, 16, 0.94)).png().toBuffer();
const p32 = await (await resizeLogo(baseSharp, 32, 0.94)).png().toBuffer();
const p48 = await (await resizeLogo(baseSharp, 48, 0.92)).png().toBuffer();
writeFileSync(path.join(root, 'public/favicon.ico'), pngToIco([p16, p32, p48]));

const mark128 = await (await resizeLogo(baseSharp, 128, 0.9)).png().toBuffer();
const png64 = mark128.toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="The Isle Cheats">
  <image href="data:image/png;base64,${png64}" width="128" height="128" preserveAspectRatio="xMidYMid meet"/>
</svg>
`;
writeFileSync(path.join(root, 'public/favicon.svg'), svg);
writeFileSync(path.join(root, 'public/logo.svg'), svg);

await sharp(path.join(root, 'public/forum-logo.png'))
  .webp({ quality: 90, alphaQuality: 100 })
  .toFile(path.join(root, 'public/forum-logo.webp'));

console.log('Wrote favicon.ico bytes', readFileSync(path.join(root, 'public/favicon.ico')).length);
console.log('Wrote favicons, logo.png, forum-logo.webp, forum-logo.png');