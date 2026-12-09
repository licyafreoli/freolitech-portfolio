const root = document.documentElement;
const $$ = selector => [...document.querySelectorAll(selector)];
const stops = ['inicio', 'pratica', 'trabalhos', 'sobre', 'contato'].map(id => document.getElementById(id));
const railLinks = $$('.rail a');
function updateRail(){
  const probe = scrollY + innerHeight * .5;
  let cur = 0;
  stops.forEach((s, i) => { if (s && s.offsetTop - innerHeight * .2 <= probe) cur = i; });
  railLinks.forEach((a, i) => i === cur ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', updateRail, { passive:true });
updateRail();

function fallback(){
  root.classList.add('world-off');
  // sem a câmera, a trajetória acende conforme cada etapa aparece
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('lit')), { rootMargin:'0px 0px -25% 0px' });
  $$('.trail li').forEach(li => io.observe(li));
}


const compact = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
if (compact || root.dataset.motion === 'off' || navigator.connection?.saveData ||
    navigator.hardwareConcurrency <= 4) {
  fallback();
} else {
  const start = () => import('./world.js')
    .then(module => module.buildWorld(document.getElementById('world'), stops))
    .catch(fallback);
  window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1800 });
    else setTimeout(start, 100);
  }, { once: true });
}
