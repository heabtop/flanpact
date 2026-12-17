/* FlanPact PLAN PWA v0.3.14: cache public application files only. */
'use strict';

const SCOPE = new URL(self.registration.scope);
const PREFIX = 'flanpact-plan-shell:' + SCOPE.href + ':';
const CACHE = PREFIX + '0.3.14';
const FILES = [
  './index.html',
  './fonts/fonts.css',
  './css/base.css',
  './css/components.css',
  './css/layout.css',
  './css/vault.css',
  './js/app.js',
  './js/assets.js',
  './js/pwa.js',
  './js/ticker.js',
  './js/toolbar.js',
  './modules/auth.js',
  './modules/backup.js',
  './modules/calendar.js',
  './modules/event-actions.js',
  './modules/journal.js',
  './modules/navigation.js',
  './modules/notes.js',
  './modules/search.js',
  './modules/settings.js',
  './modules/storage.js',
  './modules/sync.js',
  './modules/tasks.js',
  './modules/time-input.js',
  './modules/quick-notes.js',
  './modules/note-task.js',
  './modules/mobile-overlay.js',
  './modules/touch-hold.js',
  './manifest.webmanifest',
  './favicon.ico',
  './favicon.svg',
  './favicon-16.png',
  './favicon-32.png',
  './favicon-48.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
].map(path => new URL(path, SCOPE).href);
const SHELL = FILES[0];
const ASSETS = new Set(FILES.slice(1));

self.addEventListener('install', event => {
  // All files must download successfully before this release becomes available.
  // Never take over an open editor; let the normal SW lifecycle activate updates.
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(url => new Request(url, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('authorization')) return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin) return;
  // Limit interception to the app entry points and explicitly listed public
  // assets. Never store API responses, uploads, notes or encrypted records.
  const path = url.origin + url.pathname;
  let key;
  if (request.mode === 'navigate' &&
      (path === SCOPE.href || path === SHELL)) {
    key = SHELL;
  } else if (ASSETS.has(path)) {
    key = path;
  } else {
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(request);
  })());
});
