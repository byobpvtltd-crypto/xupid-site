/* Keeps copies of pages on the visitor's device. A copy opens at once and is refreshed in the background.
   A page copy older than 12 hours is only used if the network takes over 2 seconds or fails.
   To switch this off: publish a sw.js that deletes the caches and calls registration.unregister(). Do not just delete the file. */
const STORE = 'xupid-1', OLD = 12 * 3600e3, SLOW = 2000;
const FIRST = ['/', '/quiz.html', '/games.html', '/date-ideas.html', '/daily.html', '/download.html', '/join', '/safety.html'];

self.addEventListener('install', e => {
  self.skipWaiting();
  if (self.navigator.connection?.saveData) return;
  e.waitUntil(caches.open(STORE).then(c => Promise.allSettled(FIRST.map(u => fetch(u).then(r => keep(c, u, r))))));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== STORE) await caches.delete(k);
  await self.registration.navigationPreload?.enable();
  await self.clients.claim();
})()));

const keep = async (c, key, r) => { if (r.ok && r.status === 200 && !r.redirected && r.type === 'basic') {
  await c.put(key, r.clone());
  if (key.includes('?v=')) for (const k of await c.keys(key, { ignoreSearch: true })) if (k.url !== key) await c.delete(k); // drop older versions of the same file
} return r; };
const age = r => Date.now() - (Date.parse(r.headers.get('date')) || 0);

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), page = q.mode === 'navigate';
  if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range')) return;
  if (!page && !u.pathname.startsWith('/assets/')) return; // answer totals, the waitlist and everything else go straight to the server
  if (u.pathname === '/count' || u.pathname === '/join-list' || u.pathname.startsWith('/cdn-cgi/')) return;
  // One copy per page, whatever is after the ? in the link. Files keep their ?v= because it marks the version.
  const key = page ? u.origin + u.pathname : q.url;
  e.respondWith((async () => {
    const c = await caches.open(STORE), had = await c.match(key);
    if (had && !page && u.searchParams.has('v')) return had;
    let saved;
    const net = (async () => { const r = (page && await e.preloadResponse) || await fetch(q); saved = keep(c, key, r.clone()); return r; })(); // shown while it is still arriving, saved alongside
    e.waitUntil(net.then(() => saved).catch(() => {}));
    if (!had) return net;
    if (!page || age(had) < OLD) return had;
    return Promise.race([net.catch(() => had), new Promise(r => setTimeout(r, SLOW, had))]);
  })());
});
