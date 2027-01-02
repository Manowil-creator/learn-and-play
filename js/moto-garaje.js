// La pantalla del garaje de la moto (v4.40): se prueba tocando y se compra con las monedas de las carreras.
import * as MOTO from './moto-prendas.js';
import { drawBike, drawRiderOn, casco, viste } from './moto-escena.js';
import { ponVitrina } from './moto-vitrina.js';
import { sfx, haptic } from './audio.js';

const FICHAS = [['mejora', 'Mejoras'], ['modelo', 'Motos'], ['rueda', 'Ruedas'], ['color', 'Colores'], ['casco', 'Cascos'], ['mios', 'Vitrina'], ['dorsal', 'Dorsal']];
export const MONEDA = '<svg class="moneda" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#ffc21a" stroke="#1d1440" stroke-width="3"/><path d="M16 7l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L16 20.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="#fff3b0"/></svg>';

// Pinta la moto con su piloto (o solo el casco) en un lienzo
export function pinta(cv, piel, solo = '', giro = 0) {
  const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d), c = cv.getContext('2d'); if (!w || !h) return;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); viste(piel);
  if (solo) { const z = Math.min(w / 66, h / 63); c.translate(w / 2, h * .62); c.scale(z, z); casco(c, 0, 0, 0); }
  else { const z = Math.min(w / 190, h / 172); c.translate(w * .52, h * .95); c.scale(z, z); drawBike(c, giro, 0); drawRiderOn(c, { de: .15 }); }
}

const T = '#1d1440', dib = (c) => `<svg viewBox="0 0 48 48" aria-hidden="true" stroke="${T}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${c}</svg>`;
const ICONOS = {
  motor: dib('<path d="M10 18h22v20H10z" fill="#ff5d6c"/><path d="M14 10h14v8H14z" fill="#cfd6e4"/><path d="M10 24h22M10 30h22" fill="none"/><path d="M32 24h8v10h-8M4 28h6" fill="#cfd6e4"/>'),
  turbo: dib('<path d="M28 4L10 27h12l-3 17 19-25H26z" fill="#ffd23f"/>'),
  ruedas: dib('<circle cx="24" cy="24" r="18" fill="#4a4560" stroke-dasharray="6 3.4" stroke-width="6"/><circle cx="24" cy="24" r="9" fill="#dfe5ec"/><circle cx="24" cy="24" r="2" fill="#1d1440"/>'),
  muelles: dib('<path d="M12 6h24M12 42h24" stroke-width="6"/><path d="M14 11l20 6-20 6 20 6-20 6 20 2" fill="none" stroke-width="8"/><path d="M14 11l20 6-20 6 20 6-20 6 20 2" fill="none" stroke="#4ee06b" stroke-width="3.5"/>'),
  iman: dib('<path d="M8 8h11v17a5 5 0 0 0 10 0V8h11v17a16 16 0 0 1-32 0z" fill="#e63946"/><path d="M8 8h11v8H8zM29 8h11v8H29z" fill="#fff"/>'),
};
// g: lo guardado; alCambiar: guarda; alSalir: vuelve al juego. K: qué se vende y cómo se dibuja (los coches traen lo suyo, js/coches-juego.js)
const DE_MOTO = { ...MOTO, aspecto: (p, g) => MOTO.aspecto({ ...p, mej: MOTO.mejoras(g) }), vitrina: ponVitrina, fichas: FICHAS, pinta, solo: k => k === 'casco' ? 'casco' : '', ellas: ['modelo'], que: 'Tu moto', paso: .1 };
export function garaje(box, g, alCambiar, alSalir, K = DE_MOTO) {
  const { TIENDAS, aspecto, saldo, esSuya, compra, pon, pinta } = K;
  const P = document.createElement('div'); P.className = 'garaje'; let ficha = K.fichas[0][0], prueba = { ...g.puesto };
  P.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>Garaje</h3><b class="g-saldo"></b></div>
  <div class="g-moto"><canvas role="img" aria-label="${K.que}"></canvas><p class="g-que" hidden></p><button class="g-compra"></button></div>
  <div class="g-lado"><div class="g-fichas" role="tablist" style="--n:${K.fichas.length}">${K.fichas.map(([k, n]) => `<button role="tab" data-f="${k}">${n}</button>`).join('')}</div><div class="g-cosas"></div></div>`;
  box.appendChild(P); const q = s => P.querySelector(s), cv = q('.g-moto canvas'); let giro = 0, vivo = true;
  const cambia = () => { alCambiar(); todo(); };
  function boton() {
    const b = q('.g-compra'), t = ficha, x = TIENDAS[t]?.find(i => i.id === prueba[t]), que = q('.g-que'); que.hidden = !x?.que; que.textContent = x?.que || ''; b.hidden = !x || esSuya(g, t, x.id); if (b.hidden) return;
    if (x.de) { b.disabled = true; b.textContent = `Gana ${x.de} para llevarlo`; return; } // premio de un jefe
    const falta = x.precio - saldo(g); b.disabled = falta > 0; b.innerHTML = falta > 0 ? `Te faltan ${falta} ${MONEDA}` : `Comprar por ${x.precio} ${MONEDA}`;
    b.onclick = () => { if (!compra(g, t, x.id)) return; sfx('win'); haptic(40); cambia(); };
  }
  function cosas() {
    const l = q('.g-cosas'); l.classList.toggle('g-num', ficha === 'dorsal'); l.classList.toggle('g-mej', ficha === 'mejora');
    l.classList.toggle('g-vit', ficha === 'mios'); if (ficha === 'mios') { K.vitrina(l, g, { box, guarda: () => { prueba = { ...g.puesto }; cambia(); } }); return; }
    if (ficha === 'mejora') { // cada una sube de uno en uno hasta el tercer nivel
      l.innerHTML = K.MEJORAS.map(m => { const v = K.nivelMejora(g, m.id), c = K.cuestaMejora(g, m.id), falta = c - saldo(g);
        return `<div>${ICONOS[m.id]}<p><b>${m.n}</b><small>${m.que}</small></p><i role="img" aria-label="Nivel ${v} de 3">${[1, 2, 3].map(k => `<u class="${k <= v ? 'si' : ''}"></u>`).join('')}</i><button data-id="${m.id}" ${!c || falta > 0 ? 'disabled' : ''}>${!c ? '¡Al máximo!' : falta > 0 ? `Faltan ${falta} ${MONEDA}` : `${v ? 'Mejorar' : 'Poner'} · ${c} ${MONEDA}`}</button></div>`; }).join('');
      l.querySelectorAll('button').forEach(b => b.onclick = () => { if (!K.compraMejora(g, b.dataset.id)) return; sfx('win'); haptic(40); const y = l.scrollTop; cambia(); l.scrollTop = y; });
      return;
    }
    if (ficha === 'dorsal') { // el número es gratis: dos cifras con más y menos
      const n = +g.puesto.dorsal; l.innerHTML = `<p>Elige tu número</p>${[[10, n / 10 | 0], [1, n % 10]].map(([k, c]) => `<div><button data-k="${k}" aria-label="Más">+</button><b>${c}</b><button data-k="${-k}" aria-label="Menos">−</button></div>`).join('')}`;
      l.querySelectorAll('button').forEach(b => b.onclick = () => { const k = +b.dataset.k, u = Math.abs(k), c = Math.floor(n / u) % 10, m = n + ((c + Math.sign(k) + 10) % 10 - c) * u; prueba.dorsal = g.puesto.dorsal = String(m); sfx('click'); cambia(); });
      return;
    }
    l.innerHTML = TIENDAS[ficha].map(x => { const suya = esSuya(g, ficha, x.id), lleva = g.puesto[ficha] === x.id;
      return `<button data-id="${x.id}" class="${lleva ? 'lleva' : ''}" aria-pressed="${prueba[ficha] === x.id}"><canvas></canvas><span>${x.n}</span><small>${lleva ? 'La llevas' : suya ? 'Es tuya' : x.de ? 'Gánale' : x.precio + ' ' + MONEDA}</small></button>`; }).join('').replaceAll(/La llevas|Es tuya/g, m => K.ellas.includes(ficha) ? m : m === 'La llevas' ? 'Lo llevas' : 'Es tuyo');
    l.querySelectorAll('button').forEach(b => { const id = b.dataset.id; pinta(b.querySelector('canvas'), aspecto({ ...prueba, [ficha]: id }, g), K.solo(ficha));
      b.onclick = () => { sfx('click'); prueba[ficha] = id; if (pon(g, ficha, id)) alCambiar(); const y = l.scrollTop, x = l.scrollLeft; todo(); l.scrollTop = y; l.scrollLeft = x; }; });
  }
  function todo() { q('.g-saldo').innerHTML = `${saldo(g)} ${MONEDA}`; P.querySelectorAll('[role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.f === ficha)); cosas(); boton(); }
  P.querySelectorAll('[role=tab]').forEach(b => b.onclick = () => { sfx('click'); ficha = b.dataset.f; prueba = { ...g.puesto }; todo(); }); // lo probado sin comprar no se queda
  q('.g-sale').onclick = () => { sfx('click'); vivo = false; P.remove(); alSalir(); };
  const gira = () => { if (!vivo || !P.isConnected) return; giro += K.paso; pinta(cv, aspecto(prueba, g), '', giro); requestAnimationFrame(gira); };
  P.onclick = e => e.stopPropagation(); todo(); gira();
}
