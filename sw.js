/* sw.js — basic offline support.
   Bump CACHE_VERSION whenever you change any file below so phones pick up the update. */
const CACHE_VERSION = "feta-v3";
const SHELL = [
  "./",
  "index.html",
  "admin.html",
  "style.css",
  "feta.css",
  "script.js",
  "config.js",
  "products.json",
  "manifest.json",
  "icon-192.png",
  "icon-512.png"
];
const MEDIA_CACHE = "feta-media-v1";
const MEDIA_MAX = 60;

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_VERSION)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION && k !== MEDIA_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trim(cacheName, max) {
  const c = await caches.open(cacheName), keys = await c.keys();
  if (keys.length > max) { await c.delete(keys[0]); trim(cacheName, max); }
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;     // never touch video range requests
  const url = new URL(req.url);

  // Never cache Supabase (data + auth) — always live
  if (url.hostname.endsWith("supabase.co")) return;

  // Cloudinary images: show cached copy fast, refresh in background (videos are not cached)
  if (url.hostname === "res.cloudinary.com") {
    if (url.pathname.includes("/video/")) return;
    e.respondWith(
      caches.open(MEDIA_CACHE).then(async cache => {
        const hit = await cache.match(req);
        const net = fetch(req).then(res => {
          if (res.ok || res.type === "opaque") { cache.put(req, res.clone()); trim(MEDIA_CACHE, MEDIA_MAX); }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Supabase JS library & FontAwesome from CDN: cache-first so the app shell opens offline
  if (url.hostname === "cdn.jsdelivr.net" || url.hostname === "cdnjs.cloudflare.com") {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(req, copy)); return res;
      }))
    );
    return;
  }

  // Own files: network-first (so edits show up), fall back to cache offline
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(req, copy)); return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match("index.html")))
    );
  }
});
