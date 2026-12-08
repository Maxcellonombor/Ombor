// Eski ombor ilovasining service worker'ini (asosiy domenda qolib ketgan) o'chiradi.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var clients = await self.clients.matchAll();
    clients.forEach(function (c) { c.navigate(c.url); });
  })());
});
