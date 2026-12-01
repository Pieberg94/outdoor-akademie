// Service Worker: sorgt dafür, dass die App auch ohne Internet funktioniert.
// Strategie "Netz zuerst": Online gibt es immer die neueste Version,
// offline wird die zuletzt gespeicherte Version aus dem Zwischenspeicher genommen.
//
// Neue Dateien (z. B. ein neues Modul oder Bilder) hier in DATEIEN eintragen,
// damit sie schon beim ersten Besuch offline verfügbar sind.

const CACHE = 'outdoor-akademie-v22';
const DATEIEN = [
  './',
  'index.html',
  'css/style.css',
  'js/app.js',
  'js/text.js',
  'js/bilder.js',
  'js/fortschritt.js',
  'js/nachweis.js',
  'js/topo.js',
  'js/gipfelbuch.js',
  'inhalte/index.js',
  'inhalte/wanderschuhe.js',
  'inhalte/regenjacken.js',
  'inhalte/rucksaecke.js',
  'inhalte/schlafsaecke.js',
  'inhalte/schlafmatten.js',
  'inhalte/kocher.js',
  'inhalte/baselayer.js',
  'inhalte/insektenschutz.js',
  'inhalte/winterjacken.js',
  'inhalte/regenhosen.js',
  'inhalte/radtaschen.js',
  'inhalte/gespraeche.js',
  'inhalte/glossar.js',
  'manifest.webmanifest',
  'icons/icon.svg?v=2',
  'icons/icon-192.png?v=2',
  'icons/icon-512.png?v=2',
  'icons/icon-maskable-192.png?v=2',
  'icons/icon-maskable-512.png?v=2',
  'icons/apple-touch-icon.png?v=2',
];

// Beim Installieren den Browser-Zwischenspeicher umgehen ('reload'),
// sonst landen eventuell noch alte Dateien im Offline-Speicher.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(DATEIEN.map((url) => new Request(url, { cache: 'reload' })))),
  );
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

  // 'no-cache': immer beim Server nachfragen, ob es eine neuere Version gibt
  // (bei unveränderten Dateien antwortet der Server kurz mit „unverändert“).
  event.respondWith(
    fetch(anfrage, { cache: 'no-cache' })
      .then((antwort) => {
        const kopie = antwort.clone();
        caches.open(CACHE).then((c) => c.put(anfrage, kopie));
        return antwort;
      })
      .catch(() => caches.match(anfrage, { ignoreSearch: true })
        .then((r) => r || caches.match('index.html'))),
  );
});
