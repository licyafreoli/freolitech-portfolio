/* Peças em HTML usadas em dois lugares: pelo gerador (build.mjs), que já entrega os cards
   prontos na página, e pelo navegador, quando a pessoa troca de idioma.
   `A(nome, ext)` devolve o endereço de uma imagem; `D` é o dicionário do idioma. */
import { SVG } from './content.js';

export const pic = (A, k, attrs) => `<picture><source type="image/avif" srcset="${A(k, 'avif')}"><img src="${A(k, 'webp')}" ${attrs}></picture>`;

export function sealHTML(w, A){
  const s = w.seal, style = `--seal-bg:${s.bg};${s.pad ? `--pad:${s.pad};` : ''}`;
  const inner = s.svg ? SVG[s.svg] : pic(A, s.src, `alt="${w.name}" loading="lazy" decoding="async"`);
  return `<span class="seal${s.contain ? ' contain' : ''}" style="${style}">${inner}</span>`;
}

export function cardHTML(w, D, A){
  const T = D.works[w.id];
  const peek = w.peek ? `<span class="peek" aria-hidden="true">${pic(A, 'peek-' + w.peek, 'alt="" loading="lazy" decoding="async"')}</span>` : '';
  return `<li class="brand-card${w.wide ? ' wide' : ''}${w.peek ? ' has-peek' : ''}" data-group="${w.group}" data-id="${w.id}" style="--tint:${w.tint}"><a href="#projeto/${w.id}" aria-label="${D.str.open}: ${w.name} — ${T.kind}">`
    + `<span class="card-tag">${D.groups[w.group]}</span><span class="card-open" aria-hidden="true">↗</span>`
    + `<span class="stage">${peek}${sealHTML(w, A)}</span>`
    + `<div class="card-foot"><h3>${w.name}</h3><span class="kind">${T.kind}</span><span class="swatches" aria-hidden="true">${w.palette.slice(0, 4).map(c => `<i style="--c:${c}"></i>`).join('')}</span></div></a></li>`;
}

export const countText = (D, n) => `${n} ${n === 1 ? D.str.one : D.str.many}`;
export const showingText = (D, n, g) => (g ? D.str.showingIn : D.str.showing).replace('{p}', countText(D, n)).replace('{g}', g || '');

/* e-mail já começado, no idioma da página; `name` = projeto que a pessoa estava vendo */
export const MAIL = 'rossana.licyarl@gmail.com';
export const mailto = (D, name) => `mailto:${MAIL}?subject=${encodeURIComponent(name ? D.ui.mailSubjectCase.replace('{w}', name) : D.ui.mailSubject)}&body=${encodeURIComponent(D.ui.mailBody)}`;
