// Service Worker: sorgt dafür, dass die App auch ohne Internet funktioniert.
// Strategie "Netz zuerst": Online gibt es immer die neueste Version,
// offline wird die zuletzt gespeicherte Version aus dem Zwischenspeicher genommen.
//
// Neue Dateien (z. B. ein neues Modul oder Bilder) hier in DATEIEN eintragen,
// damit sie schon beim ersten Besuch offline verfügbar sind.

const CACHE = 'outdoor-akademie-v10';
const DATEIEN = [
  './',
  'index.html',
  'css/style.css',
  'js/app.js',
  'js/text.js',
  'js/bilder.js',
  'js/fortschritt.js',
  'js/nachweis.js',
  'inhalte/index.js',
  'inhalte/wanderschuhe.js',
  'inhalte/regenjacken.js',
  'inhalte/rucksaecke.js',
  'inhalte/schlafsaecke.js',
  'inhalte/schlafmatten.js',
  'inhalte/kocher.js',
  'inhalte/baselayer.js',
  'inhalte/insektenschutz.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const anfrage = event.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== location.origin) return;

  event.respondWith(
    fetch(anfrage)
      .then((antwort) => {
        const kopie = antwort.clone();
        caches.open(CACHE).then((c) => c.put(anfrage, kopie));
        return antwort;
      })
      .catch(() => caches.match(anfrage, { ignoreSearch: true })
        .then((r) => r || caches.match('index.html'))),
  );
});
