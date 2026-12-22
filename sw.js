/* Trò chơi đã chuyển sang ndtvn.com. Bản này thay service worker cũ trên máy người chơi:
   xoá bộ nhớ đệm rồi tự gỡ, để lần mở sau vào thẳng trang chuyển hướng. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.registration.unregister()));
});
