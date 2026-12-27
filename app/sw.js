const FILES = {"assets/index-DhiexfkM.js":"5810bc6d02f4","assets/index-DnQVHm--.css":"422715118181","content/adhkar.json":"8037ce2a31b7","content/cuts/mustafa-ismail.txt":"51285a16d39c","content/cuts/raad-kurdi.txt":"03a95049b240","content/duas.json":"d42400a31fe2","content/hadiths.json":"4954efc107f0","content/ibtihalat.json":"758852648a07","content/invite.jpg":"87642df07fde","content/learn/hajj_umrah.json":"0494ade941df","content/learn/lessons.json":"2504fe68fc98","content/learn/media/salah_qiyam.webp":"2c1f45061cf4","content/learn/media/salah_qiyam_female.webp":"1f52be306155","content/learn/media/salah_ruku.webp":"24f06c8d304d","content/learn/media/salah_ruku_female.webp":"16d0b85d38b5","content/learn/media/salah_sujud.webp":"a362e8d1b2d7","content/learn/media/salah_sujud_female.webp":"8e5056f3c008","content/learn/media/wudu_feet.webp":"efc4d9362a7d","content/learn/media/wudu_hands.webp":"fe9caef76b0a","content/learn/qa.json":"fa32a88b9f22","content/learn/sahw.json":"ad54532a45a2","content/learn/special_prayers.json":"66c9858959e0","content/lessons.json":"f0e94722b11e","content/mends.txt":"438d1bf54227","content/names.json":"08fcc4f198b6","content/quran-meta.json":"de82e8ff443c","content/quran-qcf2-joined.txt":"f9e8edb70b9b","content/quran-qcf2.txt":"73d1e6ccbdb4","content/quran-uthmani.txt":"4b91f9e6e8ac","content/reciters.json":"37132096a85e","content/share.json":"c68475f61028","content/sunnah-sources.json":"361b2ff2934c","content/tafsir-moyassar.txt":"5a012172d061","content/tasbih.json":"e277b74f6cfc","fonts/amiri_quran.ttf":"e2a47644762d","fonts/kfgqpc_hafs_bold.ttf":"f1e6f7105a1f","fonts/scheherazade_medium.ttf":"060b801307ec","icon-180.png":"e897bfa6d9b0","icon-192.png":"77c9a5512681","icon-512.png":"d5e958eca9e5","icons/astrolabe.svg":"7bd368191389","icons/cordoba.svg":"78d1ebb5759b","icons/mashrabiya.svg":"2933a7acc58c","icons/mihrab.svg":"17de7f65ec18","icons/mishkah.svg":"80dc7744be54","icons/zeena.svg":"19e3a6ee56c2","index.html":"2ad80070d17f","manifest.webmanifest":"9f0bbacf66bc"};
const CACHE = 'awwab', key = f => new URL(f + '?v=' + FILES[f], registration.scope).href;
// All or nothing: a version that did not arrive whole is never used, and the one before it goes on working.
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(Object.keys(FILES).map(async f => {
    if (await cache.match(key(f))) return;
    const r = await fetch(key(f), { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status);
    // Cloudflare answers index.html by way of its folder, and a page cannot be opened from an answer that was sent on.
    const ct = r.headers.get('Content-Type');
    await cache.put(key(f), r.redirected ? new Response(await r.blob(), ct ? { headers: { 'Content-Type': ct } } : undefined) : r);
  }));
})()));
self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  await clients.claim();
})()));
// Safari shows a notice by itself since 18.4. Before that, and in every other browser, this does.
self.addEventListener('push', e => {
  try {
    const n = e.data?.json()?.notification; if (!n) return;
    let data = ''; try { data = n.navigate ? new URL(n.navigate, registration.scope).search : ''; } catch {}
    e.waitUntil(registration.showNotification(n.title, { body: n.body, lang: n.lang, dir: n.dir, tag: n.tag, icon: 'icon-192.png', data }));
  } catch {}
});
self.addEventListener('notificationclick', e => { e.notification.close(); const to = registration.scope + (e.notification.data || ''); e.waitUntil((async () => {
  const [open] = await clients.matchAll({ type: 'window' }); if (!open) return clients.openWindow(to); open.postMessage({ go: to }); return open.focus();
})()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  let u, f;
  try {
    u = new URL(e.request.url);
    if (!u.href.startsWith(registration.scope)) return;
    f = e.request.mode === 'navigate' ? 'index.html' : decodeURIComponent(u.href.split(/[?#]/)[0].slice(registration.scope.length));
  } catch { return; }
  if (!(f in FILES)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(key(f))).then(r => r || fetch(e.request)));
});
