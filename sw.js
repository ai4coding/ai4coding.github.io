// 옛 주소(ai4coding.github.io)의 서비스 워커를 거두는 판 — 옛 편집기를 저장해 둔 브라우저가 계속 옛 편집기를 보지 않게.
// 저장본(brixel-* 캐시)을 지우고 스스로 등록을 푼다. 열려 있는 탭은 새로 고치지 않는다(하던 작품을 잃지 않게).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('brixel-') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.unregister(); }));
});
