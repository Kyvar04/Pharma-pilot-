// Pharma Pilote — cache hors ligne.
// Incrémenter CACHE_NAME à chaque nouvelle publication.
const CACHE_NAME = 'pharma-pilote-v2';
const CACHE_PREFIX = 'pharma-pilote-';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];
const XLSX_URL = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
const ALLOWED_EXTERNAL_HOSTS = new Set(['cdnjs.cloudflare.com']);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    // Préchargement facultatif de SheetJS : son échec ne bloque pas l'installation.
    try {
      const response = await fetch(XLSX_URL, { mode: 'cors' });
      if (response.ok) await cache.put(XLSX_URL, response);
    } catch (_) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
           .map(name => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  const allowedExternal = ALLOWED_EXTERNAL_HOSTS.has(url.hostname);
  if (!sameOrigin && !allowedExternal) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && (response.ok || response.type === 'opaque')) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      if (request.mode === 'navigate') {
        return (await cache.match('./index.html')) ||
          new Response('Application indisponible hors ligne.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
      }
      return new Response('', { status: 503, statusText: 'Offline' });
    }
  })());
});
