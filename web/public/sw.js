// Service worker: makes the app installable and quick to open.
// The game itself needs the server (WebSocket), so this only caches the page
// and its files; it never touches /ws or /healthz.
const CACHE = 'mahjong-v1'
// BASE is the folder the app is served from ('/' or e.g. '/mff/').
const BASE = new URL(self.registration.scope).pathname
const SHELL = [BASE, 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'].map((p) =>
  p.startsWith('/') ? p : BASE + p,
)

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  if (url.pathname === BASE + 'ws' || url.pathname === BASE + 'healthz') return

  if (req.mode === 'navigate') {
    // The page: always try the network first so a new version shows up at once.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(CACHE).then((c) => c.put(BASE, copy))
          return res
        })
        .catch(() => caches.match(BASE)),
    )
    return
  }

  if (url.pathname.startsWith(BASE + 'assets/')) {
    // Built files have a hash in their name and never change: cache first.
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone()
              caches.open(CACHE).then((c) => c.put(req, copy))
            }
            return res
          }),
      ),
    )
    return
  }

  // Everything else (icons, manifest): the cached copy, refreshed in the background.
  event.respondWith(
    caches.match(req).then((hit) => {
      const fresh = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone()
            caches.open(CACHE).then((c) => c.put(req, copy))
          }
          return res
        })
        .catch(() => hit)
      return hit || fresh
    }),
  )
})
