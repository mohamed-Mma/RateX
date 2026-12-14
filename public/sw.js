/* RateX service worker - offline-friendly caching, no build step needed. */
const VERSION = 'v1';
const SHELL = `ratex-shell-${VERSION}`;
const API = `ratex-api-${VERSION}`;
const FLAGS = `ratex-flags-${VERSION}`;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = [SHELL, API, FLAGS];
      for (const key of await caches.keys()) {
        if (key.startsWith('ratex-') && !keep.includes(key)) await caches.delete(key);
      }
      await self.clients.claim();
    })()
  );
});

async function networkFirst(req, cacheName, fallbackKey) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = (await cache.match(req)) || (fallbackKey && (await cache.match(fallbackKey)));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
  return res;
}

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  const refresh = fetch(req)
    .then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    })
    .catch(() => hit);
  return hit || refresh;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname === 'api.frankfurter.dev') {
    event.respondWith(networkFirst(req, API));
  } else if (url.hostname === 'flagcdn.com') {
    event.respondWith(cacheFirst(req, FLAGS));
  } else if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      event.respondWith(networkFirst(req, SHELL, new Request('./')));
    } else {
      event.respondWith(staleWhileRevalidate(req, SHELL));
    }
  }
});
