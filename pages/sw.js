// Offline-Speicher: legt alle Dateien einer Fassung gemeinsam ab. Eine neue Fassung übernimmt erst beim nächsten Start (siehe app.js).
const NAME = 'thump-', ID = '__ID__', FILES = ['__FILES__'];
addEventListener('install', e => e.waitUntil(caches.open(NAME + ID).then(c => c.addAll(FILES.map(f => new Request(f, { cache:'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(NAME) && n !== NAME + ID).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'start') skipWaiting(); });
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(NAME + ID).then(c => c.match(e.request, { ignoreSearch:true })).then(r => r || fetch(e.request))); });
