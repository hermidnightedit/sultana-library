// Sultana Library offline copy.
// The publish workflow replaces __BUILD__ with the commit id, so every change
// on GitHub gives readers a fresh copy the next time they open the app.
const APP = "sultana-library";
const VERSION = APP + "@__BUILD__";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./library.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + "@") && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const fonts = url.hostname.includes("fonts.g");
  if (url.origin !== location.origin && !fonts) return;

  const keep = res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  };

  // Fonts never change: saved copy first.
  if (fonts) {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(keep)));
    return;
  }

  // The app, the list of summaries and each summary: newest when online, saved copy when offline.
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(keep).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(hit => hit || (e.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))
    )
  );
});
