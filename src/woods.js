/* Matéria da mata: pedra talhada e gasta, casca com sulcos, musgo que só cresce onde bate céu.
   A forma vem da geometria; o detalhe fino (grão, trincas, líquen) é desenhado no shader. */
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { sculpt } from './sculpt.js';
const { sin, cos, abs, max, min, PI } = Math, TAU = PI * 2;

export function earth(kind, { wet = 0, moss = 1 } = {}){
  const m = new THREE.MeshStandardMaterial({ roughness:.9, metalness:0 }), rock = kind === 'rock';
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vE; varying float vUp, vSeed, vH;\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        { mat3 im = mat3(modelMatrix); vSeed = 0.; float sc = 1.; vec4 wp = vec4(position, 1.);
          #ifdef USE_INSTANCING
            im = im * mat3(instanceMatrix); wp = instanceMatrix * wp; vSeed = fract(instanceMatrix[3][0] * 7.13 + instanceMatrix[3][2] * 3.7);
          #endif
          wp = modelMatrix * wp; vH = wp.y; sc = length(im[0]); vE = position * sc + vSeed * 17.; vUp = normalize(im * (objectNormal / (sc * sc))).y; }`);
    sh.fragmentShader = `varying vec3 vE; varying float vUp, vSeed, vH;
      float hh(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
      float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }\n` + sh.fragmentShader
      .replace('#include <color_fragment>', `
        float big = vn(vE * 2.6), midN = vn(vE * 9.), grain = vn(vE * 46.), hgt; vec3 tint = vColor_();
        ${rock ? `float crack = 1. - smoothstep(0., .055, abs(vn(vE * 3.4 + 9.) - .5)); vec3 base = mix(vec3(.105,.125,.13), vec3(.30,.335,.335), big * .7 + midN * .4); base *= .74 + grain * .52; base *= 1. - crack * .46;
          float lich = smoothstep(.66, .78, vn(vE * 6.2 + 31.)) * smoothstep(-.2, .5, vUp); base = mix(base, vec3(.42,.50,.42) * (.7 + grain * .5), lich * .55); hgt = midN * .5 + grain * .16 - crack * .5;`
        : `float ang = atan(vE.x, vE.z); float fur1 = vn(vec3(ang * 5.5, vE.y * 1.7, big * 3.)), fur2 = vn(vec3(ang * 15., vE.y * 5., 3.)); float ridge = smoothstep(.28, .72, fur1 * .7 + fur2 * .4); vec3 base = mix(vec3(.030,.021,.016), vec3(.235,.175,.125), ridge); base *= .72 + grain * .55; hgt = ridge * .9 + grain * .14;`}
        // musgo: almofadas verdes nas faces viradas para o céu e nos vãos úmidos
        float mossA = smoothstep(${rock ? '.30, .74' : '.12, .62'}, vUp + (big - .5) * .95 + (midN - .5) * .35) * ${moss.toFixed(2)}; float tuft = vn(vE * 58.) * .6 + vn(vE * 19.) * .4; vec3 mossC = mix(vec3(.012,.036,.024), vec3(.085,.165,.075), tuft * .7 + (big - .3) * .6);
        diffuseColor.rgb = mix(base, mossC, mossA) * tint; hgt = mix(hgt, tuft * .55 + .4, mossA);
        ${wet ? `float wetA = 1. - smoothstep(-.52, -.36, vH + (midN - .5) * .07); diffuseColor.rgb *= 1. - wetA * .52;` : 'float wetA = 0.;'}`.replace('vColor_()', 'TINT'))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(mix(.86, 1., mossA), .22, wetA);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition); vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float dt = dot(dx, r1), far = 1. - smoothstep(4., 24., length(vViewPosition));
          vec3 b = normal - (r1 * dFdx(hgt) + r2 * dFdy(hgt)) * sign(dt) * .02 * far / max(abs(dt), 1e-9); if (dot(b, b) < 1e6) normal = normalize(b); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(.015,.05,.06), vec3(.09,.17,.18), .5 + .5 * vUp);`)
      .replace(/\bTINT\b/, '\n#ifdef USE_COLOR\n vColor\n#else\n vec3(1.)\n#endif\n');
  };
  m.customProgramCacheKey = () => `earth-${kind}-${wet}-${moss}`;
  return m;
}

/* pedra: uma esfera cortada por planos (faces de quebra) e depois gasta pela água e pelo tempo */
export function boulder(R, detail = 3, { flat = 1, cuts = 11, noise } = {}){
  const g0 = new THREE.IcosahedronGeometry(1, detail); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0), p = g.attributes.position, planes = [];
  for (let i = 0; i < cuts; i++) { const n = new THREE.Vector3(R() * 2 - 1, (R() * 2 - 1) * .9, R() * 2 - 1).normalize(); planes.push([n, .56 + R() * .3]); }
  if (flat < 1) planes.push([new THREE.Vector3(.04 * (R() - .5), 1, .04 * (R() - .5)).normalize(), .5]);
  const v = new THREE.Vector3(), s = R() * 40, ax = .82 + R() * .4, az = .82 + R() * .4;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const [n, d] of planes) { const q = v.dot(n) - d; if (q > 0) v.addScaledVector(n, -q * .9); }
    const k = 1 + .13 * noise(v.x * 1.9 + s, v.z * 1.9 + v.y * 1.3) + .05 * noise(v.x * 5.2 + s, v.z * 5.2 - v.y * 4.1); v.multiplyScalar(k * 1.18);
    p.setXYZ(i, v.x * ax, max(-.42, v.y * flat * .84), v.z * az);
  }
  g.computeVertexNormals(); return g;
}

const roots = (r, n, R, rad = .07) => Array.from({ length:n }, (_, i) => { const a = i / n * TAU + (R() - .5) * .6, l = r * (1.5 + R()); return [0, cos(a) * r * .4, .3 + R() * .16, sin(a) * r * .4, rad * 1.1, cos(a) * l, -.05, sin(a) * l, rad * .55, 1, .16]; });
// tronco quebrado com um galho de lado, onde a coruja pousa
export const snagMuscles = R => [
  [0, 0, -.2, 0, .235, .03, .75, .01, .165, 1, .12], [0, .03, .72, .01, .168, -.02, 1.72, -.03, .125, 1, .12], [0, -.02, 1.7, -.03, .122, -.06, 2.02, -.05, .055, 1, .08], [0, .03, 1.72, .02, .07, .07, 1.94, .03, .018, 1, .06], [0, -.07, 1.7, .05, .05, -.1, 1.86, .07, .014, 1, .06],
  [0, .0, 1.2, 0, .1, .2, 1.4, .05, .068, 1, .1], [0, .2, 1.4, .05, .068, .5, 1.52, .09, .05, 1, .05], [0, .5, 1.52, .09, .05, .86, 1.5, .14, .036, 1, .05], [0, .86, 1.5, .14, .036, 1.12, 1.6, .12, .014, 1, .04], [0, .7, 1.52, .11, .032, .84, 1.7, .2, .01, 1, .04],
  [0, -.08, .95, -.05, .06, -.32, 1.12, -.12, .028, 1, .08], [0, -.32, 1.12, -.12, .028, -.4, 1.3, -.2, .01, 1, .04], ...roots(.3, 6, R)
];
// tronco caído, com tocos de galho e uma ponta lascada
export const logMuscles = R => [
  [0, -1.6, .24, 0, .25, 0, .22, .05, .235, 1, .1], [0, 0, .22, .05, .235, 1.5, .2, -.04, .2, 1, .1], [0, 1.48, .24, -.04, .13, 1.82, .3, -.03, .03, 1, .1], [0, 1.45, .12, -.1, .1, 1.72, .1, -.12, .02, 1, .08],
  [0, -.5, .34, .05, .075, -.42, .78, .24, .045, 1, .1], [0, -.42, .78, .24, .045, -.3, .98, .3, .014, 1, .05], [0, .7, .3, -.1, .06, .85, .52, -.42, .03, 1, .1], [0, -1.62, .24, 0, .19, -1.72, .3, .03, .11, 1, .12]
];
export const stumpMuscles = R => [[0, 0, -.2, 0, .3, 0, .42, 0, .235, 1, .14], [0, -.08, .4, .05, .13, -.13, .66, .08, .035, 1, .1], [0, .1, .38, -.06, .12, .12, .52, -.08, .03, 1, .1], ...roots(.36, 7, R, .085)];
export const carve = (muscles, cell, breathe, k = .08) => sculpt(muscles, { cell, k, breathe });
