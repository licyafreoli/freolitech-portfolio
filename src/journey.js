/* Paradas da jornada (índice lateral), carregamento da floresta 3D e cache.
   A ordem é de propósito: primeiro o conteúdo aparece e responde; a floresta só começa a ser
   montada quando a página já está pronta. Até lá fica no lugar uma imagem da própria cena. */
const root = document.documentElement;
const $$ = s => [...document.querySelectorAll(s)];
const BASE = window.LicyaPortfolio.base;

const stops = ['inicio', 'pratica', 'trabalhos', 'sobre', 'contato'].map(id => document.getElementById(id));
const links = $$('.rail a');
let queued = false;
function updateRail(){
  queued = false;
  const probe = scrollY + innerHeight * .5;
  let cur = 0;
  stops.forEach((s, i) => { if (s.offsetTop - innerHeight * .2 <= probe) cur = i; });
  links.forEach((a, i) => i === cur ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(updateRail); } }, { passive:true });
updateRail();

/* sem 3D (sem WebGL, economia de dados ou erro): fica a imagem da cena e a trajetória acende ao aparecer */
function fallback(why){
  if (root.classList.contains('world-off')) return;
  root.classList.add('world-off');
  if (why instanceof Error) console.warn('[floresta] 3D indisponível:', why);
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('lit')), { rootMargin:'0px 0px -25% 0px' });
  $$('.trail li').forEach(li => io.observe(li));
}
const saving = navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;
const idle = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout:900 }) : setTimeout(f, 200);

function openForest(){
  if (saving || !window.WebGL2RenderingContext) return fallback();
  import(BASE + 'b/' + __WORLD__).then(m => m.start()).catch(fallback);
}
if (document.readyState === 'complete') idle(openForest); else addEventListener('load', () => idle(openForest), { once:true });

/* cache: na segunda visita tudo sai do próprio aparelho, e o site abre até sem internet */
const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
if ('serviceWorker' in navigator && (!local || /[?&]sw\b/.test(location.search)))
  addEventListener('load', () => navigator.serviceWorker.register(BASE + 'sw.js', { scope:BASE, updateViaCache:'none' }).catch(() => {}));

/* registro de visitas: horário, aparelho e cidade aproximada, sem cookies. Só conta no site publicado, e só
   carrega depois da página pronta. Sem o ID em build.mjs, nada disto existe */
if (__VISITS__ && location.hostname === __HOST__) {
  const count = () => { const s = document.createElement('script'); s.async = true; s.src = 'https://cloud.umami.is/script.js'; Object.assign(s.dataset, { websiteId:__VISITS__, domains:__HOST__, excludeHash:'true', doNotTrack:'true' }); document.head.append(s); };
  if (document.readyState === 'complete') count(); else addEventListener('load', count, { once:true });
}
