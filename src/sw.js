/* Cache do portfólio. O GitHub Pages só deixa guardar arquivos por 10 minutos; aqui a regra é nossa:
   · b/ (código, idiomas, fontes) tem o hash no nome → guardado para sempre, nunca envelhece
   · assets/ (imagens) → responde do cache na hora e confere uma versão nova em segundo plano
   · páginas → a rede primeiro (mudanças aparecem na hora); sem rede ou rede lenta, a cópia guardada */
const V = __VERSION__, CORE = __CORE__, SHELL = 'licya-shell-' + V, IMG = 'licya-img-1';
const base = new URL('./', self.location).href;

self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE.map(u => base + u))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // guarda também a geração anterior: uma aba antiga ainda aberta continua funcionando
  const old = (await caches.keys()).filter(k => k.startsWith('licya-shell-') && k !== SHELL);
  await Promise.all(old.slice(0, -1).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

const put = async (name, req, res) => { if (res.ok) await (await caches.open(name)).put(req, res.clone()); return res; };
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !r.url.startsWith(base)) return;
  const path = u.href.slice(base.length).split(/[?#]/)[0];
  if (path.startsWith('b/')) return e.respondWith(caches.match(r, { ignoreSearch:true }).then(hit => hit || fetch(r).then(res => put(SHELL, r, res))));
  if (path.startsWith('assets/')) return e.respondWith((async () => {
    const hit = await caches.match(r), net = fetch(r).then(res => put(IMG, r, res));
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })());
  if (r.mode === 'navigate') return e.respondWith((async () => {
    const key = u.origin + u.pathname, net = fetch(r).then(res => put(SHELL, key, res));
    const slow = new Promise(ok => setTimeout(ok, 2500));
    try { const first = await Promise.race([net, slow]); if (first) return first; } catch {}
    return (await caches.match(key)) || net.catch(async () => (await caches.match(base)) || Response.error());
  })());
});
