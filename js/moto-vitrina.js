// La vitrina de cascos y el taller donde se diseñan (v4.86). Las reglas y los precios están en moto-cascos.js
import { FONDOS, DIBUJOS, ADORNOS, BASE, POR_TEXTO, LETRAS, MAX_CASCOS, vitrina, perdidos, precioDis, creaCasco, ponte, escribe, malTexto } from './moto-cascos.js';
import { saldo, aspecto } from './moto-prendas.js';
import { casco, viste } from './moto-escena.js';
import { MONEDA } from './moto-garaje.js';
import { sfx, haptic } from './audio.js';

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
// Un casco diseñado en su lienzo, con sitio para alas, cuernos y el cartel del texto
export function pintaCasco(cv, dis) {
  const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d), c = cv.getContext('2d'); if (!w || !h) return; cv.width = w; cv.height = h;
  const z = Math.min(w / 78, h / 70); viste(aspecto({ casco: 'propio', dis })); c.translate(w / 2, h * .57); c.scale(z, z); casco(c, 0, 0, 0);
}
// Las fichas de la vitrina dentro del garaje. o: { box, guarda() }
export function ponVitrina(l, g, { box, guarda }) {
  const mios = vitrina(g), idos = perdidos(g), lleva = g.puesto.casco === 'propio' ? g.puesto.cid : '';
  l.innerHTML = `<button class="v-nuevo" ${mios.length >= MAX_CASCOS ? 'disabled' : ''}><b>+</b><span>Diseña tu casco</span><small>Desde ${BASE} ${MONEDA}</small></button>`
    + mios.map(c => `<button data-id="${c.id}" class="${lleva === c.id ? 'lleva' : ''}" aria-pressed="${lleva === c.id}"><canvas></canvas><span>${c.de ? '🏆 De ' + esc(c.de) : 'Hecho por ti'}</span><small>${lleva === c.id ? 'Lo llevas' : 'Toca para ponértelo'}</small></button>`).join('')
    + idos.map(c => `<div class="v-ido" data-id="${c.id}"><canvas></canvas><span>Se lo llevó ${esc(c.fue)}</span></div>`).join('');
  l.querySelector('.v-nuevo').onclick = () => { sfx('click'); taller(box, g, guarda); };
  l.querySelectorAll('[data-id]').forEach(b => { pintaCasco(b.querySelector('canvas'), g.cascos[b.dataset.id]); if (b.tagName === 'BUTTON') b.onclick = () => { if (ponte(g, b.dataset.id)) { sfx('click'); const y = l.scrollTop; guarda(); l.scrollTop = y; } }; });
}
let ultimo = { f: 'azul', g: 'amarillo', d: 'estrella', a: '', t: '' };
// El taller: se prueba todo gratis y se paga al crearlo
export function taller(box, g, alCrear = () => {}, alSalir = () => {}) {
  const P = document.createElement('div'), D = { ...ultimo }; P.className = 'garaje v-taller';
  const cajas = (k, l) => l.map(x => `<button data-k="${k}" data-v="${x.id}"><canvas></canvas><small>${x.n}<br>${x.precio ? `${x.precio} ${MONEDA}` : 'Gratis'}</small></button>`).join('');
  const colores = k => `<div class="v-col">${FONDOS.map(x => `<button data-k="${k}" data-v="${x.id}" aria-label="${x.id}" style="--c:${x.c}"></button>`).join('')}</div>`;
  P.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>Diseña tu casco</h3><b class="g-saldo"></b></div>
  <div class="g-moto"><canvas role="img" aria-label="Tu casco"></canvas><button class="g-compra"></button></div>
  <div class="v-partes"><h4>Color</h4>${colores('f')}<h4>Segundo color</h4>${colores('g')}<h4>Dibujo</h4><div class="v-fila">${cajas('d', DIBUJOS)}</div><h4>Adorno</h4><div class="v-fila">${cajas('a', ADORNOS)}</div><h4><label for="v-texto">Tu texto · ${POR_TEXTO} ${MONEDA}</label></h4><input id="v-texto" maxlength="${LETRAS}" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Hasta ${LETRAS} letras"><p class="v-dice" role="status"></p></div>`;
  box.appendChild(P); const q = s => P.querySelector(s), cv = q('.g-moto canvas'), t = q('#v-texto'); t.value = D.t;
  const limpio = () => ({ ...D, t: D.t.trim() });
  function pon(todo = true) {
    const n = precioDis(limpio()), s = saldo(g), falta = n - s, malo = malTexto(D.t), lleno = vitrina(g).length >= MAX_CASCOS, b = q('.g-compra'); ultimo = { ...D };
    q('.g-saldo').innerHTML = `${s} ${MONEDA}`; b.disabled = falta > 0 || malo || lleno; b.innerHTML = lleno ? 'La vitrina está llena' : malo ? 'Cambia el texto' : falta > 0 ? `Te faltan ${falta} ${MONEDA}` : `Crear por ${n} ${MONEDA}`;
    q('.v-dice').textContent = malo ? 'Ese texto no vale. Prueba con otro.' : ''; pintaCasco(cv, limpio());
    P.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', D[x.dataset.k] === x.dataset.v));
    if (todo) P.querySelectorAll('.v-fila [data-k]').forEach(x => pintaCasco(x.querySelector('canvas'), { ...D, d: '', a: '', t: '', [x.dataset.k]: x.dataset.v }));
  }
  P.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { sfx('click'); D[b.dataset.k] = b.dataset.v; pon(b.dataset.k === 'f' || b.dataset.k === 'g'); });
  t.oninput = () => { const v = escribe(t.value); if (t.value !== v) t.value = v; D.t = v; pon(false); };
  for (const e of ['keydown', 'keyup']) t.addEventListener(e, x => x.stopPropagation()); // las teclas son para escribir, no para la moto
  const cierra = () => { P.remove(); removeEventListener('resize', pon); alSalir(); }; addEventListener('resize', pon);
  q('.g-sale').onclick = () => { sfx('click'); cierra(); };
  q('.g-compra').onclick = () => { const id = creaCasco(g, limpio(), saldo(g)); if (!id) return; sfx('win'); haptic(50); ultimo = { ...D, t: '' }; alCrear(id); cierra(); };
  P.onclick = e => e.stopPropagation(); pon();
}
