const FILES = {"assets/index-7a3fhtTf.js":"5bd09536cc8b","assets/index-CWS-Pmml.css":"26ce02cd60c2","content/adhkar.json":"c7941e04cc30","content/hadiths.json":"0fdea2618683","content/quran-meta.json":"7a15e0828971","content/quran-uthmani.txt":"4b91f9e6e8ac","content/sunnah-sources.json":"f8f4aa67c1d0","content/tafsir-moyassar.txt":"5a012172d061","content/tasbih.json":"e277b74f6cfc","fonts/amiri_quran.ttf":"e2a47644762d","fonts/kfgqpc_hafs_bold.ttf":"f1e6f7105a1f","fonts/scheherazade_medium.ttf":"060b801307ec","icon-180.png":"5f83e3d1ff85","icon-192.png":"681019346446","icon-512.png":"edeba048dbcd","icons/mihrab.svg":"17de7f65ec18","index.html":"1dc94899227b","manifest.webmanifest":"59e387d1ffa8"};
const CACHE = 'awwab', key = f => new URL(f + '?v=' + FILES[f], registration.scope).href;
// All or nothing: a version that did not arrive whole is never used, and the one before it goes on working.
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(Object.keys(FILES).map(async f => {
    if (await cache.match(key(f))) return;
    const r = await fetch(key(f), { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status); await cache.put(key(f), r);
  }));
})()));
self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  await clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(registration.scope)) return;
  const f = e.request.mode === 'navigate' ? 'index.html' : decodeURIComponent(u.href.split(/[?#]/)[0].slice(registration.scope.length)); if (!(f in FILES)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key(f))).then(r => r || fetch(e.request)));
});
