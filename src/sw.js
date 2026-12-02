const VERSION = "v1.0.0";
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `variantnn-web:${SCOPE}:`;
const CACHE_NAME = CACHE_PREFIX + VERSION;

const FILES = [
  "./",
  "./index.html",
  "./catalog.html",
  "./form.html",
  "./styles/style.css",
  "./src/form.js",
  "./src/catalog.js",
  "./src/catalog-page.js",
  "./src/script.js",
  "./manifest.webmanifest",
  "./images/MainScreen.png",
  "./images/micro.png",
  "./images/provoda.png",
  "./images/uart.png",
  "./images/item2.png",
  "./images/item3.png",
];

self.addEventListener("install", (event) => {
  const requests = FILES.map(
    (path) => new Request(new URL(path, SCOPE), { cache: "reload" })
  );
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(requests))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((n) => n.startsWith(CACHE_PREFIX) && n !== CACHE_NAME)
          .map((n) => caches.delete(n))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(SCOPE)) return;

  event.respondWith(
    caches.match(request).then((saved) => saved ?? fetch(request))
  );
});