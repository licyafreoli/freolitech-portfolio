/* Licya Oliveira — versão III, "Floresta". Camada de interface e vida.
   A cena 3D (a caminhada pela mata) mora em world.js; aqui ficam as peças
   que vivem por cima dela, em HTML/canvas 2D:
   · poucas folhas caindo, atrás do conteúdo
   · títulos que se formam, cards, botões magnéticos
   Tudo é aprimoramento: conteúdo, links, filtros e painel funcionam sem este arquivo. */
(() => {
'use strict';
const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const on = () => root.dataset.motion === 'on';
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const P = () => window.LicyaPortfolio || {};
const TAU = Math.PI * 2;
function seeded(s){ return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const f1 = n => n.toFixed(1);
let uid = 0;
function splitName(){
  const h = $('#hero-title'); if (!h || h.dataset.split) return;
  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
  let i = 0;
  $$('.name-first, .name-last', h).forEach(part => {
    part.setAttribute('aria-hidden', 'true');
    part.innerHTML = [...part.textContent].map(ch => `<span class="lt" style="--i:${i++}">${ch}</span>`).join('');
  });
  h.dataset.split = '1';
}
/* título dos trabalhos palavra por palavra */
function splitWorkTitle(){
  const h = $('#work-title'); if (!h) return;
  let i = 0;
  $$('[data-i18n]', h).forEach(s => {
    const words = s.textContent.trim().split(/\s+/);
    s.innerHTML = words.map(w => `<span class="wd" style="--i:${i++}">${w}</span>`).join(' ');
  });
  headObs.observe(h);
}

/* ============================================================
   2. PEÇAS HERDADAS (títulos, selos, cards, botões)
   ============================================================ */
const headObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-revealed'); headObs.unobserve(e.target); }
}), { rootMargin:'0px 0px -14% 0px' });
function maskHeadings(){
  $$('main h2:not(.sr-only):not(#work-title)').forEach(h => {
    [...h.children].forEach(child => {
      if (child.parentElement.classList.contains('mask')) return;
      const m = document.createElement('span'); m.className = 'mask';
      child.replaceWith(m); m.append(child);
    });
    headObs.observe(h);
  });
}
function craftSeals(){
  const { works, seal } = P(); if (!works) return;
  $$('.craft').forEach(c => {
    let box = $('.craft-seals', c);
    if (!box) { box = document.createElement('span'); box.className = 'craft-seals'; box.setAttribute('aria-hidden', 'true'); $('.craft-count', c).before(box); }
    box.innerHTML = works.filter(w => w.group === c.dataset.filter).map(seal).join('');
    $$('img', box).forEach(i => { i.alt = ''; });
  });
}
function craftIcons(){
  $$('.craft-icon path, .facts path, .facts circle').forEach(p => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch {} });
  $$('.craft').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--cx', `${e.clientX - r.left}px`); c.style.setProperty('--cy', `${e.clientY - r.top}px`);
  }));
}
function splitMail(){
  const m = $('.mail'); if (!m || m.dataset.split) return;
  const text = m.textContent; m.setAttribute('aria-label', text);
  m.innerHTML = [...text].map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${ch}</span>`).join('');
  m.dataset.split = '1';
}
/* cards: brotam do chão da mata em sequência */
const cardObs = new IntersectionObserver(es => {
  es.filter(e => e.isIntersecting).map(e => e.target).forEach((c, i) => {
    c.style.setProperty('--d', `${i * 140}ms`);
    c.classList.add('shown'); c.classList.remove('pre'); cardObs.unobserve(c);
    setTimeout(() => { c.classList.remove('shown'); c.style.removeProperty('--d'); }, 2600 + i * 140);
  });
}, { rootMargin:'0px 0px -10% 0px' });
let firstBrands = true;
function prepareBrands(){
  cardObs.disconnect();
  if (!on() || !firstBrands) { firstBrands = false; return; }
  firstBrands = false;
  $$('.brand-card').forEach(c => { c.classList.add('pre'); cardObs.observe(c); });
}
const pill = document.createElement('div');
pill.className = 'cursor-pill'; pill.setAttribute('aria-hidden', 'true'); pill.innerHTML = '<i></i><span></span>';
document.body.append(pill);
let pillOn = false, hoverCard = null;
function bindCards(){
  $$('.brand-card a').forEach(a => {
    if (a.dataset.motion) return; a.dataset.motion = '1';
    a.addEventListener('pointerenter', () => {
      hoverCard = a;
      if (!on() || !fine) return;
      pillOn = true; $('span', pill).textContent = P().t ? P().t('viewProject') : 'View project';
      pill.classList.add('is-on'); a.classList.add('is-tilting');
    });
    a.addEventListener('pointermove', e => {
      if (!on() || !fine) return;
      const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      a.style.setProperty('--ry', `${(x - .5) * 7}deg`); a.style.setProperty('--rx', `${(.5 - y) * 6}deg`);
      a.style.setProperty('--lx', `${x * 100}%`); a.style.setProperty('--ly', `${y * 100}%`);
    });
    a.addEventListener('pointerleave', () => {
      hoverCard = null; pillOn = false; pill.classList.remove('is-on'); a.classList.remove('is-tilting');
      ['--rx','--ry'].forEach(p => a.style.removeProperty(p));
    });
    a.addEventListener('focus', () => { hoverCard = a; });
    a.addEventListener('blur', () => { if (hoverCard === a) hoverCard = null; });
  });
}
function bindMagnets(){
  if (!fine) return;
  $$('.btn-solid, .btn-ghost, .btn-light, .btn-outline, .sheet-close').forEach(b => {
    if (b.dataset.magnet) return; b.dataset.magnet = '1';
    b.addEventListener('pointermove', e => {
      if (!on()) return;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* ============================================================
   3. PONTEIRO COMPARTILHADO
   ============================================================ */
const ptr = { x:-999, y:-999, vx:0, vy:0, inside:false };
addEventListener('pointermove', e => {
  ptr.vx = e.clientX - ptr.x; ptr.vy = e.clientY - ptr.y;
  if (ptr.x < -900) { ptr.vx = ptr.vy = 0; }
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.inside = true;
}, { passive:true });
document.addEventListener('pointerleave', () => { ptr.inside = false; });
addEventListener('blur', () => { ptr.inside = false; });
/* ============================================================
   5. CAMADA VIVA — folhas entre a mata e o conteúdo
   ============================================================ */
const life = $('.life'), lg = life.getContext('2d');
let LW = 0, LH = 0;
function sizeLife(){
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  LW = innerWidth; LH = innerHeight;
  life.width = Math.round(LW * dpr); life.height = Math.round(LH * dpr);
  lg.setTransform(dpr, 0, 0, dpr, 0, 0);
}
const LEAF = new Path2D('M0 -10Q8 -2 0 10Q-8 -2 0 -10Z');
const leaves = [];
let leafClock = 0;
const leafColors = ['#4f8f8a','#7fb3ad','#2f7f8f','#a8cfc8','#356b74'];
function stepLeaves(t, dt){
  if (leafZone && leaves.length < (fine ? 6 : 3) && (leafClock += dt) > 1800) {
    leafClock = 0;
    leaves.push({ x:rand(0, LW), y:-20, vy:rand(.5, 1.1), vx:0, sway:rand(20, 60), ph:rand(0, TAU), rot:rand(0, TAU), vr:rand(-.02, .02), s:rand(.6, 1.15), c:leafColors[(Math.random() * leafColors.length) | 0], a:rand(.55, .85) });
  }
  for (let i = leaves.length - 1; i >= 0; i--){
    const l = leaves[i];
    const dx = l.x - ptr.x, dy = l.y - ptr.y, d = Math.hypot(dx, dy);
    if (fine && d < 120 && d > 0) { l.vx += ptr.vx * .02 + dx / d * .25; l.vr += (Math.random() - .5) * .02; }
    l.vx *= .96; l.ph += .018; l.rot += l.vr + Math.cos(l.ph) * .01;
    l.x += l.vx + Math.cos(l.ph) * l.sway * .02; l.y += l.vy;
    if (l.y > LH + 30) { leaves.splice(i, 1); continue; }
    lg.save(); lg.translate(l.x, l.y); lg.rotate(l.rot); lg.scale(l.s * (.6 + .4 * Math.abs(Math.cos(l.ph))), l.s);
    lg.globalAlpha = l.a; lg.fillStyle = l.c; lg.fill(LEAF);
    lg.fillStyle = 'rgba(255,255,255,.18)'; lg.beginPath(); lg.moveTo(0, -10); lg.quadraticCurveTo(8, -2, 0, 10); lg.closePath(); lg.fill();
    lg.strokeStyle = 'rgba(12,36,51,.35)'; lg.lineWidth = .7; lg.beginPath(); lg.moveTo(0, -8); lg.lineTo(0, 9); lg.stroke();
    lg.restore();
  }
}
let leafZone = false;
const leafSections = new Set();
const leafObs = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? leafSections.add(e.target) : leafSections.delete(e.target));
  leafZone = leafSections.size > 0;
}, { rootMargin:'-20% 0px -20% 0px' });
$$('[data-leaves]').forEach(s => leafObs.observe(s));

const lantern = document.createElement('div'); lantern.className = 'lantern'; lantern.setAttribute('aria-hidden', 'true'); document.body.append(lantern);
let lx = -50, ly = -50, px = -200, py = -200, ps = .6;

/* ============================================================
   LAÇO ÚNICO
   ============================================================ */
let last = performance.now();
const sheetEl = $('#case');
let dirty = true;
function loop(t){
  requestAnimationFrame(loop);
  const dt = Math.min(64, t - last); last = t;
  if (document.hidden || !on() || sheetEl.open) return;   // com o painel aberto a mata descansa
  if (dirty) lg.clearRect(0, 0, LW, LH);
  dirty = leaves.length > 0;
  stepLeaves(t, dt);
  if (fine) {
    lx = lerp(lx, ptr.x, .22); ly = lerp(ly, ptr.y, .22);
    lantern.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
    lantern.classList.toggle('is-on', ptr.inside && !pillOn);
    const k = pillOn ? .2 : .35; px = lerp(px, ptr.x, k); py = lerp(py, ptr.y, k); ps = lerp(ps, pillOn ? 1 : .6, .15);
    pill.style.transform = `translate3d(${px + 18}px, ${py + 18}px, 0) scale(${ps.toFixed(3)})`;
  }
}

/* ============================================================
   INÍCIO, REDIMENSIONAMENTO E PREFERÊNCIA DE MOVIMENTO
   ============================================================ */
function stopAlive(){
  leaves.length = 0;
  lg.clearRect(0, 0, LW, LH);
  pill.classList.remove('is-on'); pillOn = false; lantern.classList.remove('is-on');
  $$('.brand-card.pre').forEach(c => c.classList.remove('pre'));
  $$('main h2').forEach(h => h.classList.add('is-revealed'));
  $$('.brand-card a').forEach(a => ['--rx','--ry'].forEach(p => a.style.removeProperty(p)));
  $$('[data-magnet]').forEach(b => { b.style.transform = ''; });
}
let rz = 0;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { sizeLife(); }, 150); });
new MutationObserver(() => { if (!on()) stopAlive(); })
  .observe(root, { attributes:true, attributeFilter:['data-motion'] });
document.addEventListener('portfolio:brands', () => { prepareBrands(); bindCards(); });
document.addEventListener('portfolio:lang', () => { craftSeals(); maskHeadings(); splitWorkTitle(); });

splitName(); splitWorkTitle(); maskHeadings(); craftSeals(); craftIcons(); splitMail(); bindCards(); bindMagnets(); prepareBrands();
sizeLife();
if (!on()) $$('main h2').forEach(h => h.classList.add('is-revealed'));
requestAnimationFrame(loop);
})();
