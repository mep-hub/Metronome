// Works offline and opens at once, as everything comes from the phone's copy.
// A new version is fetched in the background; the page then reloads itself.
const CACHE = 'metronome-v9'; // the same as VERSION in index.html
const FILES = ['./', 'manifest.webmanifest', 'app-icon-180.png', 'app-icon-512.png',
  'sounds/acoustic.mp3', 'sounds/electric.mp3', 'sounds/bass.mp3',
  'sounds/piano.mp3', 'sounds/drums.mp3'];

async function install() {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))); // asks the server, but only downloads what changed
  const page = await (await c.match('./')).text();
  if (!page.includes(CACHE)) throw new Error('The new page is not out yet'); // tried again next time
  await self.skipWaiting();
}
async function activate() {
  await self.clients.claim(); // first, so that the older worker can't put its copy back
  // only this app's older copies: other apps can share this address
  for (const k of await caches.keys()) if (k.startsWith('metronome-') && k !== CACHE) await caches.delete(k);
}
async function answer(request) {
  const c = await caches.open(CACHE);
  return await c.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true }) || fetch(request);
}

self.addEventListener('install', e => e.waitUntil(install()));
self.addEventListener('activate', e => e.waitUntil(activate()));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && e.request.url.startsWith(self.registration.scope)) e.respondWith(answer(e.request));
});
