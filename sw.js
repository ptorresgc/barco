// Guarda la página en el móvil para abrirla sin cobertura. Con conexión, baja la
// versión nueva por detrás y se ve la próxima vez que se abra.
const CAJA = "barco-1", ARCHIVOS = ["./", "manifest.webmanifest", "icono-192.png", "icono-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CAJA).then(c => c.addAll(ARCHIVOS))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("barco-") && x !== CAJA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const red = caches.open(CAJA).then(c => fetch(e.request, {cache: "no-cache"}).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }));
  e.waitUntil(red.catch(() => {}));
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || red));
});
