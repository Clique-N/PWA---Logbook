const CACHE_NAME = 'logbook-cache-v8';
const URLS_CACHE = [
    '../',
    '../index.html',
    '../style.css',
    '../js/script.js',
    '../js/app.js',
    '../manifest.json',
    '../logos/logo-192x192.png',
    '../logos/logo-512x512.png',
    '../screenshots/home.png'
];

self.addEventListener("install", (event) => {

    console.log("Service Worker instalado com sucesso.");

    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_CACHE))
    )
});

self.addEventListener("activate", (event) => {

    console.log("Service Worker ativado com sucesso.");

    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all (keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        })
    )
});

self.addEventListener("fetch", (event) => {
    
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then((res) => res || fetch(event.request))
    );
})

