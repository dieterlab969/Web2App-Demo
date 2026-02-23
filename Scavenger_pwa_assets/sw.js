const VERSION = "v0.100"
const CACHE_NAME = 'encounter-tracker-${VERSION}';

const APP_STATIC_RESOURCES = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/scavenger.json",
  "/icons/logo.png",
  "/icons/pwa-192x192.png",
  "/icons/pwa-512x512.png",
  "/images/bkground.jpg",
  "/images/sc1.png",
  "/images/sc2.png"
]

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      cache.addAll(APP_STATIC_RESOURCES);
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        }),
      );
      await clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  // when seeking an HTML page
  if (event.request.mode === "navigate") {
    // Return to the index.html page
    event.respondWith(caches.match("/"));
    return;
  }
  
  // For every other request type
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(event.request.url);
      if (cachedResponse) {
        // Return the cached response if it's available.
        return cachedResponse;
      }
      // Respond with a HTTP 404 response status.
      return new Response(null, { status: 404 });
    })(),
  );
});

// Task 4

// self.addEventListener('push', function(event) {
//   const data = event.data.json();  // Assuming the server sends JSON
//   console.log("Push message received: title = " + data.title)
//   console.log("Push message received: body = " + data.body)
//   const options = {
//       body: data.body,
//       icon: 'icons/logo.png'
//   };
//   event.waitUntil(
//       self.registration.showNotification(data.title, options)
//   );
// });
