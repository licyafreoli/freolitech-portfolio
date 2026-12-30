/* Licya Oliveira — versão III, "Floresta". O mundo em 3D.

   A página é uma caminhada. Um canvas fixo mostra uma mata noturna gerada
   por código (nenhum modelo ou imagem externa) e a câmera percorre uma
   trilha conforme a rolagem:

     01 borda da mata → 02 trilha de terra → 03 margem do rio (cada projeto
     é uma lanterna flutuando na água) → travessia por pedras → 04 segunda
     trilha (cada etapa da trajetória é uma pedra-lanterna) → 05 clareira
     aberta com o lago sob a lua (contato).

   Gatilho → mudança → propósito
   · rolagem → a câmera anda pela trilha (suavizada, com passo) → entrar na mata
   · cursor → a cabeça vira um pouco; sobre a água, ondas no ponto do cursor
   · card de projeto em foco/hover → a lanterna dele cresce e brilha mais
   · filtro de projetos → lanternas fora do filtro se apagam e afundam
   · clique numa lanterna → abre o projeto
   · câmera passa por uma pedra → a pedra e a etapa da trajetória acendem

   Movimento reduzido: sem caminhada nem vento — a câmera salta para a parada
   da seção e o quadro só é redesenhado quando a rolagem muda de parada.
   Sem WebGL: fica o pôster em CSS e todo o conteúdo funciona igual.

   Sem travar a página: a mata é montada em fatias de poucos milissegundos
   (`await breathe()`), os shaders compilam em segundo plano e só então a cena
   assume o lugar da imagem. Com o painel de projeto aberto, nada é redesenhado.

   Sem quadro preto: o canvas nunca é redimensionado sem ser redesenhado no
   mesmo instante (resolução adaptativa decide antes do desenho; resize
   desenha na hora; altura em 100lvh no celular), normais inválidas são
   saneadas (NaN viraria mancha preta no bloom) e, se a GPU derrubar o
   contexto, volta o pôster até ele ser restaurado. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { populate } from './creatures.js';
import { waterMaterial, waveMap } from './water.js';
import { tube } from './sculpt.js';
import { earth, boulder, carve, snagMuscles, logMuscles, stumpMuscles } from './woods.js';

const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const motionOn = () => root.dataset.motion === 'on';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const coarse = matchMedia('(pointer:coarse)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

const canvas = $('#world');
const stops = ['inicio', 'pratica', 'trabalhos', 'sobre', 'contato'].map(id => document.getElementById(id));

// devolve o controle ao navegador sempre que a fatia passa de 8 ms: rolagem e cliques nunca esperam
let slice = performance.now();
const pause = () => globalThis.scheduler?.yield ? scheduler.yield() : new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
async function breathe(force){ if (!force && performance.now() - slice < 8) return; await pause(); slice = performance.now(); }

export async function start(){
const gl = canvas.getContext('webgl2', { alpha:false, antialias:false, depth:true, stencil:false, powerPreference:'high-performance' });
if (!gl) throw new Error('sem WebGL2');
// espera a placa terminar o que recebeu, sem segurar a página (perguntar direto congela até ela responder)
async function gpuIdle(){
  const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  for (let i = 0; i < 400 && gl.getSyncParameter(f, gl.SYNC_STATUS) !== gl.SIGNALED; i++) await new Promise(r => setTimeout(r, 8));
  gl.deleteSync(f); slice = performance.now();
}
await gpuIdle();
const LOW = coarse || innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4;

/* ---------------- ruído e aleatoriedade estável ---------------- */
function rng(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function makeNoise(seed){
  const R = rng(seed), perm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = (R() * (i + 1)) | 0; [perm[i], perm[j]] = [perm[j], perm[i]]; }
  const p = new Uint8Array(512); for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const g = (h, x, y) => { const k = h & 7, u = k < 4 ? x : y, v = k < 4 ? y : x; return ((k & 1) ? -u : u) + ((k & 2) ? -2 * v : 2 * v); };
  const f = t => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), X = xi & 255, Y = yi & 255; x -= xi; y -= yi;
    const u = f(x), v = f(y), a = p[X] + Y, b = p[X + 1] + Y;
    return lerp(lerp(g(p[a], x, y), g(p[b], x - 1, y), u), lerp(g(p[a + 1], x, y - 1), g(p[b + 1], x - 1, y - 1), u), v) * .5;
  };
}
const N1 = makeNoise(7), N2 = makeNoise(19);
const fbm = (n, x, y, o = 4) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * n(x * f, y * f); f *= 2.03; a *= .5; } return s; };

/* ---------------- o mapa ---------------- */
const riverZ = x => 2.2 * Math.sin(x * .07) + 1.4 * Math.sin(x * .023 + 1);
const riverSlope = x => 2.2 * .07 * Math.cos(x * .07) + 1.4 * .023 * Math.cos(x * .023 + 1);
const RIVER_HALF = 3.4, WATER_Y = -.55;
const CLEARING = { x:78, z:-73, r:23 }, LAKE = { x:86, z:-97, rx:17, rz:11 };
const V = (x, z) => new THREE.Vector3(x, 0, z);
const trailCtrl = [
  V(.4, 104), V(0, 95), V(0, 86), V(1.2, 76), V(-.6, 66), V(-2.6, 56), V(-3.6, 46), V(-2, 36), V(.6, 27), V(1.6, 19),
  V(5, riverZ(5) + 7), V(12, riverZ(12) + 6.6), V(20, riverZ(20) + 6.3), V(28, riverZ(28) + 6.8), V(36, riverZ(36) + 6.4),
  V(44, riverZ(44) + 6.8), V(52, riverZ(52) + 6.3), V(58, riverZ(58) + 5.6), V(61.4, riverZ(61.4) + 3.7),
  V(62.2, riverZ(62.2) + 1.3), V(62.8, riverZ(62.8) - 1.3), V(63.3, riverZ(63.3) - 3.9),
  V(64, -12), V(66.5, -21), V(64.8, -30), V(67.5, -39), V(71.5, -48), V(74.3, -56.5), V(75.8, -63)
];
const trailCurve = new THREE.CatmullRomCurve3(trailCtrl, false, 'centripetal');
const TRAIL_N = 900;
const trailPts = trailCurve.getSpacedPoints(TRAIL_N);
const trailLen = trailCurve.getLength();
const sAt = i => i / TRAIL_N * trailLen;
function nearestS(x, z){ let bi = 0, bd = Infinity; trailPts.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; bi = i; } }); return sAt(bi); }
function trailAt(s){ const t = clamp(s / trailLen) * TRAIL_N, i = Math.min(TRAIL_N - 1, Math.floor(t)), f = t - i; return trailPts[i].clone().lerp(trailPts[i + 1], f); }

// grade de segmentos para medir distância até a trilha rapidamente
const CELL = 8, segMap = new Map();
for (let i = 0; i < TRAIL_N; i++) {
  const a = trailPts[i], b = trailPts[i + 1];
  for (let cx = Math.floor((Math.min(a.x, b.x) - 30) / CELL); cx <= Math.floor((Math.max(a.x, b.x) + 30) / CELL); cx++)
    for (let cz = Math.floor((Math.min(a.z, b.z) - 30) / CELL); cz <= Math.floor((Math.max(a.z, b.z) + 30) / CELL); cz++) {
      const k = cx * 10007 + cz; let l = segMap.get(k); if (!l) segMap.set(k, l = []); l.push(i);
    }
}
function trailDist(x, z){
  const l = segMap.get(Math.floor(x / CELL) * 10007 + Math.floor(z / CELL)); if (!l) return 40;
  let best = 1e9;
  for (const i of l) {
    const a = trailPts[i], b = trailPts[i + 1], dx = b.x - a.x, dz = b.z - a.z;
    const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1));
    const d = (x - a.x - dx * t) ** 2 + (z - a.z - dz * t) ** 2; if (d < best) best = d;
  }
  return Math.min(40, Math.sqrt(best));
}
const riverDist = (x, z) => Math.abs(z - riverZ(x)) / Math.sqrt(1 + riverSlope(x) ** 2);
const lakeDist = (x, z) => (Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) - 1) * Math.min(LAKE.rx, LAKE.rz);
const clearDist = (x, z) => Math.hypot(x - CLEARING.x, z - CLEARING.z) - CLEARING.r;
// borda da mata: um campo aberto antes da primeira fileira de pinheiros
const EDGE = x => 71 + 5 * N1(x * .05, 3.1) + Math.max(0, Math.abs(x) - 26) * .6;
const meadowDist = (x, z) => z - EDGE(x);   // > 0: no campo
// vista final: um corredor sem árvores da clareira até o lago e a lua
const VIEW = { x:75.8, z:-63, dx:.1, dz:-1 };
function inVista(x, z){
  const vx = x - VIEW.x, vz = z - VIEW.z, d = Math.hypot(vx, vz); if (d < 4 || d > 95) return false;
  const l = Math.hypot(VIEW.dx, VIEW.dz), cos = (vx * VIEW.dx + vz * VIEW.dz) / (d * l);
  return cos > Math.cos((34 - d * .12) * Math.PI / 180);
}

function height(x, z){
  const dT = trailDist(x, z), dR = riverDist(x, z), dL = lakeDist(x, z), dC = clearDist(x, z);
  const open = Math.min(dT, dR - 1, Math.max(dC, 0) + 2, Math.max(dL, 0) + 4, Math.max(-meadowDist(x, z), 0) + 3);
  let h = fbm(N1, x * .013, z * .013) * 7 + fbm(N2, x * .06, z * .06, 3) * 1.1;
  h *= .18 + .82 * smooth(3, 30, open);
  h += smooth(30, 95, open) * (4 + fbm(N2, x * .008, z * .008) * 9);
  h -= 1.7 * (1 - smooth(RIVER_HALF - 1.2, RIVER_HALF + 2.6, dR));
  h -= 1.9 * (1 - smooth(-3, 3, dL));
  return h;
}

/* ---------------- renderizador, cena, câmera ---------------- */
const renderer = new THREE.WebGLRenderer({ canvas, context:gl, antialias:false, stencil:false });
// ler o diário de cada shader obriga a placa a terminar a compilação na hora: era metade do congelamento
renderer.debug.checkShaderErrors = false;
// consultas que os alvos de desenho fariam depois, com a placa ocupada: feitas agora, saem de graça
['WEBGL_multisampled_render_to_texture', 'EXT_color_buffer_float', 'EXT_color_buffer_half_float', 'OES_texture_float_linear', 'KHR_parallel_shader_compile', 'EXT_texture_filter_anisotropic'].forEach(e => renderer.extensions.has(e));
const MAX_PR = Math.min(devicePixelRatio || 1, 1.5);
let pr = MAX_PR;
// o canvas mede a janela "grande" (100lvh): a barra do navegador no celular não força redimensionar
const view = () => ({ w:Math.max(1, canvas.clientWidth || innerWidth), h:Math.max(1, canvas.clientHeight || innerHeight) });
let VW = view();
renderer.setPixelRatio(pr);
renderer.setSize(VW.w, VW.h, false);
renderer.setClearColor('#163f4a', 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !LOW;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const FOG = new THREE.Color('#215866');
const FOG_DENSITY = .019;
scene.fog = new THREE.FogExp2(FOG, FOG_DENSITY);
const camera = new THREE.PerspectiveCamera(50, VW.w / VW.h, .1, 900);
const fovFor = () => VW.w / VW.h < .8 ? 64 : VW.w / VW.h < 1.2 ? 56 : 46;
camera.fov = fovFor(); camera.updateProjectionMatrix();

const U = { uTime:{ value:0 } };          // tempo compartilhado (vento, água, vaga-lumes)
const MOON_DIR = new THREE.Vector3(.3, .46, -.9).normalize();

/* ---------------- luz: lua, céu e lanternas ---------------- */
const hemi = new THREE.HemisphereLight('#6aa2b2', '#0a171b', .8);
scene.add(hemi);
const moon = new THREE.DirectionalLight('#cdeeff', 2.6);
moon.castShadow = !LOW;
moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, { left:-46, right:46, top:46, bottom:-46, near:1, far:240 });
moon.shadow.autoUpdate = false;           // a sombra é refeita só quando algo mudou (ver o quadro a quadro)
moon.shadow.bias = -.0006; moon.shadow.normalBias = .09;
scene.add(moon, moon.target);
const warm = [new THREE.PointLight('#ffe7a8', 0, 14, 1.6), new THREE.PointLight('#ffe7a8', 0, 14, 1.6)];
warm.forEach(l => scene.add(l));

/* ---------------- texturas pintadas por código ---------------- */
function canvasTex(w, h, paint, repeat){
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  return t;
}
const R0 = rng(42);
// musgo: manchas finas que dão textura ao chão de perto
const mossTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#c9d6cf'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { const v = 150 + R0() * 100 | 0; g.fillStyle = `rgba(${v - 40},${v},${v - 20},${.25 + R0() * .35})`; const s = 1 + R0() * 3; g.fillRect(R0() * w, R0() * h, s, s); }
  for (let i = 0; i < 70; i++) { const x = R0() * w, y = R0() * h, r = 10 + R0() * 26, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(40,70,60,${.08 + R0() * .1})`); gr.addColorStop(1, 'rgba(40,70,60,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 900; i++) { const x = R0() * w, y = R0() * h, a = R0() * 6.3, l = 2 + R0() * 4; g.strokeStyle = `rgba(${150 + R0() * 40 | 0},${120 + R0() * 30 | 0},${90 + R0() * 20 | 0},${.25 + R0() * .3})`; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${210 + R0() * 40 | 0},${225 + R0() * 30 | 0},${200 + R0() * 30 | 0},${.35 + R0() * .3})`; g.beginPath(); g.ellipse(R0() * w, R0() * h, 1 + R0() * 1.6, .6 + R0(), R0() * 3, 0, 7); g.fill(); }
}, 90);
await breathe();
// terra da trilha: terra batida, sulcos de pisada, cascalho, agulhas caídas, raízes e franja de musgo
const TAU = Math.PI * 2;
const dirtTex = canvasTex(256, 1024, (g, w, h) => {
  g.fillStyle = 'rgb(122,98,74)'; g.fillRect(0, 0, w, h);
  const blot = (x, y, r, col) => { g.save(); g.translate(x, y); g.scale(.55, 1.8); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  for (let i = 0; i < 320; i++) { const x = R0() * w, y = R0() * h, r = 18 + R0() * 60; const col = R0() < .5 ? 'rgba(78,58,42,.16)' : 'rgba(168,140,106,.12)'; blot(x, y, r, col); blot(x, y + h * (y < h / 2 ? 1 : -1), r, col); }
  for (const cx of [.37, .63]) { const gr = g.createLinearGradient(w * (cx - .13), 0, w * (cx + .13), 0); gr.addColorStop(0, 'rgba(66,48,34,0)'); gr.addColorStop(.5, 'rgba(66,48,34,.42)'); gr.addColorStop(1, 'rgba(66,48,34,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  for (let i = 0; i < 30000; i++) { const v = R0(); g.fillStyle = v < .5 ? `rgba(58,42,30,${.14 + R0() * .3})` : `rgba(200,176,140,${.1 + R0() * .22})`; g.fillRect(R0() * w, R0() * h, 1 + R0() * 1.3, 1 + R0() * 1.3); }
  const wrapY = (y, r, fn) => { fn(y); if (y < r) fn(y + h); if (y > h - r) fn(y - h); };
  for (let i = 0; i < 900; i++) {
    const x = R0() * w, y0 = R0() * h, sz = 1 + Math.pow(R0(), 2.6) * 3.6, a = R0() * 3, l = 104 + R0() * 50 | 0, al = .55 + R0() * .35;
    wrapY(y0, 10, y => {
      g.fillStyle = 'rgba(40,30,24,.5)'; g.beginPath(); g.ellipse(x + .8, y + .9, sz, sz * .72, a, 0, TAU); g.fill();
      g.fillStyle = `rgba(${l},${l - 10},${l - 26},${al})`; g.beginPath(); g.ellipse(x, y, sz, sz * .72, a, 0, TAU); g.fill();
    });
  }
  for (let i = 0; i < 1900; i++) { const x = R0() * w, y0 = R0() * h, a = R0() * TAU, l = 4 + R0() * 9; g.strokeStyle = `rgba(${108 + R0() * 44 | 0},${62 + R0() * 28 | 0},${36 + R0() * 16 | 0},${.3 + R0() * .35})`; g.lineWidth = .7 + R0() * .5;
    wrapY(y0, 14, y => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }); }
  for (let i = 0; i < 120; i++) { const x = R0() * w, y = 14 + R0() * (h - 28), a = R0() * TAU, l = 5 + R0() * 6; g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = `rgba(${130 + R0() * 50 | 0},${84 + R0() * 30 | 0},${48 + R0() * 20 | 0},.75)`; g.beginPath(); g.ellipse(0, 0, l, l * .42, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(60,40,26,.6)'; g.lineWidth = .6; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke(); g.restore(); }
  // raízes: poucas, tortas, saem de uma borda e afinam até sumir no meio da trilha
  for (let i = 0; i < 2; i++) {
    const left = i === 0, y0 = h * (.28 + i * .45), segs = 14;
    let x = left ? -6 : w + 6, y = y0;
    for (let k = 0; k < segs; k++) {
      const t = k / segs, nx = x + (left ? 1 : -1) * (w * .42 / segs), ny = y + Math.sin(k * 1.3 + i) * 7 + (R0() - .5) * 5;
      g.lineCap = 'round';
      g.strokeStyle = `rgba(56,40,29,${.5 * (1 - t)})`; g.lineWidth = 6 * (1 - t * .85); g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke();
      g.strokeStyle = `rgba(150,122,94,${.18 * (1 - t)})`; g.lineWidth = 1.2 * (1 - t); g.beginPath(); g.moveTo(x, y - 1.6 * (1 - t)); g.lineTo(nx, ny - 1.6 * (1 - t)); g.stroke();
      x = nx; y = ny;
    }
  }
  for (let i = 0; i < 520; i++) { const side = R0() < .5, x = side ? Math.pow(R0(), 2) * w * .22 : w - Math.pow(R0(), 2) * w * .22, y = R0() * h;
    g.fillStyle = `rgba(${48 + R0() * 30 | 0},${84 + R0() * 40 | 0},${62 + R0() * 26 | 0},${.45 + R0() * .4})`; g.beginPath(); g.arc(x, y, 1.5 + R0() * 4, 0, TAU); g.fill(); }
  // franja irregular (repete na vertical sem emenda)
  const mc = document.createElement('canvas'); mc.width = w; mc.height = h; const mg = mc.getContext('2d');
  for (let y = 0; y < h; y += 2) {
    const k = y / h * TAU, e1 = .13 + .06 * Math.sin(k * 3 + 1) + .04 * Math.sin(k * 13 + 2) + .02 * Math.sin(k * 37), e2 = .13 + .06 * Math.sin(k * 4 + 3) + .04 * Math.sin(k * 11) + .02 * Math.sin(k * 41 + 1);
    const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(e1 * .5, 'rgba(0,0,0,.25)'); gr.addColorStop(e1, 'rgba(0,0,0,.7)'); gr.addColorStop(e1 + .12, 'rgba(0,0,0,1)');
    gr.addColorStop(1 - e2 - .12, 'rgba(0,0,0,1)'); gr.addColorStop(1 - e2, 'rgba(0,0,0,.7)'); gr.addColorStop(1 - e2 * .5, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    mg.fillStyle = gr; mg.fillRect(0, y, w, 2);
  }
  g.globalCompositeOperation = 'destination-in'; g.drawImage(mc, 0, 0); g.globalCompositeOperation = 'source-over';
});
await breathe();
// atlas das plantas: a faixa inferior é sólida (tronco/miolo), o resto é a folhagem recortada
const SOLID_V = .02, CORE_V = .055, CARD_V0 = .12;   // tronco (ganha casca) · miolo da copa · folhagem
function plantTex(paint){
  const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, h - 18, w, 18); g.save(); g.beginPath(); g.rect(0, 0, w, h - 26); g.clip(); paint(g, w, h - 26); g.restore(); });
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
// ramo de pinheiro: haste com agulhas inclinadas para a ponta e raminhos laterais
const sprigTex = plantTex((g, w, h) => {
  const cy = h / 2, needle = (x, y, ang, len, lw) => { const l = 120 + R0() * 80 | 0; g.strokeStyle = `rgb(${l * .55 | 0},${l},${l * .78 | 0})`; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); g.stroke(); };
  g.lineCap = 'round';
  const env = t => Math.min(1, t * 6) * (1 - Math.pow(t, 2.2) * .82);
  // raminhos laterais
  for (let i = 0; i < 9; i++) {
    const x0 = 20 + i * 24 + R0() * 10, side = i % 2 ? 1 : -1, ang = side * (.6 + R0() * .3), L = (90 - i * 7) * env(x0 / w);
    for (let k = 0; k < L; k += 2.2) { const x = x0 + Math.cos(ang) * k, y = cy + Math.sin(ang) * k, e = 1 - k / L;
      for (const sd of [-1, 1]) needle(x, y, ang + sd * (.95 + R0() * .3), (10 + R0() * 6) * (.4 + e * .6), 1.3); }
  }
  // agulhas da haste principal
  for (let x = 2; x < w - 4; x += 1.6) { const t = x / w, e = env(t);
    for (const sd of [-1, 1]) needle(x, cy + (R0() - .5) * 3, sd * (.75 + R0() * .35), (22 + R0() * 16) * e, 1.5); }
  g.strokeStyle = 'rgb(120,104,80)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, cy); g.lineTo(w - 6, cy); g.stroke();
});
await breathe();
// cacho de folhas para as árvores largas e arbustos
const leafTex = plantTex((g, w, h) => {
  const cx = w / 2, cy = h / 2;
  for (let i = 0; i < 150; i++) {
    const r = Math.sqrt(R0()) * w * .44, a = R0() * TAU, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .92, L = 9 + R0() * 9;
    const l = 150 + R0() * 100 | 0;
    g.save(); g.translate(x, y); g.rotate(a + (R0() - .5) * 1.2);
    g.fillStyle = `rgb(${l - 50 | 0},${l},${l - 40 | 0})`; g.beginPath(); g.ellipse(L * .5, 0, L, L * .45, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(70,90,70,.55)'; g.lineWidth = .8; g.beginPath(); g.moveTo(-L * .4, 0); g.lineTo(L * 1.4, 0); g.stroke();
    g.restore();
  }
});
await breathe();
// fronde de samambaia: ráquis com folíolos que diminuem até a ponta
const fernTex = plantTex((g, w, h) => {
  const cy = h / 2; g.lineCap = 'round';
  for (let x = 6; x < w - 6; x += 5.5) {
    const t = x / w, e = Math.sin(Math.min(1, t * 1.1) * Math.PI * .92 + .15) * (1 - t * .55);
    for (const sd of [-1, 1]) {
      const L = (h * .44) * e * (.9 + R0() * .15), a = sd * (1.12 - t * .3), l = 150 + R0() * 80 | 0;
      g.save(); g.translate(x, cy); g.rotate(a);
      g.fillStyle = `rgb(${l - 60 | 0},${l},${l - 50 | 0})`;
      for (let k = 0; k < L; k += 4.2) { const q = 1 - k / L; g.beginPath(); g.ellipse(k + 2, 0, 3.2, 2.6 * q + 1, 0, 0, TAU); g.fill(); }
      g.restore();
    }
  }
  g.strokeStyle = 'rgb(110,140,96)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, cy); g.lineTo(w - 4, cy); g.stroke();
});
dirtTex.wrapT = THREE.RepeatWrapping;
const glowTex = canvasTex(128, 128, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.18, 'rgba(255,255,255,.55)'); r.addColorStop(.5, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, w);
});
const moonTex = canvasTex(256, 256, (g, w) => {
  const r = g.createRadialGradient(w * .42, w * .4, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, '#ffffff'); r.addColorStop(.7, '#e3f4ef'); r.addColorStop(.96, '#bfe0dc'); r.addColorStop(1, 'rgba(190,224,220,0)');
  g.fillStyle = r; g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, 7); g.fill();
  [[.36, .34, .1], [.6, .58, .07], [.48, .7, .05], [.66, .36, .045], [.3, .6, .04]].forEach(([x, y, s]) => {
    g.fillStyle = 'rgba(160,196,192,.45)'; g.beginPath(); g.arc(w * x, w * y, w * s, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(w * x - w * s * .25, w * y - w * s * .25, w * s * .55, 0, 7); g.fill();
  });
});

await breathe();
/* ---------------- céu, lua e estrelas ---------------- */
const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 48, 24), new THREE.ShaderMaterial({
  side:THREE.BackSide, depthWrite:false, fog:false,
  uniforms:{ uTime:U.uTime, uMoon:{ value:MOON_DIR }, uHorizon:{ value:FOG }, uMid:{ value:new THREE.Color('#0f3446') }, uZenith:{ value:new THREE.Color('#030a13') } },
  vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }`,
  fragmentShader:`
    uniform float uTime; uniform vec3 uMoon, uHorizon, uMid, uZenith; varying vec3 vDir;
    float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
    float rn(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h3(vec3(i, 2., 5.)), h3(vec3(i + 1., 2., 5.)), f); }
    void main(){
      vec3 d = normalize(vDir); float y = d.y;
      vec3 c = mix(uHorizon, uMid, smoothstep(-.02, .22, y));
      c = mix(c, uZenith, smoothstep(.18, .75, y));
      float m = max(dot(d, uMoon), 0.);
      c += (vec3(.45,.75,.74) * pow(m, 6.) * .32 + vec3(.8,.95,.94) * pow(m, 60.) * .5) * smoothstep(-.01, .12, y);
      vec3 sp = d * 260.; vec3 cell = floor(sp); float h = h3(cell);
      float star = step(.9965, h) * smoothstep(.06, .3, y) * (1. - smoothstep(0., .16, length(fract(sp) - .5)));
      c += star * (1.1 + .6 * sin(uTime * 1.7 + h * 80.));
      // três serras cobertas de mata, cada uma mais perto e mais escura, com névoa parada nos vales
      if (y < .3) { float az = atan(d.x, -d.z), el = y / max(length(d.xz), .001), glow = pow(max(dot(normalize(vec3(d.x, .3, d.z)), uMoon), 0.), 5.);
        for (int i = 0; i < 3; i++) { float k = float(i), hill = .165 - k * .042 + (rn(az * (2.6 + k * 1.7) + k * 9.) - .5) * (.12 - k * .018) + (rn(az * (9. + k * 5.) + k * 4.) - .5) * .034;
          float tree = 0.; for (int q = 0; q < 2; q++) { float w = float(q), tx = az * (118. + w * 71. - k * 26.) + rn(az * 31. + w * 7.) * 1.4, id = floor(tx), fx = abs(fract(tx) - .5) * 2.; tree = max(tree, pow(h3(vec3(id, k + w * 3., 1.)), 1.6) * (1. - fx) * (1. - fx * .4) * (.0085 + k * .004) * (.4 + rn(az * 22. + k * 5.))); } float edge = hill + tree - el;
          vec3 tone = mix(uHorizon * .74, uHorizon * .42, k * .5) + vec3(.09,.15,.15) * glow * (1. - k * .3); tone = mix(tone, uHorizon * .95 + vec3(.05,.09,.09) * glow, smoothstep(.0, .13, edge) * .9); c = mix(c, tone, smoothstep(-.0012, .0012, edge)); } }
      c = mix(c, uHorizon, 1. - smoothstep(-.12, .02, y));
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
}));
sky.frustumCulled = false; sky.renderOrder = -10;
scene.add(sky);
const moonDisc = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), new THREE.MeshBasicMaterial({ map:moonTex, transparent:true, fog:false, depthWrite:false, toneMapped:false, color:new THREE.Color(1.9, 2, 1.95) }));
moonDisc.renderOrder = -9;
scene.add(moonDisc);

/* ---------------- terreno ---------------- */
const TER = 380, SEG = LOW ? 170 : 250, TCX = 40, TCZ = -15;
const terGeo = new THREE.PlaneGeometry(TER, TER, SEG, SEG); terGeo.rotateX(-Math.PI / 2);
{
  const pos = terGeo.attributes.position, col = new Float32Array(pos.count * 3);
  const moss = new THREE.Color('#2c5a4e'), mossLit = new THREE.Color('#4f8a6e'), deep = new THREE.Color('#163a38');
  const bank = new THREE.Color('#3a4a3c'), meadow = new THREE.Color('#5c9474'), dirt = new THREE.Color('#5e4a38'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + TCX, z = pos.getZ(i) + TCZ; pos.setX(i, x); pos.setZ(i, z);
    if (i % (SEG + 1) === 0) await breathe();
    const h = height(x, z); pos.setY(i, h);
    const dT = trailDist(x, z), dR = riverDist(x, z), dL = lakeDist(x, z), dC = clearDist(x, z);
    c.copy(deep).lerp(moss, .5 + fbm(N2, x * .09, z * .09, 2) * 1.4).lerp(mossLit, clamp(fbm(N1, x * .04, z * .04, 2) + .2) * .6);
    c.lerp(meadow, Math.max(1 - smooth(-4, 6, dC), smooth(-3, 6, meadowDist(x, z))) * .55);
    c.lerp(dirt, (1 - smooth(1.2, 3.6, dT)) * .55);
    c.lerp(bank, (1 - smooth(RIVER_HALF, RIVER_HALF + 2.2, Math.min(dR, dL + RIVER_HALF))) * .8);
    c.multiplyScalar(.9 + fbm(N2, x * .3, z * .3, 2) * .35);
    col.set([c.r, c.g, c.b], i * 3);
  }
  terGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  terGeo.computeVertexNormals();
}
const terrain = new THREE.Mesh(terGeo, LOW ? new THREE.MeshLambertMaterial({ vertexColors:true, map:mossTex, color:new THREE.Color(.5, .62, .56) }) : new THREE.MeshStandardMaterial({ vertexColors:true, map:mossTex, roughness:.96, metalness:0 }));
terrain.receiveShadow = true;
scene.add(terrain);

// altura exata do triângulo desenhado (a fórmula `height` é lisa; a malha tem dobras de 1,5 m)
function meshY(x, z){
  const p = terGeo.attributes.position, st = TER / SEG, gx = clamp((x - TCX + TER / 2) / st, 0, SEG - .001), gz = clamp((z - TCZ + TER / 2) / st, 0, SEG - .001);
  const ix = gx | 0, iz = gz | 0, fx = gx - ix, fz = gz - iz, at = (a, b) => p.getY((iz + b) * (SEG + 1) + ix + a);
  return fx + fz <= 1 ? at(0, 0) + fx * (at(1, 0) - at(0, 0)) + fz * (at(0, 1) - at(0, 0)) : at(1, 1) + (1 - fx) * (at(0, 1) - at(1, 1)) + (1 - fz) * (at(1, 0) - at(1, 1));
}

/* ---------------- a trilha de terra (fita que acompanha o relevo) ---------------- */
function ribbon(points, half, lift, mat, vScale){
  const verts = [], uvs = [], idx = [], COLS = 6;
  let s = 0;
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)];
    const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l;
    if (i) s += p.distanceTo(points[i - 1]);
    // sete pontos na largura, apoiados na malha: a fita dobra junto com o barranco do rio
    const w = half * (1 + .12 * N1(p.x * .2, p.z * .2));
    for (let c = 0; c <= COLS; c++) {
      const k = c / COLS * 2 - 1, x = p.x + nx * w * k, z = p.z + nz * w * k;
      verts.push(x, meshY(x, z) + lift, z); uvs.push(c / COLS, s / vScale);
    }
    if (i) for (let c = 0; c < COLS; c++) { const a0 = (i - 1) * (COLS + 1) + c, b0 = i * (COLS + 1) + c; idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx); g.computeVertexNormals();
  // a face precisa olhar para cima (vista de cima, uma face invertida é descartada e a trilha some)
  if (g.attributes.normal.getY(0) < 0) {
    for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
    g.setIndex(idx); g.computeVertexNormals();
  }
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m;
}
const dirtMat = new THREE.MeshStandardMaterial({ map:dirtTex, bumpMap:dirtTex, bumpScale:3.2, color:new THREE.Color(1.3, 1.08, .84), transparent:true, roughness:.92, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-6, polygonOffsetUnits:-24 });
{
  // a fita é interrompida onde a trilha cruza a água (ali há pedras)
  let run = [];
  const flush = () => { if (run.length > 3) scene.add(ribbon(run, 1.45, .045, dirtMat, 9)); run = []; };
  trailPts.forEach(p => { if (riverDist(p.x, p.z) < RIVER_HALF + .6) flush(); else run.push(p); });
  flush();
}

/* ---------------- água: rio e lago (water.js) ---------------- */
await breathe();
const lanternN = 8;
const wakes = [new THREE.Vector4(0, 0, 0, 1), new THREE.Vector4(0, 0, 0, 1)];
const waterUniforms = {
  uTime:U.uTime, uMoon:{ value:MOON_DIR }, uFog:{ value:FOG }, uFogD:{ value:FOG_DENSITY }, uWaves:{ value:await waveMap(LOW ? 128 : 256, rng, breathe) }, uReady:{ value:0 },
  uLP:{ value:Array.from({ length:lanternN }, () => new THREE.Vector3(0, -99, 0)) }, uLC:{ value:Array.from({ length:lanternN }, () => new THREE.Vector3()) },
  uRip:{ value:new THREE.Vector4(0, 0, -99, 0) }, uWake:{ value:[new THREE.Vector4(0, 0, 0, 1), new THREE.Vector4(0, 0, 0, 1)] }
};
const probe = (x, z, hx, hz) => { const rt = new THREE.WebGLCubeRenderTarget(LOW ? 128 : 256, { type:THREE.HalfFloatType, generateMipmaps:true, minFilter:THREE.LinearMipmapLinearFilter }); return { rt, at:new THREE.Vector3(x, WATER_Y + .7, z), half:new THREE.Vector2(hx, hz) }; };
const probes = [probe(34, riverZ(34), 42, 9), probe(LAKE.x, LAKE.z + 2, 27, 23)];
const waterOf = (p, more) => waterMaterial({ ...waterUniforms, uEnv:{ value:p.rt.texture }, uProbe:{ value:p.at }, uHalf:{ value:p.half }, ...more }, lanternN);
const riverMat = waterOf(probes[0], { uFlow:{ value:1 }, uGlow:{ value:1 }, uCalm:{ value:0 } });
const lakeMat = waterOf(probes[1], { uFlow:{ value:0 }, uGlow:{ value:.2 }, uCalm:{ value:1 }, uWake:{ value:wakes } });
const waters = [];
{
  // cada ponto da água sabe a fundura embaixo dele: a margem se desfaz na terra em vez de ser um corte
  const sheet = (rows, cols, at, mat, closed) => {
    const pos = [], dep = [], idx = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const [x, z] = at(i / rows, j / cols); pos.push(x, WATER_Y, z); dep.push(WATER_Y - meshY(x, z)); if (i && j) { const d = i * (cols + 1) + j, b = d - cols - 1; idx.push(b - 1, b, d - 1, b, d, d - 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aDepth', new THREE.Float32BufferAttribute(dep, 1)); g.setIndex(idx); g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; g.setIndex(idx); }
    const m = new THREE.Mesh(g, mat); m.renderOrder = 1; scene.add(m); waters.push(m);
  };
  sheet(LOW ? 210 : 300, 14, (u, v) => { const x = lerp(-70, 170, u), sl = riverSlope(x), l = Math.hypot(1, sl), w = (v * 2 - 1) * (RIVER_HALF + 2.3); return [x - sl / l * w, riverZ(x) + w / l]; }, riverMat);
  await breathe();
  sheet(22, 84, (u, v) => { const a = v * TAU, r = Math.sqrt(u); return [LAKE.x + Math.cos(a) * (LAKE.rx + 4) * r, LAKE.z + Math.sin(a) * (LAKE.rz + 4) * r]; }, lakeMat);
}

/* ---------------- geometria das plantas ---------------- */
function paint(geo, fn){
  const p = geo.attributes.position, c = new Float32Array(p.count * 3), col = new THREE.Color();
  for (let i = 0; i < p.count; i++) { fn(col, p.getX(i), p.getY(i), p.getZ(i), i); col.toArray(c, i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return geo;
}
function softNormals(geo, center, k){
  // mistura a normal real com uma normal "esférica" — volume macio, sem cara de papel recortado
  const p = geo.attributes.position, n = geo.attributes.normal, v = new THREE.Vector3(), s = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    s.set(p.getX(i) - center.x, (p.getY(i) - center.y) * .7, p.getZ(i) - center.z).normalize();
    v.set(n.getX(i), n.getY(i), n.getZ(i)).lerp(s, k).normalize(); n.setXYZ(i, v.x, v.y, v.z);
  }
}
const strip = g => { g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; };
// esfera com vértices soldados: o relevo deforma sem rachar e a luz desliza macia
const blob = (r, detail) => { const g = new THREE.IcosahedronGeometry(r, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal'); return mergeVertices(g); };
// uma "carta" de folhagem: faixa ao longo de x (0→len), largura em z, com curvatura e torção
function card(len, wid, seg, roll, shapeY){
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, x = t * len, y = shapeY ? shapeY(t) : 0;
    for (let j = 0; j < 2; j++) {
      const v = j ? 1 : -1, z = v * wid / 2, cr = Math.cos(roll), sr = Math.sin(roll);
      pos.push(x, y + z * sr, z * cr); uv.push(t, CARD_V0 + (j ? 1 : 0) * (1 - CARD_V0 - .01));
    }
    if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3)); g.setIndex(idx);
  return g;
}
const solidUV = (g, v = SOLID_V) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, .5, v); return g; };
// normal "de copa": aponta para fora do eixo da árvore e um pouco para cima — luz macia e volumosa
function crownNormals(g, cx, cy, cz, up){
  const p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.set(p.getX(i) - cx, (p.getY(i) - cy) * .6 + up, p.getZ(i) - cz).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
}
// tronco esculpido em tubo: base alargada em raízes, leve sinuosidade, casca desenhada no material
function trunkTube(rings, seg, steps, R, flare = 0){
  const g = tube(rings, seg, steps), p = g.attributes.position, ph = R() * TAU;
  if (flare) for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = Math.exp(-Math.max(0, y) * 26) * flare; if (k < .02) continue; const a = Math.atan2(p.getZ(i), p.getX(i)), f = 1 + k * (.55 + .75 * Math.max(0, Math.cos(a * 5 + ph))); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); }
  g.computeVertexNormals(); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.count * 2), 2)); solidUV(g);
  return paint(g, (c, x, y) => c.set('#4a382b').lerp(new THREE.Color('#6d5846'), clamp(y * 2)).lerp(new THREE.Color('#12302a'), smooth(.45, .7, y)).multiplyScalar(LOW ? .62 : 1));
}
// `lite`: mesmos galhos nos mesmos lugares, com uma carta larga em vez de duas cruzadas
// `slim`: silhueta estreita e alta (abeto) em vez da copa larga
function pineGeo(tiers, radial, R, lite = false, slim = false){
  const parts = [], wide = slim ? .185 : .262;
  const dark = new THREE.Color('#0a221e'), mid = new THREE.Color('#1f4d41'), tip = new THREE.Color('#4f8a70'), moonlit = new THREE.Color('#86bba6');
  const lx = (R() - .5) * .02, lz = (R() - .5) * .02;
  parts.push(trunkTube([[0, -.03, 0, .034], [0, .08, 0, .029], [lx, .4, lz, .021], [lx * .6, .72, lz * .6, .009], [0, .95, 0, .0012]], lite ? 5 : 8, lite ? 1 : 2, R, lite ? 0 : 1));
  // miolo escuro: fecha a silhueta e dá profundidade entre os galhos
  const core = new THREE.ConeGeometry(slim ? .045 : .058, .74, 8, 5, true); core.translate(0, .54, 0); { const p = core.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < .2) { p.setX(i, p.getX(i) * .3); p.setZ(i, p.getZ(i) * .3); } }   // fecha embaixo, colado ao tronco core.computeVertexNormals(); solidUV(core, CORE_V);
  paint(core, (c, x, y) => c.copy(dark).lerp(mid, clamp((y - .2) / .8) * .45)); parts.push(core);
  // galhos secos embaixo da copa, como em toda mata fechada
  if (!lite) for (let i = 0; i < 5; i++) { const a = R() * TAU, y = .07 + R() * .09, l = .05 + R() * .07; parts.push(paint(trunkTube([[0, y, 0, .005], [Math.cos(a) * l * .6, y - .004, Math.sin(a) * l * .6, .003], [Math.cos(a) * l, y - .02 + R() * .02, Math.sin(a) * l, .0008]], 4, 1, R), c => c.set('#4b3f36'))); }
  for (let k = 0; k < tiers; k++) {
    // os andares se apertam perto da ponta e encurtam até quase nada: termina em flecha, não em guarda-chuva
    const f = k / (tiers - 1), y0 = .145 + Math.pow(f, .8) * .805, taper = Math.pow(1 - f, .82), L = (wide * taper * (f < .12 ? .82 + f * 1.5 : 1) + .032) * (.86 + R() * .28);
    const n = Math.max(4, Math.round(radial * (.5 + .5 * taper))), off = R() * TAU;
    for (let j = 0; j < n; j++) {
      const a = off + j / n * TAU + (R() - .5) * .55, len = L * (.7 + R() * .5), droop = (slim ? .42 : .34) * (1 - f * .75) + R() * .16, rise = lerp(slim ? -.12 : .1, .85, f * f) + (R() - .5) * .16;
      if (f > .1 && f < .85 && R() < .06) continue;                        // falhas: nenhuma árvore de verdade é completa
      for (const roll of [.62, -.62]) {
        const b = card(len, len * (lite ? .95 : .7), lite ? 2 : 4, (lite ? (j % 2 ? .5 : -.5) : roll) + (R() - .5) * .35, t => .02 * t - t * t * droop * len + t * t * t * len * .1);
        b.rotateZ(rise); b.rotateY(a); b.translate(lx * (1 - f) * .5, y0 + (R() - .5) * .022, lz * (1 - f) * .5);
        crownNormals(b, 0, y0 - .06, 0, .22);
        const bright = .78 + R() * .42;
        if (lite && roll < 0) continue;
        paint(b, (c, x, y, z) => {
          const r = clamp(Math.hypot(x, z) / (L * 1.05));
          c.copy(dark).lerp(mid, Math.min(1, r * 1.2)).lerp(tip, Math.pow(r, 2.2) * (.4 + f * .3)).lerp(moonlit, f * f * .1).multiplyScalar(bright);
        });
        parts.push(b);
      }
    }
  }
  // broto da ponta
  for (let i = 0; i < 3; i++) { const b = card(.1, .04, 2, 0, null); b.rotateX(i * 1.05); b.rotateZ(Math.PI / 2); b.translate(0, .925, 0); crownNormals(b, 0, .85, 0, .3); paint(b, c => c.copy(mid).lerp(tip, .5)); parts.push(b); }
  const g = mergeGeometries(parts); g.computeBoundingSphere(); return g;
}
// longe da trilha, no celular: a própria árvore fotografada uma vez e colada em três lâminas cruzadas
function treeCards(geo, map){
  const rt = new THREE.WebGLRenderTarget(192, 384, { type:THREE.HalfFloatType, generateMipmaps:true, minFilter:THREE.LinearMipmapLinearFilter }), sc1 = new THREE.Scene(), cam = new THREE.OrthographicCamera(-.36, .36, 1.05, -.02, .1, 4), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha();
  sc1.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors:true, map, alphaTest:.4, side:THREE.DoubleSide }))); cam.position.set(0, 0, 2);
  renderer.setClearColor('#12332c', 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(sc1, cam); renderer.setRenderTarget(null); renderer.setClearColor(cc, ca);
  const parts = []; for (let i = 0; i < 3; i++) { const p = new THREE.PlaneGeometry(.72, 1.07, 1, 3); p.translate(0, .515, 0); p.rotateY(i * Math.PI / 3); crownNormals(p, 0, .3, 0, .22); paint(p, c => c.setScalar(1)); parts.push(p); }
  const g = mergeGeometries(parts); g.computeBoundingSphere(); return [g, rt.texture];
}
// copa de folhas: miolo escuro + dezenas de cachos (cartas) espalhados na superfície de cada volume
function crownCards(parts, blobs, R, density, dark, light, cy){
  const q = new THREE.Quaternion(), zAxis = new THREE.Vector3(0, 0, 1), d = new THREE.Vector3(), tw = new THREE.Quaternion();
  blobs.forEach(([bx, by, bz, br]) => {
    const fill = new THREE.SphereGeometry(br * .6, 8, 6); fill.translate(bx, by, bz); solidUV(fill, CORE_V);
    crownNormals(fill, 0, cy, 0, .3); paint(fill, c => c.copy(dark)); parts.push(fill);
    const count = Math.round(br * density);
    for (let i = 0; i < count; i++) {
      d.set(R() * 2 - 1, R() * 1.9 - .8, R() * 2 - 1).normalize();
      const sz = br * (.75 + R() * .45), r = br * (.72 + R() * .32);
      const c = new THREE.PlaneGeometry(sz, sz); const uv = c.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setY(k, CARD_V0 + uv.getY(k) * (1 - CARD_V0 - .01));
      q.setFromUnitVectors(zAxis, d); tw.setFromAxisAngle(d, R() * TAU); q.premultiply(tw);
      c.applyQuaternion(q); c.translate(bx + d.x * r, by + d.y * r * .85, bz + d.z * r);
      crownNormals(c, 0, cy, 0, .3);
      const shade = clamp(.35 + d.y * .45 + (R() - .5) * .3);
      paint(c, (col, x, y) => col.copy(dark).lerp(light, clamp(shade + (y - by) / br * .25)));
      parts.push(c);
    }
  });
}
function leafyGeo(R){
  // galhos que se dividem e copas irregulares na ponta de cada um, em vez de uma bola no palito
  const parts = [], blobs = [], b0 = (R() - .5) * .06, b1 = (R() - .5) * .06;
  parts.push(trunkTube([[0, -.03, 0, .05], [b0 * .4, .14, b1 * .4, .04], [b0, .34, b1, .031], [b0 * .4, .56, b1 * 1.5, .018], [b0 * .2, .74, b1, .006]], 8, 3, R, 1.1));
  const N = 6, off = R() * TAU;
  for (let i = 0; i < N; i++) {
    const a = off + i * 2.4, y = .27 + i * .065, l = .235 - i * .018 + R() * .05, rise = .13 + R() * .08, cx = Math.cos(a), cz = Math.sin(a), e = [b0 + cx * l, y + rise, b1 + cz * l];
    parts.push(trunkTube([[b0 * .9, y, b1 * .9, .019 - i * .0015], [b0 + cx * l * .45, y + rise * .32, b1 + cz * l * .45, .013], [e[0], e[1], e[2], .005]], 5, 2, R));
    blobs.push([e[0], e[1] + .03, e[2], .125 + R() * .04]); if (i % 2 === 0) blobs.push([b0 + cx * l * .55 - cz * .1, y + rise + .06, b1 + cz * l * .55 + cx * .1, .1 + R() * .03]);
  }
  blobs.push([b0 * .3, .76, b1, .15], [b0 * .3 + .07, .87, b1 - .04, .1]);
  crownCards(parts, blobs, R, 165, new THREE.Color('#143a32'), new THREE.Color('#649f80'), .55);
  const g = mergeGeometries(parts); g.computeBoundingSphere(); return g;
}
function shrubGeo(R){
  const parts = [];
  crownCards(parts, [[0, .22, 0, .3], [.22, .16, .1, .21], [-.2, .17, -.08, .23]], R, 80, new THREE.Color('#0f332b'), new THREE.Color('#5f9c78'), .1);
  const g = mergeGeometries(parts); g.computeBoundingSphere(); return g;
}
// samambaia: frondes em arco saindo do centro
function fernGeo(R){
  const parts = [], base = new THREE.Color('#1d4a3a'), tip = new THREE.Color('#8cc69e');
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + (R() - .5) * .5, len = .5 + R() * .32, rise = .55 + R() * .35;
    const fr = card(len, len * .5, 6, (R() - .5) * .3, t => t * len * rise - t * t * len * (rise + .25));
    fr.rotateY(a); crownNormals(fr, 0, -.4, 0, .9);
    paint(fr, (c, x, y, z) => c.copy(base).lerp(tip, clamp(Math.hypot(x, z) / len) * .8 + .1));
    parts.push(fr);
  }
  const g = mergeGeometries(parts); g.computeBoundingSphere(); return g;
}
function grassGeo(R){
  const verts = [], cols = [], base = new THREE.Color('#1f4637'), tip = new THREE.Color('#62957a'), c = new THREE.Color();
  for (let b = 0; b < 9; b++) {
    const a = R() * Math.PI * 2, ox = Math.cos(a) * .16 * R(), oz = Math.sin(a) * .16 * R(), h = .22 + R() * .26, w = .016 + R() * .01;
    const lean = (R() - .5) * .25, dir = R() * Math.PI, dx = Math.cos(dir), dz = Math.sin(dir);
    const seg = 3, ring = [];
    for (let s = 0; s <= seg; s++) { const t = s / seg, ww = w * (1 - t * .9), bend = lean * t * t;
      ring.push([ox - dx * ww + bend, h * t, oz - dz * ww + bend * .5, t], [ox + dx * ww + bend, h * t, oz + dz * ww + bend * .5, t]); }
    for (let s = 0; s < seg; s++) {
      const [a0, a1, b0, b1] = [ring[s * 2], ring[s * 2 + 1], ring[s * 2 + 2], ring[s * 2 + 3]];
      for (const v of [a0, a1, b0, a1, b1, b0]) { verts.push(v[0], v[1], v[2]); c.copy(base).lerp(tip, v[3]); cols.push(c.r, c.g, c.b); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * .3, 1, n.getZ(i) * .3);   // grama iluminada por cima
  return g;
}
/* ---------------- vento (injetado nos materiais padrão) ---------------- */
function windy(mat, amount, pivot, twoSided){
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = U.uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 ip = vec3(0.);
      #endif
      float bh = max(position.y - ${pivot.toFixed(2)}, 0.); bh *= bh;
      float w = sin(uTime * .9 + ip.x * .21 + ip.z * .17) * .6 + sin(uTime * 2.3 + ip.x * .6 + ip.z * .4) * .3;
      w += sin(uTime * 4.1 + position.x * 9. + position.z * 7. + ip.x) * .12;
      transformed.x += w * bh * ${amount.toFixed(3)}; transformed.z += w * .5 * bh * ${amount.toFixed(3)};`);
    // cartas de folhagem: a normal de copa vale para as duas faces (sem lado escuro "de papel")
    if (twoSided) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>',
      THREE.ShaderChunk.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/, '1.0'));
    if (mat.map) {
      sh.vertexShader = sh.vertexShader.replace('uniform float uTime;', 'uniform float uTime; varying vec3 vBark;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vBark = position;');
      sh.fragmentShader = `varying vec3 vBark; float bh2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); } float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(bh2(i),bh2(i+vec2(1,0)),f.x),mix(bh2(i+vec2(0,1)),bh2(i+vec2(1,1)),f.x),f.y); }\n` + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float leafy = step(.038, vMapUv.y);
          if (leafy < .5) { float a = atan(vBark.x, vBark.z) * 3.2, r = smoothstep(.3, .72, bn(vec2(a * 1.6 + bn(vec2(a, vBark.y * 30.)) * .9, vBark.y * 24.)) * .75 + bn(vec2(a * 5., vBark.y * 90.)) * .35); diffuseColor.rgb *= .38 + r * .95;
            float ms = smoothstep(.5, .8, bn(vec2(a * .9, vBark.y * 13.)) + .32 - vBark.y * 1.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.075,.155,.075) * (.6 + r * .7), ms * .8); }`)
        // a lua por trás acende a borda das copas: a folha deixa passar luz
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 mv = normalize((viewMatrix * vec4(${MOON_DIR.toArray().map(v => v.toFixed(4)).join(',')}, 0.)).xyz); float tr = pow(max(dot(-normalize(vViewPosition), mv), 0.), 5.); totalEmissiveRadiance += diffuseColor.rgb * vec3(.80,.98,1.08) * tr * 1.1 * leafy; }`);
    }
  };
  // cada combinação de vento compila o seu programa (senão todas herdariam o primeiro)
  mat.customProgramCacheKey = () => `wind-${amount}-${pivot}-${twoSided ? 2 : 1}-${mat.map ? 1 : 0}`;
  return mat;
}
// no modo leve não há sombra para esconder o reflexo rasante da lua (as copas ficavam brancas, como neve):
// a folhagem usa um material sem brilho, que também é mais barato
const leafMat = ({ roughness, ...o }) => new THREE.MeshLambertMaterial(o);
const cardMat = (map, amount, pivot) => windy(leafMat({ vertexColors:true, map, alphaTest:.42, alphaToCoverage:true, side:THREE.DoubleSide }), amount, pivot, true);
const grassMat = windy(leafMat({ vertexColors:true, side:THREE.DoubleSide, ...(LOW ? {} : { roughness:1 }) }), .55, 0, true);

/* ---------------- povoando a mata ---------------- */
const R1 = rng(2026);
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
function sane(geo){
  const n = geo.attributes.normal, p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) if (!Number.isFinite(p.getX(i) + p.getY(i) + p.getZ(i))) p.setXYZ(i, 0, 0, 0);
  if (!n) return geo;
  for (let i = 0; i < n.count; i++) {
    const x = n.getX(i), y = n.getY(i), z = n.getZ(i), l = Math.hypot(x, y, z);
    if (!(l > 1e-4) || !Number.isFinite(l)) n.setXYZ(i, 0, 1, 0); else n.setXYZ(i, x / l, y / l, z / l);
  }
  return geo;
}
const chunks = [];
const cull = at => { for (const c of chunks) { const b = c.mesh.boundingSphere, d = at.distanceTo(b.center) - b.radius, on = d < c.far; c.mesh.visible = on && (!c.low || d < c.near); if (c.low) c.low.visible = on && d >= c.near; } };
function instanced(geo, mat, list, { cast = false, receive = true, far = 130, lite = null, near = 0 } = {}){
  sane(geo); if (lite) sane(lite);
  const CELL = 48, buckets = new Map(), tint = new THREE.Color();
  list.forEach(t => { const k = Math.floor(t.x / CELL) + ',' + Math.floor(t.z / CELL); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(t); });
  const depth = cast && mat.map && mat.alphaTest ? new THREE.MeshDepthMaterial({ depthPacking:THREE.RGBADepthPacking, map:mat.map, alphaTest:mat.alphaTest }) : null;
  const out = [];
  buckets.forEach(items => {
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((t, i) => {
      q.setFromAxisAngle(up, t.rot); sc.set(t.s * (t.sx || 1), t.s * (t.sy || 1), t.s * (t.sz || t.sx || 1)); ps.set(t.x, t.y, t.z);
      m4.compose(ps, q, sc); mesh.setMatrixAt(i, m4);
      tint.setScalar(t.tint || 1); mesh.setColorAt(i, tint);
    });
    mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 2;   // folga para o vento
    mesh.castShadow = cast; mesh.receiveShadow = receive; mesh.frustumCulled = true;
    if (depth) mesh.customDepthMaterial = depth;
    let low = null;
    if (lite) {
      low = new THREE.InstancedMesh(lite, mat, 0); low.instanceMatrix = mesh.instanceMatrix; low.instanceColor = mesh.instanceColor; low.count = items.length;
      low.boundingSphere = mesh.boundingSphere; low.castShadow = cast; low.receiveShadow = receive; low.visible = false; if (depth) low.customDepthMaterial = depth;
      scene.add(low);
    }
    scene.add(mesh); chunks.push({ mesh, low, far, near }); out.push(mesh);
  });
  return out;
}
const nearPines = [], farPines = [], leafy = [], shrubs = [], rocks = [], grass = [], shrooms = [], ferns = [];
{
  const step = LOW ? 4.4 : 3.3, reach = LOW ? 55 : 78;
  for (let x = -95; x < 175; x += step) { await breathe(); for (let z = -185; z < 130; z += step) {
    const px = x + (R1() - .5) * step * .9, pz = z + (R1() - .5) * step * .9;
    const dT = trailDist(px, pz), dR = riverDist(px, pz), dL = lakeDist(px, pz), dC = clearDist(px, pz);
    const route = Math.min(dT, dR, Math.max(dC, 0), Math.max(dL, 0));
    if (route > reach) continue;
    if (dR < RIVER_HALF + 2.2 || dL < 4 || dC < 0 || inVista(px, pz) || meadowDist(px, pz) > 0) continue;
    const clump = fbm(N2, px * .05, pz * .05, 2);
    if (clump < -.12 && R1() < .6) continue;
    const y = height(px, pz) - .15, broad = dR < 16 ? .45 : dC < 12 ? .3 : .1;
    const t = { x:px, y, z:pz, rot:R1() * 6.3, tint:.75 + R1() * .5 };
    const isLeafy = R1() < broad;
    if (isLeafy) { t.s = 5 + R1() * 4; t.sx = .9 + R1() * .4; }
    else { t.s = 8 + R1() * 8 + smooth(10, 50, route) * 5; t.sx = .85 + R1() * .35; }
    // a copa nunca invade a trilha: o afastamento cresce com o tamanho da árvore
    const crown = t.s * t.sx * (isLeafy ? .3 : .33);
    if (dT < crown + 1.3 + Math.abs(N1(px * .3, pz * .3)) * 2.5) continue;
    if (dR < RIVER_HALF + crown * .6) continue;
    if (isLeafy) leafy.push(t);
    else (dT < 32 || dC < 14 || dR < 24 ? nearPines : farPines).push(t);
  } }
  // a clareira: um anel organizado de pinheiros altos ao redor do gramado
  for (let i = 0; i < 46; i++) {
    const a = i / 46 * Math.PI * 2, r = CLEARING.r + 3 + (i % 2) * 2.4 + R1() * 1.2;
    const x = CLEARING.x + Math.cos(a) * r, z = CLEARING.z + Math.sin(a) * r;
    const s = 12 + R1() * 5;
    if (trailDist(x, z) < s * .32 + 1.5 || lakeDist(x, z) < 3 || inVista(x, z)) continue;
    nearPines.push({ x, y:height(x, z) - .15, z, rot:R1() * 6.3, s, sx:.9, tint:.85 + R1() * .3 });
  }
  // arbustos, pedras, grama e cogumelos que brilham perto da trilha
  const nG = LOW ? 5000 : 15000;
  for (let i = 0, tries = 0; grass.length < nG && tries < nG * 6; tries++) {
    if (tries % 250 === 0) await breathe();
    const s = R1() * trailLen, p = trailAt(s), off = (R1() < .5 ? -1 : 1) * (1.4 + Math.pow(R1(), 1.6) * 22);
    const n = trailAt(Math.min(trailLen, s + 1)).sub(p).normalize();
    let x = p.x - n.z * off + (R1() - .5) * 3, z = p.z + n.x * off + (R1() - .5) * 3;
    const pick = R1();
    if (pick < .2) { const a = R1() * 6.3, r = Math.sqrt(R1()) * (CLEARING.r + 2); x = CLEARING.x + Math.cos(a) * r; z = CLEARING.z + Math.sin(a) * r; }
    else if (pick < .36) { x = (R1() - .5) * 64; z = 70 + R1() * 40; }
    if (trailDist(x, z) < 1.25 || riverDist(x, z) < RIVER_HALF + .6 || lakeDist(x, z) < .8) continue;
    grass.push({ x, y:height(x, z) - .02, z, rot:R1() * 6.3, s:.75 + R1() * .8, sy:.55 + R1() * .75, tint:.6 + R1() * .5 });
  }
  for (let i = 0; i < (LOW ? 260 : 700); i++) {
    const s = R1() * trailLen, p = trailAt(s), off = (R1() < .5 ? -1 : 1) * (2.2 + R1() * 9);
    const n = trailAt(Math.min(trailLen, s + 1)).sub(p).normalize(), x = p.x - n.z * off, z = p.z + n.x * off;
    if (trailDist(x, z) < 2.6 || riverDist(x, z) < RIVER_HALF + .4 || lakeDist(x, z) < 1) continue;
    if (meadowDist(x, z) > -2) continue;
    shrubs.push({ x, y:height(x, z) - .05, z, rot:R1() * 6.3, s:.55 + R1() * .9, tint:.75 + R1() * .5 });
  }
  await breathe();
  for (let i = 0; i < (LOW ? 500 : 1300); i++) {
    let x, z;
    if (R1() < .18) { const a = R1() * TAU, r = CLEARING.r - 1 + R1() * 6; x = CLEARING.x + Math.cos(a) * r; z = CLEARING.z + Math.sin(a) * r; if (inVista(x, z)) continue; }
    else { const s = R1() * trailLen, p = trailAt(s), off = (R1() < .5 ? -1 : 1) * (1.7 + Math.pow(R1(), 1.4) * 9), n = trailAt(Math.min(trailLen, s + 1)).sub(p).normalize(); x = p.x - n.z * off; z = p.z + n.x * off; }
    if (trailDist(x, z) < 1.7 || riverDist(x, z) < RIVER_HALF + .5 || lakeDist(x, z) < 1.2 || meadowDist(x, z) > -1) continue;
    ferns.push({ x, y:height(x, z) - .03, z, rot:R1() * TAU, s:.75 + R1() * .8, sy:.8 + R1() * .4, tint:.75 + R1() * .45 });
  }
  for (let i = 0; i < (LOW ? 120 : 260); i++) {
    let x, z;
    if (R1() < .55) { x = -20 + R1() * 200; z = riverZ(x) + (R1() < .5 ? -1 : 1) * (RIVER_HALF + .4 + R1() * 1.6); }
    else { const p = trailAt(R1() * trailLen); x = p.x + (R1() - .5) * 9; z = p.z + (R1() - .5) * 9; if (trailDist(x, z) < 1.4) continue; }
    rocks.push({ x, y:height(x, z) - .12, z, rot:R1() * 6.3, s:.18 + Math.pow(R1(), 2.2) * .8, tint:.8 + R1() * .4 });
  }
  for (let i = 0; i < (LOW ? 70 : 170); i++) {
    const p = trailAt(R1() * trailLen), a = R1() * 6.3, r = 1.8 + R1() * 5, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
    if (trailDist(x, z) < 1.5 || riverDist(x, z) < RIVER_HALF + .3) continue;
    for (let k = 0; k < 2 + (R1() * 3 | 0); k++) shrooms.push({ x:x + (R1() - .5) * .5, y:height(x, z), z:z + (R1() - .5) * .5, rot:R1() * 6.3, s:.06 + R1() * .08, tint:1 });
  }
}
const pineMat = cardMat(sprigTex, .07, .3); pineMat.color.set('#eadcf6').multiplyScalar(LOW ? .66 : 1.5);   // agulhas prateadas pela lua, sem cara de neve (no modo leve não há sombra: a cor já nasce escura)
const leafyMat = cardMat(leafTex, .07, .3), shrubMat = cardMat(leafTex, .25, .1), fernMat = cardMat(fernTex, .35, 0);
leafyMat.color.set('#ecdcf0').multiplyScalar(LOW ? .62 : 1.15);
if (LOW) { shrubMat.color.setScalar(.6); fernMat.color.setScalar(.7); grassMat.color.setScalar(1.15); }
const RG = rng(5);
await breathe();
for (const slim of LOW ? [false] : [false, true]) {
  const list = LOW ? nearPines : nearPines.filter((_, i) => (i % 5 < 2) === slim), n = LOW ? 15 : 20, m = LOW ? 8 : 10;
  instanced(pineGeo(n, m, rng(slim ? 8 : 5), false, slim), pineMat, list, { cast:!LOW, lite:pineGeo(n, m, rng(slim ? 8 : 5), true, slim), near:LOW ? 8 : 16 }); await breathe();
}
// longe da trilha: o mesmo pinheiro de ramos, com menos andares (no modo leve, cones simples)
await breathe();
if (LOW) { const [g, map] = treeCards(pineGeo(17, 9, rng(6)), sprigTex), m = cardMat(map, .07, .3); m.color.setScalar(.62); m.alphaTest = .32; instanced(g, m, farPines, { far:120 }); }
else instanced(pineGeo(14, 7, RG, true), pineMat, farPines, { far:112 });
await breathe();
for (const k of [0, 1]) instanced(leafyGeo(RG), leafyMat, leafy.filter((_, i) => i % 2 === k), { cast:!LOW });
await breathe();
instanced(shrubGeo(RG), shrubMat, shrubs, { far:70 });
await breathe();
instanced(fernGeo(RG), fernMat, ferns, { far:60 });
await breathe();
instanced(grassGeo(RG), grassMat, grass, { receive:!LOW, far:55 });
await breathe();
const stoneMat = earth('rock', { wet:1 }), barkMat = earth('bark'), rR = rng(17);
[0, 1, 2].forEach(k => instanced(boulder(rR, LOW ? 2 : 3, { noise:N1 }), stoneMat, rocks.filter((_, i) => i % 3 === k), { cast:!LOW, far:80 }));
await breathe();
{
  // troncos caídos e tocos cobertos de musgo, sempre fora da trilha
  const logs = [], stumps = [], R = rng(23);
  for (let i = 0, t = 0; i < (LOW ? 9 : 15) && t < 400; t++) {
    const s = 24 + R() * (trailLen - 44), p = trailAt(s), n = trailAt(s + 1).sub(p).normalize(), sd = R() < .5 ? -1 : 1, off = sd * (3 + R() * 3.4), x = p.x - n.z * off, z = p.z + n.x * off;
    if (trailDist(x, z) < 2.7 || riverDist(x, z) < RIVER_HALF + 2.4 || lakeDist(x, z) < 3 || clearDist(x, z) < 2 || meadowDist(x, z) > -3) continue;
    if (i % 3 === 2) stumps.push({ x, y:meshY(x, z) - .04, z, rot:R() * TAU, s:.8 + R() * .7 }); else logs.push({ x, y:meshY(x, z) - .1, z, rot:Math.atan2(-n.z, n.x) + (R() - .5) * .9, s:.75 + R() * .45 }); i++;
  }
  instanced(await carve(logMuscles(R), LOW ? .052 : .04, breathe), barkMat, logs, { cast:!LOW, far:70 });
  instanced(await carve(stumpMuscles(R), LOW ? .046 : .036, breathe), barkMat, stumps, { cast:!LOW, far:70 });
}
{
  // cogumelos bioluminescentes: haste clara e chapéu que brilha em ciano
  const stem = new THREE.CylinderGeometry(.18, .26, 1, 6); stem.translate(0, .5, 0);
  const cap = new THREE.SphereGeometry(.62, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); cap.translate(0, 1, 0);
  instanced(stem, new THREE.MeshStandardMaterial({ color:'#cfe6dc', roughness:.6 }), shrooms, { far:60 });
  instanced(cap, new THREE.MeshStandardMaterial({ color:'#3ee0d0', emissive:'#36e6d6', emissiveIntensity:2.2, roughness:.4 }), shrooms, { far:60 });
}

/* ---------------- margem viva: vitórias-régias, flores, taboas e seixos ---------------- */
{
  const R = rng(61), pads = [], blooms = [], reeds = [], pebbles = [];
  const deepAt = (x, z) => WATER_Y - meshY(x, z);
  for (let k = 0; k < (LOW ? 15 : 24); k++) {                       // ilhas de folhas, nunca espalhadas uma a uma
    const onLake = k % 3 !== 0, a = R() * TAU, cx = onLake ? LAKE.x + Math.cos(a) * LAKE.rx * .8 : 4 + R() * 56, cz = onLake ? LAKE.z + Math.sin(a) * LAKE.rz * .74 : riverZ(cx) - 1.9 - R() * .9;
    for (let i = 0, n = 4 + R() * 6; i < n; i++) { const r = Math.sqrt(R()) * 1.7, t = R() * TAU, x = cx + Math.cos(t) * r, z = cz + Math.sin(t) * r; if (deepAt(x, z) < .12) continue;
      if (pads.some(p => Math.hypot(p.x - x, p.z - z) < (p.s + .3) * .8)) continue; const s = .2 + R() * .26; pads.push({ x, y:WATER_Y + .012, z, rot:R() * TAU, s, tint:.7 + R() * .5 });
      if (R() < .3) blooms.push({ x:x + .04, y:WATER_Y + .03, z, rot:R() * TAU, s:.13 + R() * .06, tint:1 }); }
  }
  for (let i = 0, t = 0; i < (LOW ? 130 : 300) && t < 6000; t++) {
    let x, z; if (R() < .56) { const a = R() * TAU, r = .93 + R() * .2; x = LAKE.x + Math.cos(a) * (LAKE.rx + .4) * r; z = LAKE.z + Math.sin(a) * (LAKE.rz + .4) * r; if (Math.abs(Math.atan2(x - 79, z + 97)) < .5 && R() < .82) continue; } else { x = -14 + R() * 100; z = riverZ(x) + (R() < .78 ? -1 : 1) * (RIVER_HALF - .5 + R() * 1.5); }
    const d = deepAt(x, z); if (d < -.14 || d > .5 || trailDist(x, z) < 2.2 || fbm(N1, x * .22, z * .22, 2) < -.03) continue; reeds.push({ x, y:meshY(x, z) - .03, z, rot:R() * TAU, s:.8 + R() * .6, tint:.7 + R() * .5 }); i++;
  }
  for (let i = 0, t = 0; i < (LOW ? 260 : 620) && t < 9000; t++) {
    let x, z; if (R() < .3) { const a = R() * TAU, r = 1 + (R() - .4) * .14; x = LAKE.x + Math.cos(a) * LAKE.rx * r; z = LAKE.z + Math.sin(a) * LAKE.rz * r; } else { x = -14 + R() * 100; z = riverZ(x) + (R() < .4 ? -1 : 1) * (RIVER_HALF - .4 + R() * 1.6); }
    const d = deepAt(x, z); if (d < -.3 || d > .35 || trailDist(x, z) < 1.3) continue; const s = .035 + Math.pow(R(), 2.4) * .15; pebbles.push({ x, y:meshY(x, z) + s * .15, z, rot:R() * TAU, s, sy:.7, tint:1 }); i++;
  }
  // folha: disco com o corte em V, borda erguida e nervuras
  const pad = new THREE.CircleGeometry(1, 30, .22, TAU - .44); pad.rotateX(-Math.PI / 2); paint(pad, (c, x, y, z) => { const r = Math.hypot(x, z), a = Math.atan2(z, x); c.set('#1c4a33').lerp(new THREE.Color('#4f8a58'), .25 + .3 * Math.abs(Math.sin(a * 9)) * r).lerp(new THREE.Color('#7a5a4a'), smooth(.9, 1, r) * .16); });
  const pg = pad.toNonIndexed(), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) { const r = Math.hypot(pp.getX(i), pp.getZ(i)); pp.setY(i, r > .9 ? .06 : r < .1 ? -.01 : 0); } pg.computeVertexNormals();
  instanced(pg, new THREE.MeshStandardMaterial({ vertexColors:true, roughness:.85, side:THREE.DoubleSide }), pads, { far:70 });
  // flor: três coroas de pétalas em concha, com o miolo aceso
  const petals = []; for (const [n, tilt, len, w, col] of [[9, 1.18, 1, .3, '#f3cfe0'], [8, .8, .88, .27, '#f7e2ec'], [6, .4, .68, .22, '#fff5f3']]) for (let i = 0; i < n; i++) {
    const p = new THREE.PlaneGeometry(1, 1, 2, 5), q = p.attributes.position; for (let k = 0; k < q.count; k++) { const u = q.getX(k) * 2, t = q.getY(k) + .5, ww = Math.sin(Math.PI * Math.pow(Math.min(.985, t * .94 + .05), .8)); q.setXYZ(k, u * w * ww, t * len, -Math.pow(u, 2) * .12 * ww + t * t * .16); }
    p.rotateX(tilt); p.rotateY(i / n * TAU + tilt); p.computeVertexNormals(); paint(p, (c, x, y, z) => c.set('#ffd98a').lerp(new THREE.Color(col), smooth(.05, .42, Math.hypot(x, y, z)))); petals.push(p); }
  instanced(mergeGeometries(petals), new THREE.MeshStandardMaterial({ vertexColors:true, roughness:.6, side:THREE.DoubleSide, emissive:'#c98aa8', emissiveIntensity:.34 }), blooms, { far:80 });
  // taboa: três hastes, a espiga marrom e folhas longas que dobram na ponta
  const parts = [], flatten = g => { g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; };
  for (let i = 0; i < 3; i++) { const a = i * 2.2, x = Math.cos(a) * .07, z = Math.sin(a) * .07, h = 1.05 + i * .2, lx = Math.cos(a) * .1, lz = Math.sin(a) * .1;
    parts.push(paint(flatten(tube([[x, 0, z, .009], [x + lx * .5, h * .6, z + lz * .5, .007], [x + lx, h, z + lz, .005]], 5, 2)), (c, X, Y) => c.set('#24482f').lerp(new THREE.Color('#8a9a63'), Y * .6)));
    parts.push(paint(flatten(tube([[x + lx, h - .02, z + lz, .004], [x + lx, h + .01, z + lz, .021], [x + lx, h + .17, z + lz, .021], [x + lx, h + .2, z + lz, .006], [x + lx, h + .29, z + lz, .003]], 6, 2)), c => c.set('#4a2c1a'))); }
  for (let i = 0; i < 9; i++) { const a = i * 2.4, h = .75 + (i % 4) * .2, w = .015, b = .22 + (i % 3) * .12, ca = Math.cos(a), sa = Math.sin(a), pos = [], N = 5; const at = k => { const t = k / N, r = .05 + b * t * t * t, ww = w * (1 - t * t * .95); return [[ca * r - sa * ww, h * t * (1 - t * t * .12), sa * r + ca * ww], [ca * r + sa * ww, h * t * (1 - t * t * .12), sa * r - ca * ww]]; };
    for (let k = 0; k < N; k++) { const [p, q] = at(k), [u, v] = at(k + 1); for (const e of [p, q, u, q, v, u]) pos.push(...e); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const nn = g.attributes.normal; for (let k = 0; k < nn.count; k++) nn.setXYZ(k, nn.getX(k) * .4, .8, nn.getZ(k) * .4); parts.push(paint(g, (c, X, Y) => c.set('#1d3f2b').lerp(new THREE.Color('#7fa873'), smooth(.1, 1.2, Y)))); }
  instanced(mergeGeometries(parts), windy(leafMat({ vertexColors:true, side:THREE.DoubleSide }), .06, .1, true), reeds, { far:75, cast:!LOW });
  instanced(boulder(rng(88), 1, { cuts:5, noise:N1 }), earth('rock', { wet:1, moss:.15 }), pebbles, { far:34 });
}
await breathe();

/* ---------------- travessia: pedras no rio ---------------- */
{
  // pedras de travessia: topo gasto pelos passos, base molhada
  const R = rng(9), list = [[], []], stepMat = earth('rock', { wet:1, moss:.3 });
  for (let i = 0; i < 6; i++) {
    const t = i / 5, x = lerp(61.6, 63.4, t) + (i % 2 ? .35 : -.35), z = lerp(riverZ(61.6) + 3.4, riverZ(63.4) - 3.4, t);
    list[i % 2].push({ x, y:WATER_Y - .04, z, rot:i * 1.3, s:.72 + (i % 3) * .08, sx:1.12, tint:1.05 });
  }
  list.forEach(l => instanced(boulder(R, LOW ? 3 : 4, { flat:.5, cuts:9, noise:N1 }), stepMat, l, { cast:!LOW }));
}

/* ---------------- lanternas dos projetos ---------------- */
const works = (window.LicyaPortfolio && window.LicyaPortfolio.works) || [];
const sprite = (color, size, opacity) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map:glowTex, color, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, opacity }));
  s.scale.setScalar(size); return s;
};
const lanternGeo = (() => {
  const prof = []; for (let i = 0; i <= 10; i++) { const t = i / 10; prof.push(new THREE.Vector2(.05 + Math.sin(t * Math.PI) * .2, t * .46)); }
  return new THREE.LatheGeometry(prof, 16);
})();
const padGeo = (() => { const g = new THREE.CircleGeometry(.62, 22, .3, Math.PI * 2 - .6); g.rotateX(-Math.PI / 2); return g; })();
const lanterns = [];
for (let i = 0; i < lanternN; i++) {
  const w = works[i] || { id:'', tint:'#9fd0d4' };
  const x = 8 + i * 6.9, z = riverZ(x) + (i % 2 ? .9 : -.7);
  const tint = new THREE.Color(w.tint), light = tint.clone().lerp(new THREE.Color('#fff2c8'), .22);
  const g = new THREE.Group(); g.position.set(x, WATER_Y, z);
  const pad = new THREE.Mesh(padGeo, new THREE.MeshStandardMaterial({ color:'#2f6a48', roughness:.45 }));
  pad.rotation.y = i * 1.7; pad.position.y = .02; g.add(pad);
  const body = new THREE.Mesh(lanternGeo, new THREE.MeshStandardMaterial({ color:light, emissive:light, emissiveIntensity:2.4, roughness:.55, side:THREE.DoubleSide }));
  body.position.y = .06; g.add(body);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .05, 10), new THREE.MeshStandardMaterial({ color:'#2a2018', roughness:.6 }));
  rim.position.y = .54; g.add(rim);
  const halo = sprite(light, 3.2, .55); halo.position.y = .3; g.add(halo);
  scene.add(g);
  lanterns.push({ g, body, halo, tint:light, id:w.id, x, z, s:nearestS(x, riverZ(x) + 6.5), on:1, focus:0, hover:0, out:0, ph:i * 1.37 });
}
let cards = new Map();
const readCards = () => { cards = new Map($$('.brand-card').map(c => [c.dataset.id, c])); };
readCards(); document.addEventListener('portfolio:brands', readCards);
const cardOf = id => cards.get(id);
let hoverId = null;
document.addEventListener('pointerover', e => { const c = e.target.closest?.('.brand-card'); hoverId = c ? c.dataset.id : null; });
document.addEventListener('focusin', e => { const c = e.target.closest?.('.brand-card'); if (c) hoverId = c.dataset.id; });

/* ---------------- pedras-lanterna da trajetória ---------------- */
const trailItems = $$('.trail li');
const stones = [];
{
  const sA = nearestS(64, -12), sB = nearestS(72.5, -50);
  const pileMat = earth('rock', { moss:.55 }), cR = rng(31), pile = [boulder(cR, 3, { flat:.6, noise:N1 }), boulder(cR, 3, { flat:.62, noise:N1 }), boulder(cR, 3, { flat:.7, noise:N1 })];
  for (let i = 0; i < 5; i++) {
    const s = lerp(sA, sB, i / 4), p = trailAt(s), n = trailAt(s + 1).sub(p).normalize(), side = i % 2 ? 1 : -1;
    const x = p.x - n.z * 1.9 * side, z = p.z + n.x * 1.9 * side, y = height(x, z);
    // três pedras empilhadas, como quem marca o caminho; a luz pousa em cima
    [[.36, .06], [.235, .33], [.14, .5]].forEach(([r, h], k) => { const rock = new THREE.Mesh(pile[(k + i) % 3], pileMat); rock.scale.setScalar(r); rock.rotation.y = i * 2.1 + k * 1.7; rock.position.set(x + Math.sin(i * 3 + k) * .03 * k, y + h, z + Math.cos(i * 2 + k) * .03 * k); rock.castShadow = !LOW; scene.add(rock); });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(.11, 14, 10), new THREE.MeshStandardMaterial({ color:'#fff6c8', emissive:'#f2ffc0', emissiveIntensity:0, roughness:.3 }));
    orb.position.set(x, y + .67, z); scene.add(orb);
    const halo = sprite(new THREE.Color('#eaffb8'), 2.4, 0); halo.position.copy(orb.position); scene.add(halo);
    stones.push({ s, orb, halo, lit:0 });
  }
}

/* ---------------- vaga-lumes ---------------- */
let fliesPts;
const flies = (() => {
  const n = LOW ? 650 : 1700, pos = new Float32Array(n * 3), seed = new Float32Array(n), R = rng(77);
  for (let i = 0; i < n; i++) {
    let x, z;
    if (R() < .25) { const a = R() * 6.3, r = Math.sqrt(R()) * (CLEARING.r + 8); x = CLEARING.x + Math.cos(a) * r; z = CLEARING.z + Math.sin(a) * r; }
    else { const p = trailAt(R() * trailLen); x = p.x + (R() - .5) * 30; z = p.z + (R() - .5) * 30; }
    pos.set([x, Math.max(height(x, z), WATER_Y) + .3 + Math.pow(R(), 1.5) * 4.2, z], i * 3); seed[i] = R();
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const m = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    uniforms:{ uTime:U.uTime, uPR:{ value:pr }, uFog:{ value:FOG } },
    vertexShader:`attribute float aSeed; uniform float uTime, uPR; varying float vA;
      void main(){ vec3 p = position; float t = uTime * .55 + aSeed * 40.;
        p += vec3(sin(t * .7 + aSeed * 6.) * .9, sin(t * 1.1 + aSeed * 3.) * .4, cos(t * .6 + aSeed * 9.) * .9);
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
        float blink = pow(clamp(.5 + .5 * sin(t * 2.2 + aSeed * 50.), 0., 1.), 3.);
        gl_PointSize = (26. + 26. * blink) * uPR / -mv.z;
        vA = (.25 + .75 * blink) * (1. - smoothstep(22., 55., -mv.z)); }`,
    fragmentShader:`varying float vA; void main(){ float d = length(gl_PointCoord - .5);
        float a = 1. - smoothstep(0., .5, d), core = 1. - smoothstep(0., .12, d);
        vec3 c = mix(vec3(.8, 1., .55), vec3(1.), core) * (a * .5 + core * 1.6) * vA * 1.8;
        gl_FragColor = vec4(c, 1.); }`
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts); fliesPts = pts; return m;
})();

/* ---------------- névoa baixa e feixes de luar ---------------- */
const mistGroup = new THREE.Group(), shaftGroup = new THREE.Group(); scene.add(mistGroup, shaftGroup);
const mistMat = new THREE.ShaderMaterial({
  transparent:true, depthWrite:false,
  uniforms:{ uTime:U.uTime, uColor:{ value:new THREE.Color('#8fc2c4') } },
  vertexShader:`varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader:`uniform float uTime; uniform vec3 uColor; varying vec3 vW; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f); return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
    void main(){ vec2 p = vW.xz * .06 + vec2(uTime * .012, uTime * .006);
      float n = noise(p) * .6 + noise(p * 2.3 + 4.) * .3 + noise(p * 5.1) * .1;
      float edge = 1. - smoothstep(.2, .5, length(vUv - .5));
      float a = smoothstep(.45, .9, n) * edge * .22;
      float near = smoothstep(6., 22., length(cameraPosition - vW));
      // de lado (rente ao chão) a lâmina de névoa vira uma linha dura: some suavemente
      float graze = smoothstep(.015, .12, abs(normalize(cameraPosition - vW).y));
      gl_FragColor = vec4(uColor, a * near * graze);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
});
{
  const spots = [[0, 50], [-2, 30], [10, 3], [26, 2], [44, 0], [62, 0], [66, -26], [72, -48], [80, -80], [92, -100], [-8, 70], [30, 40]];
  spots.forEach(([x, z], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(56, 56), mistMat); m.rotation.x = -Math.PI / 2;
    m.position.set(x, Math.max(height(x, z), WATER_Y) + .7 + (i % 3) * .35, z); m.renderOrder = 2; mistGroup.add(m);
  });
}
const shaftMat = new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide,
  uniforms:{ uTime:U.uTime, uColor:{ value:new THREE.Color('#cfeee8') } },
  vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader:`uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying vec3 vW;
    float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(fract(sin(i * 91.7) * 4375.5), fract(sin((i + 1.) * 91.7) * 4375.5), f); }
    void main(){ float across = 1. - abs(vUv.x - .5) * 2.; float a = across * across * (3. - 2. * across) * smoothstep(0., .4, vUv.y) * (1. - smoothstep(.45, 1., vUv.y));
      a *= .25 + .75 * n1(vUv.x * 9. + uTime * .05 + vW.z * .02) * (.6 + .4 * n1(vUv.x * 23. - uTime * .07));   // a copa recorta o feixe em fios que se movem
      a *= .7 + .3 * sin(uTime * .35 + vW.x * .3 + vW.z * .2);
      float d = length(cameraPosition - vW); a *= smoothstep(4., 16., d) * (1. - smoothstep(60., 110., d));
      gl_FragColor = vec4(uColor * a * .062, 1.); }`
});
{
  const R = rng(13), spots = [[3, 58], [-6, 44], [5, 34], [-4, 22], [62, -20], [68, -36], [64, -52]];
  const axis = MOON_DIR.clone();
  spots.forEach(([x, z]) => {
    const w = 6 + R() * 6, L = 46;
    for (let k = 0; k < 2; k++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, L), shaftMat);
      m.position.set(x, height(x, z), z).addScaledVector(axis, L / 2 - 1);
      m.quaternion.setFromUnitVectors(up, axis); m.rotateY(k * Math.PI / 2 + R());
      m.renderOrder = 3; shaftGroup.add(m);
    }
  });
}

/* ---------------- pós-processamento ---------------- */
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(VW.w * pr, VW.h * pr, { type:THREE.HalfFloatType, samples:LOW ? 2 : 4 }));
composer.setPixelRatio(pr); composer.setSize(VW.w, VW.h);
composer.addPass(new RenderPass(scene, camera));
// filtro de segurança: um único pixel NaN/infinito (comum em GPUs reais, raro no software)
// entraria no bloom e se espalharia pela tela inteira = flash preto. Aqui ele vira zero.
composer.addPass(new ShaderPass({
  uniforms:{ tDiffuse:{ value:null }, uTexel:{ value:new THREE.Vector2(1 / VW.w, 1 / VW.h) } },
  vertexShader:'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
    // confere os bits do número: o Direct3D descarta isnan() ao otimizar
    bool bad(vec3 c){ uvec3 e = floatBitsToUint(c) & 0x7f800000u; return e.x == 0x7f800000u || e.y == 0x7f800000u || e.z == 0x7f800000u; }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;
      // pixel inválido: usa a média dos vizinhos válidos (nunca um ponto preto)
      if (bad(c)) { vec3 s = vec3(0.); float n = 0.;
        for (int i = 0; i < 8; i++) { float a = float(i) * .785398; vec3 v = texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * uTexel * 2.).rgb;
          if (!bad(v)) { s += v; n += 1.; } }
        c = n > 0. ? s / n : vec3(.02, .06, .07); }
      gl_FragColor = vec4(clamp(c, 0., 64.), 1.); }`
}));
const bloom = new UnrealBloomPass(new THREE.Vector2(VW.w / 2, VW.h / 2), LOW ? .55 : .7, .6, .78);
composer.addPass(bloom);
composer.addPass(new OutputPass());

/* ---------------- rolagem → posição na trilha ---------------- */
const S = {
  start:nearestS(0, 99), manifesto:nearestS(-3.4, 46), riverStart:nearestS(6, riverZ(6) + 7), riverEnd:nearestS(56, riverZ(56) + 6),
  aboutStart:nearestS(64, -12), aboutEnd:nearestS(72.5, -50), end:trailLen
};
let anchors = [], needs = true;
function measure(){
  const vh = innerHeight, top = el => el.getBoundingClientRect().top + scrollY;
  const [hero, man, work, about, contact] = stops;
  const maxY = Math.max(1, document.documentElement.scrollHeight - vh);
  const raw = [
    [0, S.start],
    [top(man) - vh * .55, S.manifesto - 5],
    [top(man) + man.offsetHeight - vh * .45, S.manifesto + 3],
    [top(work) - vh * .25, S.riverStart],
    [top(work) + work.offsetHeight - vh * .75, S.riverEnd],
    [top(about) - vh * .3, S.aboutStart],
    [top(about) + about.offsetHeight - vh * .7, S.aboutEnd],
    [top(contact) - vh * .15, S.end - 1],
    [maxY, S.end]
  ];
  anchors = []; let lastY = -1, lastS = -1;
  raw.forEach(([y, s]) => { y = clamp(y, lastY + 1, maxY); s = Math.max(s, lastS); anchors.push([y, s]); lastY = y; lastS = s; });
}
function scrollToS(y){
  for (let i = 1; i < anchors.length; i++) {
    const [y0, s0] = anchors[i - 1], [y1, s1] = anchors[i];
    if (y <= y1) { const t = clamp((y - y0) / (y1 - y0 || 1)); return lerp(s0, s1, t * t * (3 - 2 * t) * .35 + t * .65); }
  }
  return anchors.at(-1)[1];
}
// parada da seção (movimento reduzido)
function stopS(y){
  const vh = innerHeight * .5, pick = [S.start, S.manifesto, S.riverStart + (S.riverEnd - S.riverStart) * .3, (S.aboutStart + S.aboutEnd) / 2, S.end];
  let cur = 0; stops.forEach((s, i) => { if (s.getBoundingClientRect().top + scrollY - vh <= y) cur = i; });
  return pick[cur];
}
measure();
new ResizeObserver(() => { measure(); needs = true; }).observe($('main'));

/* ---------------- câmera ---------------- */
const riverFocus = s => smooth(S.riverStart - 10, S.riverStart + 2, s) * (1 - smooth(S.riverEnd, S.riverEnd + 7, s));
const endFocus = s => smooth(S.end - 18, S.end, s);
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), look = new THREE.Vector3(), tmp = new THREE.Vector3();
let sNow = scrollToS(scrollY), walk = 0, intro = motionOn() ? 0 : 1, yaw = 0, pitch = 0, pX = 0, pY = 0;
function placeCamera(s, dt){
  const p = trailAt(s), ahead = trailAt(Math.min(trailLen, s + 13));
  const ground = height(p.x, p.z);
  const eye = 1.75 + endFocus(s) * .9 + riverFocus(s) * .5;
  // no fim a trilha se abre e a câmera segue até a beira do lago
  const ef = endFocus(s), ex = p.x + 2.2 * ef, ez = p.z - 13.5 * ef;
  camPos.set(ex, Math.max(ef > 0 ? height(ex, ez) : ground, WATER_Y + .2) + eye, ez);
  look.set(ahead.x, height(ahead.x, ahead.z) + 1.5, ahead.z);
  const rf = riverFocus(s);
  if (rf > 0) { const fx = p.x + 15; tmp.set(fx, WATER_Y + .9, riverZ(fx) + 1.2); look.lerp(tmp, rf * .75); }
  if (ef > 0) { tmp.set(71, 8.6, -120); look.lerp(tmp, ef); }
  look.y += (1 - smooth(S.start + 4, S.start + 24, s)) * 3.2;   // na borda, o olhar sobe até a lua
  if (motionOn()) {
    // passo: um balanço sutil proporcional à velocidade da caminhada
    walk += Math.abs(s - sNowPrev) * 1.9;
    const amp = clamp(Math.abs(s - sNowPrev) * 6, 0, 1);
    camPos.y += Math.sin(walk) * .045 * amp; camPos.x += Math.cos(walk * .5) * .03 * amp;
    // entrada: a câmera chega de trás e de cima enquanto a névoa abre
    const e = 1 - Math.pow(1 - intro, 3);
    camPos.z += (1 - e) * 9; camPos.y += (1 - e) * 2.4;
    // respiração parada
    camPos.y += Math.sin(U.uTime.value * .6) * .03;
  }
  camera.position.copy(camPos);
  camLook.lerp(look, dt ? 1 - Math.exp(-dt * 6) : 1);
  camera.lookAt(camLook);
  camera.rotateY(yaw); camera.rotateX(pitch);
}
let sNowPrev = sNow;
camLook.copy(trailAt(13)); placeCamera(sNow, 0);

addEventListener('pointermove', e => { pX = e.clientX / innerWidth * 2 - 1; pY = e.clientY / innerHeight * 2 - 1; ripplePoint(e); hoverLantern(e); }, { passive:true });

/* ---------------- água sob o cursor e clique nas lanternas ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), waterPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_Y), hit = new THREE.Vector3();
let lastRip = 0;
function ripplePoint(e){
  if (!motionOn() || !fine) return;
  const now = U.uTime.value; if (now - lastRip < .45) return;
  ndc.set(e.clientX / VW.w * 2 - 1, -(e.clientY / VW.h) * 2 + 1); ray.setFromCamera(ndc, camera);
  if (!ray.ray.intersectPlane(waterPlane, hit)) return;
  if (hit.distanceTo(camera.position) > 45) return;
  if (riverDist(hit.x, hit.z) < RIVER_HALF + .4 || lakeDist(hit.x, hit.z) < .5) { waterUniforms.uRip.value.set(hit.x, hit.z, now, 0); lastRip = now; }
}
const lanternBodies = () => lanterns.map(l => l.body);
let overLantern = null;
function pickLantern(e){
  ndc.set(e.clientX / VW.w * 2 - 1, -(e.clientY / VW.h) * 2 + 1); ray.setFromCamera(ndc, camera);
  const h = ray.intersectObjects(lanternBodies(), false)[0];
  return h ? lanterns.find(l => l.body === h.object) : null;
}
function hoverLantern(e){
  if (!fine) return;
  const interactive = e.target.closest?.('a,button,input,dialog,.brand-card,.glass,.manifesto,.about-text,.trail');
  const l = interactive ? null : pickLantern(e);
  if (l !== overLantern) { overLantern = l; document.body.style.cursor = l ? 'pointer' : ''; }
}
document.addEventListener('click', e => {
  if (e.target.closest('a,button,input,dialog,.brand-card')) return;
  const l = pickLantern(e); if (!l) return;
  cardOf(l.id)?.querySelector('a')?.click();
});

/* ---------------- bichos da mata (creatures.js) ---------------- */
// poleiro: tronco quebrado ao lado da trilha, de frente para quem chega
const snag = (() => {
  const s0 = S.manifesto + 10.5, p = trailAt(s0), n = trailAt(s0 + 1).sub(p).normalize(), g = new THREE.Group(), to = trailAt(s0 - 6);
  g.position.set(p.x + n.z * 3.1, 0, p.z - n.x * 3.1); g.position.y = height(g.position.x, g.position.z) - .08;
  const face = Math.atan2(to.x - g.position.x, to.z - g.position.z); g.rotation.y = face - .25; g.updateMatrixWorld();
  return { g, face, perch:g.localToWorld(new THREE.Vector3(.43, 1.545, .085)) };
})();
{
  const R = rng(3), wood = new THREE.Mesh(await carve(snagMuscles(R), LOW ? .034 : .025, breathe), barkMat); wood.castShadow = !LOW; wood.receiveShadow = !LOW; snag.g.add(wood); scene.add(snag.g);
  // orelhas-de-pau luminosas subindo o tronco: é delas a luz que alcança a coruja
  const shelf = new THREE.SphereGeometry(1, 14, 8, 0, TAU, 0, Math.PI / 2); shelf.scale(1, .42, 1);
  const glow = new THREE.MeshStandardMaterial({ color:'#2aa79c', emissive:'#33e0cf', emissiveIntensity:1.25, roughness:.5 });
  for (let i = 0; i < 9; i++) { const y = .3 + i * .115 + R() * .05, a = .5 + Math.sin(i * 1.9) * .75, r = .2 - y * .045, f = new THREE.Mesh(shelf, glow); f.position.set(Math.sin(a) * r, y, Math.cos(a) * r); f.scale.setScalar(.035 + R() * .045); snag.g.add(f); }
}
const animals = await populate({ scene, camera, LOW, breathe, S, trailAt, height:meshY, rng, snag, lake:LAKE, waterY:WATER_Y, wake:(k, x, z, a) => wakes[k].set(x, z, Math.sin(a), Math.cos(a)),
  river:{ z:riverZ, focus:s => riverFocus(s), s:() => sNow }, ripple:(x, z) => { if (U.uTime.value - lastRip > .8) waterUniforms.uRip.value.set(x, z, U.uTime.value, 0); } });

// bando de pássaros cruzando a lua de tempos em tempos
{
  const birdM = new THREE.MeshBasicMaterial({ color:'#0b1a22', fog:false, side:THREE.DoubleSide });
  const tri = a => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return g; };
  // asa em duas partes, braço e mão: a mão bate atrasada, como num pássaro de verdade
  const armG = tri([0, 0, .2, 0, 0, -.2, .62, 0, .3, .62, 0, .3, 0, 0, -.2, .62, 0, -.06]), handG = tri([0, 0, .3, 0, 0, -.06, .95, 0, -.3]), tailG = tri([.05, 0, -.25, -.05, 0, -.25, .16, 0, -.62, -.05, 0, -.25, -.16, 0, -.62, .16, 0, -.62]);
  const flock = [];
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group(), wing = () => { const a = new THREE.Mesh(armG, birdM), h = new THREE.Mesh(handG, birdM); h.position.x = .62; a.add(h); a.userData.h = h; return a; }, l = wing(), r = new THREE.Group(), rw = wing(); r.add(rw); r.scale.x = -1;
    const bd = new THREE.Mesh(new THREE.SphereGeometry(.22, 6, 4), birdM); bd.scale.set(.42, .42, 1.7); b.add(l, r, bd, new THREE.Mesh(tailG, birdM));
    b.userData = { l, r:rw, off:new THREE.Vector3((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 2.2, (R0() - .5) * 1.4, -Math.ceil(i / 2) * 2.4), ph:R0() * 6 };
    b.visible = false; b.renderOrder = -8; scene.add(b); flock.push(b);
  }
  const side = new THREE.Vector3(), upv = new THREE.Vector3(), c = new THREE.Vector3(), c2 = new THREE.Vector3();
  animals.push((t, dt, live) => {
    const cyc = (t % 34) / 34, on = live && cyc < .42;          // passa por ~14 s a cada 34 s
    side.crossVectors(MOON_DIR, up).normalize(); upv.crossVectors(side, MOON_DIR).normalize();
    const k = cyc / .42;
    c.copy(camera.position).addScaledVector(MOON_DIR, 260).addScaledVector(side, lerp(-150, 150, k)).addScaledVector(upv, Math.sin(k * Math.PI) * 18 - 14);
    flock.forEach(b => {
      b.visible = on;
      if (!on) return;
      b.position.copy(c).addScaledVector(side, b.userData.off.z * 2.4).addScaledVector(upv, b.userData.off.y * 1.6 + b.userData.off.x * 1.15);
      b.lookAt(c2.copy(b.position).addScaledVector(side, .6).addScaledVector(MOON_DIR, .8)); b.rotateZ(Math.sin(t * .4 + b.userData.ph) * .15 - .12); b.scale.setScalar(2.1);   // em diagonal, afastando-se: as asas abertas aparecem contra a lua
      const w = t * 7.5 + b.userData.ph, glide = smooth(.2, .75, Math.sin(t * .7 + b.userData.ph)), f = lerp(Math.sin(w) * .62, .16, glide), h = lerp(Math.sin(w - 1) * .75 - .15, -.1, glide);
      for (const x of [b.userData.l, b.userData.r]) { x.rotation.z = f; x.userData.h.rotation.z = h; }
    });
  });
}

/* ---------------- quadro a quadro ---------------- */
let reflect = 0, last = performance.now(), frameAvg = 16, frames = 0, prSteps = 0, ready = false, litCard = null;
addEventListener('scroll', () => { needs = true; }, { passive:true });
function applySize(){
  renderer.setPixelRatio(pr); renderer.setSize(VW.w, VW.h, false);
  composer.setPixelRatio(pr); composer.setSize(VW.w, VW.h);
  flies.uniforms.uPR.value = pr;
}
function resize(){
  const v = view(); if (v.w === VW.w && v.h === VW.h) { measure(); return; }
  VW = v;
  camera.aspect = VW.w / VW.h; camera.fov = fovFor(); camera.updateProjectionMatrix();
  applySize(); bloom.resolution.set(VW.w / 2, VW.h / 2); composer.passes[1].uniforms.uTexel.value.set(1 / VW.w, 1 / VW.h); measure();
  needs = true; tick(performance.now());          // desenha já: nada de quadro vazio
}
new ResizeObserver(resize).observe(canvas);
// se o navegador derrubar o contexto (memória da GPU), mostra o fundo pintado até ele voltar
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); root.classList.add('world-lost'); });
canvas.addEventListener('webglcontextrestored', () => { root.classList.remove('world-lost'); needs = true; shadowAt.set(1e9, 0, 0); });
new MutationObserver(() => { needs = true; if (motionOn()) intro = 1; }).observe(root, { attributes:true, attributeFilter:['data-motion'] });

// ritmo: rolando, todos os quadros; parado, 60 no computador e 30 no celular (a bateria agradece)
const sheet = $('#case'); let lastScroll = 0, drawn = 0, sheetAt = 0;
addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive:true });
function frame(now){
  requestAnimationFrame(frame);
  if (document.hidden) { last = now; return; }
  // painel aberto: a mata fica parada atrás do vidro e a placa de vídeo fica livre para o projeto
  if (sheet.open) { sheetAt ||= now; if (now - sheetAt > 500) { last = now; return; } } else sheetAt = 0;
  const wait = now - lastScroll < 900 ? 0 : coarse ? 31 : 14;
  if (now - drawn < wait) return;
  drawn = now; tick(now);
}
const shadowAt = new THREE.Vector3(1e9, 0, 0); let shadowIn = 0;
function tick(now){
  const raw = Math.max(0, now - last), dt = Math.min(.05, raw / 1000); last = now;
  const live = motionOn();
  if (!live && !needs) return;
  needs = false;
  if (live) { U.uTime.value += dt; intro = Math.min(1, intro + dt / 3.4); }

  const target = live ? scrollToS(scrollY) : stopS(scrollY);
  sNowPrev = sNow;
  sNow = live ? lerp(sNow, target, 1 - Math.exp(-dt * 2.6)) : target;
  if (live && fine) { yaw = lerp(yaw, -pX * .06, 1 - Math.exp(-dt * 2.5)); pitch = lerp(pitch, -pY * .035, 1 - Math.exp(-dt * 2.5)); }
  else { yaw = pitch = 0; }
  placeCamera(sNow, live ? dt : 0);
  scene.fog.density = FOG_DENSITY * (1 + (1 - intro) * 2.2);

  // lua sempre de frente para a câmera, longe no céu
  moonDisc.position.copy(camera.position).addScaledVector(MOON_DIR, 600); moonDisc.lookAt(camera.position);
  // sombra da lua acompanha a caminhada
  tmp.set(Math.round(camera.position.x / 4) * 4, 0, Math.round(camera.position.z / 4) * 4);
  moon.target.position.copy(tmp); moon.position.copy(tmp).addScaledVector(MOON_DIR, 120);
  // refeita quando a luz anda, e a cada 4 quadros para o vento e os bichos
  if (!shadowAt.equals(tmp) || --shadowIn < 0) { shadowAt.copy(tmp); shadowIn = 3; moon.shadow.needsUpdate = true; }

  // lanternas: flutuam, respondem ao filtro, ao foco e à passagem da câmera
  const t = U.uTime.value;
  let nearest = null, nd = 1e9;
  lanterns.forEach((l, i) => {
    const card = l.id ? cardOf(l.id) : null;
    const out = card && card.classList.contains('is-out') ? 1 : 0;
    l.out = lerp(l.out, out, live ? 1 - Math.exp(-dt * 3) : 1);
    const pass = 1 - smooth(4, 16, Math.abs(sNow - l.s));
    l.focus = lerp(l.focus, Math.max(pass, hoverId === l.id ? 1 : 0, overLantern === l ? 1 : 0), live ? 1 - Math.exp(-dt * 4) : 1);
    const bob = Math.sin(t * 1.3 + l.ph) * .05;
    l.g.position.y = WATER_Y + bob - l.out * .35; l.g.rotation.z = Math.sin(t * .9 + l.ph) * .06;
    l.g.scale.setScalar(1 + l.focus * .35);
    const glow = (1 - l.out * .85) * (1 + l.focus * .9);
    // de perto a lanterna não estoura: o halo some quando a câmera chega muito próxima
    const closeFade = smooth(3, 9, l.g.position.distanceTo(camera.position));
    l.body.material.emissiveIntensity = (.8 + .25 * closeFade) * glow + Math.sin(t * 7 + l.ph) * .05;
    l.halo.material.opacity = .4 * glow * closeFade; l.halo.scale.setScalar(2.6 + l.focus * 1.6);
    waterUniforms.uLP.value[i].set(l.x, l.g.position.y, l.z);
    waterUniforms.uLC.value[i].set(l.tint.r, l.tint.g, l.tint.b).multiplyScalar(.75 * glow);
    const d = Math.abs(sNow - l.s); if (d < nd && !out) { nd = d; nearest = l; }
  });
  // luz quente das duas lanternas mais próximas
  const near2 = [...lanterns].sort((a, b) => a.g.position.distanceToSquared(camera.position) - b.g.position.distanceToSquared(camera.position)).slice(0, 2);
  if (sNow < S.riverStart - 12) { warm[0].position.copy(snag.perch).addScaledVector(tmp.copy(camera.position).sub(snag.perch).setY(0).normalize(), 1.1); warm[0].position.y -= .25; warm[0].color.set('#cfeedd'); warm[0].intensity = 1.25; warm[1].intensity = 0; }
  else near2.forEach((l, k) => { warm[k].position.copy(l.g.position).add(tmp.set(0, .6, 0)); warm[k].color.copy(l.tint); warm[k].intensity = 3.2 * (1 - l.out) * (1 + l.focus * .6); });
  // card do projeto que está passando acende
  const lit = nearest && nd < 6 && riverFocus(sNow) > .5 ? nearest.id : null;
  if (lit !== litCard) { if (litCard) cardOf(litCard)?.classList.remove('is-lit'); if (lit) cardOf(lit)?.classList.add('is-lit'); litCard = lit; }

  // pedras da trajetória acendem quando a câmera passa
  stones.forEach((st, i) => {
    const on = sNow > st.s - 6 || !live ? 1 : 0;
    st.lit = lerp(st.lit, on, live ? 1 - Math.exp(-dt * 2.5) : 1);
    st.orb.material.emissiveIntensity = st.lit * (3 + Math.sin(t * 3 + i) * .4);
    st.halo.material.opacity = st.lit * .7;
    trailItems[i]?.classList.toggle('lit', on === 1);
  });

  waterUniforms.uReady.value = live ? Math.min(reflect, waterUniforms.uReady.value + dt * .8) : reflect;
  // bichos
  for (const a of animals) a(U.uTime.value, dt, live);
  // vegetação além da névoa não é desenhada
  cull(camera.position);
  // resolução adaptativa: se o quadro pesar, reduz a densidade de pixels.
  // O ajuste acontece antes do desenho (redimensionar depois deixaria o quadro vazio = pisca preto),
  // só desce, e no máximo 4 vezes — sem oscilar.
  // medido só durante a rolagem (parado, o ritmo é limitado de propósito)
  if (live && raw < 120 && now - lastScroll < 900) {
    frameAvg = lerp(frameAvg, raw, .06); frames++;
    if (frames > 50) { frames = 0; if (frameAvg > 25 && prSteps < 4 && pr > .7) { prSteps++; if (prSteps === 1 && !LOW) composer.renderTarget1.samples = composer.renderTarget2.samples = 2; else pr = Math.max(.7, pr * .8); applySize(); composer.renderTarget1.dispose(); composer.renderTarget2.dispose(); frameAvg = 18; } }
  }
  composer.render();

  if (!ready) { ready = true; requestAnimationFrame(() => root.classList.add('world-ready')); }
}
/* ---------------- a mata entra em cena ---------------- */
// compila todos os shaders fora do caminho, já com o formato do quadro de trabalho
camera.updateMatrixWorld();
await gpuIdle();
// um mesmo material vira programas diferentes com esqueleto, com instâncias ou sem nada: prepara cada combinação
const mats = new Map(); scene.traverse(o => { if (!o.material) return; const k = `${o.material.uuid}${+!!o.isSkinnedMesh}${+!!o.isInstancedMesh}${+!!o.receiveShadow}`; if (!mats.has(k)) mats.set(k, o); });
const quads = [composer.passes[1].material, bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial].filter(Boolean);
const post = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
const jobs = [];
const compile = (o, target) => { renderer.setRenderTarget(composer.renderTarget1); jobs.push(renderer.compileAsync(o, camera, target)); renderer.setRenderTarget(null); };
for (const o of mats.values()) { compile(o, scene); await breathe(true); }
for (const m of quads) { const o = new THREE.Mesh(quad, m); post.add(o); compile(o, post); await breathe(true); }
{
  // passo final (cor de saída): o three só descobre os parâmetros dele no primeiro quadro; adianta aqui
  const out = composer.passes[composer.passes.length - 1];
  if (out.material) { out.material.defines = { SRGB_TRANSFER:'', ACES_FILMIC_TONE_MAPPING:'' }; out._outputColorSpace = renderer.outputColorSpace; out._toneMapping = renderer.toneMapping; const o = new THREE.Mesh(quad, out.material); post.add(o); jobs.push(renderer.compileAsync(o, camera, post)); }
}
await Promise.all(jobs);
await gpuIdle();
if (!LOW) {
  // sombras: um objeto de cada tipo por vez, com pausa no meio, em vez de tudo no primeiro quadro
  const seen = new Map(), kids = scene.children.map(o => [o, o.visible]);
  scene.traverse(o => { if (!o.castShadow || !o.material) return; const k = [+!!o.isSkinnedMesh, +!!o.isInstancedMesh, +!!o.customDepthMaterial, o.material.side].join(); if (!seen.has(k)) seen.set(k, o); });
  for (const o of seen.values()) {
    let top = o; while (top.parent !== scene) top = top.parent;
    for (const [c, v] of kids) c.visible = c === top || (v && (c.isLight || c === moon.target));
    const v = o.visible, f = o.frustumCulled; o.visible = true; o.frustumCulled = false;
    moon.shadow.needsUpdate = renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(composer.renderTarget1); renderer.render(scene, camera); renderer.setRenderTarget(null); o.visible = v; o.frustumCulled = f; await breathe(true);
  }
  for (const [c, v] of kids) c.visible = v; moon.shadow.needsUpdate = renderer.shadowMap.needsUpdate = true; await gpuIdle();
}
for (const tex of [mossTex, dirtTex, sprigTex, leafTex, fernTex, glowTex, moonTex]) { renderer.initTexture(tex); await breathe(); }
await gpuIdle();
last = performance.now();
requestAnimationFrame(frame);

/* fotos em cubo para o reflexo da água: uma face de cada vez, espaçadas, depois que a página já está viva */
{
  const eye = new THREE.CubeCamera(.3, 400, probes[0].rt); eye.coordinateSystem = renderer.coordinateSystem; eye.updateCoordinateSystem();
  const hidden = [...waters, mistGroup, shaftGroup, fliesPts, ...lanterns.map(l => l.g)];
  for (const p of probes) {
    p.rt.texture.generateMipmaps = false;
    for (let f = 0; f < 6; f++) {
      await new Promise(r => setTimeout(r, 70)); await gpuIdle();
      const vis = hidden.map(o => o.visible), cv = chunks.map(c => [c.mesh.visible, c.low?.visible]), fog = scene.fog.density, md = moonDisc.position.clone(), mq = moonDisc.quaternion.clone();
      hidden.forEach(o => { o.visible = false; }); chunks.forEach(c => { const d = p.at.distanceTo(c.mesh.boundingSphere.center) - c.mesh.boundingSphere.radius; c.mesh.visible = !c.low && d < Math.min(c.far, 70); if (c.low) c.low.visible = d < c.far; });
      scene.fog.density = FOG_DENSITY; moonDisc.position.copy(p.at).addScaledVector(MOON_DIR, 390); moonDisc.scale.setScalar(.65); moonDisc.lookAt(p.at);
      eye.position.copy(p.at); eye.updateMatrixWorld(true); if (f === 5) p.rt.texture.generateMipmaps = true;
      renderer.setRenderTarget(p.rt, f); renderer.clear(); renderer.render(scene, eye.children[f]); renderer.setRenderTarget(null);
      hidden.forEach((o, i) => { o.visible = vis[i]; }); chunks.forEach((c, i) => { c.mesh.visible = cv[i][0]; if (c.low) c.low.visible = cv[i][1]; }); scene.fog.density = fog; moonDisc.position.copy(md); moonDisc.quaternion.copy(mq); moonDisc.scale.setScalar(1);
    }
  }
  reflect = 1; needs = true;
}
window.LicyaWorld = { renderer, composer, scene, camera, S, snag, animals, cull, get s(){ return sNow; }, get pr(){ return pr; } };
}
