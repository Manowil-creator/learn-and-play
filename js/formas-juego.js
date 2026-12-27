// Pantallas de las formas de responder con varias filas (v4.19): clasificar y unir. La lógica está en js/formas.js
import { shuffle } from './temario/util.js';

export const TITULO = { clasificar: 'Toca dónde va cada una.', unir: 'Une cada una con su pareja.' };
const limpio = s => String(s).replace(/_{3,}/g, '_____');

export function grupoHtml(tipo, g) {
  if (tipo === 'clasificar') return `<div class="clasifica">${g.filas.map((f, i) => `<div class="cl-fila" data-f="${i}" role="group" aria-label="${limpio(f.t).replace(/"/g, '&quot;')}"><b>${limpio(f.t)}</b><span class="cl-cajas">${g.cajas.map((c, k) => `<button data-c="${k}" aria-pressed="false">${c}</button>`).join('')}</span></div>`).join('')}<button id="ok" disabled>Comprobar</button></div>`;
  const b = shuffle(g.pares.map((_, i) => i));
  return `<div class="une"><div>${g.pares.map((p, i) => `<button class="un" data-a="${i}" aria-pressed="false">${limpio(p.a)}</button>`).join('')}</div><div>${b.map(i => `<button class="un" data-b="${i}" aria-pressed="false">${p1(g, i)}</button>`).join('')}</div></div>`;
}
const p1 = (g, i) => g.pares[i].b;

// falla(): primer fallo, se da la pista. acaba(bien): respondida
export function grupoActivo(el, tipo, g, { falla, acaba, yaFallo }) {
  if (tipo === 'clasificar') {
    const filas = [...el.querySelectorAll('.cl-fila')], ok = el.querySelector('#ok'), puesto = g.filas.map(() => -1);
    const marca = i => filas[i].querySelectorAll('button').forEach(b => { const si = +b.dataset.c === puesto[i]; b.classList.toggle('on', si); b.setAttribute('aria-pressed', si); });
    filas.forEach((f, i) => f.querySelectorAll('button').forEach(b => { b.onclick = () => { puesto[i] = +b.dataset.c; marca(i); ok.disabled = puesto.includes(-1); }; }));
    const cierra = i => filas[i].querySelectorAll('button').forEach(b => { b.disabled = true; });
    ok.onclick = () => {
      const bien = g.filas.map((f, i) => g.cajas[puesto[i]] === f.c);
      if (bien.every(Boolean) || yaFallo()) {
        bien.forEach((si, i) => { filas[i].classList.add(si ? 'ok' : 'bad'); if (!si) { puesto[i] = g.cajas.indexOf(g.filas[i].c); marca(i); } cierra(i); });
        ok.disabled = true; ok.hidden = true; return acaba(bien.every(Boolean));
      }
      bien.forEach((si, i) => { if (si) { filas[i].classList.add('ok'); cierra(i); } else { puesto[i] = -1; marca(i); } });
      ok.disabled = true; falla(bien.filter(x => !x).length);
    };
    return;
  }
  let a = null, b = null, hechas = 0, fallos = 0;
  const todos = [...el.querySelectorAll('.un')], suelta = () => { todos.forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', false); }); a = b = null; };
  todos.forEach(x => { x.onclick = () => {
    const esA = x.dataset.a !== undefined, i = +(esA ? x.dataset.a : x.dataset.b);
    if ((esA ? a : b) === x) return suelta();
    const otra = esA ? a : b; if (otra) { otra.classList.remove('on'); otra.setAttribute('aria-pressed', false); }
    x.classList.add('on'); x.setAttribute('aria-pressed', true); if (esA) a = x; else b = x;
    if (!a || !b) return;
    const [pa, pb] = [a, b]; suelta();
    if (pa.dataset.a === pb.dataset.b) {
      hechas++; [pa, pb].forEach(y => { y.disabled = true; y.classList.remove('mal'); y.classList.add('ok'); y.dataset.n = hechas; });
      if (hechas === g.pares.length) acaba(fallos < 3);
      return;
    }
    fallos++; [pa, pb].forEach(y => { y.classList.remove('mal'); void y.offsetWidth; y.classList.add('mal'); });
    if (fallos === 1 && !yaFallo()) falla(1);
  }; });
}
