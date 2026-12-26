// Damas en pantalla: tablero en canvas, menú de rivales, lecciones y dos jugadores. Las reglas y el rival están en damas.js.
import { load, save } from './progress.js';
import { ponVoz } from './voz.js';
import { shell, text, fxMake, bucle, nota, addStars } from './fun.js?v=4.11.0';
import { sfx, haptic } from './audio.js';
import { icon } from './art.js';
import { unidad, capa, escenaParque } from './escenarios.js';
import { rivalSVG } from './rivales.js';
import { NIVELES, LECCIONES, partida, leer, jugadas, capturasPosibles, jugar, corona, fin, jugadaRival, riesgo, pista, jugable } from './damas.js';

const AYUDAS = 3; // pistas y deshacer por partida
const SEG = .3; // segundos por salto

// Progreso guardado (se valida: puede venir de un archivo importado)
export function datos(p) {
  const d = p.damas && typeof p.damas === 'object' ? p.damas : {}, n = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  return { w: NIVELES.map((_, i) => n(Array.isArray(d.w) ? d.w[i] : 0)), lec: Math.min(LECCIONES.length, n(d.lec)) };
}

// copa: nivel del rival cuando la partida es una ronda de campeonato (sin menú ni otros modos)
export function damas(app, back, copa = null) {
  const { cv, ctx, hud, start } = shell(app, 'Damas', icon('damas'), back), caja = cv.parentElement;
  const esc = escenaParque(), madera = capa(), fx = fxMake();
  hud.style.display = 'none'; start.style.display = 'none';
  let modo = null, p = partida(), sel = -1, camino = [], anim = null, cola = [], hist = [], ayudas = { pista: 0, atras: 0 }, guia = null, tiembla = { i: -1, t: 0 }, reloj = 0, activo = false, comidasLec = 0, marca = null, avisos = null;

  const ui = document.createElement('div'); ui.className = 'damas-ui'; ui.hidden = true;
  ui.innerHTML = `<div class="damas-rival"><div class="damas-cara"></div><p class="damas-globo"></p></div>
    <div class="damas-yo"><p class="damas-msg" role="status" aria-live="polite"></p><p class="damas-cuenta"></p><div class="damas-btns"><button id="dm-pista"></button><button id="dm-atras"></button><button id="dm-menu">${icon('damas')} Menú</button></div></div>`;
  caja.appendChild(ui);
  const $ = s => ui.querySelector(s), msg = t => { $('.damas-msg').textContent = t; };
  const luego = (s, f) => cola.push({ s, f }); // en vez de setTimeout: se para con la pausa del juego
  const dice = (en, es) => { $('.damas-globo').innerHTML = `<b lang="en">${en}</b><span>${es}</span>`; };
  const cara = (humor = 'mad') => { $('.damas-cara').innerHTML = modo.tipo === 'dos' ? '' : rivalSVG(modo.tipo === 'rival' ? modo.nivel.id : 'memory', 120, humor); };
  const mio = () => activo && !anim && (modo.tipo === 'dos' || p.turno === 1);

  // ---------- Menú ----------
  const panel = document.createElement('div'); panel.className = 'damas-menu'; caja.appendChild(panel);
  function menu() {
    if (copa) return app.querySelector('#exit-fs').click();
    activo = false; cola = []; anim = null; fx.clear(); ui.hidden = true; panel.hidden = false;
    const d = datos(load()), sig = d.w.findIndex(x => !x);
    panel.innerHTML = `<h3>${icon('damas')} Damas</h3><div class="damas-modos"><button data-lec>${icon('books')} <span><b>Aprende a jugar</b><small>${d.lec >= LECCIONES.length ? 'Completado. Repásalo cuando quieras' : `Lección ${d.lec + 1} de ${LECCIONES.length}`}</small></span></button><button data-dos>${icon('busts')} <span><b>Dos jugadores</b><small>En el mismo móvil o tablet</small></span></button></div>
      <p>Elige rival</p><div class="damas-rivales">${NIVELES.map((r, i) => `<button data-i="${i}" class="${i === sig ? 'sig' : ''}">${d.w[i] ? `<em>${icon('trophy', 'art-icon', 'Ganado')}</em>` : ''}${rivalSVG(r.id, 72, d.w[i] ? 'sad' : 'smirk')}<b>${r.nombre}</b><small>${r.nivel} · ${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</small></button>`).join('')}</div>`;
    panel.scrollTop = 0; ponVoz(panel);
    // start.click() pasa por el ejercicio entre partidas y la pantalla completa, como en los demás juegos
    const ir = m => { modo = m; sfx('click'); start.click(); };
    panel.querySelector('[data-lec]').onclick = () => ir({ tipo: 'leccion', i: d.lec % LECCIONES.length });
    panel.querySelector('[data-dos]').onclick = () => ir({ tipo: 'dos' });
    panel.querySelectorAll('[data-i]').forEach(b => b.onclick = () => ir({ tipo: 'rival', nivel: NIVELES[+b.dataset.i] }));
  }

  // ---------- Partida ----------
  function empezar() {
    if (!modo) return menu();
    caja.querySelectorAll('.damas-fin').forEach(e => e.remove());
    panel.hidden = true; ui.hidden = false; activo = true; cola = []; anim = null; hist = []; marca = null; fx.clear(); ayudas = { pista: AYUDAS, atras: AYUDAS }; comidasLec = 0;
    const L = modo.tipo === 'leccion' && LECCIONES[modo.i];
    p = L ? partida(L.b.length, leer(L.b)) : partida(modo.nivel?.n || 8);
    ui.dataset.modo = modo.tipo; cara();
    if (L) dice(L.en, `Lección ${modo.i + 1}: ${L.titulo}`);
    else if (modo.tipo === 'rival') dice('Hello! Let\'s play!', '¡Hola! ¡A jugar!');
    turno();
  }
  function turno() {
    sel = -1; camino = []; guia = null; avisos = null; botones();
    if (modo.tipo === 'leccion') return msg(LECCIONES[modo.i].texto);
    const f = fin(p); if (f !== null) return terminar(f);
    const come = jugadas(p.b, p.n, p.turno)[0].comidas.length;
    if (modo.tipo === 'dos') return msg(`Turno de las ${p.turno === 1 ? 'amarillas' : 'moradas'}.${come ? ' ¡Hay que comer!' : ''}`);
    if (p.turno === 1) return msg(come ? '¡Puedes comer! Usa la ficha que brilla.' : 'Te toca. Mueve una ficha amarilla.');
    msg(`${modo.nivel.nombre} está pensando…`);
    luego(.55, () => animar(jugadaRival(p, modo.nivel)));
  }
  function botones() {
    const cuenta = l => p.b.filter(v => v * l > 0).length;
    $('.damas-cuenta').innerHTML = modo.tipo === 'leccion' ? '' : `<span class="a">${cuenta(1)}</span> amarillas · <span class="m">${cuenta(-1)}</span> moradas`;
    const a = $('#dm-pista'), b = $('#dm-atras');
    a.hidden = modo.tipo !== 'rival'; b.hidden = modo.tipo === 'leccion';
    a.innerHTML = `${icon('bulb')} Pista ${ayudas.pista}`; a.disabled = !mio() || !ayudas.pista;
    b.innerHTML = `↶ Deshacer${modo.tipo === 'rival' ? ' ' + ayudas.atras : ''}`; b.disabled = !mio() || !ayudas.atras || !hist.length;
  }
  $('#dm-pista').onclick = () => {
    if (!mio() || !ayudas.pista) return;
    ayudas.pista--; sel = -1; camino = []; sfx('coin'); botones();
    const r = pista(p); guia = r.m; msg(r.por);
  };
  $('#dm-atras').onclick = () => {
    if (!mio() || !hist.length || !ayudas.atras) return;
    p = hist.pop(); if (modo.tipo === 'rival') ayudas.atras--; marca = null; sfx('click'); turno();
  };
  $('#dm-menu').onclick = () => { sfx('click'); menu(); };

  function animar(m) {
    if (p.turno === 1 || modo.tipo === 'dos') hist.push(p);
    anim = { m, t: 0, k: 0, v: p.b[m.ruta[0]] }; sel = -1; camino = []; guia = null; avisos = null; marca = null; botones();
  }
  function salto(k) { // al terminar cada tramo
    const m = anim.m, g = geo(), [x, y] = g.xy(m.ruta[k + 1]);
    if (m.comidas.length) { const [a, b] = g.xy(m.comidas[k]); fx.burst(a, b, p.turno === 1 ? '#8b5cf6' : '#ffd23f', 14, 320); sfx('pop'); haptic(15); if (k) fx.pop(x, y - g.c * .5, `¡x${k + 1}!`); nota(420 + k * 90, .18, .1); }
    else sfx('land');
  }
  function llegada() {
    const m = anim.m, antes = p, yo = p.turno === 1, k = m.comidas.length, c = corona(p.b, p.n, m), g = geo(), [x, y] = g.xy(m.ruta.at(-1));
    anim = null; p = jugar(p, m); marca = m;
    if (c) { fx.aro(x, y, g.c * .6, '#ffd23f'); fx.burst(x, y, '#ffd23f', 18, 380); sfx('coin'); haptic(30); }
    if (modo.tipo === 'leccion') return leccion(yo, k, c, antes);
    if (modo.tipo === 'rival') {
      if (c) dice(yo ? 'You have a king!' : 'King me!', yo ? '¡Tienes una dama!' : '¡Dama para mí!');
      else if (k > 1) dice(yo ? 'Wow! Great jump!' : 'Double jump!', yo ? '¡Hala! ¡Qué gran salto!' : '¡Salto doble!');
      else if (k) dice(yo ? 'Oh no! Good jump!' : 'Yummy! I jump!', yo ? '¡Oh, no! ¡Buen salto!' : '¡Ñam! ¡Yo salto!');
      else if (!yo) dice('Your turn!', '¡Te toca!');
      else dice('Let me think…', 'Déjame pensar…');
      if (k || c) cara(yo ? 'sad' : 'smirk');
    }
    turno();
  }
  function leccion(yo, k, c, antes) {
    const L = LECCIONES[modo.i], otra = () => { msg('Casi. Vamos a probar otra vez.'); activo = false; sfx('bad'); luego(1.5, empezar); };
    if (yo) comidasLec += k;
    if (!yo) return jugadas(p.b, p.n, 1)[0]?.comidas.length + comidasLec >= L.meta ? (turno(), msg('¡Ha caído! Ahora come tú las dos.')) : otra();
    if (L.meta === 'mueve' || (L.meta === 'dama' ? c : comidasLec >= L.meta)) {
      activo = false; botones(); msg(L.bien);
      const pr = load(), d = datos(pr), ultima = modo.i === LECCIONES.length - 1, nueva = d.lec === modo.i;
      if (nueva) { d.lec++; pr.damas = d; save(pr); }
      fx.fiesta(cv.width, 40); if (ultima && nueva) addStars(3); else sfx('good');
      return luego(1.1, () => tarjeta({ svg: rivalSVG('memory', 100, 'smirk'), h: ultima ? '¡Ya sabes jugar!' : '¡Muy bien!', t: L.bien + (ultima && nueva ? ` Ganas 3 ${icon('star', 'art-icon', 'estrellas')}` : ''), en: L.en,
        b: ultima ? [['¡A jugar!', menu]] : [['Siguiente ▶', () => { modo = { tipo: 'leccion', i: modo.i + 1 }; empezar(); }], ['Menú', menu]] }));
    }
    const r = jugadas(p.b, p.n, -1); // la lección del truco: la morada tiene que picar
    if (antes.b.filter(v => v < 0).length >= 2 && !k && r[0]?.comidas.length) { msg('¿Picará la ficha morada?'); return luego(.6, () => animar(r[0])); }
    otra();
  }
  function terminar(f) {
    activo = false; botones();
    if (modo.tipo === 'dos') {
      msg(f ? `¡Ganan las ${f === 1 ? 'amarillas' : 'moradas'}!` : 'Tablas: nadie gana.'); fx.fiesta(cv.width);
      return luego(1.2, () => { addStars(1); tarjeta({ svg: icon(f ? 'trophy' : 'handshake'), h: f ? `¡Ganan las ${f === 1 ? 'amarillas' : 'moradas'}!` : '¡Tablas!', t: `Buena partida. Daos la mano. +1 ${icon('star', 'art-icon', 'estrella')}`, en: 'Good game!', b: [['↻ Otra partida', () => start.click()], ['Menú', menu]] }); });
    }
    const N = modo.nivel, i = NIVELES.indexOf(N), sinFichas = !p.b.some(v => v * -f > 0), est = f === 1 ? N.estrellas : f ? 1 : 2, sig = NIVELES[i + 1];
    msg(f === 1 ? '¡Has ganado!' : f ? 'Esta vez gana el rival.' : 'Tablas: nadie gana.');
    if (f === 1) fx.fiesta(cv.width);
    if (f === 1 && !copa) { const pr = load(), d = datos(pr); d.w[i]++; pr.damas = d; save(pr); }
    cara(f === 1 ? 'sad' : 'smirk');
    luego(1.3, () => {
      addStars(est); if (copa) return;
      const porque = f === 0 ? 'Lleváis muchas jugadas sin comer ni avanzar, así que queda en empate.' : f === 1 ? (sinFichas ? '¡Te has comido todas sus fichas!' : '¡Le has dejado sin movimientos!') : sinFichas ? 'Antes de mover, mira si queda un hueco detrás de tu ficha: por ahí te comen.' : 'Te has quedado sin movimientos. Intenta no encerrar tus fichas.';
      tarjeta({ svg: rivalSVG(N.id, 100, f === 1 ? 'sad' : 'smirk'), h: f === 1 ? '¡Ganas!' : f ? 'Casi…' : '¡Tablas!', t: `${porque} +${est} ${icon('star', 'art-icon', est === 1 ? 'estrella' : 'estrellas')}`, en: f === 1 ? 'Well played!' : f ? 'Try again, you can do it!' : 'It\'s a draw!',
        b: [...(f === 1 && sig ? [[`Contra ${sig.nombre} ▶`, () => { modo = { tipo: 'rival', nivel: sig }; start.click(); }]] : []), [f === 1 ? '↻ Otra vez' : '↻ Revancha', () => start.click()], ['Menú', menu]] });
    });
  }
  function tarjeta({ svg, h, t, en, b }) {
    const d = document.createElement('div'); d.className = 'copa-res damas-fin';
    d.innerHTML = `<div class="rv">${svg}</div><h3>${h}</h3><p>${t}</p><p class="copa-en" lang="en">“${en}”</p><div>${b.map(([n], i) => `<button data-b="${i}">${n}</button>`).join(' ')}</div>`;
    b.forEach(([, f], i) => { d.querySelector(`[data-b="${i}"]`).onclick = () => { if (f === menu) d.remove(); f(); }; });
    caja.appendChild(d);
  }
  start.onclick = () => { start.style.display = 'none'; empezar(); };

  // ---------- Toques ----------
  const opciones = () => jugadas(p.b, p.n, p.turno).filter(m => camino.every((c, i) => m.ruta[i] === c));
  cv.onpointerdown = e => {
    if (!mio()) return;
    const r = cv.getBoundingClientRect(), g = geo(), d = devicePixelRatio, x = ((e.clientX - r.left) * d - g.x) / g.c, y = ((e.clientY - r.top) * d - g.y) / g.c;
    if (x < 0 || y < 0 || x >= p.n || y >= p.n) return;
    const i = Math.floor(y) * p.n + Math.floor(x), l = jugadas(p.b, p.n, p.turno);
    haptic(8);
    if (p.b[i] * p.turno > 0 && !(camino.length > 1 && i === camino[0])) {
      if (l.some(m => m.ruta[0] === i)) {
        if (sel === i) { sel = -1; camino = []; return; }
        sel = i; camino = [i]; guia = null; sfx('click');
        avisos = modo.nivel?.aviso ? new Set(opciones().filter(m => riesgo(p, m) > 0).map(m => m.ruta.at(-1))) : null;
        return msg(avisos?.size ? 'Cuidado: en el círculo rojo te pueden comer.' : 'Toca un círculo para mover.');
      }
      tiembla = { i, t: .3 }; sfx('bad');
      if (!l[0].comidas.length) return msg('Esa ficha está bloqueada. Prueba con otra.');
      return msg(capturasPosibles(p.b, p.n, p.turno).some(m => m.ruta[0] === i) ? 'Esa come menos. Hay que comer lo máximo posible.' : 'Hay que comer. Usa la ficha que brilla.');
    }
    if (sel < 0) return;
    // Vale tocar la siguiente parada o, directamente, la casilla final
    const ops = opciones(), k = camino.length, fin1 = ops.filter(m => m.ruta.at(-1) === i), paso1 = ops.filter(m => m.ruta[k] === i);
    if (fin1.length && (!paso1.length || paso1.every(m => m.ruta.length === k + 1))) return animar(fin1[0]);
    if (paso1.length) { camino.push(i); sfx('click'); if (paso1.length === 1) animar(paso1[0]); else msg('Sigue: toca el siguiente salto.'); return; }
    tiembla = { i: sel, t: .3 }; msg('Ahí no puede ir. Toca uno de los círculos.');
  };

  // ---------- Dibujo ----------
  function geo() { // apaisado: tablero al centro y paneles a los lados; vertical: rival arriba y botones abajo
    const w = cv.width, h = cv.height, d = devicePixelRatio, apaisado = w - h > 250 * d;
    const s = apaisado ? h - 40 * d : Math.min(w - 36 * d, h - 330 * d), x = (w - s) / 2, y = apaisado ? 20 * d : Math.max(195 * d, (h - s) / 2 - 10 * d);
    return { s, x, y, c: s / p.n, apaisado, d, xy: i => [x + (i % p.n + .5) * s / p.n, y + (Math.floor(i / p.n) + .5) * s / p.n] };
  }
  function colocar() { const g = geo(); ui.classList.toggle('vertical', !g.apaisado); ui.style.setProperty('--tab', `${g.s / g.d + 32}px`); ui.style.setProperty('--arriba', `${g.y / g.d - 16}px`); }
  function ficha(v, x, y, r, brilla = 0) {
    const am = v > 0, dama = Math.abs(v) === 2, disco = (dy, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y + dy, r, 0, 7); ctx.fill(); };
    if (brilla) { ctx.strokeStyle = `rgba(255,255,255,${.55 + .45 * Math.sin(reloj * 5)})`; ctx.lineWidth = r * .2; ctx.beginPath(); ctx.arc(x, y, r * 1.1, 0, 7); ctx.stroke(); }
    disco(r * .2, 'rgba(20,20,40,.3)'); disco(r * .1, am ? '#c97d00' : '#43188a'); disco(-r * .04, am ? '#ffd23f' : '#8b5cf6');
    ctx.lineWidth = r * .1; ctx.strokeStyle = am ? '#a86400' : '#2e1065'; ctx.beginPath(); ctx.arc(x, y - r * .04, r * .97, 0, 7); ctx.stroke();
    ctx.lineWidth = r * .09; ctx.strokeStyle = am ? '#e89f0c' : '#6d3be0'; ctx.beginPath(); ctx.arc(x, y - r * .04, r * .7, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y - r * .04, r * .84, 3.6, 4.5); ctx.stroke();
    ctx.save(); ctx.translate(x, y - r * .04);
    if (dama) { // corona
      ctx.beginPath(); [[-.5, .32], [-.58, -.3], [-.26, -.02], [0, -.48], [.26, -.02], [.58, -.3], [.5, .32]].forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](a * r, b * r)); ctx.closePath();
      ctx.fillStyle = am ? '#fff' : '#ffd23f'; ctx.fill(); ctx.lineWidth = r * .1; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1d1440'; ctx.stroke();
    } else if (am) { ctx.fillStyle = '#e89f0c'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? .2 : .44) * r; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } ctx.fill(); } // sol/estrella y luna: se distinguen también sin color
    else { ctx.fillStyle = '#d9c8ff'; ctx.beginPath(); ctx.arc(-r * .04, 0, r * .38, .6, 5.1); ctx.arc(r * .1, -r * .06, r * .27, 4.9, .85, true); ctx.fill(); }
    ctx.restore();
  }
  function paso(dt, now) {
    reloj = now / 1000; const w = cv.width, h = cv.height, g = geo(), { x, y, s, c, d } = g, n = p.n;
    for (const q of [...cola]) { q.s -= dt; if (q.s <= 0 && cola.includes(q)) { cola.splice(cola.indexOf(q), 1); q.f(); } }
    if (anim) {
      anim.t += dt;
      while (anim && anim.t >= SEG) { anim.t -= SEG; salto(anim.k); if (++anim.k >= anim.m.ruta.length - 1) llegada(); }
    }
    if (tiembla.t > 0) tiembla.t -= dt;
    esc.fondo(ctx, w, h, reloj);
    if (panel.hidden) {
      madera(ctx, w, h, k => { // el tablero no cambia: se pinta una vez
        k.clearRect(0, 0, w, h); const m = 15 * d;
        k.fillStyle = 'rgba(20,50,40,.3)'; k.beginPath(); k.roundRect(x - m, y - m + 7 * d, s + 2 * m, s + 2 * m, 16 * d); k.fill();
        const gr = k.createLinearGradient(0, y - m, 0, y + s + m); gr.addColorStop(0, '#b9733f'); gr.addColorStop(1, '#8a4f2a'); k.fillStyle = gr; k.beginPath(); k.roundRect(x - m, y - m, s + 2 * m, s + 2 * m, 16 * d); k.fill();
        k.strokeStyle = 'rgba(255,225,180,.5)'; k.lineWidth = 2 * d; k.beginPath(); k.roundRect(x - m + 4 * d, y - m + 4 * d, s + 2 * m - 8 * d, s + 2 * m - 8 * d, 12 * d); k.stroke();
        for (let i = 0; i < n * n; i++) { k.fillStyle = jugable(n, i) ? '#4aa583' : '#fbe9c8'; k.fillRect(x + i % n * c, y + Math.floor(i / n) * c, c + .5, c + .5); }
      }, `${n}-${Math.round(x)}-${Math.round(y)}`);
      const casilla = (i, col) => { ctx.fillStyle = col; ctx.fillRect(x + i % n * c, y + Math.floor(i / n) * c, c, c); };
      if (marca && !anim) [marca.ruta[0], marca.ruta.at(-1)].forEach(i => casilla(i, 'rgba(255,240,150,.33)'));
      const puede = mio(), l = puede ? jugadas(p.b, n, p.turno) : [], mueven = new Set(l.map(m => m.ruta[0])), obliga = l[0]?.comidas.length > 0;
      if (puede && sel >= 0) camino.forEach(i => casilla(i, 'rgba(255,255,255,.4)'));
      if (guia) [guia.ruta[0], guia.ruta.at(-1)].forEach(i => casilla(i, `rgba(255,210,63,${.5 + .25 * Math.sin(reloj * 5)})`));
      p.b.forEach((v, i) => {
        if (!v || (anim && (i === anim.m.ruta[0] || anim.m.comidas.slice(0, anim.k).includes(i)))) return;
        const [a, b] = g.xy(i), tx = tiembla.i === i && tiembla.t > 0 ? Math.sin(tiembla.t * 45) * c * .07 : 0;
        ficha(v, a + tx, b - (sel === i ? c * .06 : 0), c * .38, sel < 0 && mueven.has(i) && (obliga || modo.nivel?.aviso || modo.tipo === 'leccion'));
      });
      if (puede && sel >= 0) { const k = camino.length; for (const m of opciones()) for (let q = k; q < m.ruta.length; q++) { const i = m.ruta[q], [a, b] = g.xy(i), ultimo = q === m.ruta.length - 1, mal = ultimo && avisos?.has(i); if (i === sel) continue;
        ctx.fillStyle = mal ? '#ff4d5e' : ultimo ? '#fff' : 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(a, b, c * (ultimo ? .2 + .03 * Math.sin(reloj * 5) : .1), 0, 7); ctx.fill(); ctx.lineWidth = 2.5 * d; ctx.strokeStyle = '#1d1440'; ctx.stroke(); if (mal) text(ctx, '!', a, b + c * .1, c * .28); } }
      if (guia) { const [a, b] = g.xy(guia.ruta[0]); ctx.strokeStyle = '#1d1440'; ctx.lineCap = ctx.lineJoin = 'round'; for (const [an, co] of [[.16, '#1d1440'], [.09, '#fff']]) { ctx.lineWidth = c * an; ctx.strokeStyle = co; ctx.beginPath(); ctx.moveTo(a, b); let u = [a, b], z = u; guia.ruta.slice(1).forEach(i => { u = z; z = g.xy(i); ctx.lineTo(...z); }); const t = Math.atan2(z[1] - u[1], z[0] - u[0]); for (const q of [2.5, -2.5]) { ctx.moveTo(...z); ctx.lineTo(z[0] + Math.cos(t + q) * c * .28, z[1] + Math.sin(t + q) * c * .28); } ctx.stroke(); } }
      if (anim) { const [a, b] = g.xy(anim.m.ruta[anim.k]), [e, f] = g.xy(anim.m.ruta[anim.k + 1]), q = anim.t / SEG, z = q * q * (3 - 2 * q), alto = anim.m.comidas.length ? Math.sin(q * Math.PI) * c * .45 : 0; ficha(anim.v, a + (e - a) * z, b + (f - b) * z - alto, c * .38 * (1 + alto / c * .3)); }
    }
    fx.draw(ctx, dt);
  }
  cv.addEventListener('lp-resize', colocar); colocar();
  if (copa) { modo = { tipo: 'rival', nivel: copa }; p = partida(copa.n); panel.hidden = true; start.style.display = ''; } else menu();
  bucle(cv, paso);
}
