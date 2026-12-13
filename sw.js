/* Versioned Service Worker for Fatar Gaza Hatsune Miku Portfolio */
importScripts('./assets-list.js');

const CACHE_VERSION = (self.PORTFOLIO_ASSETS && self.PORTFOLIO_ASSETS.cacheVersion) || 'v1';
const CACHE_NAME = `miku-porto-${CACHE_VERSION}`;

const SHELL_URLS = (self.PORTFOLIO_ASSETS && self.PORTFOLIO_ASSETS.shell) || [
  './',
  'index.html',
  'style.css',
  'assets-list.js',
  'data.js',
  'script.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const urls = Array.from(new Set(SHELL_URLS.filter((u) => !u.startsWith('assets/'))));
      await Promise.all(
        urls.map((u) =>
          fetch(new Request(u, { cache: 'force-cache' }))
            .then((res) => (res && res.ok ? cache.put(u, res) : null))
            .catch(() => null)
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('miku-porto-') && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      ))
      .then(() => self.clients.claim())
  );
});

function isImageOrFont(request, url) {
  const dest = request.destination;
  if (dest === 'image' || dest === 'font') return true;
  if (url.hostname === 'fonts.gstatic.com') return true;
  if (url.origin === self.location.origin && url.pathname.includes('/assets/')) return true;
  return false;
}

function isFontStylesheet(url) {
  return url.hostname === 'fonts.googleapis.com';
}

function isDocumentOrCode(request, url) {
  const dest = request.destination;
  if (dest === 'document' || dest === 'style' || dest === 'script') return true;
  if (url.origin === self.location.origin) {
    return /\.(html|css|js)$/i.test(url.pathname) || url.pathname === '/';
  }
  return false;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never intercept GitHub API requests (handled by app localStorage cache)
  if (url.hostname === 'api.github.com') return;

  // Ignore non-http(s) schemes (e.g. chrome-extension)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // 1. Images, static assets, and fonts: Cache-first + background refresh (no-cache)
  if (isImageOrFont(request, url) || isFontStylesheet(url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request, { ignoreSearch: url.origin === self.location.origin });
        if (cached) {
          event.waitUntil(
            fetch(request, { cache: 'no-cache' })
              .then((fresh) => {
                if (fresh && (fresh.ok || fresh.type === 'opaque')) {
                  return cache.put(request, fresh.clone());
                }
                return null;
              })
              .catch(() => null)
          );
          return cached;
        }

        // First visit: fetch once from network and cache
        try {
          const networkRes = await fetch(request);
          if (networkRes && (networkRes.ok || networkRes.type === 'opaque')) {
            await cache.put(request, networkRes.clone());
          }
          return networkRes;
        } catch (err) {
          return new Response('', { status: 504, statusText: 'Offline' });
        }
      })
    );
    return;
  }

  // 2. HTML, CSS, JS, data.js: Network-first, cache fallback
  if (isDocumentOrCode(request, url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        // Strip ?sw=1 when matching navigation document cache
        const cacheKey = request.mode === 'navigate' ? 'index.html' : request;
        try {
          const networkRes = await fetch(request);
          if (networkRes && networkRes.ok) {
            await cache.put(cacheKey, networkRes.clone());
          }
          return networkRes;
        } catch (_) {
          const fallback = await cache.match(cacheKey, { ignoreSearch: true });
          if (fallback) return fallback;
          if (request.mode === 'navigate') {
            const rootFallback = await cache.match('./');
            if (rootFallback) return rootFallback;
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        }
      })
    );
  }
});
