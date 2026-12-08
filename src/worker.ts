/**
 * Cloudflare Worker: 301 www/http (+ alternate hosts) → https://che-tsisle.net,
 * 302 /go/* checkout hops, then static assets.
 * Requires assets.run_worker_first = true so this runs before index.html is served.
 */
import { resolveCheckoutPathRedirect } from './config/checkout-redirects.mjs';

export interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'che-tsisle.net';
/** Alternate domains → 301 to CANONICAL_HOST (must not include the canonical host itself). */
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

function needsHostRedirect(request: Request, url: URL): boolean {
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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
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

    return env.ASSETS.fetch(request);
  },
};