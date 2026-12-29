importScripts('./core/sw-cache-template.js');
const CACHE_NAME = 'holiday-2027-v62';
const ASSETS = [
  './',
  './index.html',
  './data.js',
  './core/auto-media.js',
  './core/ui-interactions.js',
  './core/sw-cache-template.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './img/bg-ski.jpg',
  './img/bg-wave-desk.jpg',
  './img/bg-wave-mob.jpg',
  './img/mask-hero-land.png',
  './img/mask-hero-skiers.png',
  './assets/wk8207-qr.png',
  './assets/kuroneko-1230-qr.jpg',
  './img/logo-citysuites.png',
  './img/default-family.jpg',
  './img/default-visit.jpg',
  './img/default-business.jpg',
  './img/pass-eva.jpg',
  './img/banner-eva.jpg',
  './img/pass-kaohsiung.jpg',
  './img/pass-madarao.jpg',
  './img/pass-willer.jpg',
  './img/banner-willer.jpg',
  './img/pass-mimaru.jpg',
  './img/pass-shinkansen.jpg',
  './img/banner-shinkansen.jpg',
  './img/scene-thsr.jpg',
  './img/banner-thsr.jpg',
  './img/scene-nex.jpg',
  './img/scene-van.jpg',
  './img/banner-van.jpg',
  './img/scene-home-cello.jpg',
  './img/scene-goose.jpg',
  './img/banner-goose.jpg',
  './img/scene-mutton.jpg',
  './img/banner-mutton.jpg',
  './img/scene-weihao.png',
  './img/scene-notary.jpg',
  './img/banner-notary.jpg',
  './img/scene-niulaoda.jpg',
  './img/scene-tsuiyuan.png',
  './img/scene-dentist.png',
  './img/scene-clinic.jpg',
  './img/scene-dining-jp.jpg',
  './img/scene-dining-tw.jpg',
  './img/scene-family.jpg',
  './img/scene-zhubei.jpg',
  './img/scene-bungalow.jpg',
  './img/banner-bungalow.jpg',
  './img/scene-pediatric.png',
  './img/scene-megabank.png',
  './img/scene-kuroneko.png',
  './img/scene-shabutsu.jpg',
  './img/banner-shabutsu.jpg',
  './img/scene-hokuto.jpg',
  './img/banner-hokuto.jpg',
  './img/auto/ev-kh-household.jpg',
  './img/auto/ev-1224-errand.jpg',
  './img/auto/costco-hsinchu.jpg',
  './img/auto/hotel-royal-hsinchu.jpg',
  './img/auto/kanda-ski-gear.jpg',
  './docs/map-changi-t3.html',
  './docs/map-tpe-t2.html',
  './docs/map-nrt-t1.html',
  './docs/citysuites-receipt-73602686640610.html',
  './docs/shinkansen-receipt-E06409.html',
  './docs/shinkansen-receipt-E66043.html'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== self.TravelKitMediaCache.DYNAMIC_MEDIA_CACHE).map((k) => caches.delete(k)))
    )
      .then(() => self.TravelKitMediaCache.trimDynamicMediaCache(self.TravelKitMediaCache.DYNAMIC_MEDIA_CACHE, 25))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Cross-origin dynamic images (Wikimedia / brand icons): dynamic-media-cache, max 25, LRU eviction
  if (url.origin !== location.origin) {
    if (e.request.method === 'GET' && self.TravelKitMediaCache.isMediaRequest(e.request)) {
      e.respondWith(self.TravelKitMediaCache.handleDynamicMediaRequest(e.request, { maxEntries: 25 }));
    }
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const fetchPromise = fetch(e.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
