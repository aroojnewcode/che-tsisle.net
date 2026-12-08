/**
 * HEAD-check sitemap URLs (+ key assets) on the live host after deploy.
 * Usage: SITE_ORIGIN=https://che-tsisle.net node scripts/verify-live-pages.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const origin = (process.env.SITE_ORIGIN ?? 'https://che-tsisle.net').replace(/\/$/, '');
const concurrency = Number(process.env.VERIFY_CONCURRENCY) || 8;

const extraPaths = [
  '/robots.txt',
  '/sitemap-index.xml',
  '/rss.xml',
  '/favicon.ico',
  '/404.html',
  '/cheats/',
  '/compare/',
  '/go/the-isle/',
];

function readSitemapLocs(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const text = fs.readFileSync(filePath, 'utf8');
  const locs = [];
  for (const m of text.matchAll(/<loc>([^<]+)<\/loc>/g)) locs.push(m[1]);
  return locs;
}

function collectUrls() {
  const files = ['sitemap-pages.xml', 'sitemap-blog.xml', 'sitemap-forum.xml'];
  const fromSitemap = new Set();
  for (const f of files) {
    for (const loc of readSitemapLocs(path.join(dist, f))) {
      fromSitemap.add(loc.replace(/\/$/, '') + (loc.endsWith('/') ? '/' : ''));
    }
  }
  const urls = [...fromSitemap];
  for (const p of extraPaths) {
    urls.push(`${origin}${p.startsWith('/') ? p : `/${p}`}`);
  }
  return [...new Set(urls)];
}

async function headCheck(url, redirectHops = 0) {
  if (redirectHops > 8) return { url, status: 'redirect-loop', ok: false };
  const res = await fetch(url, { method: 'HEAD', redirect: 'manual' });
  const status = res.status;
  if (status >= 300 && status < 400) {
    const loc = res.headers.get('location');
    if (!loc) return { url, status, ok: false };
    const next = new URL(loc, url).href;
    return headCheck(next, redirectHops + 1);
  }
  const ok = status >= 200 && status < 300;
  return { url, status, ok };
}

async function pool(items, worker) {
  const results = [];
  let i = 0;
  async function run() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, run));
  return results;
}

if (!fs.existsSync(dist)) {
  console.error('verify-live-pages: run npm run build first (missing dist/)');
  process.exit(1);
}

const urls = collectUrls();
console.log(`Checking ${urls.length} URLs on ${origin}…`);

const results = await pool(urls, headCheck);
const failed = results.filter((r) => !r.ok);

if (failed.length) {
  console.error('\nFailed URLs:');
  for (const f of failed) {
    console.error(`  ${f.status} ${f.url}${f.note ? ` (${f.note})` : ''}`);
  }
  process.exit(1);
}

console.log(`All ${urls.length} URLs returned 2xx (checkout hops 301/302 OK).`);