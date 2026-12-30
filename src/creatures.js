/* Os bichos da mata. Corpos esculpidos em sculpt.js (músculo, osso e pele), pelo e penas desenhados
   no shader, e um comportamento para cada um. Movimento reduzido: ficam parados numa pose natural. */
import * as THREE from 'three';
import { sculpt, tube } from './sculpt.js';

const { sin, cos, max, min, abs, exp, hypot, atan2, PI } = Math, TAU = PI * 2;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - exp(-dt * k));
const both = f => [...f(1), ...f(-1)];
const vnoise = (() => { const h = (x, y, z) => { const n = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); }; return (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, l = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = l * l * (3 - 2 * l); const m = q => lerp(lerp(h(i, j, k + q), h(i + 1, j, k + q), u), lerp(h(i, j + 1, k + q), h(i + 1, j + 1, k + q), u), v); return lerp(m(0), m(1), w); }; })();

/* ---------- pele: pelo ou penas em relevo, luz de contorno da lua e um pouco da luz do céu ----------
   Sem isso, de noite e contra a lua, qualquer bicho vira uma mancha preta. */
const GLSL_NOISE = `float hh(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
  float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
export function coat({ kind = 'fur', scale = 1, fill = 1, rim = 1, color = '#fff', rough = .85, soft = 0 } = {}){
  const m = new THREE.MeshStandardMaterial({ vertexColors:true, roughness:rough, metalness:0, color });
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vO;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vO = position;');
    sh.fragmentShader = `varying vec3 vO;\n${GLSL_NOISE}\n` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        ${kind === 'fur' ? `// fios: riscos finos que correm do dorso para a cauda e para baixo
        vec3 q = vO * ${(1 / scale).toFixed(3)}; float a = vn(q * vec3(150., 60., 34.)), b = vn(q * vec3(46., 22., 15.));
        float coatH = a * .65 + b * .5; diffuseColor.rgb *= ${(.62 + soft * .26).toFixed(2)} + ${(.66 - soft * .5).toFixed(2)} * coatH;`
        : `// penas: escamas sobrepostas em fileiras, com a ponta mais clara e a sombra da pena de cima
        vec3 q = vO * ${(1 / scale).toFixed(3)}; float ang = atan(q.x, q.z) * 1.9099, row = q.y * 23.; float r0 = floor(row); vec2 fc = vec2(fract(ang * 3. + mod(r0, 2.) * .5) - .5, fract(row));
        float tip = fc.y + fc.x * fc.x * 1.7; float scale1 = smoothstep(.02, .3, tip) * (1. - smoothstep(.96, 1.16, tip)); float barb = vn(vec3(fc.x * 34., q.y * 200., r0 * 7.));
        float coatH = scale1 * .75 + barb * .28; diffuseColor.rgb *= .5 + .72 * coatH;`}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); float hx = dFdx(coatH), hy = dFdy(coatH); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float dt = dot(dx, r1);
          float far = 1. - smoothstep(5., 26., length(vViewPosition)); vec3 bump = normal - (r1 * hx + r2 * hy) * sign(dt) * ${kind === 'fur' ? '.0035' : '.0045'} * far / max(abs(dt), 1e-9); if (dot(bump, bump) < 1e6) normal = normalize(bump); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz), v = normalize(vViewPosition); float f = pow(clamp(1. - dot(normal, v), 0., 1.), 3.);
          totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(.018, .062, .072), vec3(.115, .215, .235), .5 + .5 * dot(normal, up)) * ${(.95 * fill).toFixed(3)};
          totalEmissiveRadiance += vec3(.42, .70, .72) * f * (.35 + .65 * clamp(dot(normal, up) + .3, 0., 1.)) * ${(.42 * rim).toFixed(3)}; }`);
  };
  m.customProgramCacheKey = () => `coat-${kind}-${scale}-${fill}-${rim}-${soft}`;
  return m;
}
const wet = new THREE.MeshStandardMaterial({ color:'#05080a', roughness:.12, metalness:0, emissive:'#06262a', emissiveIntensity:.6 });
const plain = (c, o) => { const m = coat({ rim:.6, ...o }); m.vertexColors = false; m.color.set(c); const k = m.customProgramCacheKey; m.customProgramCacheKey = () => k() + 'p'; return m; };
const mesh = (g, m) => new THREE.Mesh(g, m);
// folha com espessura: orelhas
function leaf(len, wid, cup, mat, inner){
  const pos = [], col = [], idx = [], S = 10, W = 6, o = new THREE.Color(mat), n = new THREE.Color(inner);
  for (const side of [1, -1]) for (let i = 0; i <= S; i++) for (let j = 0; j <= W; j++) { const t = i / S, u = j / W * 2 - 1, w = wid * Math.sqrt(max(0, sin(PI * Math.pow(t, .62)))) * (t < .06 ? .55 : 1);
    pos.push(u * w, t * len, (u * u - 1) * cup * w - (side > 0 ? 0 : .006 * (1 - u * u)) ); const c = side > 0 ? n.clone().lerp(o, abs(u) ** 3 * .8 + t * .2) : o; col.push(c.r, c.g, c.b); }
  const K = (S + 1) * (W + 1); for (let s = 0; s < 2; s++) for (let i = 0; i < S; i++) for (let j = 0; j < W; j++) { const a = s * K + i * (W + 1) + j, b = a + W + 1; s ? idx.push(a, b, a + 1, a + 1, b, b + 1) : idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* ================================================================ veados */
// ossos: 0 tronco, 1-2 pescoço, 3 cabeça, 4 cauda, depois 4 pernas × (alto, meio, baixo, casco)
const JOINTS = {
  neck:[0, .9, .33], neck2:[0, 1.1, .47], head:[0, 1.31, .585], tail:[0, .93, -.5],
  fore:[[.085, .8, .3], [.08, .585, .27], [.072, .345, .325], [.07, .105, .315]], hind:[[.085, .86, -.34], [.095, .61, -.24], [.08, .41, -.475], [.078, .105, -.44]]
};
function deerMuscles(stag){
  const g = stag ? 1.12 : 1, n = stag ? 1.34 : 1;
  return [
    [0, 0, .8, .27, .165 * g, 0, .79, -.02, .172 * g, .8, .07], [0, 0, .785, -.02, .165 * g, 0, .85, -.32, .13, .84, .07], [0, 0, .9, .22, .1 * g, 0, .915, -.3, .095, .8, .07],
    [0, 0, .87, -.36, .145, 0, .85, -.44, .11, .92, .06], [0, 0, .72, .36, .1 * g, 0, .84, .4, .085 * g, .8, .06],
    [1, 0, .87, .33, .128 * n, 0, 1.08, .455, .082 * n, .82, .06], [2, 0, 1.06, .445, .085 * n, 0, 1.27, .55, .06 * (stag ? 1.18 : 1), .86, .05],
    [3, 0, 1.335, .585, .066, 0, 1.325, .665, .053, .92, .03], [3, 0, 1.325, .66, .047, 0, 1.268, .8, .031, .86, .03], [3, 0, 1.28, .6, .045, 0, 1.24, .755, .023, .85, .03], [3, 0, 1.268, .79, .029, 0, 1.262, .825, .026, .9, .015],
    ...both(s => [[3, s * .037, 1.35, .635, .024, s * .034, 1.342, .675, .018, 1, .02]]),
    [4, 0, .925, -.53, .04, 0, .8, -.6, .034, 1, .03], [4, 0, .8, -.6, .034, 0, .73, -.6, .012, 1, .02],
    ...both(s => [
      [5 + (s < 0 ? 4 : 0), s * .068, .87, .25, .085 * g, s * .09, .62, .3, .062, .72, .06], [6 + (s < 0 ? 4 : 0), s * .085, .62, .27, .052, s * .073, .36, .322, .027, .85, .03], [7 + (s < 0 ? 4 : 0), s * .072, .37, .325, .028, s * .07, .32, .325, .021, 1, .015],
      [7 + (s < 0 ? 4 : 0), s * .071, .33, .325, .021, s * .07, .12, .315, .0165, 1, .012], [8 + (s < 0 ? 4 : 0), s * .07, .115, .315, .0215, s * .07, .05, .345, .017, 1, .012], [8 + (s < 0 ? 4 : 0), s * .07, .04, .35, .021, s * .07, .012, .37, .0235, .95, .008],
      [13 + (s < 0 ? 4 : 0), s * .068, .86, -.33, .118, s * .1, .64, -.245, .078, .72, .06], [13 + (s < 0 ? 4 : 0), s * .07, .8, -.42, .09, s * .09, .6, -.36, .05, .75, .05], [14 + (s < 0 ? 4 : 0), s * .1, .625, -.25, .064, s * .083, .43, -.455, .027, .8, .035],
      [15 + (s < 0 ? 4 : 0), s * .081, .425, -.475, .0275, s * .08, .37, -.468, .022, .9, .012], [15 + (s < 0 ? 4 : 0), s * .08, .39, -.472, .0215, s * .078, .12, -.44, .0175, 1, .012], [16 + (s < 0 ? 4 : 0), s * .078, .115, -.44, .022, s * .078, .05, -.412, .0175, 1, .012], [16 + (s < 0 ? 4 : 0), s * .078, .04, -.406, .0215, s * .078, .012, -.386, .024, .95, .008]
    ])
  ];
}
const C = c => new THREE.Color(c);
function deerPaint(stag){
  const back = C(stag ? '#4b3222' : '#74492b'), side = C(stag ? '#6d4a31' : '#99653d'), belly = C('#cdb492'), white = C('#e9dfcb'), dark = C('#241a14'), hoof = C('#14100d'), mane = C('#3a281d');
  return (c, x, y, z, nx, ny, nz) => {
    const n = vnoise(x * 9, y * 9, z * 9), fine = vnoise(x * 40, y * 40, z * 26);
    c.copy(side).lerp(back, step(.1, .95, ny + (n - .5) * .5) * .85);
    if (y > .55 && y < 1.02 && z < .45) c.lerp(belly, step(.25, .85, -ny + (n - .5) * .35) * .9);
    if (y < .62) { c.lerp(side, .4).lerp(back, step(.4, .1, y) * .35); c.lerp(belly, .5 * step(.078, .058, abs(x) + (n - .5) * .02) * step(.14, .3, y)); }
    const r = hypot(x * .9, y - .82, z + .56); c.lerp(white, step(.2, .1, r + (n - .5) * .06) * (stag ? .7 : .82));                          // espelho branco
    if (z > .33 && y > .78) {                                                                                                          // garganta, focinho, máscara
      if (stag) c.lerp(mane, step(1.27, 1.05, y) * step(.33, .5, z) * step(.8, 1.0, y + (n - .5) * .12) * .55);
      c.lerp(white, .78 * step(-.05, .55, nz + (n - .5) * .4) * step(1.06, 1.17, y) * step(1.3, 1.25, y) * step(.7, .63, z));
      if (z > .585) { c.lerp(back, step(1.31, 1.36, y) * .5); c.lerp(white, step(1.27, 1.24, y) * .8); c.lerp(dark, step(.79, .815, z) * step(1.25, 1.262, y));
        const e = hypot(abs(x) - .046, y - 1.346, z - .652); c.lerp(white, step(.034, .026, e) * .22); c.lerp(dark, step(.023, .017, e) * .8); }
    }
    if (y < .034) c.copy(hoof);
    c.multiplyScalar(.82 + fine * .34);
  };
}
async function deerBody(stag, cell, breathe){ return sculpt(deerMuscles(stag), { cell, k:.05, bones:21, soft:.055, paint:deerPaint(stag), breathe }); }
function antlers(horn){
  const g = new THREE.Group();
  for (const s of [1, -1]) {
    const beam = [[s * .028, .055, -.005, .017], [s * .06, .12, -.05, .0145], [s * .15, .24, -.13, .013], [s * .235, .37, -.13, .0118], [s * .275, .5, -.05, .0095], [s * .24, .62, .06, .0065], [s * .2, .68, .13, .002]];
    g.add(mesh(tube(beam, 8, 5), horn), mesh(tube([[s * .028, .045, -.005, .019], [s * .03, .062, -.008, .024], [s * .034, .075, -.014, .017]], 8, 3), horn));
    for (const [i, x, y, z, r] of [[1, .02, .08, .15, .0105], [2, .035, .16, .1, .0105], [3, .05, .17, .05, .0098], [4, .035, .15, -.02, .008]]) { const b = beam[i]; g.add(mesh(tube([[b[0], b[1], b[2], r], [b[0] + s * x * .7, b[1] + y * .3, b[2] + z * .75, r * .85], [b[0] + s * x, b[1] + y, b[2] + z, .0018]], 7, 4), horn)); }
  }
  return g;
}
function makeDeer(geo, mat, { stag = false, size = 1 } = {}){
  const bone = (p, at, from = [0, 0, 0]) => { const b = new THREE.Bone(); b.position.set(at[0] - from[0], at[1] - from[1], at[2] - from[2]); p?.add(b); return b; };
  const root = bone(null, [0, 0, 0]), B = [root], J = JOINTS;
  B[1] = bone(root, J.neck); B[2] = bone(B[1], J.neck2, J.neck); B[3] = bone(B[2], J.head, J.neck2); B[4] = bone(root, J.tail);
  const legs = [];
  [['fore', 1, 5], ['fore', -1, 9], ['hind', 1, 13], ['hind', -1, 17]].forEach(([k, s, i0]) => { const P = J[k].map(p => [p[0] * s, p[1], p[2]]); let p = root, from = [0, 0, 0]; const L = []; P.forEach((q, i) => { p = B[i0 + i] = bone(p, q, from); from = q; L.push(p); }); legs.push({ L, hind:k === 'hind', at:{ fore1:.25, 'fore-1':.75, hind1:0, 'hind-1':.5 }[k + s] }); });
  const skin = new THREE.SkinnedMesh(geo, mat); skin.add(root); skin.updateMatrixWorld(true); skin.bind(new THREE.Skeleton(B)); skin.frustumCulled = false;
  const head = B[3], ears = [];
  const eg = leaf(.17, .044, 1.1, stag ? '#5a3d2a' : '#875937', '#d9c2a6');
  for (const s of [1, -1]) { const e = mesh(eg, mat); e.position.set(s * .042, .055, -.022); e.rotation.set(-.35, s * -.5, -s * .95, 'YXZ'); head.add(e); ears.push({ e, s, z:-s * .95, y:s * -.5, next:1 + Math.random() * 4, t:1 });
    const eye = mesh(new THREE.SphereGeometry(.0185, 14, 12), wet); eye.position.set(s * .0435, .035, .066); head.add(eye); }
  if (stag) head.add(antlers(plain('#8c7358', { scale:.4, fill:1.1 })));
  const g = new THREE.Group(); g.add(skin); g.scale.setScalar(size);
  return { g, B, legs, ears, head, neck:B[1], neck2:B[2], tail:B[4], root };
}
// um dia na vida de um veado: caminha, pasta, mastiga, escuta, olha quem chegou
function deerLife(ctx, d, path, { speed = .55, phase = 0, wait = [4, 9], seed = 1, near = 30 } = {}){
  const { camera, height, rng } = ctx, R = rng(91 + seed * 7), P = new THREE.Vector3(), H = new THREE.Vector3();
  let i = 0, s = 0, rest = 1.5 + R() * 3, walking = 0, goal = 0, cyc = phase, graze = .9, look = 0, alert = 0, listen = 3 + R() * 5, yawN = 0, pit = 0;
  const seg = () => [path[i % path.length], path[(i + 1) % path.length]];
  const place = (dt) => { const [a, b] = seg(), L = hypot(b[0] - a[0], b[1] - a[1]), k = min(1, s / L), x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k); d.g.position.set(x, height(x, z), z);
    let w = atan2(b[0] - a[0], b[1] - a[1]) - d.g.rotation.y; w = atan2(sin(w), cos(w)); d.g.rotation.y += w * (dt ? 1 - exp(-dt * 1.6) : 1);
    const ry = d.g.rotation.y, h = height(x + sin(ry) * .4, z + cos(ry) * .4) - height(x - sin(ry) * .4, z - cos(ry) * .4); d.g.rotation.x = damp(d.g.rotation.x, -atan2(h, .8), 4, dt || 9); return L; };
  d.g.rotation.order = 'YXZ'; place(0); ctx.scene.add(d.g);
  return (t, dt, live) => {
    const dist = camera.position.distanceTo(d.g.position); if (dist > 82) { d.g.visible = false; return; } d.g.visible = true;
    if (live) {
      if (goal) { s += speed * walking * dt; const L = place(dt); if (s >= L) { s = 0; i++; if (R() < .7) { goal = 0; rest = wait[0] + R() * (wait[1] - wait[0]); } } }
      else if ((rest -= dt) <= 0 && alert < .3) goal = 1;
      if ((listen -= dt) <= 0) { alert = 1; listen = 7 + R() * 9; } alert = max(0, alert - dt * .3);
    }
    walking = damp(walking, goal, 2.4, live ? dt : 9);
    const see = dist < near ? step(0, .5, alert) : 0;
    look = damp(look, see, 2.6, live ? dt : 9); graze = damp(graze, goal ? .12 : 1 - max(look, step(0, .6, alert)), 1.5, live ? dt : 9);
    const chew = live && !goal ? sin(t * 7.5 + phase) * .02 * (1 - look) : 0, br = live ? sin(t * 1.7 + phase * 3) : 0;
    // cabeça procura quem chegou, dentro do que o pescoço alcança
    d.head.getWorldPosition(H); P.copy(camera.position).sub(H); let yw = atan2(P.x, P.z) - d.g.rotation.y; yw = atan2(sin(yw), cos(yw)); yawN = damp(yawN, clamp(yw, -1.5, 1.5) * look, 3, live ? dt : 9); pit = damp(pit, clamp(-P.y / max(1, hypot(P.x, P.z)), -.3, .3) * look, 3, live ? dt : 9);
    const bob = sin(cyc * TAU * 2) * .045 * walking;
    d.neck.rotation.set(graze * 1.42 - .06 + bob + walking * .14 + br * .008, yawN * .28, 0); d.neck2.rotation.set(graze * .5 - bob * .6, yawN * .32, 0); d.head.rotation.set(-graze * .62 + pit + chew - walking * .1, yawN * .4, yawN * .06 + (live ? sin(t * .5 + phase) * .02 : 0));
    d.root.position.y = -graze * .035 + abs(sin(cyc * TAU * 2)) * .012 * walking; d.root.rotation.x = graze * .055; d.root.scale.x = 1 + br * .008;
    // orelhas independentes e cauda que espanta mosquito
    for (const e of d.ears) { if (live) { e.next -= dt; if (e.next < 0) { e.next = .8 + R() * 4; e.t = 0; } e.t = min(1, e.t + dt * 3.2); } const f = sin(e.t * PI * 2) * (1 - e.t); e.e.rotation.z = e.z + e.s * (f * .4 + look * .35); e.e.rotation.y = e.y + f * .5 - e.s * look * .25; }
    d.tail.rotation.set(-.12 - alert * .9, 0, live ? sin(t * 11 + phase) * .45 * step(.72, .95, sin(t * .8 + phase * 2)) : 0);
    // passo de quatro tempos: apoio longo, voo curto com o joelho dobrado
    if (live) cyc += dt * speed * walking / .86;
    for (const { L, hind, at } of d.legs) {
      const u = ((cyc + at) % 1 + 1) % 1, st = u < .64 ? u / .64 : 0, sw = u >= .64 ? (u - .64) / .36 : 0, sweep = u < .64 ? lerp(-1, 1, st) : -cos(sw * PI) * -1 , fl = sin(sw * PI);
      const w = walking, g1 = graze * (hind ? 0 : .1) * (at === .25 ? 1 : -.6);
      if (!hind) { L[0].rotation.x = (sweep * .3 - fl * .12) * w - g1; L[1].rotation.x = -fl * .5 * w; L[2].rotation.x = fl * 1.05 * w; L[3].rotation.x = (fl * .7 - .1 * sweep) * w + g1; }
      else { L[0].rotation.x = (sweep * .28 - fl * .2) * w; L[1].rotation.x = fl * .62 * w; L[2].rotation.x = -fl * .72 * w; L[3].rotation.x = (fl * .75 - .1 * sweep) * w; }
    }
  };
}

/* ================================================================ coruja */
function owlMuscles(){ return [
  [0, 0, .2, .0, .124, 0, .34, .012, .142, .98, .07], [0, 0, .27, .055, .1, 0, .38, .055, .1, 1, .06], [0, 0, .1, -.03, .062, 0, .2, 0, .11, 1, .07], [0, 0, .1, -.06, .045, 0, -.13, -.11, .034, 1.5, .05],
  [0, 0, .41, 0, .128, 0, .47, .005, .114, 1.08, .06], [1, 0, .515, 0, .112, 0, .53, .005, .108, 1.1, .05], [1, 0, .555, .06, .05, 0, .5, .1, .022, 1, .03],
  ...both(s => [[1, s * .052, .525, .066, .05, s * .058, .51, .06, .052, 1, .02], [1, s * .058, .6, .015, .034, s * .098, .705, -.015, .006, .8, .025],
    [0, s * .112, .395, -.01, .066, s * .118, .24, -.035, .062, .72, .05], [0, s * .116, .25, -.035, .06, s * .082, .06, -.075, .034, .66, .04], [0, s * .082, .07, -.075, .033, s * .034, -.07, -.115, .013, .7, .03],
    [0, s * .05, .09, .04, .05, s * .052, .02, .055, .033, 1, .03], [0, s * .052, .012, .055, .017, s * .046, -.004, .105, .012, 1, .01], [0, s * .055, .012, .055, .016, s * .076, -.004, .1, .011, 1, .01], [0, s * .055, .012, .055, .016, s * .06, -.006, .02, .011, 1, .01]])
]; }
function owlPaint(c, x, y, z, nx, ny, nz){
  const n = vnoise(x * 22, y * 22, z * 22), n2 = vnoise(x * 60, y * 60, z * 60), dark = C('#3a2a1e'), mid = C('#7d5f43'), buff = C('#c9a67a'), pale = C('#eadfc9');
  c.copy(mid).lerp(dark, step(.42, .66, n) * .75).lerp(buff, step(.6, .8, n2) * .4);
  const wing = step(.088, .112, abs(x) - z * .42 + .03 * (n - .5)), front = step(-.05, .4, nz) * (1 - wing);
  if (y < .45 && y > .0) {                                                                                                    // peito: penugem clara com barras finas e irregulares, estrias no alto, babador
    const wob = n * 3.4 + sin(x * 46) * .5, bar = sin(y * 235 + wob), low = step(.4, .27, y), streak = step(.62, .8, vnoise(x * 70, y * 16, 3));
    c.lerp(C('#b59673'), front * .7).lerp(pale, front * step(.35, .75, n2) * .45).lerp(dark, front * low * step(.25, .8, bar) * .62).lerp(dark, front * (1 - low) * streak * .7); c.lerp(pale, step(.05, .022, hypot(x * .62, y - .428)) * front * .9);
  }
  if (wing > .5 && y < .43) { const spot = step(.7, .82, vnoise(x * 34, y * 44, z * 34)); c.lerp(dark, .35).lerp(pale, spot * .55); if (y < .2) c.lerp(dark, step(.1, .7, sin(y * 120)) * .5); }
  if (y > .44 && nz > -.15 && z > .015) {                                                                                     // disco facial
    const ex = abs(x) - .05, r = hypot(ex * .95, y - .525), a = atan2(y - .525, ex); if (r < .088) { const ray = .5 + .5 * sin(a * 22 + n * 3); c.copy(buff).lerp(C('#a4703f'), step(.02, .07, r) * .75).lerp(mid, ray * .4); c.lerp(dark, step(.066, .076, r) * step(.09, .08, r) * .95); c.lerp(dark, step(.036, .029, r) * .8); }
    c.lerp(pale, step(.022, .008, abs(abs(x) * .75 - (y - .535) * .6)) * step(.53, .56, y) * step(.615, .59, y) * .9);           // sobrancelhas claras em V
    if (abs(x) < .02 && y < .54) c.lerp(pale, .7);
  }
  if (y > .62) c.lerp(dark, .75);
  if (y < .07 && z > .01) c.copy(buff).lerp(pale, .4); if (y < .012 && z > .02) c.copy(C('#2a221c'));
}
function makeOwl(body, geoHead){
  const g = new THREE.Group(), head = new THREE.Group(); head.position.y = .47;
  const feather = coat({ kind:'feather', scale:1, fill:1.5, rim:1.15 });
  g.add(mesh(body, feather)); const hm = mesh(geoHead, coat({ kind:'fur', scale:.42, fill:1.6, rim:1.15 })); hm.position.y = -.47; head.add(hm); g.add(head);
  // olhos de verdade: íris âmbar com raios, pupila que abre no escuro, córnea molhada
  const iris = new THREE.MeshStandardMaterial({ roughness:.18, emissive:'#ffffff', emissiveIntensity:.8 });
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = '#0a0705'; x.fillRect(0, 0, 128, 128);
  const gr = x.createRadialGradient(64, 64, 14, 64, 64, 58); gr.addColorStop(0, '#ffcf4d'); gr.addColorStop(.55, '#e8921c'); gr.addColorStop(.86, '#8a430b'); gr.addColorStop(1, '#0a0705'); x.fillStyle = gr; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill();
  for (let i = 0; i < 90; i++) { const a = i / 90 * TAU; x.strokeStyle = i % 2 ? 'rgba(255,226,130,.32)' : 'rgba(110,48,6,.35)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(64 + cos(a) * 28, 64 + sin(a) * 28); x.lineTo(64 + cos(a) * 54, 64 + sin(a) * 54); x.stroke(); }
  x.fillStyle = '#040303'; x.beginPath(); x.arc(64, 64, 27, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.arc(47, 43, 7.5, 0, 7); x.fill(); x.fillStyle = 'rgba(200,240,255,.5)'; x.beginPath(); x.arc(80, 82, 4, 0, 7); x.fill();
  iris.map = iris.emissiveMap = new THREE.CanvasTexture(cv); iris.map.colorSpace = THREE.SRGBColorSpace;
  const lids = [], lidM = plain('#6d5138', { scale:.4, fill:1.3 });
  for (const s of [1, -1]) {
    const e = new THREE.Group(); e.position.set(s * .049, .056, .0925); e.rotation.y = s * .16; head.add(e);
    e.add(mesh(new THREE.CircleGeometry(.0268, 30).translate(0, 0, .0293), iris), mesh(new THREE.SphereGeometry(.0285, 16, 12), new THREE.MeshStandardMaterial({ color:'#0b0806', roughness:.4 })));
    const lid = mesh(new THREE.SphereGeometry(.0335, 18, 10, 0, TAU, 0, PI * .5), lidM); lid.rotation.x = -.95; e.add(lid); lids.push(lid);
  }
  const beak = mesh(tube([[0, .03, .112, .013], [0, .012, .134, .0125], [0, -.012, .139, .0085], [0, -.03, .131, .0012]], 9, 5), plain('#2a241f', { scale:.4, rim:1.6, fill:1.6 })); beak.scale.x = .85; head.add(beak);
  return { g, head, lids };
}
function owlLife(ctx, o){
  const { camera } = ctx, D = new THREE.Vector3(); let yaw = 0, aim = 0, hold = 0, tilt = 0, tiltTo = 0, blink = 3, b = 0, pit = 0, puff = 0, base = o.g.rotation.y;
  return (t, dt, live) => {
    const d = D.copy(camera.position).sub(o.g.position), far = d.length(); if (far > 60) { o.g.visible = false; return; } o.g.visible = true;
    let w = atan2(d.x, d.z) - base; w = atan2(sin(w), cos(w));
    if (live) {
      // coruja não acompanha macio: espera, e vira de uma vez
      if ((hold -= dt) <= 0) { hold = .5 + Math.random() * 1.6; aim = far < 34 ? clamp(w, -2.6, 2.6) : (Math.random() - .5) * 3; tiltTo = Math.random() < .35 ? (Math.random() - .5) * .75 : 0; if (Math.random() < .12) puff = 1; }
      yaw = damp(yaw, aim, 11, dt); tilt = damp(tilt, tiltTo, 7, dt); blink -= dt; if (blink < 0) { blink = 2.5 + Math.random() * 5; b = 1; } b = max(0, b - dt * 3.4); puff = max(0, puff - dt * .7);
    } else { yaw = clamp(w, -2.4, 2.4); tilt = .06; b = 0; }
    pit = damp(pit, clamp(atan2(-(d.y - .5), hypot(d.x, d.z)), -.5, .6), 6, live ? dt : 9);
    o.head.rotation.set(pit, yaw, tilt, 'YXZ'); o.head.position.x = live ? sin(t * .9) * .004 : 0;
    const close = sin(min(1, b) * PI); o.lids.forEach(l => { l.rotation.x = -.95 + close * 1.55; });
    const br = live ? sin(t * 1.4) * .008 : 0, sh = puff * sin(t * 46) * .02; o.g.scale.set(1 + br + puff * .06 + sh, 1 + br * .4, 1 + br + puff * .06 - sh);
  };
}

/* ================================================================ coelho */
const rabbitMuscles = () => [
  [0, 0, .1, -.06, .086, 0, .115, .05, .066, .92, .05], [0, 0, .1, -.1, .07, 0, .09, -.03, .075, 1, .04], [0, 0, .125, .06, .055, 0, .185, .1, .045, .9, .04], [1, 0, .205, .115, .049, 0, .19, .165, .031, .88, .025], [1, 0, .185, .125, .038, 0, .175, .168, .024, 1, .02],
  ...both(s => [[0, s * .06, .085, -.07, .056, s * .066, .035, -.03, .03, .7, .03], [0, s * .065, .022, -.09, .02, s * .064, .018, .0, .017, 1, .015], [0, s * .034, .08, .07, .03, s * .036, .022, .095, .015, 1, .02], [0, s * .036, .02, .09, .015, s * .036, .014, .12, .013, 1, .01], [1, s * .03, .185, .142, .02, s * .024, .178, .165, .014, 1, .015]])
];
function rabbitPaint(c, x, y, z, nx, ny){ const n = vnoise(x * 60, y * 60, z * 60); c.set('#83694f').lerp(C('#4d3b2c'), step(-.1, .9, ny) * .5 + n * .3).lerp(C('#e4d8c4'), step(.2, .85, -ny) * .85); if (z > .15 && y < .19) c.lerp(C('#e4d8c4'), .5); }

/* ================================================================ cisnes */
const swanMuscles = () => [
  [0, 0, .06, .26, .1, 0, .08, -.12, .15, .95, .07], [0, 0, .1, -.1, .14, 0, .17, -.42, .035, 1, .06], [0, 0, .09, .3, .09, 0, .2, .37, .058, .95, .05],
  ...both(s => [[0, s * .1, .13, .12, .08, s * .1, .19, -.18, .085, .7, .04], [0, s * .1, .18, -.16, .075, s * .035, .25, -.44, .02, .7, .03]]),
  [1, 0, .17, .35, .06, 0, .32, .4, .038, 1, .03], [1, 0, .32, .4, .037, 0, .47, .345, .031, 1, .03], [1, 0, .47, .345, .031, 0, .6, .335, .029, 1, .03], [1, 0, .6, .335, .029, 0, .665, .385, .034, 1, .03], [1, 0, .665, .39, .036, 0, .645, .445, .024, .9, .02]
];
function swanPaint(c, x, y, z, nx, ny){ const n = vnoise(x * 18, y * 40, z * 9); c.set('#f2f4ef').lerp(C('#a9bcbf'), n * .28 + step(.2, -.6, ny) * .35); if (z > .452 && y > .6) c.set('#1a1512'); }

/* ================================================================ montagem */
export async function populate(ctx){
  const { scene, LOW, breathe, S, trailAt, height, snag } = ctx, live = [], cell = LOW ? .0185 : .0145;
  const shade = o => (o.traverse(c => { if (c.isMesh) { c.castShadow = !LOW; } }), o);
  const fur = coat({ fill:.95, rim:1.2 });
  const doeG = await deerBody(false, cell, breathe), stagG = await deerBody(true, cell, breathe);
  const doe = makeDeer(doeG, fur, { size:1.12 }), fawn = makeDeer(doeG, fur, { size:.7 }), stag = makeDeer(stagG, fur, { stag:true, size:1.5 });
  const path = [[5.2, 82.5], [8.4, 81.5], [11.2, 79.6], [9.4, 78], [6, 79.6]];
  live.push(deerLife(ctx, doe, path, { speed:.52, phase:.1, wait:[6, 12], seed:0 }), deerLife(ctx, fawn, path.map(([x, z]) => [x - 2.7, z + .5]), { speed:.56, phase:1.7, wait:[4, 8], seed:1 }));
  live.push(deerLife(ctx, stag, [[73.4, -110], [76.6, -109.2], [80, -109.8], [77, -110.8]], { speed:.45, phase:.4, wait:[7, 13], seed:3, near:60 }));
  [doe, fawn, stag].forEach(d => shade(d.g));

  // coruja: corpo e cabeça saem da mesma escultura; a cabeça gira inteira sobre a gola de penas
  const OM = owlMuscles(), oc = LOW ? .0105 : .0078, ob = await sculpt(OM.filter(m => m[0] === 0), { cell:oc, k:.04, paint:owlPaint, breathe }), oh = await sculpt(OM.filter(m => m[0] === 1), { cell:oc, k:.04, paint:owlPaint, breathe });
  const owl = makeOwl(ob, oh); owl.g.position.copy(snag.perch); owl.g.rotation.y = snag.face; scene.add(shade(owl.g)); live.push(owlLife(ctx, owl));

  // coelho
  {
    const RM = rabbitMuscles(), rc = LOW ? .012 : .009, m = coat({ scale:.45, fill:1.15 }), rab = new THREE.Group(), head = new THREE.Group(); head.position.set(0, .18, .1);
    const hb = mesh(await sculpt(RM.filter(q => q[0] === 1), { cell:rc, k:.03, paint:rabbitPaint, breathe }), m); hb.position.set(0, -.18, -.1); head.add(hb); rab.add(mesh(await sculpt(RM.filter(q => q[0] === 0), { cell:rc, k:.03, paint:rabbitPaint, breathe }), m), head);
    const eg = leaf(.125, .019, 1.2, '#7a6048', '#d8b49a'), ears = []; for (const s of [1, -1]) { const e = mesh(eg, m); e.position.set(s * .02, .06, 0); e.rotation.set(-.32, 0, -s * .16); head.add(e); ears.push(e); const y = mesh(new THREE.SphereGeometry(.0098, 10, 8), wet); y.position.set(s * .038, .034, .036); head.add(y); }
    const tail = mesh(new THREE.IcosahedronGeometry(.036, 3), plain('#efe6d6', { scale:.4 })); tail.position.set(0, .115, -.155); rab.add(tail); rab.scale.setScalar(1.35); scene.add(shade(rab));
    const R = ctx.rng(55), spot = () => { const s = lerp(S.aboutStart + 4, S.aboutEnd - 4, R()), p = trailAt(s), n = trailAt(s + 1).sub(p).normalize(), off = (R() < .5 ? -1 : 1) * (1.9 + R() * 2.2), x = p.x + n.z * off, z = p.z - n.x * off; return new THREE.Vector3(x, height(x, z), z); };
    let cur = spot(), goal = spot(), hop = -1, rest = 1, from = cur.clone(), sit = 0; const to = new THREE.Vector3();
    live.push((t, dt, on) => {
      if (on) { if (hop < 0) { rest -= dt; if (rest <= 0) { if (cur.distanceTo(goal) < .5) goal = spot(); from.copy(cur); to.copy(goal).sub(cur); to.setLength(min(.75, to.length())).add(cur); to.y = height(to.x, to.z); hop = 0; rab.rotation.y = atan2(to.x - cur.x, to.z - cur.z); } }
        else { hop += dt / .34; const k = min(1, hop); cur.lerpVectors(from, to, k); cur.y += sin(k * PI) * .2; if (k >= 1) { hop = -1; cur.copy(to); rest = R() < .3 ? 2 + R() * 3.5 : .1 + R() * .18; sit = rest > 1 ? 1 : 0; } } }
      rab.position.copy(cur); const a = hop < 0 ? 0 : sin(min(1, hop) * PI), up = damp(head.rotation.x, hop < 0 && sit ? -.28 : .05, 6, dt); rab.rotation.x = -a * .28; rab.scale.set(1.35 * (1 - a * .06), 1.35 * (1 - a * .04), 1.35 * (1 + a * .16)); head.rotation.x = up; head.position.y = .18 + (on && hop < 0 ? sin(t * 17) * .0014 : 0);
      ears.forEach((e, i) => { e.rotation.x = -.32 - a * .9 + (on && hop < 0 ? max(0, sin(t * 2.1 + i * 1.9)) ** 8 * .55 : 0); });
    });
  }
  // par de cisnes deslizando no lago, com a esteira abrindo na água
  {
    const SM = swanMuscles(), body = await sculpt(SM, { cell:LOW ? .02 : .015, k:.04, bones:2, soft:.1, paint:swanPaint, breathe }), m = coat({ scale:1.6, soft:1, fill:1.25, rim:1.2, rough:.7 }), bill = plain('#d9682a', { scale:.4, fill:1.7 });
    const L = ctx.lake; [0, 1].forEach(k => {
      const g = new THREE.Group(), b0 = new THREE.Bone(), b1 = new THREE.Bone(); b1.position.set(0, .2, .36); b0.add(b1); const sm = new THREE.SkinnedMesh(body, m); sm.add(b0); sm.updateMatrixWorld(true); sm.bind(new THREE.Skeleton([b0, b1])); sm.frustumCulled = false; g.add(sm);
      const bk = mesh(tube([[0, .448, .095, .017], [0, .433, .14, .0125], [0, .425, .17, .008]], 8, 3), bill); b1.add(bk); g.scale.setScalar(k ? 1.3 : 1.45); scene.add(shade(g));
      live.push((t, dt, on) => {
        g.visible = camera_near(ctx.camera, L, 95); if (!g.visible) return;
        const a = (on ? t * .045 : 1.1) + k * .3 + 2.1, rr = .5 + .1 * sin(a * 2.3 + k), x = L.x + cos(a) * L.rx * rr + k * .9, z = L.z - 1.5 + sin(a) * L.rz * rr, da = .01, x2 = L.x + cos(a + da) * L.rx * rr + k * .9, z2 = L.z - 1.5 + sin(a + da) * L.rz * rr;
        g.position.set(x, ctx.waterY - .035 + (on ? sin(t * 1.3 + k * 2) * .008 : 0), z); g.rotation.set(0, atan2(x2 - x, z2 - z), on ? sin(t * .9 + k) * .015 : 0);
        const dip = on ? step(.86, .97, sin(t * .21 + k * 2.4)) : 0; b1.rotation.set(dip * 2.25 + (on ? sin(t * .8 + k) * .03 : 0), on ? sin(t * .33 + k * 1.7) * .28 * (1 - dip) : .2, 0);
        ctx.wake(k, x, z, g.rotation.y);
      });
    });
  }
  // peixes: saltam, giram no ar e deixam anéis ao sair e ao cair
  {
    const m = plain('#8fb7b4', { scale:.35, soft:.6, fill:1.5, rim:1.6 }); m.roughness = .28; const f = new THREE.Group(), b = tube([[0, 0, .17, .006], [0, .004, .12, .03], [0, .008, .03, .046], [0, .004, -.08, .03], [0, 0, -.16, .011]], 10, 4); b.scale(.55, 1, 1); f.add(mesh(b, m));
    for (const [x, y, z, l, w, r] of [[0, .012, -.15, .1, .05, .7], [0, -.012, -.15, .1, .05, 2.45], [0, .045, .02, .06, .05, .5]]) { const g = leaf(l, w, 0, '#7fa9a6', '#a8cfcb'); g.rotateY(PI / 2); g.rotateX(-r); const q = mesh(g, m); q.position.set(x, y, z); f.add(q); }
    f.visible = false; scene.add(f); let next = 2.5, k = -1, a = 0; const o = new THREE.Vector3();
    live.push((t, dt, on) => {
      if (!on) { f.visible = false; return; }
      if (k < 0) { if ((next -= dt) > 0) return; const c = ctx.camera.position, lake = camera_near(ctx.camera, ctx.lake, 60), river = ctx.river.focus(ctx.river.s()) > .4; if (!lake && !river) { next = 1; return; }
        if (lake) { const q = Math.random() * TAU, r = .25 + Math.random() * .4; o.set(ctx.lake.x + cos(q) * ctx.lake.rx * r, 0, ctx.lake.z + 2 + sin(q) * ctx.lake.rz * r); } else { const x = c.x + 6 + Math.random() * 11; o.set(x, 0, ctx.river.z(x) + (Math.random() - .5) * 2.4); }
        a = Math.random() * TAU; k = 0; f.scale.setScalar(lake ? 2.1 : 1.25); ctx.ripple(o.x, o.z); }
      k += dt / .95; const q = min(1, k), d = (lake => lake ? 1.9 : 1.15)(f.scale.x > 2); f.visible = true; f.position.set(o.x + sin(a) * q * d, ctx.waterY - .06 + sin(q * PI) * d * .52, o.z + cos(a) * q * d); f.rotation.set(-cos(q * PI) * 1.05, a, sin(t * 26) * .16, 'YXZ');
      if (k >= 1) { k = -1; f.visible = false; next = 2.4 + Math.random() * 4.5; ctx.ripple(f.position.x, f.position.z); }
    });
  }
  return live;
}
const camera_near = (c, L, d) => hypot(c.position.x - L.x, c.position.z - L.z) < d;
