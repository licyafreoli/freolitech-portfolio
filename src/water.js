/* Água do rio e do lago.
   · reflexo: a mata em volta é fotografada uma única vez, em cubo, e a água olha para essa foto
     (corrigida pela distância até as margens) — reflexo de verdade, sem redesenhar a cena a cada quadro
   · ondulação: um mapa de ondas gerado aqui, lido em três escalas que correm em direções diferentes
   · profundidade: rasa e clara na margem, escura no meio, com a beirada se desfazendo na terra
   · luz viva: caminho da lua, lanternas, veios bioluminescentes, anéis do cursor, dos peixes e dos cisnes */
import * as THREE from 'three';

/* mapa de ondas que se repete sem emenda: rg = inclinação, b = altura, a = veios (cáusticas) */
export async function waveMap(size, rng, breathe){
  const N = size, h = new Float32Array(N * N), R = rng(71), W = [];
  for (let i = 0; i < 46; i++) { const f = 1 + Math.pow(R(), 1.5) * 15, a = R() * Math.PI * 2; W.push([Math.round(Math.cos(a) * f), Math.round(Math.sin(a) * f), R() * 6.283, 1 / Math.pow(f, 1.05)]); }
  for (const [kx, ky, p, amp] of W) { if (!kx && !ky) continue; await breathe(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] += Math.sin((kx * x + ky * y) / N * 6.28318 + p) * amp; }
  // veios: distância até células aleatórias, como a luz no fundo de uma piscina
  const P = Array.from({ length:30 }, () => [R(), R()]), d = new Uint8Array(N * N * 4); let m = 0; for (const v of h) m = Math.max(m, Math.abs(v));
  for (let y = 0; y < N; y++) { if (y % 8 === 0) await breathe(); for (let x = 0; x < N; x++) {
    const at = (i, j) => h[((j + N) % N) * N + (i + N) % N], dx = (at(x + 1, y) - at(x - 1, y)) / m * N * .075, dy = (at(x, y + 1) - at(x, y - 1)) / m * N * .075;
    let a = 9, b = 9; const wx = x / N + at(x, y) / m * .035, wy = y / N + at(x + 31, y + 17) / m * .035; for (const [px, py] of P) { let u = Math.abs(wx - px) % 1, v = Math.abs(wy - py) % 1; u = Math.min(u, 1 - u); v = Math.min(v, 1 - v); const q = Math.sqrt(u * u + v * v); if (q < a) { b = a; a = q; } else if (q < b) b = q; }
    const o = (y * N + x) * 4; d[o] = 127.5 + Math.max(-1, Math.min(1, dx)) * 127; d[o + 1] = 127.5 + Math.max(-1, Math.min(1, dy)) * 127; d[o + 2] = 127.5 + at(x, y) / m * 127; d[o + 3] = 255 * Math.pow(1 - Math.min(1, (b - a) * 9), 3);
  } }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

const VS = `attribute float aDepth; varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vD = aDepth; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS = n => `
  uniform float uTime, uFogD, uFlow, uGlow, uReady, uCalm; uniform vec3 uMoon, uFog, uProbe; uniform vec2 uHalf; uniform vec3 uLP[${n}], uLC[${n}]; uniform vec4 uRip, uWake[2]; uniform sampler2D uWaves; uniform samplerCube uEnv;
  varying vec3 vW; varying float vD;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  void main(){
    vec2 p = vW.xz; float t = uTime; vec2 fl = vec2(t * .34 * uFlow, t * .02);
    vec3 E = cameraPosition - vW; float dist = length(E); vec3 V = E / dist; float farK = 1. / (1. + dist * .045);
    vec4 a = texture2D(uWaves, p * .043 - fl * .06 + vec2(0., t * .006)), b = texture2D(uWaves, p.yx * .118 + vec2(t * .013, -t * .034 * uFlow - t * .008)), c = texture2D(uWaves, p * .41 - fl * .3 + vec2(-t * .021, t * .027));
    vec2 sl = ((a.rg - .5) * 1.1 + (b.rg - .5) * .8 + (c.rg - .5) * .55 * farK) * mix(1., .36, uCalm);
    float shore = smoothstep(0., .55, vD); sl *= .35 + .65 * shore;
    // anel do cursor ou do peixe
    float rt = t - uRip.z, rd = distance(p, uRip.xy), ring = 0.; if (rt > 0. && rt < 6.) { float w = rd - rt * 1.5; ring = sin(w * 7.) * exp(-w * w * 1.3) * exp(-rt * .75) * smoothstep(0., .25, rd); sl += (p - uRip.xy) / max(rd, .05) * ring * .55; }
    // esteira dos cisnes: um V que se abre atrás deles
    float wakeL = 0.; for (int i = 0; i < 2; i++) { vec2 q = p - uWake[i].xy; float al = -dot(q, uWake[i].zw), ac = dot(q, vec2(uWake[i].w, -uWake[i].z)); if (al > -.5 && al < 9.) { float arm = abs(ac) - (al + .3) * .34; float w = exp(-arm * arm * mix(34., 5., clamp(al / 9., 0., 1.))) * pow(clamp(1. - al / 9., 0., 1.), 1.6) * (.5 + .5 * sin(al * 5.5 - t * 3.)) * smoothstep(-.5, .3, al); sl += vec2(uWake[i].w, -uWake[i].z) * sign(ac) * w * cos(arm * 24.) * .5; wakeL += w; } }
    vec3 n = normalize(vec3(-sl.x * .30, 1., -sl.y * .30)); float nv = clamp(dot(n, V), 0., 1.), fres = .025 + .975 * pow(1. - nv, 5.);
    fres = mix(fres, 1., .10); vec3 R = reflect(-V, n); R.y = abs(R.y) + .012;
    // a foto em cubo foi tirada em uProbe; corrige pela caixa das margens
    vec3 o = vW - uProbe, q1 = (vec3(uHalf.x, 34., uHalf.y) - o) / R, q2 = (vec3(-uHalf.x, -34., -uHalf.y) - o) / R; vec3 fm = max(q1, q2); float k = min(min(fm.x, fm.y), fm.z); vec3 D = normalize(o + R * k);
    vec3 sky = mix(uFog, vec3(.012,.045,.075), smoothstep(0., .5, R.y)); vec3 env = mix(sky, min(textureCube(uEnv, D).rgb, vec3(.46)), uReady);
    float m = max(dot(R, uMoon), 0.);
    // corpo da água: raso esverdeado, fundo escuro, claridade espalhada pela lua
    float deep = 1. - exp(-max(vD, 0.) * 1.15); vec3 body = mix(vec3(.050,.105,.088), vec3(.004,.034,.046), deep) + vec3(.008,.050,.054) * (a.b * .6 + b.b * .4) * (1. - .45 * uCalm);
    vec3 col = mix(body, env, clamp(fres * 1.25, 0., 1.));
    // caminho da lua: faíscas que só acendem nas ondas certas
    float gl = min(pow(m, 900.) * 1.5, .8) + pow(m, 90.) * .05; col += vec3(.86,.98,.96) * gl * smoothstep(.36, .72, c.b);
    // veios bioluminescentes: mais vivos no rio, junto da margem, das lanternas e de quem passa a mão na água
    float vein = texture2D(uWaves, p * .16 - fl * .16 + sl * .05).a * texture2D(uWaves, p * .097 + vec2(t * .009, -t * .006) - fl * .09).a; float near = 0.; vec3 lamp = vec3(0.);
    for (int i = 0; i < ${n}; i++) { vec2 d = p - uLP[i].xz; vec2 toC = normalize(cameraPosition.xz - uLP[i].xz); float al = dot(d, toC), ac = dot(d, vec2(toC.y, -toC.x)) + sl.x * .55; float pool = exp(-dot(d, d) * .62), streak = al > 0. ? exp(-ac * ac * 9. - al * .42) : 0.; lamp += uLC[i] * (pool * (.42 + .5 * b.b) + streak * .85 * (.4 + c.b)); near += pool; }
    col += lamp; col += vec3(.10,.62,.58) * vein * uGlow * (.16 + .9 * near + .55 * (1. - shore));
    vec2 q = p * 1.7 + vec2(-t * .3 * uFlow, t * .02), cell = floor(q); float h = hash(cell), sp = (1. - smoothstep(0., .16, length(fract(q) - .5 + (vec2(hash(cell + 3.), hash(cell + 7.)) - .5) * .6))) * step(.955, h) * pow(.5 + .5 * sin(t * 1.9 + h * 90.), 2.); col += vec3(.42,1.,.92) * sp * uGlow * 2.4;
    col += vec3(.45,.95,.92) * (max(ring, 0.) * .32 + wakeL * .06);
    // espuma fina onde a água encosta na terra
    float lap = vD + (b.b - .5) * .10 + sin(t * .8 + p.x * .7) * .012, foam = smoothstep(.10, .035, lap) * smoothstep(-.01, .03, lap) * (.35 + .65 * c.b); col += vec3(.30,.44,.42) * foam * .55;
    float fog = 1. - exp(-uFogD * uFogD * dist * dist); gl_FragColor = vec4(mix(col, uFog, fog), smoothstep(-.005, .15, lap));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function waterMaterial(uniforms, lanterns){ return new THREE.ShaderMaterial({ uniforms, vertexShader:VS, fragmentShader:FS(lanterns), transparent:true, depthWrite:true }); }
