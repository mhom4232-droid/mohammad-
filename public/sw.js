
const CACHE_NAME = 'madrast-muhammad-v2';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/index.tsx',
  'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap'
];

// Imperial Install Logic
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Madrast Muhammad Cache Initialized');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Elite Activation: Cleanup old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) return caches.delete(name);
        })
      );
    })
  );
});

// Stale-While-Revalidate Strategy for maximum performance
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, networkResponse.clone());
        });
        return networkResponse;
      });
      return cachedResponse || fetchPromise;
    })
  );
});

// Background Sync for Offline Grading
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-student-progress') {
    console.log('Architectural Sync Triggered: Processing offline grades...');
    // Implementation delegated to client-side OfflineSync.ts
  }
});
