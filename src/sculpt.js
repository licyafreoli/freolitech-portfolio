/* Escultura digital por código.
   Um corpo é uma lista de "músculos": cápsulas com dois raios que se fundem umas nas outras como
   argila (união suave). A superfície é extraída uma vez, ao montar a mata, e já sai com os ossos
   calculados: cada ponto segue os músculos de que está mais perto. Nada é baixado.

   músculo = [osso, ax,ay,az,ra, bx,by,bz,rb, achatamento em x (opcional), fusão k (opcional)] */
import * as THREE from 'three';

const GAP = 9;
export async function sculpt(muscles, { cell = .016, k = .04, bones = 1, soft = .05, paint = null, breathe = async () => {} }){
  const M = muscles.map(m => { const [b, ax, ay, az, ra, bx, by, bz, rb, sx = 1, kk = k] = m, dx = bx - ax, dy = by - ay, dz = bz - az; return { b, ax, ay, az, ra, dx, dy, dz, rb, sx, k:kk, l:dx * dx + dy * dy + dz * dz || 1e-9 }; });
  const one = (m, x, y, z) => {
    const px = x - m.ax, py = y - m.ay, pz = z - m.az; let t = (px * m.dx + py * m.dy + pz * m.dz) / m.l; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const qx = (px - m.dx * t) / m.sx, qy = py - m.dy * t, qz = pz - m.dz * t;
    return (Math.sqrt(qx * qx + qy * qy + qz * qz) - (m.ra + (m.rb - m.ra) * t)) * Math.min(1, m.sx);
  };
  const field = (L, x, y, z) => { let d = GAP; for (let i = 0; i < L.length; i++) { const m = L[i], e = one(m, x, y, z), h = Math.max(m.k - Math.abs(d - e), 0) / m.k; d = Math.min(d, e) - h * h * m.k * .25; } return d; };

  // caixa que envolve tudo
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const m of M) for (const [x, y, z, r] of [[m.ax, m.ay, m.az, m.ra], [m.ax + m.dx, m.ay + m.dy, m.az + m.dz, m.rb]]) [x, y, z].forEach((v, i) => { lo[i] = Math.min(lo[i], v - r - .03); hi[i] = Math.max(hi[i], v + r + .03); });
  const B = 8, n = lo.map((v, i) => Math.ceil((hi[i] - v) / cell / B) * B + 1), at = (i, j, l) => i + n[0] * (j + n[1] * l);
  const V = new Float32Array(n[0] * n[1] * n[2]).fill(GAP), vid = new Int32Array(V.length).fill(-1), blocks = [];
  const half = cell * B * .5, reach = half * Math.sqrt(3) + cell;
  // só mede perto da superfície, e só com os músculos daquela região
  for (let bl = 0; bl < n[2] - 1; bl += B) for (let bj = 0; bj < n[1] - 1; bj += B) { await breathe(); for (let bi = 0; bi < n[0] - 1; bi += B) {
    const cx = lo[0] + bi * cell + half, cy = lo[1] + bj * cell + half, cz = lo[2] + bl * cell + half;
    if (Math.abs(field(M, cx, cy, cz)) > reach) { if (field(M, cx, cy, cz) < 0) for (let l = 0; l <= B; l++) for (let j = 0; j <= B; j++) for (let i = 0; i <= B; i++) { const q = at(bi + i, bj + j, bl + l); if (V[q] === GAP) V[q] = -1; } continue; }
    const L = M.filter(m => one(m, cx, cy, cz) < reach * 2 + m.k); blocks.push([bi, bj, bl, L]);
    for (let l = 0; l <= B; l++) for (let j = 0; j <= B; j++) for (let i = 0; i <= B; i++) V[at(bi + i, bj + j, bl + l)] = field(L, lo[0] + (bi + i) * cell, lo[1] + (bj + j) * cell, lo[2] + (bl + l) * cell);
  } }

  // superfície: um ponto por célula atravessada, na média dos cruzamentos
  const pos = [], nor = [], idx = [], loc = [];
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], c = new Float32Array(8);
  for (const [bi, bj, bl, L] of blocks) { await breathe(); for (let l = bl; l < bl + B; l++) for (let j = bj; j < bj + B; j++) for (let i = bi; i < bi + B; i++) {
    let mask = 0; for (let q = 0; q < 8; q++) { c[q] = V[at(i + (q & 1), j + (q >> 1 & 1), l + (q >> 2))]; if (c[q] < 0) mask |= 1 << q; }
    if (mask === 0 || mask === 255) continue;
    let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of E) { if ((c[a] < 0) === (c[b] < 0)) continue; const t = c[a] / (c[a] - c[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; m++; }
    vid[at(i, j, l)] = pos.length / 3;
    let px = lo[0] + (i + x / m) * cell, py = lo[1] + (j + y / m) * cell, pz = lo[2] + (l + z / m) * cell; const h = cell * .5;
    const g = () => { const gx = field(L, px + h, py, pz) - field(L, px - h, py, pz), gy = field(L, px, py + h, pz) - field(L, px, py - h, pz), gz = field(L, px, py, pz + h) - field(L, px, py, pz - h), gl = Math.hypot(gx, gy, gz) || 1; return [gx / gl, gy / gl, gz / gl]; };
    let N = g(); const d = Math.max(-cell, Math.min(cell, field(L, px, py, pz))); px -= N[0] * d; py -= N[1] * d; pz -= N[2] * d; N = g();   // encosta o ponto na pele
    pos.push(px, py, pz); nor.push(...N); loc.push(L);
  } }
  for (const [bi, bj, bl] of blocks) { await breathe(); for (let l = Math.max(1, bl); l < bl + B; l++) for (let j = Math.max(1, bj); j < bj + B; j++) for (let i = Math.max(1, bi); i < bi + B; i++) {
    const q = at(i, j, l), s = V[q] < 0;
    for (let e = 0; e < 3; e++) {                                          // as três arestas que saem deste ponto
      const u = e === 0 ? 1 : e === 1 ? n[0] : n[0] * n[1]; if (s === (V[q + u] < 0)) continue;
      const v = e === 0 ? n[0] : e === 1 ? n[0] * n[1] : 1, w = e === 0 ? n[0] * n[1] : e === 1 ? 1 : n[0], A = vid[q], Q = vid[q - v], C = vid[q - v - w], D = vid[q - w]; if (A < 0 || Q < 0 || C < 0 || D < 0) continue;
      s ? idx.push(A, Q, C, A, C, D) : idx.push(A, C, Q, A, D, C);
    }
  } }
  await breathe();
  const count = pos.length / 3, geo = new THREE.BufferGeometry(), P = new Float32Array(pos), Nn = new Float32Array(nor);
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); geo.setIndex(count > 65535 ? new THREE.BufferAttribute(new Uint32Array(idx), 1) : new THREE.BufferAttribute(new Uint16Array(idx), 1));
  if (bones > 1) {
    const si = new Uint8Array(count * 4), sw = new Float32Array(count * 4), dist = new Float32Array(bones);
    for (let v = 0; v < count; v++) {
      if (v % 200 === 0) await breathe();
      dist.fill(GAP); let best = GAP;
      for (const m of loc[v]) { const d = one(m, P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); if (d < dist[m.b]) dist[m.b] = d; if (d < best) best = d; }
      const top = []; for (let b = 0; b < bones; b++) { const w = Math.max(0, 1 - (dist[b] - best) / soft); if (w > 0) top.push([w * w, b]); }
      top.sort((a, b) => b[0] - a[0]); const sum = top.slice(0, 4).reduce((s, t) => s + t[0], 0);
      for (let q = 0; q < 4 && q < top.length; q++) { si[v * 4 + q] = top[q][1]; sw[v * 4 + q] = top[q][0] / sum; }
    }
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  }
  if (paint) { const col = new Float32Array(count * 3), C = new THREE.Color(); for (let v = 0; v < count; v++) { if (v % 200 === 0) await breathe(); paint(C, P[v * 3], P[v * 3 + 1], P[v * 3 + 2], Nn[v * 3], Nn[v * 3 + 1], Nn[v * 3 + 2]); C.toArray(col, v * 3); } geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
  geo.computeBoundingSphere(); return geo;
}

/* tubo macio por uma lista de seções [x, y, z, raio] — galhada, bico, caules */
export function tube(rings, seg = 8, steps = 4){
  const path = new THREE.CatmullRomCurve3(rings.map(r => new THREE.Vector3(r[0], r[1], r[2])), false, 'centripetal'), n = (rings.length - 1) * steps, pos = [], idx = [];
  const T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), P = new THREE.Vector3(), R = new THREE.Vector3(.31, .2, .93).normalize();
  for (let i = 0; i <= n; i++) {
    const u = i / n; path.getPoint(u, P); path.getTangent(u, T); A.crossVectors(T, R).normalize(); B.crossVectors(T, A);
    const q = u * (rings.length - 1), a = Math.min(rings.length - 2, q | 0), r = rings[a][3] + (rings[a + 1][3] - rings[a][3]) * (q - a);
    for (let j = 0; j < seg; j++) { const t = j / seg * Math.PI * 2, ca = Math.cos(t) * r, sa = Math.sin(t) * r; pos.push(P.x + A.x * ca + B.x * sa, P.y + A.y * ca + B.y * sa, P.z + A.z * ca + B.z * sa); }
    if (i) for (let j = 0; j < seg; j++) { const p = (i - 1) * seg + j, s = (i - 1) * seg + (j + 1) % seg; idx.push(p, p + seg, s, s, p + seg, s + seg); }
  }
  const c = pos.length / 3, end = path.getPoint(1); pos.push(end.x, end.y, end.z); for (let j = 0; j < seg; j++) idx.push(c, n * seg + (j + 1) % seg, n * seg + j);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
