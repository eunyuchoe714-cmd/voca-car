// 오프라인 실행용: 앱 파일을 휴대폰에 저장해 두고 인터넷 없이도 연다.
// 앱을 고친 뒤에는 CACHE 이름의 버전을 올려야 휴대폰이 새 파일을 받는다.
const CACHE = 'voca-1.4.0';
const FILES = ['./', './index.html', './style.css', './data.js', './ideas.js', './core.js', './app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('voca-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  // 음성 파일(a/)은 앱이 직접 따로 저장(vocaudio-1)하므로 여기서는 건드리지 않는다
  if (e.request.url.startsWith(self.registration.scope + 'a/')) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
      return res;
    }).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
