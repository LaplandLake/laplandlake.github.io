/* Offline helper for the test page. Same logic as a typical saved-app helper. */
const VERSION = 't2';
const APP_FILES = [
  './',
  'index.html',
  'app.js',
  'images/icon.svg',
  'manifest.webmanifest',
  'content/data.json',
];

self.addEventListener('install', (event) => {
  // cache: 'reload' skips the phone's own web cache, so a new version always saves fresh files
  event.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(APP_FILES.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // The staff Supply Manager (/supply/) is a separate app: always load it fresh from the internet.
  if (new URL(req.url).pathname.includes('/supply/')) return;

  const isContent = new URL(req.url).pathname.includes('/content/');
  if (isContent) {
    // Internet first, saved copy if offline. On weak signal, don't wait more than
    // 4 seconds: show the saved copy, and keep fetching in the background for next time.
    // A server error (404, 500…) counts as a failure, so the last good copy is used instead
    // (and so does a broken file: it's checked before it can replace the good saved copy)
    const fresh = fetch(req).then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.clone().text();
      JSON.parse(text); // throws if the file is broken
      const copy = res.clone();
      caches.open(VERSION).then((c) => c.put(req, copy));
      return res;
    });
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith((async () => {
      const saved = await caches.match(req, { ignoreSearch: true });
      if (!saved) return fresh.catch(() => new Response('', { status: 503 }));
      const timer = new Promise((resolve) => setTimeout(() => resolve(saved), 4000));
      return Promise.race([fresh.catch(() => saved), timer]);
    })());
  } else {
    // Saved copy first (fast), then refresh it in the background
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        const fresh = fetch(req, { cache: 'no-cache' }).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || fresh;
      })
    );
  }
});
