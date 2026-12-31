// Works offline: answer from the cache at once, refresh it in the background.
// An update therefore shows up the second time the app is opened.
const CACHE = 'metronome-v2';
const FILES = ['./', 'manifest.webmanifest', 'app-icon-180.png', 'app-icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // drop files kept by older versions, then take over
  e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const fresh = caches.open(CACHE).then(async c => {
    const res = await fetch(e.request, { cache: 'no-cache' });
    if (res.ok) await c.put(e.request, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fresh));
});
