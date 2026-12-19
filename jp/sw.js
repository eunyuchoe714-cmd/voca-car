// 오프라인 실행용: 앱 파일을 휴대폰에 저장해 두고 인터넷 없이도 연다.
// 앱을 고친 뒤에는 CACHE 이름의 버전을 올려야 휴대폰이 새 파일을 받는다.
const CACHE = 'jvoca-1.2.0';
const FILES = ['./', './index.html', './style.css', './data.js', './ex.js', './app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // 같은 사이트의 영어 단어 앱 캐시(voca-*)는 건드리지 않는다
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jvoca-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !u.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  e.respondWith(
    caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
      return res;
    }).catch(() => e.request.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : Response.error()))
  );
});
