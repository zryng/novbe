// Növbəm: səhifəni internet olmayanda da açmaq üçün. Xəstə məlumatı burada saxlanmır.
const C = 'novbem-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('novbem-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // server cavabları heç vaxt keşlənmir
  const page = e.request.mode === 'navigate', key = page ? './' : e.request;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(key, k))); } return r; })
    .catch(() => caches.match(key).then(r => r || Response.error())));
});
