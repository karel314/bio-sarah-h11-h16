const CACHE_VERSION = 'bio-sarah-h11-h16-08a13a5712';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './style.css',
  './config.json',
  './manifest.json',
  './data/vragen_H11.json',
  './data/vragen_H12.json',
  './data/vragen_H15.json',
  './data/vragen_H16.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/H11/11.3_fig1.jpeg',
  './images/H11/11.4_fig3.jpeg',
  './images/H11/11.5_fig2.jpeg',
  './images/H11/11.9_fig1.jpeg',
  './images/H11/11.9_fig3.jpeg',
  './images/H12/12.1_fig5.jpeg',
  './images/H12/12.2_fig3.jpeg',
  './images/H12/12.3_fig1.jpeg',
  './images/H15/15.2_fig1.jpeg',
  './images/H15/15.2_fig2.jpeg',
  './images/H15/15.3_fig2.jpeg',
  './images/H15/15.4_fig5.jpeg',
  './images/H15/15.4_fig6.jpeg',
  './images/H15/15.5_fig2.jpeg',
  './images/H15/15.5_fig3.jpeg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
