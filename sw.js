// Retire the v0.4.5/v0.4.6 cache router. No fetch handler: explicit version URLs
// and the stable launcher's localStorage pin now select releases.
// Deliberately do not delete CacheStorage, IndexedDB, or localStorage.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
