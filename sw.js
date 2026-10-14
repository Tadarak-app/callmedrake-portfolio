const CACHE = "callmedrake-shell-v6";
const SHELL = [
  "/",
  "/services",
  "/experience",
  "/societies",
  "/research",
  "/hall-of-fame",
  "/contact",
  "/manifest.webmanifest",
  "/icon.svg",
  "/turban-mark-v2.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/favicon.ico",
  "/favicon-callmedrake-v2.ico",
  "/ottoman-fleet.webp",
  "/zohaib-matchday.webp",
  "/reis.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await Promise.all(SHELL.map(async (path) => {
        try {
          const response = await fetch(path);
          if (response.ok) await cache.put(path, response);
        } catch {
          // A single optional shell asset must not prevent PWA installation.
        }
      }));
      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin || request.url.includes("/api/")) return;
  event.respondWith(
    fetch(request).then((response) => {
      if (response.ok && (request.mode === "navigate" || new URL(request.url).pathname.startsWith("/_next/static/"))) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(async () => (await caches.match(request)) || (request.mode === "navigate" ? (await caches.match("/")) : Response.error()))
  );
});
