// Service worker placeholder to handle browser caching on localhost
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
