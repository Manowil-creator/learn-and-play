// La pantalla del garaje de la moto (v4.40): se prueba tocando y se compra con las monedas de las carreras.
import * as MOTO from './moto-prendas.js';
import { drawBike, drawRiderOn, casco, viste } from './moto-escena.js';
import { sfx, haptic } from './audio.js';

const FICHAS = [['modelo', 'Motos'], ['color', 'Colores'], ['casco', 'Cascos'], ['dorsal', 'Dorsal']];
export const MONEDA = '<svg class="moneda" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#ffc21a" stroke="#1d1440" stroke-width="3"/><path d="M16 7l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L16 20.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="#fff3b0"/></svg>';

// Pinta la moto con su piloto (o solo el casco) en un lienzo
export function pinta(cv, piel, solo = '', giro = 0) {
  const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d), c = cv.getContext('2d'); if (!w || !h) return;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); viste(piel);
  if (solo) { const z = Math.min(w / 66, h / 63); c.translate(w / 2, h * .62); c.scale(z, z); casco(c, 0, 0, 0); }
  else { const z = Math.min(w / 190, h / 172); c.translate(w * .52, h * .95); c.scale(z, z); drawBike(c, giro, 0); drawRiderOn(c, { de: .15 }); }
}

// g: lo guardado; alCambiar: guarda; alSalir: vuelve al juego. K: qué se vende y cómo se dibuja (los coches traen lo suyo, js/coches-juego.js)
const DE_MOTO = { ...MOTO, fichas: FICHAS, pinta, solo: k => k === 'casco' ? 'casco' : '', ellas: ['modelo'], que: 'Tu moto', paso: .1 };
export function garaje(box, g, alCambiar, alSalir, K = DE_MOTO) {
  const { TIENDAS, aspecto, saldo, esSuya, compra, pon, pinta } = K;
  const P = document.createElement('div'); P.className = 'garaje'; let ficha = 'modelo', prueba = { ...g.puesto };
  P.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>Garaje</h3><b class="g-saldo"></b></div>
  <div class="g-moto"><canvas role="img" aria-label="${K.que}"></canvas><button class="g-compra"></button></div>
  <div class="g-lado"><div class="g-fichas" role="tablist">${K.fichas.map(([k, n]) => `<button role="tab" data-f="${k}">${n}</button>`).join('')}</div><div class="g-cosas"></div></div>`;
  box.appendChild(P); const q = s => P.querySelector(s), cv = q('.g-moto canvas'); let giro = 0, vivo = true;
  const cambia = () => { alCambiar(); todo(); };
  function boton() {
    const b = q('.g-compra'), t = ficha, x = TIENDAS[t]?.find(i => i.id === prueba[t]); b.hidden = !x || esSuya(g, t, x.id); if (b.hidden) return;
    const falta = x.precio - saldo(g); b.disabled = falta > 0; b.innerHTML = falta > 0 ? `Te faltan ${falta} ${MONEDA}` : `Comprar por ${x.precio} ${MONEDA}`;
    b.onclick = () => { if (!compra(g, t, x.id)) return; sfx('win'); haptic(40); cambia(); };
  }
  function cosas() {
    const l = q('.g-cosas'); l.classList.toggle('g-num', ficha === 'dorsal');
    if (ficha === 'dorsal') { // el número es gratis: dos cifras con más y menos
      const n = +g.puesto.dorsal; l.innerHTML = `<p>Elige tu número</p>${[[10, n / 10 | 0], [1, n % 10]].map(([k, c]) => `<div><button data-k="${k}" aria-label="Más">+</button><b>${c}</b><button data-k="${-k}" aria-label="Menos">−</button></div>`).join('')}`;
      l.querySelectorAll('button').forEach(b => b.onclick = () => { const k = +b.dataset.k, u = Math.abs(k), c = Math.floor(n / u) % 10, m = n + ((c + Math.sign(k) + 10) % 10 - c) * u; prueba.dorsal = g.puesto.dorsal = String(m); sfx('click'); cambia(); });
      return;
    }
    l.innerHTML = TIENDAS[ficha].map(x => { const suya = esSuya(g, ficha, x.id), lleva = g.puesto[ficha] === x.id;
      return `<button data-id="${x.id}" class="${lleva ? 'lleva' : ''}" aria-pressed="${prueba[ficha] === x.id}"><canvas></canvas><span>${x.n}</span><small>${lleva ? 'La llevas' : suya ? 'Es tuya' : x.precio + ' ' + MONEDA}</small></button>`; }).join('').replaceAll(/La llevas|Es tuya/g, m => K.ellas.includes(ficha) ? m : m === 'La llevas' ? 'Lo llevas' : 'Es tuyo');
    l.querySelectorAll('button').forEach(b => { const id = b.dataset.id; pinta(b.querySelector('canvas'), aspecto({ ...prueba, [ficha]: id }), K.solo(ficha));
      b.onclick = () => { sfx('click'); prueba[ficha] = id; if (pon(g, ficha, id)) alCambiar(); const y = l.scrollTop, x = l.scrollLeft; todo(); l.scrollTop = y; l.scrollLeft = x; }; });
  }
  function todo() { q('.g-saldo').innerHTML = `${saldo(g)} ${MONEDA}`; P.querySelectorAll('[role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.f === ficha)); cosas(); boton(); }
  P.querySelectorAll('[role=tab]').forEach(b => b.onclick = () => { sfx('click'); ficha = b.dataset.f; prueba = { ...g.puesto }; todo(); }); // lo probado sin comprar no se queda
  q('.g-sale').onclick = () => { sfx('click'); vivo = false; P.remove(); alSalir(); };
  const gira = () => { if (!vivo || !P.isConnected) return; giro += K.paso; pinta(cv, aspecto(prueba), '', giro); requestAnimationFrame(gira); };
  P.onclick = e => e.stopPropagation(); todo(); gira();
}
