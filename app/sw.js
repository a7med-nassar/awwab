const FILES = {"assets/index-BNvN8bMW.js":"6b4800c38513","assets/index-yk7bWz6C.css":"8cb347628daf","content/adhkar.json":"8037ce2a31b7","content/cuts/mustafa-ismail.txt":"51285a16d39c","content/cuts/raad-kurdi.txt":"03a95049b240","content/duas.json":"d42400a31fe2","content/hadiths.json":"4954efc107f0","content/ibtihalat.json":"758852648a07","content/invite.jpg":"87642df07fde","content/learn/hajj_umrah.json":"9ae32b6830d3","content/learn/lessons.json":"b46ad64e28d3","content/learn/media/ghusl_body.webp":"e63a0a104815","content/learn/media/ghusl_head.webp":"47ca8a815f18","content/learn/media/ghusl_intention.webp":"d4d9c4989f7e","content/learn/media/ghusl_wudu.webp":"18e73898747c","content/learn/media/hayd_dhikr.webp":"267d6650ee3f","content/learn/media/hayd_purity.webp":"3abb8338e85e","content/learn/media/salah_itidal.webp":"679b1d4acb34","content/learn/media/salah_itidal_female.webp":"5285155acdd8","content/learn/media/salah_jalsa.webp":"9fcd197bc00a","content/learn/media/salah_jalsa_female.webp":"f6be9cb8e858","content/learn/media/salah_qiyam.webp":"2c1f45061cf4","content/learn/media/salah_qiyam_female.webp":"1f52be306155","content/learn/media/salah_ruku.webp":"24f06c8d304d","content/learn/media/salah_ruku_female.webp":"16d0b85d38b5","content/learn/media/salah_salam.webp":"291afbaa1fe6","content/learn/media/salah_salam_female.webp":"0a1feb5f1d31","content/learn/media/salah_sujud.webp":"a362e8d1b2d7","content/learn/media/salah_sujud_female.webp":"8e5056f3c008","content/learn/media/salah_takbir.webp":"6b4a65a411df","content/learn/media/salah_takbir_female.webp":"66b59ae9c448","content/learn/media/salah_tashahhud.webp":"5de478783a72","content/learn/media/salah_tashahhud_female.webp":"b619fdff2855","content/learn/media/tayammum_earth.webp":"9dca5701afa4","content/learn/media/tayammum_hands.webp":"a0978cc8f4b9","content/learn/media/tayammum_intention.webp":"da6940a92380","content/learn/media/tayammum_water.webp":"04e6cf948664","content/learn/media/wudu_arms.webp":"637b2c3e3ee2","content/learn/media/wudu_ears.webp":"806877018bf3","content/learn/media/wudu_face.webp":"9ba7d198295c","content/learn/media/wudu_feet.webp":"efc4d9362a7d","content/learn/media/wudu_hands.webp":"fe9caef76b0a","content/learn/media/wudu_head.webp":"9073e6cc9fd5","content/learn/media/wudu_intention.webp":"4bcd325c81cc","content/learn/media/wudu_mouth.webp":"ca0c563e6c62","content/learn/media/wudu_nose.webp":"07776ad649b3","content/learn/qa.json":"ffcaf8f3b52f","content/learn/sahw.json":"65c2989cae81","content/learn/special_prayers.json":"cf46d82773da","content/lessons.json":"f0e94722b11e","content/mends.txt":"438d1bf54227","content/names.json":"08fcc4f198b6","content/places.txt":"b7b883c13b6e","content/quran-meta.json":"de82e8ff443c","content/quran-qcf2-joined.txt":"f9e8edb70b9b","content/quran-qcf2.txt":"73d1e6ccbdb4","content/quran-uthmani.txt":"4b91f9e6e8ac","content/reciters.json":"37132096a85e","content/share.json":"c68475f61028","content/sunnah-sources.json":"361b2ff2934c","content/tafsir-moyassar.txt":"5a012172d061","content/tasbih.json":"e277b74f6cfc","fonts/amiri_quran.ttf":"e2a47644762d","fonts/kfgqpc_hafs_bold.ttf":"f1e6f7105a1f","fonts/scheherazade_medium.ttf":"060b801307ec","icon-180.png":"e897bfa6d9b0","icon-192.png":"77c9a5512681","icon-512.png":"d5e958eca9e5","icons/astrolabe.svg":"7bd368191389","icons/cordoba.svg":"78d1ebb5759b","icons/mashrabiya.svg":"2933a7acc58c","icons/mihrab.svg":"17de7f65ec18","icons/mishkah.svg":"80dc7744be54","icons/zeena.svg":"19e3a6ee56c2","index.html":"e47a936614dd","manifest.webmanifest":"9f0bbacf66bc"};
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
