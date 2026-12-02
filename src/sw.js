const VERSION = "v1";
const SCOPE = self.registration.scope;
const BASE = self.location.href;
const CACHE_PREFIX = `variantnn-web:${SCOPE}:`;
const CACHE_NAME = CACHE_PREFIX + VERSION;

const FILES = [
  "../",
  "./",
  "../index.html",
  "../catalog.html",
  "../form.html",
  "../styles/style.css",
  "./form.js",
  "./catalog.js",
  "./catalog-page.js",
  "./scripts.js",
  "./sw.js",
  "../images/provoda.png",
  "../images/micro.png",
  "../images/uart.png",
  "../manifest.json",
  "../images/MainScreen.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const results = await Promise.allSettled(
        FILES.map((path) => {
          const url = new URL(path, BASE);
          return cache.add(new Request(url, { cache: "reload" }));
        })
      );
      results.forEach((r, i) => {
        if (r.status === "rejected") {
          console.warn("SW: not cached", FILES[i], r.reason);
        }
      });
    })
  );
});