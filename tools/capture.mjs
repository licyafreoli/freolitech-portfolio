/* Fotografa a própria cena para gerar: cena (primeiro quadro, que aparece enquanto o 3D monta),
   compartilhar.jpg (WhatsApp, LinkedIn…) e os ícones.

     npm run build  →  npm run dev (deixe aberto)  →  node tools/capture.mjs  →  python tools/posters.py

   Rode de novo só se a abertura da floresta mudar. Usa o Microsoft Edge instalado. */
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
const URL_ = process.argv[2] || 'http://localhost:5391/', OUT = process.argv[3] || 'tools/out/';
const EDGE = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
mkdirSync(OUT, { recursive:true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function shoot(file, w, h, { mobile = false, frozen = false, css = '', wait = 500, page = URL_ } = {}){
  const port = 9900 + Math.floor(Math.random() * 90), prof = mkdtempSync(tmpdir() + '/licya-');
  const proc = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, '--use-angle=d3d11', '--enable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${prof}`, 'about:blank'], { stdio:'ignore' });
  let t; for (let i = 0; i < 60 && !t; i++) { await sleep(150); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); } catch {} }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r));
  let id = 0; const pend = new Map(); ws.addEventListener('message', e => { const m = JSON.parse(e.data); pend.get(m.id)?.(m.result); });
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width:w, height:h, deviceScaleFactor:1, mobile });
  if (mobile) await send('Emulation.setTouchEmulationEnabled', { enabled:true, maxTouchPoints:5 });
  // relógio parado: a cena fica no instante zero, exatamente o quadro em que o 3D assume
  if (frozen) await send('Page.addScriptToEvaluateOnNewDocument', { source:'{const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>r(()=>f(1000))}' });
  await send('Page.navigate', { url:page });
  const ev = async x => (await send('Runtime.evaluate', { expression:x, returnByValue:true, awaitPromise:true })).result?.value;
  if (page === URL_) for (let i = 0; i < 150 && !(await ev("document.documentElement.classList.contains('world-ready')")); i++) await sleep(200);
  await ev(`document.head.insertAdjacentHTML('beforeend', ${JSON.stringify('<style>' + css + '</style>')})`);
  await sleep(wait);
  writeFileSync(OUT + file, Buffer.from((await send('Page.captureScreenshot', { format:'png' })).data, 'base64'));
  await send('Browser.close').catch(() => {}); proc.kill(); await sleep(200); try { rmSync(prof, { recursive:true, force:true }); } catch {}
  console.log(file);
}
const bare = '.world canvas{opacity:1!important;transition:none!important}.world-poster,.world-veil,.grain,.life,.topbar,.rail,main,.lantern{display:none!important}';
const share = '.hero{background:linear-gradient(100deg,rgba(3,12,20,.72),transparent 72%)}.topbar nav,.hero-actions,.scroll-cue,.rail,.life,.grain,.brand{display:none!important}.hero{padding:74px 72px 64px!important;min-height:630px!important}.name{font-size:156px!important}.eyebrow{font-size:18px!important}.hero-lead{font-size:27px!important;max-width:820px!important}';
const icon = `data:text/html,${encodeURIComponent('<body style="margin:0;background:#0b2430"><svg viewBox="0 0 64 64" width="512" height="512"><defs><radialGradient id="g" cx=".7" cy=".22" r=".9"><stop offset="0" stop-color="#2d6b78"/><stop offset="1" stop-color="#071823"/></radialGradient></defs><rect width="64" height="64" fill="url(#g)"/><g fill="none" stroke="#7ff5e6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 48C17 27 29 16 48 15c0 19-12 32-31 33Z" stroke-width="3"/><path d="M17 48 36 27" stroke-width="2.6"/></g></svg>')}`;
await Promise.all([
  shoot('cena.png', 2000, 834, { frozen:true, css:bare }),
  shoot('cena-m.png', 720, 911, { frozen:true, mobile:true, css:bare }),
  shoot('compartilhar.png', 1200, 630, { css:share, wait:5200 }),
  shoot('icone.png', 512, 512, { page:icon })
]);
process.exit(0);
