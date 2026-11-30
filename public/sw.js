const CACHE_NAME = "couple-todo-static-v2"
const OFFLINE_URL = "/offline.html"
const STATIC_PATHS = ["/_next/static/", "/fonts/", "/icons/"]

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.add(OFFLINE_URL)))
  void self.skipWaiting()
})

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith("couple-todo-static-") && key !== CACHE_NAME)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()))
})

self.addEventListener("fetch", event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== "GET" || url.origin !== self.location.origin) return

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)))
    return
  }

  if (STATIC_PATHS.some(prefix => url.pathname.startsWith(prefix))) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME)
      const cached = await cache.match(request)
      if (cached) return cached
      const response = await fetch(request)
      if (response.ok && response.type === "basic") await cache.put(request, response.clone())
      return response
    })())
  }
})
