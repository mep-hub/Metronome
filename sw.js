// Works offline. The page itself comes from the network when that answers
// quickly, so updates show at once; everything else is served from the cache.
const CACHE = 'metronome-v7';
const FILES = ['./', 'manifest.webmanifest', 'app-icon-180.png', 'app-icon-512.png',
  'sounds/acoustic.mp3', 'sounds/electric.mp3', 'sounds/bass.mp3',
  'sounds/piano.mp3', 'sounds/drums.mp3'];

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
  const kept = caches.match(e.request, { ignoreSearch: true });
  if (e.request.mode === 'navigate') {
    const slow = new Promise(r => setTimeout(r, 2500)).then(() => kept);
    e.respondWith(Promise.race([fresh, slow]).then(res => res || fresh).catch(() => kept.then(res => res || Response.error())));
  } else e.respondWith(kept.then(hit => hit || fresh));
});
