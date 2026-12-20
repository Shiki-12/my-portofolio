/* Versioned Service Worker for Fatar Gaza Next.js Portfolio */
const CACHE_NAME = "miku-porto-anim-v10";
const SHELL_URLS = [
  "/",
  "/favicon.ico",
  "/assets/img/icons/favicon-48x48.png",
  "/assets/img/icons/favicon.svg",
  "/assets/img/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        await Promise.all(
          SHELL_URLS.map((u) =>
            fetch(new Request(u, { cache: "force-cache" }))
              .then((res) => (res && res.ok ? cache.put(u, res) : null))
              .catch(() => null)
          )
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("miku-porto-") && key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isStaticMediaOrNextAsset(request, url) {
  const dest = request.destination;
  if (dest === "image" || dest === "font") return true;
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith("/assets/")) return true;
    if (url.pathname.startsWith("/_next/static/")) return true;
  }
  return false;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.hostname === "api.github.com") return;
  if (url.pathname.startsWith("/api/")) return;
  if (url.pathname === "/demo_view.png") return;
  if (url.protocol !== "http:" && url.protocol !== "https:") return;
  if (url.pathname.startsWith("/_next/webpack-hmr")) return;

  // Static media, Next static bundles & fonts: Cache-first + background refresh
  if (isStaticMediaOrNextAsset(request, url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request, { ignoreSearch: url.origin === self.location.origin });
        if (cached) {
          event.waitUntil(
            fetch(request, { cache: "no-cache" })
              .then((fresh) => {
                if (fresh && (fresh.ok || fresh.type === "opaque")) {
                  return cache.put(request, fresh.clone());
                }
                return null;
              })
              .catch(() => null)
          );
          return cached;
        }
        try {
          const networkRes = await fetch(request);
          if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
            await cache.put(request, networkRes.clone());
          }
          return networkRes;
        } catch {
          return new Response("", { status: 504, statusText: "Offline" });
        }
      })
    );
    return;
  }

  // Document navigations: Network-first with cache fallback
  if (request.mode === "navigate" || request.destination === "document") {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cacheKey = "/";
        try {
          const networkRes = await fetch(request);
          if (networkRes && networkRes.ok) {
            await cache.put(cacheKey, networkRes.clone());
          }
          return networkRes;
        } catch {
          const fallback = await cache.match(cacheKey, { ignoreSearch: true });
          return fallback || new Response("Offline", { status: 503, statusText: "Offline" });
        }
      })
    );
  }
});
