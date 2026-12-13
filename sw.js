const CACHE_NAME = "chunkflow-cache-v1";
const ASSETS = ["/", "/index.html", "/manifest.json", "/data/chunks-master.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
