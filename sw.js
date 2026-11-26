// Philadelphia Campus - PWA Service Worker
const CACHE_NAME = 'philly-campus-v1';
const STATIC_ASSETS = [
    '/',
    '/static/css/custom.css',
    '/static/js/app.js',
    '/static/images/logo_icon_192.png',
    '/static/images/logo_icon_512.png',
    '/static/manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS).catch((err) => console.log('Cache pre-fetch skipped', err));
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    // Network-first strategy for dynamic forum posts
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
