// El constructor de pistas de la moto (v4.72): la lista de las que ha hecho el niño y cómo se monta una:
// se elige el paisaje y se van tocando saltos ya hechos (v4.80; antes había que combinar rampa, obstáculo y camino). Una moto prueba el último que se pone. Las reglas están en moto-pistas.js.
import * as P from './moto-pistas.js';
import { newMoto, stepMoto, tramo, groundH, metaX } from './moto.js';
import { mandos } from './moto-rivales.js';
import { makeScene, pintaPieza } from './moto-escena.js';
import { AMBIENTE } from './moto-mapa.js';
import { sfx, haptic } from './audio.js';

const tiempo = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const lienzo = cv => { const d = Math.min(2, devicePixelRatio || 1), w = cv.width = Math.round(cv.clientWidth * d), h = cv.height = Math.round(cv.clientHeight * d); return [cv.getContext('2d'), w, h]; };
const PAPELERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// g: lo guardado de la moto; hace: { guarda, sale, corre(id), dos(id) }; piel: la moto que lleva. id: abre esa pista directamente
export function constructor(box, g, piel, hace) {
  const C = document.createElement('div'); C.className = 'garaje obra'; box.appendChild(C); C.onclick = e => e.stopPropagation();
  const q = s => C.querySelector(s), todos = (s, f) => C.querySelectorAll(s).forEach((e, i) => f(e, i)), escena = makeScene(), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let id = '', p = null, sel = 0, pista = null, bot = null, ultimo = 0, anda = false;
  const cierra = () => { removeEventListener('resize', pinta); C.remove(); }, sale = f => () => { sfx('click'); cierra(); f(); };

  // ── La lista
  function verLista() {
    id = ''; p = pista = null; const L = P.lista(g.pistas); C.classList.add('o-lista');
    C.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>Mis pistas</h3>${P.puedeNueva(g.pistas) ? '<button class="o-nueva">+ Nueva pista</button>' : `<b class="g-saldo">${L.length} de ${P.MAX_PISTAS}</b>`}</div><div class="o-pistas">${L.map(k => { const p = g.pistas[k];
      return `<section data-id="${k}"><canvas role="img" aria-label="${P.N_MUNDO[p.m]}, ${p.t.length} saltos"></canvas><b>${P.nombre(p)}</b><small>${p.t.length} saltos${p.r ? ` · Récord ${tiempo(p.r)}` : ''}</small><div><button class="o-corre">▶ Correr</button><button class="o-dos">2 jugadores</button><button class="o-cambia">Cambiar</button><button class="o-borra" aria-label="Borrar ${P.nombre(p)}">${PAPELERA}</button></div></section>`; }).join('')}</div>`;
    q('.g-sale').onclick = sale(hace.sale); if (q('.o-nueva')) q('.o-nueva').onclick = () => { sfx('click'); paisaje(); };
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

  // ── Paso 1: el paisaje. Sin pista abierta empieza una nueva
  function paisaje() {
    pista = null; C.classList.add('o-lista');
    C.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>¿Dónde corremos?</h3></div><div class="o-sitios">${P.N_MUNDO.map((n, i) => `<button data-m="${i}"><canvas></canvas><b>${n}</b></button>`).join('')}</div>`;
    q('.g-sale').onclick = () => { sfx('click'); if (p) monta(); else if (P.lista(g.pistas).length) verLista(); else { cierra(); hace.sale(); } };
    todos('[data-m]', b => b.onclick = () => { sfx('pop'); const m = +b.dataset.m; if (p) P.ponMundo(p, m); else p = P.vacia(g.pistas, m); guarda(); monta(); }); fotos();
  }
  // Una foto de cada mundo, con la moto en mitad de un salto
  function fotos() {
    todos('.o-sitios canvas', (cv, i) => { const [c, w, h] = lienzo(cv); if (!w) return; const s = newMoto(P.paraCorrer({ n: 0, m: i, t: Array(3).fill(P.saltos(i)[0].slice(1)) }, 'foto')), yo = { s, ritmo: .9, malo: false, pinta: 0 }, e = makeScene(); s.x = tramo(0).r - 300; s.v = 430; for (let k = 0; k < 400 && !(s.air && s.airT > .35); k++) stepMoto(s, mandos(yo, s.x), 1 / 60); for (let k = 0; k < 40; k++) e.draw(c, w, h, s, {}, 1 / 30, false, piel, []); });
  }
  // ── Paso 2: los saltos. Un toque pone uno; la ✕ lo quita
  const guarda = () => { const antes = id; id = P.guardaPista(g.pistas, id, p); if (id || antes) hace.guarda(); };
  function abre(k) { id = k; p = { ...g.pistas[k], t: g.pistas[k].t.map(s => [...s]) }; monta(); }
  function monta() {
    sel = p.t.length - 1; C.classList.remove('o-lista');
    C.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>${P.nombre(p)}</h3><button class="o-ya">▶ Correr</button></div>
    <div class="g-moto"><canvas role="img" aria-label="La moto prueba el salto"></canvas><div class="o-tira" role="group" aria-label="Saltos de la pista"></div></div>
    <div class="g-lado"><p class="o-dice" aria-live="polite"></p><div class="g-cosas"></div><div class="o-mas"><button class="o-sor">Sorpresa</button><button class="o-sitio">Cambiar paisaje</button></div></div>`;
    q('.g-sale').onclick = () => { sfx('click'); if (P.lista(g.pistas).length) verLista(); else { p = null; paisaje(); } }; q('.o-ya').onclick = () => { if (P.corrible(p)) sale(() => hace.corre(id))(); };
    q('.o-sor').onclick = () => { sfx('win'); haptic(20); P.sorpresa(p); sel = p.t.length - 1; cambia(); }; q('.o-sitio').onclick = () => { sfx('click'); paisaje(); };
    cartas(); cambia(); ultimo = performance.now(); if (!anda) { anda = true; requestAnimationFrame(prueba); }
  }
  // Tras cada cambio: guarda, vuelve a montar la pista y prueba el último salto
  function cambia() {
    guarda(); pista = P.paraCorrer(p.t.length ? p : { ...p, t: [P.saltos(p.m)[0].slice(1)] }, id || 'nueva'); coloca(); tira();
    const n = p.t.length, faltan = P.MIN_SALTOS - n, lleno = n >= P.MAX_SALTOS; q('.o-ya').disabled = faltan > 0; q('.o-sor').disabled = lleno; q('.g-cosas').classList.toggle('o-llena', lleno);
    q('.o-dice').textContent = !n ? 'Toca saltos para ponerlos' : faltan > 0 ? `Pon ${faltan} más y a correr` : lleno ? '¡Completa! Dale a Correr' : '¡Lista! Corre o pon más';
  }
  const dibuja = (cv, s) => { const [c, w, h] = lienzo(cv); if (w) s[2] ? pintaPieza(c, w, h, 2, s[2]) : pintaPieza(c, w, h, 3, s[0], s[1]); };
  function tira() {
    const T = q('.o-tira'); T.innerHTML = p.t.map((s, i) => `<button data-i="${i}" aria-label="Quitar el salto ${i + 1}"><canvas></canvas><i>${i + 1}</i><span aria-hidden="true">✕</span></button>`).join('') + Array.from({ length: Math.max(0, P.MIN_SALTOS - p.t.length) }, (_, i) => `<em>${p.t.length + i + 1}</em>`).join('');
    todos('.o-tira [data-i]', b => { const i = +b.dataset.i; dibuja(b.firstChild, p.t[i]); b.onclick = () => { sfx('click'); P.quita(p, i); sel = p.t.length - 1; cambia(); }; }); T.scrollLeft = T.scrollWidth;
  }
  function cartas() {
    const G = q('.g-cosas'), l = P.saltos(p.m); G.innerHTML = l.map(([n], i) => `<button data-k="${i}"><canvas></canvas><span>${n}</span></button>`).join('');
    G.querySelectorAll('button').forEach(b => { const s = l[+b.dataset.k]; dibuja(b.firstChild, s.slice(1)); b.onclick = () => { if (!P.anade(p, s)) return; sfx('pop'); haptic(15); sel = p.t.length - 1; cambia(); }; });
  }
  // Una moto prueba el salto elegido una y otra vez, con la física del juego
  function coloca() {
    bot = newMoto(pista); const t = tramo(Math.max(0, sel)), x = Math.max(0, t.zona ? t.zona.a - 420 : t.r - 640); bot.x = quieto ? t.r - 120 : x; bot.minX = x; bot.v = quieto ? 0 : 430; escena.reset(); bot.y = groundH(bot.x);
  }
  function prueba(now) {
    if (!C.isConnected || !pista) { anda = false; return; } const dt = Math.min(.04, Math.max(0, (now - ultimo) / 1000)); ultimo = now;
    const cv = q('.g-moto canvas'), d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    let I = {}; if (!quieto) { I = mandos({ s: bot, ritmo: .9, malo: false, pinta: 0 }, bot.x); for (const e of stepMoto(bot, I, dt)) escena.evento(e, bot); if (bot.x > tramo(Math.max(0, sel)).end + 420 || bot.crash || bot.over) coloca(); }
    if (w && h) escena.draw(cv.getContext('2d'), w, h, bot, I, quieto ? 0 : dt, !quieto, piel, []); requestAnimationFrame(prueba);
  }
  function pinta() { if (!C.isConnected) { removeEventListener('resize', pinta); return; } if (q('.o-sitios')) fotos(); else if (p) { tira(); cartas(); } else todos('section', s => silueta(s.querySelector('canvas'), s.dataset.id)); }
  addEventListener('resize', pinta); if (P.lista(g.pistas).length) verLista(); else paisaje();
}
