/**
 * Cloudflare Worker entry (plain .mjs — no TS/.mjs cross-bundle issues).
 * 301 alternate hosts → https://che-tsisle.net, 302 /go/* checkout, then static assets.
 */
const CANONICAL_HOST = 'che-tsisle.net';

const ALIAS_HOSTS = new Set([
  'reddead2cheats.net',
  'www.reddead2cheats.net',
  'isle-cheats.com',
  'www.isle-cheats.com',
  'isle-hacks.net',
  'www.isle-hacks.net',
  'buyislecheats.org',
  'www.buyislecheats.org',
]);

/** Keep in sync with src/config/checkout-redirects.mjs */
const CHECKOUT_BY_PATH = new Map([
  [
    '/go/the-isle/',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fthe-isle-novaxware&sf=zadeyo',
  ],
  [
    '/go/the-isle',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fthe-isle-novaxware&sf=zadeyo',
  ],
  [
    '/go/cloud-dma/',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
  ],
  ['/go/cloud-dma', 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fcloud-dma&sf=zadeyo'],
  [
    '/go/skin-changer/',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  ],
  [
    '/go/skin-changer',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  ],
  [
    '/go/hwid-spoofer/',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  ],
  [
    '/go/hwid-spoofer',
    'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  ],
  ['/go/ugc/', 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fugc&sf=zadeyo'],
  ['/go/ugc', 'https://zadeyo.com/go/UROOJ?to=%2Fproducts%2Fugc&sf=zadeyo'],
]);

function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_BY_PATH.get(pathname);
  if (direct) return direct;
  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_BY_PATH.get(`${pathname}/`) ?? null;
  }
  return null;
}

function needsHostRedirect(request, url) {
  const host = url.hostname.toLowerCase();
  if (ALIAS_HOSTS.has(host)) return true;
  if (host !== CANONICAL_HOST && host !== `www.${CANONICAL_HOST}`) return false;

  const forwarded = (request.headers.get('x-forwarded-proto') ?? '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = forwarded || url.protocol.replace(':', '');
  return host.startsWith('www.') || proto === 'http';
}

/** HTML routes without extension → trailing slash (matches Astro canonical URLs). */
function assetRequestFor(request) {
  const url = new URL(request.url);
  const { pathname } = url;
  if (
    pathname !== '/' &&
    !pathname.endsWith('/') &&
    !/\.[a-z0-9]+$/i.test(pathname)
  ) {
    url.pathname = `${pathname}/`;
    return new Request(url.toString(), request);
  }
  return request;
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);

      if (needsHostRedirect(request, url)) {
        url.protocol = 'https:';
        url.hostname = CANONICAL_HOST;
        return Response.redirect(url.toString(), 301);
      }

      const checkoutTarget = resolveCheckoutPathRedirect(url.pathname);
      if (checkoutTarget) {
        return Response.redirect(checkoutTarget, 302);
      }

      if (!env?.ASSETS?.fetch) {
        return new Response('Static assets binding missing (ASSETS).', {
          status: 503,
          headers: { 'content-type': 'text/plain; charset=utf-8' },
        });
      }

      return env.ASSETS.fetch(assetRequestFor(request));
    } catch (err) {
      console.error('worker.fetch failed', err);
      return new Response('Internal error', {
        status: 500,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }
  },
};