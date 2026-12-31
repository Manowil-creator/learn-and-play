// El constructor de pistas de la moto (v4.72): la lista de las que ha hecho el niño y el taller donde se montan con dibujos.
// Arriba se ve el salto elegido de verdad, con una moto que lo prueba sin parar. Las reglas están en moto-pistas.js.
import * as P from './moto-pistas.js';
import { cabe, newMoto, stepMoto, tramo, groundH, metaX } from './moto.js';
import { mandos } from './moto-rivales.js';
import { makeScene, pintaPieza } from './moto-escena.js';
import { AMBIENTE } from './moto-mapa.js';
import { sfx, haptic } from './audio.js';

const FICHAS = [['Rampa', P.N_RAMPA], ['Obstáculo', P.N_OBST], ['Camino', P.N_ZONA]];
const tiempo = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const lienzo = cv => { const d = Math.min(2, devicePixelRatio || 1), w = cv.width = Math.round(cv.clientWidth * d), h = cv.height = Math.round(cv.clientHeight * d); return [cv.getContext('2d'), w, h]; };
const PAPELERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// g: lo guardado de la moto; hace: { guarda, sale, corre(id), dos(id) }; piel: la moto que lleva. id: abre esa pista directamente
export function constructor(box, g, piel, hace) {
  const C = document.createElement('div'); C.className = 'garaje obra'; box.appendChild(C); C.onclick = e => e.stopPropagation();
  const q = s => C.querySelector(s), todos = (s, f) => C.querySelectorAll(s).forEach(f), escena = makeScene(), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let id = '', sel = 0, ficha = 0, pista = null, bot = null, ultimo = 0;
  const cierra = () => { removeEventListener('resize', pinta); C.remove(); }, sale = f => () => { sfx('click'); cierra(); f(); };

  // ── La lista
  function verLista() {
    id = ''; pista = null; const L = P.lista(g.pistas); C.classList.add('o-lista');
    C.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>Mis pistas</h3>${P.puedeNueva(g.pistas) ? '<button class="o-nueva">+ Nueva pista</button>' : `<b class="g-saldo">${L.length} de ${P.MAX_PISTAS}</b>`}</div><div class="o-pistas">${L.map(k => { const p = g.pistas[k];
      return `<section data-id="${k}"><canvas role="img" aria-label="${P.N_MUNDO[p.m]}, ${p.t.length} saltos"></canvas><b>${P.nombre(p)}</b><small>${p.t.length} saltos${p.r ? ` · Récord ${tiempo(p.r)}` : ''}</small><div><button class="o-corre">▶ Correr</button><button class="o-dos">2 jugadores</button><button class="o-cambia">Cambiar</button><button class="o-borra" aria-label="Borrar ${P.nombre(p)}">${PAPELERA}</button></div></section>`; }).join('')}</div>`;
    q('.g-sale').onclick = sale(hace.sale); if (q('.o-nueva')) q('.o-nueva').onclick = crea;
    todos('section', s => { const k = s.dataset.id, b = c => s.querySelector(c);
      b('.o-corre').onclick = sale(() => hace.corre(k)); b('.o-dos').onclick = sale(() => hace.dos(k)); b('.o-cambia').onclick = () => { sfx('click'); abre(k); };
      b('.o-borra').onclick = () => { sfx('click'); const d = s.querySelector('div'); d.innerHTML = '<span>¿La borras?</span><button class="o-si">Sí, borrar</button><button class="o-no">No</button>'; d.querySelector('.o-no').onclick = verLista; d.querySelector('.o-si').onclick = () => { delete g.pistas[k]; hace.guarda(); verLista(); }; }; });
    pinta();
  }
  // La silueta de la pista entera, con el color de su mundo
  function silueta(cv, k) {
    const [c, w, h] = lienzo(cv), p = g.pistas[k], [campo, orilla] = AMBIENTE[p.m]; if (!w) return; newMoto(P.paraCorrer(p, k)); const L = metaX() + 200, pts = [];
    c.fillStyle = campo; c.fillRect(0, 0, w, h); c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 2) { const y = h * .72 - groundH(x / w * L) * h * .0014; pts.push([x, y]); c.lineTo(x, y); } c.lineTo(w, h); c.closePath(); c.fillStyle = orilla; c.fill();
    c.beginPath(); pts.forEach(p => c.lineTo(...p)); c.lineWidth = h * .045; c.lineJoin = 'round'; c.strokeStyle = '#1d1440'; c.stroke();
  }

  // ── El taller
  function crea() { sfx('win'); const k = P.nueva(g.pistas); hace.guarda(); abre(k); }
  function abre(k) {
    id = k; sel = 0; ficha = 0; C.classList.remove('o-lista');
    C.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><button class="o-nombre"></button><button class="o-ya">▶ Correr</button></div>
    <div class="g-moto"><canvas role="img" aria-label="El salto elegido"></canvas><div class="o-tira" role="group" aria-label="Saltos de la pista"></div><div class="o-hace"><button data-h="-1" aria-label="Mover antes">◀</button><span>Mover</span><button data-h="1" aria-label="Mover después">▶</button><button data-h="0" aria-label="Quitar el salto">${PAPELERA}<span> Quitar</span></button></div></div>
    <div class="g-lado"><div class="o-mundos" role="group" aria-label="Mundo">${P.N_MUNDO.map((n, i) => `<button data-m="${i}">${n}</button>`).join('')}</div><div class="g-fichas" role="tablist">${FICHAS.map(([n], i) => `<button role="tab" data-f="${i}">${n}</button>`).join('')}</div><div class="g-cosas"></div></div>`;
    q('.g-sale').onclick = () => { sfx('click'); verLista(); }; q('.o-ya').onclick = sale(() => hace.corre(id));
    q('.o-nombre').onclick = () => { sfx('click'); P.otroNombre(g.pistas, id); hace.guarda(); rotulos(); };
    todos('[data-m]', b => b.onclick = () => { sfx('click'); P.ponMundo(p(), +b.dataset.m); cambia(); });
    todos('[data-f]', b => b.onclick = () => { sfx('click'); ficha = +b.dataset.f; coloca(); piezas(); });
    todos('[data-h]', b => b.onclick = () => { sfx('click'); const h = +b.dataset.h; sel = h ? P.mueve(p(), sel, h) : P.quita(p(), sel); cambia(); piezas(); });
    cambia(); piezas(); ultimo = performance.now(); prueba(ultimo);
  }
  const p = () => g.pistas[id];
  function rotulos() {
    q('.o-nombre').innerHTML = `${P.nombre(p())} <span aria-hidden="true">↻</span>`; q('.o-nombre').setAttribute('aria-label', P.nombre(p()) + '. Tocar para cambiar el nombre');
    todos('[data-m]', b => b.setAttribute('aria-pressed', +b.dataset.m === p().m));
    q('[data-h="-1"]').disabled = !sel; q('[data-h="1"]').disabled = sel === p().t.length - 1; q('[data-h="0"]').disabled = p().t.length <= P.MIN_SALTOS;
  }
  // Tras cada cambio: guarda, vuelve a montar la pista y prueba el salto elegido
  function cambia() { hace.guarda(); pista = P.paraCorrer(p(), id); coloca(); rotulos(); tira(); }
  function tira() {
    const T = q('.o-tira'), x = T.scrollLeft; T.innerHTML = p().t.map((s, i) => `<button data-i="${i}" aria-pressed="${i === sel}" aria-label="Salto ${i + 1}: ${P.N_RAMPA[s[0]]} y ${P.N_OBST[s[1]]}"><canvas></canvas><i>${i + 1}</i></button>`).join('') + (p().t.length < P.MAX_SALTOS ? '<button class="o-mas" aria-label="Añadir un salto">+</button>' : '');
    todos('.o-tira [data-i]', b => { const i = +b.dataset.i, [c, w, h] = lienzo(b.firstChild), s = p().t[i]; if (w) pintaPieza(c, w, h, 3, s[0], s[1]); b.onclick = () => { sfx('click'); sel = i; coloca(); rotulos(); tira(); piezas(); }; });
    if (q('.o-mas')) q('.o-mas').onclick = () => { sfx('pop'); haptic(15); sel = P.anade(p(), sel); cambia(); piezas(); };
    T.scrollLeft = x; const b = T.children[sel]; if (b.offsetLeft < T.scrollLeft) T.scrollLeft = b.offsetLeft - 8; else if (b.offsetLeft + b.offsetWidth > T.scrollLeft + T.clientWidth) T.scrollLeft = b.offsetLeft + b.offsetWidth - T.clientWidth + 8;
  }
  function piezas() {
    const s = p().t[sel], G = q('.g-cosas'), y = G.dataset.f === String(ficha) ? G.scrollTop : 0; G.dataset.f = ficha; todos('[data-f][role=tab]', b => b.setAttribute('aria-selected', +b.dataset.f === ficha));
    G.innerHTML = Object.entries(FICHAS[ficha][1]).filter(([k]) => ficha !== 1 || cabe(s[0], k)).map(([k, n]) => `<button data-k="${k}" aria-pressed="${s[ficha] === k}"><canvas></canvas><span>${n}</span></button>`).join(''); // solo lo que cabe en esta rampa
    G.querySelectorAll('button').forEach(b => { const k = b.dataset.k, [c, w, h] = lienzo(b.firstChild); if (w) pintaPieza(c, w, h, ficha, k); b.onclick = () => { sfx('pop'); haptic(12); P.pon(p(), sel, ficha, k); cambia(); piezas(); }; }); G.scrollTop = y;
  }
  // Una moto prueba el salto elegido una y otra vez, con la física del juego
  function coloca() {
    bot = newMoto(pista); const t = tramo(sel), x = Math.max(0, (t.zona && ficha === 2 ? t.zona.a - 420 : t.r - 640)); bot.x = quieto ? t.r - 120 : x; bot.minX = x; bot.v = quieto ? 0 : 430; escena.reset(); bot.y = groundH(bot.x);
  }
  function prueba(now) {
    if (!C.isConnected || !pista) return; const dt = Math.min(.04, Math.max(0, (now - ultimo) / 1000)); ultimo = now;
    const cv = q('.g-moto canvas'), d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    let I = {}; if (!quieto) { I = mandos({ s: bot, ritmo: .9, malo: false, pinta: 0 }, bot.x); for (const e of stepMoto(bot, I, dt)) escena.evento(e, bot); if (bot.x > tramo(sel).end + 420 || bot.crash || bot.over) coloca(); }
    if (w && h) escena.draw(cv.getContext('2d'), w, h, bot, I, quieto ? 0 : dt, !quieto, piel, []); requestAnimationFrame(prueba);
  }
  function pinta() { if (!C.isConnected) { removeEventListener('resize', pinta); return; } if (id) { tira(); piezas(); } else todos('section', s => silueta(s.querySelector('canvas'), s.dataset.id)); }
  addEventListener('resize', pinta); if (P.lista(g.pistas).length) verLista(); else crea();
}
