/* Gera o site publicado a partir de src/.

     npm install      (só na primeira vez)
     npm run build    gera index.html, pt/, es/, de/, fr/, it/, b/, sw.js, sitemap.xml e 404.html
     npm run dev      gera e abre em http://localhost:5391

   O GitHub Pages publica a raiz do repositório, então o resultado fica na raiz e vai junto no commit.
   Mudou o endereço do site? Troque só a linha SITE. */
import esbuild from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync as read, writeFileSync as write, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { works, SVG } from './src/content.js';
import * as I from './src/i18n.js';
import { cardHTML, countText, showingText, mailto } from './src/cards.js';

const SITE = 'https://licyafreoli.github.io/freolitech-portfolio/';
/* Registro de visitas (Umami Cloud, grátis, sem cookies). Cole aqui o "Website ID" da conta da Licya.
   Vazio = desligado: nada é carregado e o aviso do rodapé não aparece. O ID é público, não é senha. */
const VISITS = '';
if (VISITS && !/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(VISITS)) throw Error('VISITS: o Website ID tem este formato: 94db1cb1-74f4-4a40-ad6c-962362670409');

const src = f => read(new URL('./src/' + f, import.meta.url), 'utf8');
const root = f => new URL('./' + f, import.meta.url);
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
const text = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const attr = s => text(s).replace(/"/g, '&quot;');

/* ---------- arquivos de b/: o nome leva o hash do conteúdo ---------- */
mkdirSync(root('b/'), { recursive:true });
const out = {};
function emit(name, ext, data){ const f = `${name}.${hash(data)}.${ext}`; write(root('b/' + f), data); out[name] = f; return f; }

/* ---------- um dicionário por idioma ---------- */
const dict = Object.fromEntries(I.LANGS.map(({ code, html }) => {
  const pick = o => o[code] ?? o.en;
  return [code, { code, html, ui:I.ui[code], str:I.str[code], meta:I.meta[code],
    groups:Object.fromEntries(Object.entries(I.groups).map(([k, v]) => [k, pick(v)])),
    works:Object.fromEntries(works.map(w => {
      const x = I.works[w.id], f = (own, more) => pick({ ...own, ...more });
      return [w.id, { ...Object.fromEntries(['kind', 'intro', 'brief', 'detail', 'items'].map(k => [k, f(w[k], x[k])])),
        views:w.views.map(([, l, c], i) => [f(l, x.views[i][0]), f(c, x.views[i][1])]),
        links:(w.links || []).map(([, l], i) => f(l, x.links[i])) }];
    })) }];
}));
// nenhum idioma pode ficar com texto faltando
for (const { code } of I.LANGS) for (const k of Object.keys(I.ui.en)) if (!I.ui[code][k]) throw Error(`i18n: falta "${k}" em ${code}`);
const dicts = Object.fromEntries(I.LANGS.map(l => [l.code, emit(l.code, 'json', JSON.stringify(dict[l.code]))]));

/* ---------- código ---------- */
// no navegador vai só a estrutura dos projetos: os textos já estão nos dicionários
const slim = { name:'slim', setup(b){ b.onLoad({ filter:/src[\\/]content\.js$/ }, () => ({ loader:'js', contents:`export const SVG=${JSON.stringify(SVG)};export const works=${JSON.stringify(works.map(({ kind, intro, brief, detail, items, ...w }) => ({ ...w, links:(w.links || []).map(l => l[0]), views:w.views.map(v => [v[0]]) })))};` })); } };
const bundle = async (entry, format, define = {}) => (await esbuild.build({ entryPoints:['src/' + entry], bundle:true, minify:true, format, target:['es2022'], legalComments:'none', charset:'utf8', write:false, define, plugins:[slim], logLevel:'warning' })).outputFiles[0].text;

emit('world', 'js', await bundle('world.js', 'esm'));
const suggest = Object.fromEntries(I.LANGS.map(l => [l.code, I.ui[l.code].suggest]));
emit('main', 'js', await bundle('main.js', 'iife', { __WORLD__:JSON.stringify(out.world), __DICTS__:JSON.stringify(dicts), __SUGGEST__:JSON.stringify(suggest), __VISITS__:JSON.stringify(VISITS), __HOST__:JSON.stringify(new URL(SITE).hostname) }));
for (const f of ['serif-1', 'serif-2', 'inter', 'jost-logo', 'montserrat-logo']) emit(f, 'woff2', read(root(`src/fonts/${f}.woff2`)));
const css = (await esbuild.transform(src('styles.css'), { loader:'css', minify:true, target:['chrome111', 'safari16.2', 'firefox113'], charset:'utf8' })).code.trim();

/* ---------- páginas ---------- */
const template = src('index.html');
const url = code => SITE + (code === 'en' ? '' : code + '/');
const LOCALE = { en:'en_US', pt:'pt_BR', es:'es_ES', de:'de_DE', fr:'fr_FR', it:'it_IT' };

function page(code){
  const D = dict[code], up = code === 'en' ? '' : '../', A = (k, ext) => `${up}assets/${k}.${ext}`;
  const count = g => countText(D, works.filter(w => w.group === g).length);
  const person = { '@context':'https://schema.org', '@type':'ProfilePage', url:url(code), inLanguage:D.html, mainEntity:{ '@type':'Person', name:'Licya Oliveira', url:SITE, image:SITE + 'assets/licya-retrato.webp', description:D.meta.desc, email:'mailto:rossana.licyarl@gmail.com',
    address:{ '@type':'PostalAddress', addressLocality:'Fortaleza', addressRegion:'Ceará', addressCountry:'BR' }, knowsAbout:[D.ui.discId, D.ui.discWeb, D.ui.discContent], sameAs:['https://www.linkedin.com/in/licyaoliveira', 'https://github.com/licyafreoli'] } };
  const head = [
    `<title>${text(D.meta.title)}</title>`, `<meta name="description" content="${attr(D.meta.desc)}">`,
    `<link rel="canonical" href="${url(code)}">`,
    ...I.LANGS.map(l => `<link rel="alternate" hreflang="${l.html}" href="${url(l.code)}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}">`,
    `<meta property="og:type" content="website">`, `<meta property="og:site_name" content="Licya Oliveira">`, `<meta property="og:locale" content="${LOCALE[code]}">`, `<meta property="og:url" content="${url(code)}">`,
    `<meta property="og:title" content="${attr(D.meta.title)}">`, `<meta property="og:description" content="${attr(D.meta.desc)}">`,
    `<meta property="og:image" content="${SITE}assets/compartilhar.jpg">`, `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`, `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`
  ].join('');
  let h = (VISITS ? template : template.replace(/\s*<span data-i18n="visits">[^<]*<\/span>/, ''))
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/)/g, (m, a, k, z) => { if (D.ui[k] == null) throw Error('i18n: chave ' + k); return a + text(D.ui[k]) + z; })
    .replace(/<[^>]*\bdata-i18n-attr="([^":]+):([^"]+)"[^>]*>/g, (m, a, k) => { if (D.ui[k] == null) throw Error('i18n: chave ' + k); return m.replace(new RegExp(`(\\s${a}=")[^"]*"`), (_, p) => p + attr(D.ui[k]) + '"'); });
  const fill = {
    lang:D.html, head, up, css:css.replaceAll('../f/', up + 'b/').replace(/([\w-]+)\.woff2/g, (m, n) => out[n] ?? m),
    serif:up + 'b/' + out['serif-2'], serifItalic:up + 'b/' + out['serif-1'], inter:up + 'b/' + out.inter, main:up + 'b/' + out.main, world:up + 'b/' + out.world,
    root:code === 'en' ? 'true' : 'false', code:code.toUpperCase(),
    langs:I.LANGS.map(l => `<li><a href="${up || './'}${l.code === 'en' ? '' : l.code + '/'}" data-lang="${l.code}" lang="${l.html}" hreflang="${l.html}" aria-current="${l.code === code}"><b>${l.code.toUpperCase()}</b>${l.name}</a></li>`).join(''),
    cards:works.map(w => cardHTML(w, D, A)).join(''), nIdentity:count('identity'), nWeb:count('web'), nContent:count('content'),
    status:showingText(D, works.length), copy:text(D.str.copy), motion:text(D.str.motionOff), mailto:attr(mailto(D)), year:String(new Date().getFullYear()),
    dict:JSON.stringify(D).replace(/</g, '\\u003c')
  };
  h = h.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in fill)) throw Error('modelo: ' + m); return fill[k]; });
  return h.replace(/\n\s*/g, '\n').replace(/>\n</g, m => '> <').replace(/\n+/g, '\n').trim() + '\n';
}
for (const { code } of I.LANGS) { if (code !== 'en') mkdirSync(root(code + '/'), { recursive:true }); write(root((code === 'en' ? '' : code + '/') + 'index.html'), page(code)); }

/* ---------- 404, mapa do site, manifesto e cache ---------- */
write(root('404.html'), src('404.html').replaceAll('{{site}}', new URL(SITE).pathname));
write(root('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`.replace('http://www.w3.org/2000/svg', 'http://www.sitemaps.org/schemas/sitemap/0.9')
  + I.LANGS.map(l => `<url><loc>${url(l.code)}</loc>${I.LANGS.map(a => `<xhtml:link rel="alternate" hreflang="${a.html}" href="${url(a.code)}"/>`).join('')}</url>`).join('\n') + '\n</urlset>\n');
write(root('site.webmanifest'), JSON.stringify({ name:'Licya Oliveira', short_name:'Licya', start_url:'./', scope:'./', display:'browser', background_color:'#040d16', theme_color:'#08192a', icons:[192, 512].map(s => ({ src:`assets/icone-${s}.png`, sizes:`${s}x${s}`, type:'image/png' })) }));
const core = Object.values(out).map(f => 'b/' + f);
const sw = await esbuild.transform(src('sw.js'), { minify:true, define:{ __VERSION__:JSON.stringify(hash(core.join() + page('en'))), __CORE__:JSON.stringify(core) } });
write(root('sw.js'), sw.code);

/* ---------- limpeza: guarda a geração atual e a anterior (quem está com a página aberta não quebra) ---------- */
const log = root('b/geracoes.json'), now = Object.values(out).sort();
let gens = existsSync(log) ? JSON.parse(read(log, 'utf8')) : [];
if (JSON.stringify(gens[0]) !== JSON.stringify(now)) gens = [now, ...gens].slice(0, 2);
write(log, JSON.stringify(gens));
const keep = new Set(gens.flat());
for (const f of readdirSync(root('b/'))) if (f !== 'geracoes.json' && !keep.has(f)) rmSync(root('b/' + f));

const { gzipSync } = await import('node:zlib'), kb = d => (gzipSync(d).length / 1024).toFixed(1) + ' KB';
console.log('página', kb(page('en')), '· main', kb(read(root('b/' + out.main))), '· floresta', kb(read(root('b/' + out.world))), '· idioma', kb(read(root('b/' + out.pt))), '(comprimidos)');

if (process.argv.includes('--serve')) {
  const http = await import('node:http'), path = await import('node:path'), dir = decodeURIComponent(root('').pathname).replace(/^\/([A-Za-z]:)/, '$1');
  const TYPE = { html:'text/html; charset=utf-8', js:'text/javascript', css:'text/css', json:'application/json', webp:'image/webp', avif:'image/avif', jpg:'image/jpeg', png:'image/png', woff2:'font/woff2', webmanifest:'application/manifest+json', xml:'application/xml' };
  http.createServer((q, r) => {
    let f = path.normalize(path.join(dir, decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(path.normalize(dir))) { r.writeHead(403); return r.end(); }
    if (f.endsWith(path.sep)) f += 'index.html';
    try { const b = read(f); r.writeHead(200, { 'content-type':TYPE[path.extname(f).slice(1)] || 'application/octet-stream', 'cache-control':'no-store' }); r.end(b); } catch { r.writeHead(404, { 'content-type':TYPE.html }); r.end(read(root('404.html'))); }
  }).listen(5391, '127.0.0.1', () => console.log('http://localhost:5391'));
}
