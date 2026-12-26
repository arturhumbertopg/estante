// Service worker da Minha estante (beta v0.0.7)
// Deixa o app abrir sem internet e guarda as capas já vistas.
const VERSAO = "estante-v0.0.7-3";
const ARQUIVOS = ["./", "index.html", "config.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png"];
const BIBLIOTECAS = ["https://cdn.jsdelivr.net/npm/@zxing/", "https://www.gstatic.com/firebasejs/"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== "capas" && k !== "libs").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function cacheFirst(nome, req) {
  return caches.open(nome).then(async c => {
    const hit = await c.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") c.put(req, res.clone());
    return res;
  });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Bibliotecas (leitor de código, Firebase): guardadas para funcionar sem internet
  if (BIBLIOTECAS.some(b => req.url.startsWith(b))) { e.respondWith(cacheFirst("libs", req)); return; }

  // Capas de outros sites
  if (req.destination === "image" && url.origin !== location.origin) { e.respondWith(cacheFirst("capas", req)); return; }

  // Arquivos do próprio app: rede primeiro, cópia guardada se estiver sem internet
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  }
});
