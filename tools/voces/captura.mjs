// Juega sola por la app con la voz en «Todo» y apunta lo que se dice y no está en textos.json. Lo añade a extra.json.
// node tools/voces/captura.mjs textos.json [segundos]   (hace falta playwright y servir la app en http://localhost:8123)
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const { partir, frases, habla } = await import(new URL('../../js/habla.js', import.meta.url));
const T = JSON.parse(readFileSync(process.argv[2])), seg = +process.argv[3] || 40, URL_ = process.env.APP || 'http://localhost:8123/';
const hay = (v, n) => !!(T[v] && T[v][n]), falta = {}; let dichas = 0, sin = 0;
const apunta = ({ partes, voz }) => { for (const [t, l, otra] of partes) { const v = otra || (l === 'es-ES' ? voz : 'emma'); for (const x of l === 'es-ES' ? frases(habla(t)) : [t]) for (const f of partir(x, l !== 'es-ES')) { dichas++; if (!hay(v, f.entera) && !f.piezas.every(p => hay(v, p.n))) { sin++; (falta[v] = falta[v] || new Set()).add(x); } } } };
const b = await chromium.launch({ args: ['--no-sandbox'] });
const DESTINOS = ['mirar', 'mirar', 'programar', 'dinero', 'enigmas', 'internet', 'inventos', 'leccion', 'mision'];
async function juega(curso, destino) {
  const c = await b.newContext({ viewport: { width: 420, height: 900 }, serviceWorkers: 'block' }), p = await c.newPage();
  p.on('pageerror', e => console.log('ERROR', destino, curso, e.message));
  await p.exposeFunction('apunta', apunta);
  await p.addInitScript(curso => { localStorage.setItem('learn-and-play-curso', curso); localStorage.setItem('lp-voz', '3'); localStorage.setItem('lp-modo', '1'); addEventListener('lp-voz', e => window.apunta(e.detail)); }, String(curso));
  await p.goto(URL_); await p.waitForTimeout(1500);
  await p.evaluate(async ({ destino, seg }) => {
    const ver = e => e.offsetParent && !e.disabled, todos = s => [...document.querySelectorAll(s)].filter(ver), duerme = ms => new Promise(r => setTimeout(r, ms)), azar = l => l[Math.floor(Math.random() * l.length)], fin = Date.now() + seg * 1000;
    const oye = async () => { for (const o of todos('.oir')) { o.click(); await duerme(4); } };
    if (document.querySelector('.quien')) { const x = todos('button').pop(); x && x.click(); await duerme(500); }
    if (destino === 'mirar') { while (Date.now() < fin) { for (const n of ['home', 'learn', 'games', 'yo']) { const x = document.querySelector(`[data-nav=${n}]`); if (!x) return; x.click(); await duerme(150); document.querySelectorAll('details').forEach(d => { d.open = true; }); await oye(); for (let i = 0; i < 6; i++) { const y = azar(todos('.pestanas button,.materia,.paso-b,[role=tab]')); if (y) { y.click(); await duerme(150); document.querySelectorAll('details').forEach(d => { d.open = true; }); await oye(); } if (!document.querySelector('.bottom-nav')) return; } } } return; }
    const abre = async () => {
      if (destino === 'mision' || destino === 'leccion') { document.querySelector('[data-nav=learn]')?.click(); await duerme(150); azar(todos('.lugar'))?.click(); await duerme(150); (azar(todos('.play-big')) || azar(todos('.paso-b')))?.click(); }
      else { document.querySelector('[data-nav=games]')?.click(); await duerme(200); todos('.juego,button').find(x => x.outerHTML.includes(destino) || x.textContent.includes({ programar: 'Tuerca', dinero: 'Mi tienda', enigmas: 'mansión', internet: 'Escudo', inventos: 'inventos' }[destino] || '#'))?.click(); }
      await duerme(250);
    };
    await abre();
    while (Date.now() < fin) {
      if (document.querySelector('.bottom-nav')) { await abre(); continue; }
      document.querySelectorAll('details').forEach(d => { d.open = true; });
      if (Math.random() < .1) await oye();
      const l = todos('button,[data-c],[data-i]').filter(x => !/✕|^◀$|Volver a|Salir/.test(x.textContent + (x.getAttribute('aria-label') || '')) || Math.random() < .04);
      const next = todos('#next,.seguir,#ti-sig,#en-sig,#iv-sig,#in-sig,.rb-ya'), x = next.length && Math.random() < .4 ? azar(next) : azar(l);
      if (x) try { x.click(); } catch {} else await abre();
      await duerme(60);
    }
  }, { destino, seg }).catch(e => console.log('corte', destino, e.message.slice(0, 80)));
  await c.close();
}
const tareas = [1, 2, 3, 5].flatMap(c => DESTINOS.map(d => [c, d]));
await Promise.all([...Array(9)].map(async () => { while (tareas.length) await juega(...tareas.shift()); }));
await b.close();
const f = new URL('extra.json', import.meta.url); let ya = {}; try { ya = JSON.parse(readFileSync(f)); } catch {}
for (const v in falta) ya[v] = [...new Set([...(ya[v] || []), ...falta[v]])].sort();
writeFileSync(f, JSON.stringify(ya, null, 1) + '\n');
console.log({ dichas, sin }, Object.fromEntries(Object.entries(falta).map(([v, s]) => [v, s.size])));
