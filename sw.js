/* Tiene tutto il gioco nel telefono: dopo la prima apertura funziona senza internet.
   Quando cambi un file del gioco, aumenta VERSIONE: i telefoni si aggiornano da soli alla riapertura. */
const VERSIONE = 'evvove-4.0.0';
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'css/fonts.css', 'css/style.css', 'css/oriz.css', 'css/mondo.css', 'css/merc.css', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  ...['cast', 'accessori', 'data', 'places', 'sprites', 'minis', 'minis2', 'minis3', 'minis4', 'spiega', 'audio', 'arcade', 'leva', 'tasti', 'net', 'level', 'mondo', 'vita', 'mercato', 'sala', 'app'].map(f => `js/${f}.js`)];
addEventListener('install', e => e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('evvove-') && n !== VERSIONE).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.apk')) return;
  e.respondWith(caches.open(VERSIONE).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
