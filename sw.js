/* SD EXPRESS · caché para conexiones lentas o sin señal */
const V = 'sdx-v10';
// Todo el enlace y los 6 catálogos quedan guardados tras la primera visita (≈100 KB), así abren al instante aunque la señal sea mala
const CORE = ['./', 'catalogo.html', 'baterias.html', 'sako.html', 'carga.html', 'autos.html', 'cigarros.html', 'base.css', 'productos.css', 'productos.js', 'icons.js', 'reveal.js', 'dedup.js', 'catalogo.js', 'media/img/hero.webp', 'media/js/productos-5.js', 'media/js/productos-5.css', 'media/js/datos-carga-1.js', 'media/js/datos-autos-3.js', 'media/js/datos-cigarros-1.js'];
const PAGES = ['./', 'sako.html', 'baterias.html', 'catalogo.html', 'carga.html', 'autos.html', 'cigarros.html'];
const IMG_HOST = 'uvocdxxpitdzfwdfzdko.supabase.co';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Páginas, estilos y código propios: primero la red (con límite de espera) para que los cambios se vean al instante;
// si tarda o no hay señal, la copia guardada
function netFirst(req) {
  return new Promise((resolve) => {
    let done = false;
    const fromCache = () => caches.match(req, { ignoreSearch: true });
    const timer = setTimeout(() => fromCache().then((r) => { if (r && !done) { done = true; resolve(r); } }), 3500);
    fetch(req).then((res) => {
      clearTimeout(timer);
      if (res.ok) { const copy = res.clone(); caches.open(V).then((c) => c.put(req, copy)); }
      if (!done) { done = true; resolve(res); }
    }).catch(() => {
      clearTimeout(timer);
      fromCache().then((r) => { if (!done) { done = true; resolve(r || Response.error()); } });
    });
  });
}
// Fuentes: la copia guardada al instante y se actualiza por detrás
function staleWhileRevalidate(req) {
  return caches.open(V).then((c) => c.match(req).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
}
// Imágenes y archivos versionados: si ya están guardados no se vuelven a descargar
function cacheFirst(req) {
  return caches.open(V).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; })));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    const p = u.pathname;
    if (p === '/sw.js' || p.startsWith('/pdf/') || p.startsWith('media/videos/') || p.startsWith('/api/')) return;
    if (req.mode === 'navigate') { if (PAGES.includes(p)) e.respondWith(netFirst(req)); return; }
    if (p.startsWith('/js/') || p.startsWith('/img/') || p.startsWith('/posters/')) { e.respondWith(cacheFirst(req)); return; }
    if (/\.(css|js)$/.test(p)) e.respondWith(netFirst(req));
    return;
  }
  if (u.hostname === IMG_HOST && u.pathname.includes('/sd-express/') && /\.(webp|jpg|png)$/.test(u.pathname)) { e.respondWith(cacheFirst(req)); return; }
  if (FONT_HOSTS.includes(u.hostname)) e.respondWith(staleWhileRevalidate(req));
});
