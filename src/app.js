/* Licya Oliveira — portfólio. Interface: idiomas, filtro, painel do projeto, contato.
   A página já chega pronta do gerador (textos, cards e contagens no idioma certo);
   este arquivo só dá vida a ela e refaz os textos quando a pessoa troca de idioma. */
import { works } from './content.js';
import { cardHTML, sealHTML, countText, showingText, mailto, pic } from './cards.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const motionOn = () => root.dataset.motion === 'on';
const store = {
  get(k){ try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v){ try { localStorage.setItem(k, v); } catch {} }
};
// raiz do site, qualquer que seja a página de idioma aberta
const BASE = new URL('../', document.currentScript.src).href;
const A = (k, ext) => `${BASE}assets/${k}.${ext}`;

/* ---------------- idiomas ----------------
   Cada página traz o dicionário do seu idioma; os outros só são baixados se a pessoa escolher. */
let D = JSON.parse($('#dict').textContent);
const loaded = { [D.code]:D };
const t = k => D.str[k], tx = k => D.ui[k], T = w => D.works[w.id];
const seal = w => sealHTML(w, A);

const langBtn = $('.lang'), langList = $('.lang-list');
const pageOf = code => BASE + (code === 'en' ? '' : code + '/');
let fixedPaths = false;
// ao trocar de idioma o endereço muda (/pt/, /de/…) sem recarregar: os caminhos relativos viram absolutos antes
function fixPaths(){
  if (fixedPaths) return; fixedPaths = true;
  $$('img[src]').forEach(i => { i.src = i.src; });
  $$('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="manifest"]').forEach(l => { l.href = l.href; });
  $$('source[srcset],img[srcset]').forEach(s => { s.srcset = s.srcset.split(',').map(p => { const [u, d] = p.trim().split(/\s+/); return new URL(u, document.baseURI).href + (d ? ' ' + d : ''); }).join(', '); });
  $$('a[data-lang]', langList).forEach(a => { a.href = pageOf(a.dataset.lang); });
}
async function setLang(code){
  if (code === D.code) return;
  root.classList.add('is-switching');
  try {
    loaded[code] ||= await (await fetch(BASE + 'b/' + __DICTS__[code])).json();
  } catch { location.href = pageOf(code); return; }
  fixPaths();
  D = loaded[code]; store.set('lang', code);
  history.replaceState(null, '', pageOf(code) + location.search + location.hash);
  applyLang();
  root.classList.remove('is-switching');
}
// quem entrou pelo endereço principal foi trazido para cá pelo idioma do navegador: o endereço volta a ser o
// principal, para que o link copiado da barra abra no idioma de quem receber
try { if (sessionStorage.getItem('raiz')) { sessionStorage.removeItem('raiz'); fixPaths(); history.replaceState(null, '', BASE + location.search + location.hash); } } catch {}
function applyLang(){
  root.lang = D.html;
  $$('[data-i18n]').forEach(el => { const v = tx(el.dataset.i18n); if (v != null) el.textContent = v; });
  $$('[data-i18n-attr]').forEach(el => { const [a, k] = el.dataset.i18nAttr.split(':'); const v = tx(k); if (v != null) el.setAttribute(a, v); });
  document.title = D.meta.title;
  $('meta[name="description"]')?.setAttribute('content', D.meta.desc);
  $('link[rel="canonical"]')?.setAttribute('href', $(`link[hreflang="${D.html}"]`)?.href || '');
  $('.lang-cur').textContent = D.code.toUpperCase();
  $$('a', langList).forEach(b => b.setAttribute('aria-current', String(b.dataset.lang === D.code)));
  $$('.mail,.mail-cta').forEach(a => { a.href = mailto(D); });
  $('.copy-state').textContent = t('copy');
  splitManifesto();
  updateMotionLabel();
  renderBrands();
  $$('.craft').forEach(c => { $('.craft-count', c).textContent = countText(D, works.filter(w => w.group === c.dataset.filter).length); });
  if (sheet.open && current) fillCase(current, viewIndex);
  document.dispatchEvent(new CustomEvent('portfolio:lang'));
}
// menu de idiomas: abre com clique/Enter, setas percorrem, Esc fecha e devolve o foco
function setLangOpen(open, focus){
  langList.hidden = !open; langBtn.setAttribute('aria-expanded', String(open));
  if (open) ($('[aria-current="true"]', langList) || $('a', langList)).focus();
  else if (focus) langBtn.focus();
}
langBtn.addEventListener('click', () => { hint?.remove(); setLangOpen(langList.hidden); });
// abrir em outra aba também conta como escolha; sem isso o endereço principal voltaria ao idioma do navegador
const choose = e => { const b = e.target.closest('a[data-lang]'); if (b) store.set('lang', b.dataset.lang); return b; };
langList.addEventListener('auxclick', choose);
langList.addEventListener('click', e => {
  const b = choose(e); if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); setLangOpen(false, true); setLang(b.dataset.lang);
});
langList.addEventListener('keydown', e => {
  const items = $$('a', langList), i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus(); }
  else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); items[e.key === 'Home' ? 0 : items.length - 1].focus(); }
  else if (e.key === 'Escape') { e.preventDefault(); setLangOpen(false, true); }
  else if (e.key === 'Tab') setLangOpen(false);
});
document.addEventListener('click', e => { if (!langList.hidden && !e.target.closest('.lang-menu')) setLangOpen(false); });

/* no endereço principal o idioma já vem do navegador (ver o início de index.html). O convite só aparece para
   quem abriu o link direto de um idioma que não é o seu, por exemplo /pt/ num navegador em alemão */
let hint = null;
{
  const want = (navigator.languages || [navigator.language]).map(l => l.slice(0, 2)).find(l => __SUGGEST__[l]);
  if (want && want !== D.code && !store.get('lang')) {
    hint = document.createElement('button');
    hint.type = 'button'; hint.className = 'lang-hint'; hint.lang = want; hint.textContent = __SUGGEST__[want];
    hint.addEventListener('click', () => { hint.remove(); store.set('lang', want); setLang(want); });
    $('.lang-menu').append(hint);
    addEventListener('scroll', function off(){ if (scrollY > innerHeight * .9) { hint.remove(); removeEventListener('scroll', off); } }, { passive:true });
  }
}

/* ---------------- movimento ---------------- */
const motionBtn = $('.motion-toggle');
function updateMotionLabel(){
  motionBtn.setAttribute('aria-pressed', String(!motionOn()));
  motionBtn.textContent = motionOn() ? t('motionOff') : t('motionOn');
}
motionBtn.addEventListener('click', () => {
  root.dataset.motion = motionOn() ? 'off' : 'on';
  store.set('motion', root.dataset.motion);
  root.classList.toggle('js-motion', motionOn());
  $$('.reveal').forEach(el => el.classList.add('is-in'));
  updateMotionLabel(); manifestoProgress();
});
document.addEventListener('visibilitychange', () => root.classList.toggle('is-hidden-tab', document.hidden));

/* ---------------- cabeçalho ---------------- */
const topbar = $('.topbar');
const darkSections = $$('main > section');
let lastY = scrollY;
function onScroll(){
  const y = scrollY;
  topbar.classList.toggle('is-scrolled', y > 30);
  const probe = 40;
  topbar.classList.toggle('on-dark', darkSections.some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; }));
  if (y > lastY + 6 && y > 500 && !sheet.open) topbar.classList.add('is-hidden');
  else if (y < lastY - 6) topbar.classList.remove('is-hidden');
  lastY = y;
  manifestoProgress();
}
addEventListener('scroll', onScroll, { passive:true });
const navLinks = $$('.topbar nav a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  navLinks.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
}), { rootMargin:'-45% 0px -50% 0px' });
['inicio','pratica','trabalhos','sobre','contato'].forEach(id => spy.observe(document.getElementById(id)));

/* ---------------- manifesto: as palavras acendem com a rolagem ---------------- */
const manifesto = $('.manifesto-text');
let words = [];
function splitManifesto(){
  const text = manifesto.textContent.trim();
  manifesto.setAttribute('aria-label', text);
  manifesto.innerHTML = text.split(/\s+/).map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
  words = $$('.w', manifesto);
  manifestoProgress();
}
function manifestoProgress(){
  if (!words.length) return;
  const r = manifesto.getBoundingClientRect();
  const p = motionOn() ? Math.max(0, Math.min(1, (innerHeight * .82 - r.top) / (r.height + innerHeight * .3))) : 1;
  const lit = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle('on', i < lit));
}

/* ---------------- marcas ---------------- */
const brandsEl = $('#brands');
let filter = 'all';
const nearObs = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-near', e.isIntersecting)), { rootMargin:'-47% 0px -47% 0px' });
function renderBrands(){
  brandsEl.innerHTML = works.map(w => cardHTML(w, D, A)).join('');
  wireBrands();
  applyFilter(filter, false);
  document.dispatchEvent(new CustomEvent('portfolio:brands'));
}
// no toque não existe hover: a lanterna ilumina o card que está no meio da tela
function wireBrands(){
  nearObs.disconnect();
  if (!matchMedia('(hover:hover)').matches) $$('.brand-card', brandsEl).forEach(c => nearObs.observe(c));
}
/* Filtro com FLIP: quem sai se recolhe, quem fica desliza até o novo lugar,
   quem entra emerge. Um novo clique cancela a sequência anterior. */
const EASE_OUT = 'cubic-bezier(.22,.8,.24,1)', EASE_IO = 'cubic-bezier(.65,0,.45,1)';
let filterRun = 0;
async function applyFilter(f, animate = true){
  filter = f;
  const run = ++filterRun;
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
  const cards = $$('.brand-card', brandsEl);
  const shows = c => f === 'all' || c.dataset.group === f;
  const status = () => { $('#filter-status').textContent = showingText(D, cards.filter(shows).length, f === 'all' ? '' : D.groups[f]); };
  if (!animate || !motionOn() || !Element.prototype.animate) { cards.forEach(c => c.classList.toggle('is-out', !shows(c))); status(); return; }

  const leaving = cards.filter(c => !c.classList.contains('is-out') && !shows(c));
  const outs = leaving.map(c => c.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'scale(.94)' }], { duration:320, easing:EASE_IO, fill:'forwards' }));
  await Promise.all(outs.map(a => a.finished.catch(() => {})));
  if (run !== filterRun) { outs.forEach(a => a.cancel()); return; }

  const first = new Map(cards.filter(c => !c.classList.contains('is-out')).map(c => [c, c.getBoundingClientRect()]));
  cards.forEach(c => { c.getAnimations().forEach(a => a.cancel()); c.classList.toggle('is-out', !shows(c)); c.classList.remove('pre'); });
  let k = 0;
  cards.filter(shows).forEach(c => {
    const last = c.getBoundingClientRect(), was = first.get(c);
    if (was) {
      const dx = was.left - last.left, dy = was.top - last.top;
      if (Math.abs(dx) + Math.abs(dy) > 1) c.animate([{ transform:`translate(${dx}px,${dy}px)` }, { transform:'none' }], { duration:900, easing:EASE_OUT });
    } else {
      c.animate([{ opacity:0, transform:'translateY(34px) scale(.97)' }, { opacity:1, transform:'none' }], { duration:900, delay:120 + k++ * 70, easing:EASE_OUT, fill:'backwards' });
    }
  });
  status();
}
$('.filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) applyFilter(b.dataset.filter); });
$$('.craft').forEach(c => c.addEventListener('click', () => {
  applyFilter(c.dataset.filter);
  $('#trabalhos').scrollIntoView({ behavior: motionOn() ? 'smooth' : 'auto' });
  setTimeout(() => $(`.filters [data-filter="${c.dataset.filter}"]`).focus({ preventScroll:true }), motionOn() ? 800 : 0);
}));

/* ---------------- projeto (painel lateral) ---------------- */
const sheet = $('#case');
let current = null, viewIndex = 0, opener = null;
function showView(w, i, animate){
  viewIndex = i;
  const [src] = w.views[i], [label, caption] = T(w).views[i], img = $('#case-img');
  $('#case-avif').srcset = A(src, 'avif'); img.src = A(src, 'webp');
  img.alt = `${w.name} — ${label}`;
  $('#case-caption').textContent = caption;
  $$('.sheet-views button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  if (animate && motionOn()) { img.classList.remove('is-swapping'); void img.offsetWidth; img.classList.add('is-swapping'); }
}
function fillCase(w, vi = 0){
  current = w;
  const x = T(w);
  sheet.style.setProperty('--tint', w.tint);
  $('.sheet-seal').innerHTML = seal(w);
  $('.sheet-kind').textContent = x.kind;
  $('#case-title').textContent = w.name;
  $('.sheet-intro').textContent = x.intro;
  $('.case-brief').textContent = x.brief;
  $('.case-detail').textContent = x.detail;
  $('.case-items').textContent = x.items;
  $('.case-mail').href = mailto(D, w.name);
  $('.case-palette').innerHTML = w.palette.map(c => `<span><i style="--c:${c}"></i>${c.toUpperCase()}</span>`).join('');
  $('.sheet-links').innerHTML = (w.links || []).map((href, k) => `<a class="${k ? 'alt' : ''}" href="${href}" target="_blank" rel="noopener noreferrer">${x.links[k]} <span aria-hidden="true">↗</span></a>`).join('');
  $('.sheet-views').innerHTML = w.views.length > 1 ? x.views.map(([label], k) => `<button type="button" data-v="${k}" aria-pressed="false">${label}</button>`).join('') : '';
  const idx = works.indexOf(w);
  const prev = works[(idx - 1 + works.length) % works.length], next = works[(idx + 1) % works.length];
  $('.case-prev').dataset.id = prev.id; $('.case-prev-name').textContent = prev.name;
  $('.case-next').dataset.id = next.id; $('.case-next-name').textContent = next.name;
  showView(w, Math.min(vi, w.views.length - 1), false);
  // as outras imagens do projeto chegam em segundo plano: trocar de vista não espera a rede
  clearTimeout(warmUp);
  warmUp = setTimeout(() => w.views.slice(1).forEach(([src]) => { const p = document.createElement('div'); p.innerHTML = pic(A, src, 'alt=""'); }), 600);
}
let warmUp = 0;
$('.sheet-views').addEventListener('click', e => { const b = e.target.closest('button'); if (b && current) showView(current, +b.dataset.v, true); });
['.case-prev','.case-next'].forEach(s => $(s).addEventListener('click', e => { location.hash = 'projeto/' + e.currentTarget.dataset.id; }));
$('.sheet-close').addEventListener('click', () => closeCase());
sheet.addEventListener('cancel', e => { e.preventDefault(); closeCase(); });
sheet.addEventListener('click', e => { if (e.target === sheet) closeCase(); });
function openCase(id){
  const w = works.find(x => x.id === id); if (!w) return;
  const wasOpen = sheet.open;
  fillCase(w);
  if (!wasOpen) {
    opener = document.activeElement;
    const from = $(`.brand-card[data-id="${id}"] .seal`);
    sheet.showModal(); document.body.style.overflow = 'hidden';
    flySeal(from);
  }
  $('.sheet-inner').scrollTop = 0;
  $('.sheet-close').focus({ preventScroll:true });
}
/* Transição compartilhada: o selo sai do card e pousa no cabeçalho do painel,
   em arco, enquanto o painel desliza. Usa um popover para ficar acima do modal. */
const flight = document.createElement('div');
flight.className = 'flight'; flight.setAttribute('popover', 'manual'); flight.setAttribute('aria-hidden', 'true');
document.body.append(flight);
function flySeal(fromSeal){
  const host = $('.sheet-seal'), target = $('.seal', host);
  if (!motionOn() || !fromSeal || !target || !flight.showPopover || !Element.prototype.animate) return;
  const a = fromSeal.getBoundingClientRect();
  if (a.bottom < 0 || a.top > innerHeight) return;
  host.classList.add('is-waiting');
  requestAnimationFrame(() => {
    // posição final = posição atual do alvo menos o deslocamento da entrada do painel
    const sr = sheet.getBoundingClientRect(), tr = target.getBoundingClientRect();
    const shift = sr.left - (innerWidth - sr.width);
    const b = { left: tr.left - shift, top: tr.top, width: tr.width };
    const clone = fromSeal.cloneNode(true);
    clone.style.width = a.width + 'px';
    flight.replaceChildren(clone);
    try { flight.showPopover(); } catch { host.classList.remove('is-waiting'); return; }
    const s = b.width / a.width, dx = b.left - a.left, dy = b.top - a.top;
    const anim = clone.animate([
      { transform:`translate(${a.left}px,${a.top}px) scale(1)`, boxShadow:'0 0 0 6px rgba(255,255,255,.55),0 24px 40px -22px rgba(13,31,66,.55)' },
      { transform:`translate(${a.left + dx * .45}px,${a.top + dy * .45 - 60}px) scale(${1 + (s - 1) * .4})`, offset:.5 },
      { transform:`translate(${b.left}px,${b.top}px) scale(${s})`, boxShadow:'0 0 0 6px rgba(255,255,255,.55),0 18px 30px -18px rgba(13,31,66,.5)' }
    ], { duration:900, easing:EASE_IO, fill:'forwards' });
    const land = () => { host.classList.remove('is-waiting'); try { flight.hidePopover(); } catch {} flight.replaceChildren(); };
    anim.finished.then(land, land);
  });
}
function closeCase(){
  if (!sheet.open) return;
  const id = current && current.id;
  const done = () => {
    sheet.classList.remove('is-closing'); sheet.close(); document.body.style.overflow = '';
    if (location.hash.startsWith('#projeto/')) history.replaceState(null, '', '#trabalhos');
    const back = id && $(`.brand-card[data-id="${id}"] a`);
    (back || opener)?.focus({ preventScroll:true });
    current = null;
  };
  if (motionOn()) { sheet.classList.add('is-closing'); setTimeout(done, 430); } else done();
}
function route(){
  const m = location.hash.match(/^#projeto\/([\w-]+)/);
  if (m) openCase(m[1]); else if (sheet.open) closeCase();
}
addEventListener('hashchange', route);

/* ---------------- copiar e-mail ---------------- */
$('.copy').addEventListener('click', async e => {
  const b = e.currentTarget, s = $('.copy-state', b);
  try { await navigator.clipboard.writeText(b.dataset.copy); s.textContent = t('copied'); b.classList.add('is-done'); }
  catch { location.href = 'mailto:' + b.dataset.copy; return; }
  setTimeout(() => { b.classList.remove('is-done'); s.textContent = t('copy'); }, 2400);
});

/* ---------------- entradas ---------------- */
const revealObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); revealObs.unobserve(e.target); }
}), { rootMargin:'0px 0px -10% 0px' });
$$('.reveal').forEach(el => revealObs.observe(el));

/* ---------------- início ---------------- */
// `base`, `works`, `seal` e `t` são usados pela camada viva e pela floresta
window.LicyaPortfolio = { base:BASE, works, seal, t:tx };
$('#year').textContent = new Date().getFullYear();
splitManifesto(); updateMotionLabel(); wireBrands();
onScroll();
route();
