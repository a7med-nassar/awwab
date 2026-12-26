const FILES = {"assets/index-BQFUolo1.css":"8b1374d66384","assets/index-PXwePcJI.js":"c210f5cd2598","content/adhkar.json":"d06fddba5a75","content/cuts/mustafa-ismail.txt":"51285a16d39c","content/cuts/raad-kurdi.txt":"03a95049b240","content/duas.json":"6ac7969e0770","content/hadiths.json":"4954efc107f0","content/ibtihalat.json":"758852648a07","content/invite.jpg":"87642df07fde","content/lessons.json":"36db73b0edc3","content/mends.txt":"438d1bf54227","content/names.json":"08fcc4f198b6","content/quran-meta.json":"de82e8ff443c","content/quran-qcf2-joined.txt":"f9e8edb70b9b","content/quran-qcf2.txt":"73d1e6ccbdb4","content/quran-uthmani.txt":"4b91f9e6e8ac","content/reciters.json":"37132096a85e","content/share.json":"c68475f61028","content/sunnah-sources.json":"361b2ff2934c","content/tafsir-moyassar.txt":"5a012172d061","content/tasbih.json":"e277b74f6cfc","fonts/amiri_quran.ttf":"e2a47644762d","fonts/kfgqpc_hafs_bold.ttf":"f1e6f7105a1f","fonts/scheherazade_medium.ttf":"060b801307ec","icon-180.png":"e897bfa6d9b0","icon-192.png":"77c9a5512681","icon-512.png":"d5e958eca9e5","icons/astrolabe.svg":"7bd368191389","icons/cordoba.svg":"78d1ebb5759b","icons/mashrabiya.svg":"2933a7acc58c","icons/mihrab.svg":"17de7f65ec18","icons/mishkah.svg":"80dc7744be54","icons/zeena.svg":"19e3a6ee56c2","index.html":"e2f3e7799588","manifest.webmanifest":"9f0bbacf66bc"};
const CACHE = 'awwab', key = f => new URL(f + '?v=' + FILES[f], registration.scope).href;
// All or nothing: a version that did not arrive whole is never used, and the one before it goes on working.
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(Object.keys(FILES).map(async f => {
    if (await cache.match(key(f))) return;
    const r = await fetch(key(f), { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status);
    // Cloudflare answers index.html by way of its folder, and a page cannot be opened from an answer that was sent on.
    await cache.put(key(f), r.redirected ? new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') } }) : r);
  }));
})()));
self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  await clients.claim();
})()));
// Safari shows a notice by itself since 18.4. Before that, and in every other browser, this does.
self.addEventListener('push', e => { const n = e.data?.json().notification; if (n) e.waitUntil(registration.showNotification(n.title, { body: n.body, lang: n.lang, dir: n.dir, tag: n.tag, icon: 'icon-192.png', data: new URL(n.navigate).search })); });
self.addEventListener('notificationclick', e => { e.notification.close(); const to = registration.scope + (e.notification.data || ''); e.waitUntil((async () => {
  const [open] = await clients.matchAll({ type: 'window' }); if (!open) return clients.openWindow(to); open.postMessage({ go: to }); return open.focus();
})()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(registration.scope)) return;
  const f = e.request.mode === 'navigate' ? 'index.html' : decodeURIComponent(u.href.split(/[?#]/)[0].slice(registration.scope.length)); if (!(f in FILES)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key(f))).then(r => r || fetch(e.request)));
});
