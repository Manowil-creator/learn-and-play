// Ajedrez en pantalla: tablero en canvas, lecciones, retos de mate, rivales y dos jugadores. Las reglas y el rival están en ajedrez.js.
import { load, save, addStars as sumaEstrellas } from './progress.js';
import { ponVoz } from './voz.js';
import { shell, text, fxMake, bucle, nota, addStars } from './fun.js?v=4.78.0';
import { sfx, haptic, isMuted } from './audio.js';
import { speak } from './speech.js';
import { icon } from './art.js';
import { capa, escenaCastillo } from './escenarios.js';
import { rivalSVG } from './rivales.js';
import { quedan, gasta, recupera, SIN_PISTAS } from './pistas.js';
import { NIVELES, LECCIONES, RETOS, PIEZAS, VALOR, ROCA, INICIO, PEONES, casilla, nombre, leer, leerJugada, partida, jugadas, jugar, comida, enJaque, atacada, fin, jugadaRival, riesgo, peligros, pista, pensar, mateEn, fuerza, solucion } from './ajedrez.js';

const AYUDAS = 3; // pistas y deshacer por partida. En los retos se gastan las del día (pistas.js); en las lecciones son libres
const SEG = .32; // segundos por jugada
const SERIE = 3; // retos seguidos para ganar estrellas

// Progreso guardado (se valida: puede venir de un archivo importado). lec: ids de lecciones hechas; ret: retos resueltos
export function datos(p) {
  const d = p.ajedrez && typeof p.ajedrez === 'object' ? p.ajedrez : {}, n = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  return { w: NIVELES.map((_, i) => n(Array.isArray(d.w) ? d.w[i] : 0)), lec: LECCIONES.map(l => l.id).filter(id => Array.isArray(d.lec) && d.lec.includes(id)), ret: Math.min(RETOS.length, n(d.ret)) };
}

// Piezas propias, en una caja de 100x100. r: relleno; l: detalles que van solo con trazo
const BASE = 'M24 92Q22 80 32 78H68Q78 80 76 92Z';
const DIBUJO = [null,
  { r: ['M36 80Q46 66 43 52H57Q54 66 64 80Z', 'M34 54Q34 47 41 47H59Q66 47 66 54Z', 'M50 16A16 16 0 1 1 49.900 16Z', BASE], l: [] },
  { r: ['M30 80C28 62 46 56 45 46C38 52 32 58 25 56C17 54 16 46 21 41C28 34 30 26 38 20L36 8L49 16C70 18 80 40 72 80Z', BASE], l: ['M58 24C67 34 69 50 65 66', 'M25 48L29 47'], ojo: [41, 32] },
  { r: ['M34 80Q46 70 43 56H57Q54 70 66 80Z', 'M50 18C67 30 68 46 58 56H42C32 46 33 30 50 18Z', 'M50 7A6 6 0 1 1 49.900 7Z', BASE], l: ['M50 44L59 31'] },
  { r: ['M34 80L37 40H63L66 80Z', 'M27 18H38V26H45V18H55V26H62V18H73V36Q73 42 67 42H33Q27 42 27 36Z', BASE], l: ['M42 58H50M52 67H60'] },
  { r: ['M34 80Q42 68 38 54H62Q58 68 66 80Z', 'M35 56L20 26L36 36L38 15L50 32L62 15L64 36L80 26L65 56Z', 'M20 19A5 5 0 1 1 19.900 19Z', 'M38 8A5 5 0 1 1 37.900 8Z', 'M62 8A5 5 0 1 1 61.900 8Z', 'M80 19A5 5 0 1 1 79.900 19Z', BASE], l: ['M38 48H62'] },
  { r: ['M46 4H54V10H60V18H54V26H46V18H40V10H46Z', 'M34 80Q42 70 38 58H62Q58 70 66 80Z', 'M36 60C18 46 26 26 42 28Q48 29 50 36Q52 29 58 28C74 26 82 46 64 60Z', BASE], l: ['M38 52H62'] }];
const TINTA = '#1d1440', COLOR = { 1: ['#fffaf0', '#e3cfa6', '#b98d4a'], '-1': ['#4d4770', '#2b2547', '#a99fe0'] }; // claro, sombra, detalle
export function piezaSVG(v, size = 60, alt = '') {
  const d = DIBUJO[Math.abs(v)], [c, , k] = COLOR[Math.sign(v)];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}><g stroke-linejoin="round" stroke-linecap="round" stroke-width="5"><g fill="${c}" stroke="${TINTA}">${d.r.map(r => `<path d="${r}"/>`).join('')}</g><g fill="none" stroke="${k}">${d.l.map(r => `<path d="${r}"/>`).join('')}</g></g>${d.ojo ? `<circle cx="${d.ojo[0]}" cy="${d.ojo[1]}" r="4" fill="${v > 0 ? TINTA : '#fff'}"/>` : ''}</svg>`;
}

export function ajedrez(app, back) {
  const { cv, ctx, hud, start } = shell(app, 'Ajedrez', icon('ajedrez'), back), caja = cv.parentElement;
  const esc = escenaCastillo(), madera = capa(), fx = fxMake(), P2 = DIBUJO.map(d => d && { r: d.r.map(s => new Path2D(s)), l: d.l.map(s => new Path2D(s)), ojo: d.ojo });
  hud.style.display = 'none'; start.style.display = 'none';
  let modo = null, p = partida(), sel = -1, anim = null, cola = [], hist = [], ayudas = { pista: 0, atras: 0 }, guia = null, tiembla = { i: -1, t: 0 }, reloj = 0, activo = false, marca = null, avisos = null, enPeligro = [], ops = [], jaqueEn = -1, vetadas = [];
  let ej = null, paso = 0, fallos = 0, estrellas = [], tocar = [], siguiente = null, pagada = ''; // ejercicio en curso (lecciones y retos)

  const ui = document.createElement('div'); ui.className = 'damas-ui ajedrez-ui'; ui.hidden = true;
  ui.innerHTML = `<div class="damas-rival"><div class="damas-cara"></div><p class="damas-globo"></p></div>
    <div class="damas-yo"><p class="damas-msg" role="status" aria-live="polite"></p><p class="damas-cuenta"></p><div class="damas-btns"><button id="aj-sig" class="aj-sig" hidden>Siguiente ▶</button><button id="aj-pista"></button><button id="aj-atras"></button><button id="aj-menu">${icon('ajedrez')} Menú</button></div></div>`;
  caja.appendChild(ui);
  const $ = s => ui.querySelector(s), msg = t => { $('.damas-msg').textContent = t; };
  const luego = (s, f) => cola.push({ s, f }); // en vez de setTimeout: se para con la pausa del juego
  const dice = (en, es, voz) => { $('.damas-globo').innerHTML = `<b lang="en">${en}</b><span>${es}</span>`; if (voz && !isMuted()) speak(en, 'en-GB'); };
  const cara = (humor = 'mad') => { $('.damas-cara').innerHTML = modo.tipo === 'dos' ? '' : modo.tipo === 'leccion' && LECCIONES[modo.i].v ? piezaSVG(LECCIONES[modo.i].v, 120) : rivalSVG(modo.tipo === 'rival' ? modo.nivel.id : 'memory', 120, humor); };
  const mio = () => activo && !anim && (modo.tipo === 'dos' || p.turno === 1), clase = () => modo.tipo === 'leccion' || modo.tipo === 'reto';
  const mayus = s => s[0].toUpperCase() + s.slice(1);
  const presenta = k => dice(PIEZAS[k].en, mayus(PIEZAS[k].es) + (VALOR[k] ? ` · vale ${VALOR[k]}` : ' · ¡cuídalo!'));

  // ---------- Menú ----------
  const panel = document.createElement('div'); panel.className = 'damas-menu ajedrez-menu'; caja.appendChild(panel);
  // start.click() pasa por el ejercicio entre partidas y la pantalla completa, como en los demás juegos
  const ir = m => { modo = m; sfx('click'); start.click(); };
  function abrir(html) { activo = false; cola = []; anim = null; ej = null; fx.clear(); caja.querySelectorAll('.aj-elige').forEach(e => e.remove()); ui.hidden = true; panel.hidden = false; panel.innerHTML = html; panel.scrollTop = 0; }
  const porHacer = d => { const i = LECCIONES.findIndex(l => !d.lec.includes(l.id)); return i < 0 ? 0 : i; };
  function menu() {
    const d = datos(load()), sig = d.w.findIndex(x => !x), todas = d.lec.length === LECCIONES.length;
    abrir(`<h3>${icon('ajedrez')} Ajedrez</h3><div class="damas-modos"><button data-lec>${icon('books')} <span><b>Aprende paso a paso</b><small>${todas ? 'Completado. Repásalo cuando quieras' : `${d.lec.length} de ${LECCIONES.length} lecciones`}</small></span></button>
      <button data-reto>${icon('brain')} <span><b>Retos de mate</b><small>${d.ret >= RETOS.length ? '¡Todos resueltos! Repítelos' : `Reto ${d.ret + 1} de ${RETOS.length}`}</small></span></button><button data-dos>${icon('busts')} <span><b>Dos jugadores</b><small>En el mismo móvil o tablet</small></span></button></div>
      <p>Elige rival</p><div class="damas-rivales">${NIVELES.map((r, i) => `<button data-i="${i}" class="${i === sig ? 'sig' : ''}">${d.w[i] ? `<em>${icon('trophy', 'art-icon', 'Ganado')}</em>` : ''}${rivalSVG(r.id, 72, d.w[i] ? 'sad' : 'smirk')}<b>${r.nombre}</b><small>${r.nivel} · ${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</small></button>`).join('')}</div>`);
    ponVoz(panel);
    panel.querySelector('[data-lec]').onclick = () => { sfx('click'); lecciones(); };
    panel.querySelector('[data-reto]').onclick = () => ir({ tipo: 'reto', i: d.ret % RETOS.length, serie: 0 });
    panel.querySelector('[data-dos]').onclick = () => ir({ tipo: 'dos' });
    panel.querySelectorAll('[data-i]').forEach(b => b.onclick = () => ir({ tipo: 'rival', nivel: NIVELES[+b.dataset.i] }));
  }
  function lecciones() {
    const d = datos(load()), sig = porHacer(d), todas = d.lec.length === LECCIONES.length;
    abrir(`<h3>${icon('books')} Lecciones</h3><div class="aj-lecciones">${LECCIONES.map((l, i) => `<button data-l="${i}" class="${!todas && i === sig ? 'sig' : ''}">${d.lec.includes(l.id) ? `<em>${icon('check', 'art-icon', 'Hecha')}</em>` : ''}${l.v ? piezaSVG(l.v, 46) : `<i class="aj-tablero" aria-hidden="true"></i>`}<b>${i + 1}. ${l.titulo}</b><small lang="en">${l.en}</small></button>`).join('')}</div><button class="aj-volver">Volver</button>`);
    ponVoz(panel);
    panel.querySelectorAll('[data-l]').forEach(b => b.onclick = () => ir({ tipo: 'leccion', i: +b.dataset.l, e: 0 }));
    panel.querySelector('.aj-volver').onclick = () => { sfx('click'); menu(); };
    panel.querySelector('.sig')?.scrollIntoView({ block: 'center' });
  }

  // ---------- Partida ----------
  function empezar() {
    if (!modo) return menu();
    caja.querySelectorAll('.damas-fin,.aj-elige').forEach(e => e.remove());
    panel.hidden = true; ui.hidden = false; activo = true; cola = []; anim = null; hist = []; marca = null; siguiente = null; ej = null; fx.clear(); ayudas = { pista: AYUDAS, atras: AYUDAS };
    ui.dataset.modo = modo.tipo; cara(); $('#aj-menu').innerHTML = modo.tipo === 'leccion' ? `${icon('books')} Lecciones` : `${icon('ajedrez')} Menú`;
    if (clase()) { fallos = 0; return ejercicio(true); }
    p = modo.nivel?.peones ? partida(PEONES, true) : partida(INICIO);
    if (modo.tipo === 'rival') dice('Hello! Let\'s play!', modo.nivel.peones ? '¡Gana quien llegue antes al final!' : '¡Hola! ¡A jugar!');
    turno();
  }
  function mirar() { // lo que cambia con cada posición: jugadas, jaque y peligros
    sel = -1; guia = null; avisos = null; ops = jugadas(p); vetadas = [];
    jaqueEn = enJaque(p) ? p.b.indexOf(6 * p.turno) : -1;
    enPeligro = modo.nivel?.aviso && p.turno === 1 ? peligros(p, 1) : [];
  }
  function turno() {
    mirar(); botones();
    const f = fin(p); if (f) return terminar(f);
    const jaque = jaqueEn >= 0;
    if (modo.tipo === 'dos') return msg(`Turno de las ${p.turno === 1 ? 'blancas' : 'negras'}.${jaque ? ' ¡Jaque! Salva a tu rey.' : ''}`);
    if (p.turno === 1) {
      const g = enPeligro.sort((a, b) => p.b[b] - p.b[a])[0];
      return msg(jaque ? '¡Jaque! Tienes que salvar a tu rey.' : g !== undefined ? `Cuidado: te pueden comer ${PIEZAS[p.b[g]].f ? 'la' : 'el'} ${PIEZAS[p.b[g]].es} de ${nombre(g)}.` : 'Te toca. Mueves las blancas.');
    }
    msg(`${modo.nivel.nombre} está pensando…`);
    luego(.6, () => animar(jugadaRival(p, modo.nivel)));
  }
  function botones() {
    const a = $('#aj-pista'), b = $('#aj-atras'), c = $('#aj-sig'), pts = l => p.b.reduce((s, v) => s + (v * l > 0 && v !== ROCA ? VALOR[Math.abs(v)] : 0), 0);
    $('.damas-cuenta').innerHTML = modo.tipo === 'leccion' ? `Ejercicio ${modo.e + 1} de ${LECCIONES[modo.i].ej.length}` : modo.tipo === 'reto' ? `Reto ${modo.i + 1} · Mate en ${RETOS[modo.i].mate}` : `Puntos: <span class="a">${pts(1)}</span> blancas · <span class="m">${pts(-1)}</span> negras`;
    c.hidden = !siguiente; a.hidden = modo.tipo === 'dos' || !!siguiente || !!ej?.toca; b.hidden = clase();
    a.innerHTML = `${icon('bulb')} Pista${modo.tipo === 'leccion' ? '' : ' ' + (modo.tipo === 'reto' ? quedan(load()) : ayudas.pista)}`; a.disabled = !mio() || (!clase() && !ayudas.pista);
    b.innerHTML = `↶ Deshacer${modo.tipo === 'rival' ? ' ' + ayudas.atras : ''}`; b.disabled = !mio() || !ayudas.atras || !hist.length;
  }
  $('#aj-sig').onclick = () => { const f = siguiente; if (!f) return; sfx('click'); siguiente = null; f(); };
  $('#aj-pista').onclick = () => {
    if (!mio()) return;
    if (clase()) { const m = solucion(ej, p, paso, estrellas); if (!m) return; if (modo.tipo === 'reto' && !guia && pagada !== `${modo.i}-${paso}`) { if (!gasta('a:' + modo.i)) return msg(SIN_PISTAS); pagada = `${modo.i}-${paso}`; } sfx('coin'); botones(); marcarSel(-1); guia = m; return msg('Prueba por aquí: sigue la flecha.'); }
    if (!ayudas.pista) return;
    ayudas.pista--; marcarSel(-1); sfx('coin'); botones();
    const r = pista(p); guia = r.m; msg(r.por);
  };
  $('#aj-atras').onclick = () => {
    if (!mio() || !hist.length || !ayudas.atras) return;
    p = hist.pop(); if (modo.tipo === 'rival') ayudas.atras--; marca = null; sfx('click'); turno();
  };
  $('#aj-menu').onclick = () => { sfx('click'); if (modo.tipo === 'leccion') lecciones(); else menu(); };

  function animar(m) {
    if (p.turno === 1 || modo.tipo === 'dos') hist.push(p);
    const l = [[m.de, m.a, p.b[m.de]]];
    if (m.enr) l.push(m.a > m.de ? [m.a + 1, m.a - 1, 4 * p.turno] : [m.a - 2, m.a + 1, 4 * p.turno]);
    anim = { m, t: 0, l }; sel = -1; guia = null; avisos = null; marca = null; enPeligro = []; vetadas = []; jaqueEn = -1; botones();
  }
  function llegada() {
    const m = anim.m, yo = p.turno === 1, k = comida(p, m), g = geo(), [x, y] = g.xy(m.a);
    anim = null; p = jugar(p, m); marca = m;
    if (k) { const [a, b] = g.xy(m.ep ? m.a + (yo ? 8 : -8) : m.a); fx.burst(a, b, yo ? '#8b5cf6' : '#fff3d6', 16, 340); fx.pop(a, b - g.c * .5, `+${VALOR[k]}`); sfx('pop'); haptic(15); nota(380 + VALOR[k] * 40, .18, .1); } else sfx('land');
    if (m.pro) { fx.aro(x, y, g.c * .6, '#ffd23f'); fx.burst(x, y, '#ffd23f', 18, 380); sfx('coin'); haptic(30); }
    const jaque = enJaque(p); if (jaque) { const [a, b] = g.xy(p.b.indexOf(6 * p.turno)); fx.aro(a, b, g.c * .7, '#ff4d5e'); nota(660, .2, .12); }
    if (clase()) return corregir(m, yo, k);
    if (modo.tipo === 'rival') {
      if (jaque) dice('Check!', yo ? '¡Jaque! ¡Qué susto!' : '¡Jaque a tu rey!', true);
      else if (m.pro && !p.peones) dice(yo ? 'You have a new piece!' : 'New queen!', yo ? '¡Has coronado!' : '¡Dama nueva para mí!');
      else if (m.enr) dice('Castling!', yo ? '¡Buen enroque!' : '¡Me enroco!');
      else if (k) dice(yo ? `Oh no! My ${PIEZAS[k].en.toLowerCase()}!` : `I take your ${PIEZAS[k].en.toLowerCase()}!`, yo ? `¡Oh, no! ¡Mi ${PIEZAS[k].es}!` : `¡Me como tu ${PIEZAS[k].es}!`);
      else if (!yo) dice('Your turn!', '¡Te toca!');
      else dice('Let me think…', 'Déjame pensar…');
      if (k || jaque || m.pro) cara(yo ? 'sad' : 'smirk');
    }
    turno();
  }

  // ---------- Lecciones y retos ----------
  function ejercicio(nuevo) {
    const L = modo.tipo === 'leccion' && LECCIONES[modo.i];
    ej = L ? L.ej[modo.e] : RETOS[modo.i];
    p = partida(ej.f); estrellas = leer(ej.f).estrellas; tocar = [...(ej.toca || [])]; paso = 0; marca = null; siguiente = null; activo = true;
    if (L) dice(L.en, L.titulo, nuevo && !modo.e); else dice(ej.mate === 1 ? 'Checkmate in one!' : 'Checkmate in two!', ej.mate === 1 ? 'Da mate en una jugada' : 'Da mate en dos jugadas');
    const texto = L ? ej.t : ej.mate === 1 ? 'Juegan las blancas. Encuentra la jugada que da jaque mate.' : 'Juegan las blancas. Piensa la primera jugada y luego remata.';
    mirar(); msg(tocar.length ? `${ej.t} Busca ${tocar[0]}.` : texto);
    if (ej.antes) { p = { ...p, turno: -1 }; animar(leerJugada(p, ej.antes)); }
    else preparar();
    botones();
  }
  function preparar() { // en los ejercicios de una sola pieza, ya aparece elegida
    mirar(); const mias = [...new Set(ops.map(m => m.de))];
    if (!ej.toca && (ej.estrellas || ej.come || ej.corona) && mias.length === 1) marcarSel(mias[0]);
    if (fallos >= 2 && !ej.toca) guia = solucion(ej, p, paso, estrellas); // tras dos fallos, la flecha sale sola
  }
  function falla(t) { fallos++; activo = false; botones(); msg(t); sfx('bad'); luego(2.2, () => ejercicio(false)); }
  const sigueYo = () => { p = { ...p, turno: 1, ep: -1 }; hist = []; preparar(); botones(); }; // las negras no mueven en este ejercicio
  function corregir(m, yo, k) {
    if (!yo) { if (ej.pasos && paso >= ej.pasos.length) return bien(); preparar(); botones(); if (ej.pasos?.[paso]?.t) msg(ej.pasos[paso].t); else if (ej.mate > 1) msg('Y ahora… ¡remata!'); return; }
    if (ej.pasos) {
      const s = ej.pasos[paso];
      if (!s.a.includes(nombre(m.de) + nombre(m.a))) return falla(ej.mal);
      paso++;
      if (s.r) { sfx('good'); return luego(.6, () => animar(leerJugada(p, s.r))); }
      return bien();
    }
    if (ej.mate) {
      const f = fin(p), queda = ej.mate - paso; paso++;
      if (f?.por === 'mate') return bien();
      if (f?.por === 'ahogado') return falla('¡Ahogado! No puede mover, pero no hay jaque: es empate. Prueba otra vez.');
      if (queda > 1 && fuerza(p, queda)) { sfx('good'); msg('¡Buena! A ver qué hace…'); return luego(.7, () => animar(pensar(p, { prof: 2, ms: 200 }))); }
      return falla(enJaque(p) ? 'Es jaque, pero aún puede escapar. Prueba otra vez.' : 'Casi. El rey todavía tiene salida. Prueba otra vez.');
    }
    if (ej.jaque) return !enJaque(p) ? falla('Ahí no atacas al rey. Prueba otra vez.') : riesgo(hist.at(-1), m) > 0 ? falla('Es jaque, pero te comerían la pieza. Busca otro.') : bien();
    if (ej.libre) return bien();
    if (ej.corona) return m.pro ? bien() : sigueYo();
    if (ej.estrellas) {
      if (estrellas.includes(m.a)) { const g = geo(), [x, y] = g.xy(m.a); estrellas = estrellas.filter(i => i !== m.a); fx.burst(x, y, '#ffd23f', 16, 360); sfx('coin'); if (!estrellas.length) return bien(); }
      return sigueYo();
    }
    if (!p.b.some(v => v < 0)) return bien();
    if (k) sfx('good');
    sigueYo();
    if (!solucion(ej, p)) falla('Por ahí ya no llegas a todas. Prueba en otro orden.');
  }
  function bien() {
    activo = false; mirar(); const g = geo(); fx.fiesta(cv.width, 24); sfx('good'); haptic(25); fallos = 0;
    if (modo.tipo === 'reto') return retoBien();
    const L = LECCIONES[modo.i]; msg(`¡Muy bien! ${ej.bien}`); fx.aro(g.x + g.s / 2, g.y + g.s / 2, g.s * .4, '#ffd23f');
    if (modo.e < L.ej.length - 1) siguiente = () => { modo = { ...modo, e: modo.e + 1 }; ejercicio(true); };
    else {
      const pr = load(), d = datos(pr), nueva = !d.lec.includes(L.id), otra = LECCIONES[modo.i + 1], texto = ej.bien;
      if (nueva) { d.lec.push(L.id); pr.ajedrez = d; save(pr); }
      const todas = nueva && d.lec.length === LECCIONES.length, n = todas ? 5 : nueva ? 1 : 0;
      if (todas) addStars(n); else if (nueva) sumaEstrellas(n, 'Ajedrez'); // entre lección y lección no se corta con un ejercicio de otra materia
      siguiente = () => tarjeta({ svg: L.v ? piezaSVG(L.v, 100) : rivalSVG('memory', 100, 'smirk'), h: todas ? '¡Ya sabes ajedrez!' : '¡Lección superada!', t: `${texto}${n ? ` +${n} ${icon('star', 'art-icon', n === 1 ? 'estrella' : 'estrellas')}` : ''}`, en: L.en,
        b: [otra && !todas ? [`${otra.titulo} ▶`, () => { modo = { tipo: 'leccion', i: modo.i + 1, e: 0 }; empezar(); }] : ['¡A jugar!', menu], ['Lecciones', lecciones]] });
    }
    botones();
  }
  function retoBien() {
    const pr = load(), d = datos(pr); let mas = false; if (modo.i === d.ret) { mas = recupera(pr, 'a:' + modo.i); d.ret++; pr.ajedrez = d; save(pr); }
    const serie = modo.serie + 1, sig = { tipo: 'reto', i: (modo.i + 1) % RETOS.length, serie: serie % SERIE };
    msg(`¡Jaque mate! Lo has visto.${mas ? ' Ganas una pista.' : ''}`); dice('Checkmate!', '¡Jaque mate!', true);
    if (serie < SERIE) siguiente = () => { modo = sig; empezar(); };
    else { addStars(3); siguiente = () => tarjeta({ svg: rivalSVG('memory', 100, 'smirk'), h: `¡${SERIE} retos seguidos!`, t: `Piensas como un gran jugador. +3 ${icon('star', 'art-icon', 'estrellas')}`, en: 'Brilliant!', b: [['Más retos ▶', () => { modo = sig; start.click(); }], ['Menú', menu]] }); }
    botones();
  }

  // ---------- Final ----------
  function terminar(f) {
    activo = false; botones();
    const POR = { ahogado: 'Rey ahogado: no está en jaque, pero no puede mover. Es empate.', bloqueo: 'Los peones se han quedado bloqueados. Es empate.', repetir: 'La misma posición ha salido tres veces. Es empate.', cincuenta: 'Cincuenta jugadas sin comer ni mover peones. Es empate.', material: 'No quedan piezas para dar mate. Es empate.' };
    const color = f.r === 1 ? 'blancas' : 'negras';
    if (f.por === 'mate') { jaqueEn = p.b.indexOf(6 * p.turno); if (modo.tipo === 'rival') dice('Checkmate!', '¡Jaque mate!', true); }
    if (modo.tipo === 'dos') {
      msg(f.r ? `¡Jaque mate! Ganan las ${color}.` : POR[f.por]); fx.fiesta(cv.width);
      return luego(1.8, () => { addStars(1); tarjeta({ svg: icon(f.r ? 'trophy' : 'handshake'), h: f.r ? `¡Ganan las ${color}!` : '¡Tablas!', t: `${f.r ? 'Buena partida. Daos la mano.' : POR[f.por]} +1 ${icon('star', 'art-icon', 'estrella')}`, en: 'Good game!', b: [['↻ Otra partida', () => start.click()], ['Menú', menu]] }); });
    }
    const N = modo.nivel, i = NIVELES.indexOf(N), gano = f.r === 1, est = gano ? N.estrellas : f.r ? 1 : 2, sig = NIVELES[i + 1];
    msg(f.r ? (f.por === 'mate' ? (gano ? '¡Jaque mate! ¡Has ganado!' : 'Jaque mate. Esta vez gana el rival.') : gano ? '¡Has ganado!' : 'Esta vez gana el rival.') : POR[f.por]);
    if (gano) { fx.fiesta(cv.width); const pr = load(), d = datos(pr); d.w[i]++; pr.ajedrez = d; save(pr); }
    cara(gano ? 'sad' : 'smirk');
    luego(1.8, () => {
      addStars(est);
      const porque = !f.r ? POR[f.por] : f.por === 'mate' ? (gano ? '¡Has encerrado a su rey!' : 'Antes de mover, mira si tu rey tiene una casilla para escapar.') : gano ? '¡Tu peón ha llegado al final!' : 'Vigila los peones que nadie puede parar: esos llegan al final.';
      tarjeta({ svg: rivalSVG(N.id, 100, gano ? 'sad' : 'smirk'), h: gano ? '¡Ganas!' : f.r ? 'Casi…' : '¡Tablas!', t: `${porque} +${est} ${icon('star', 'art-icon', est === 1 ? 'estrella' : 'estrellas')}`, en: gano ? 'Well played!' : f.r ? 'Try again, you can do it!' : 'It\'s a draw!',
        b: [...(gano && sig ? [[`Contra ${sig.nombre} ▶`, () => { modo = { tipo: 'rival', nivel: sig }; start.click(); }]] : []), [gano ? '↻ Otra vez' : '↻ Revancha', () => start.click()], ['Menú', menu]] });
    });
  }
  function tarjeta({ svg, h, t, en, b }) {
    const d = document.createElement('div'); d.className = 'copa-res damas-fin';
    d.innerHTML = `<div class="rv">${svg}</div><h3>${h}</h3><p>${t}</p><p class="copa-en" lang="en">“${en}”</p><div>${b.map(([n], i) => `<button data-b="${i}">${n}</button>`).join(' ')}</div>`;
    b.forEach(([, f], i) => { d.querySelector(`[data-b="${i}"]`).onclick = () => { if (f === menu || f === lecciones) d.remove(); f(); }; });
    caja.appendChild(d);
  }
  function elegirPieza(l) { // al coronar
    const d = document.createElement('div'); d.className = 'aj-elige';
    d.innerHTML = `<p>¿En qué se convierte?</p><div>${[5, 4, 3, 2].map(k => `<button data-k="${k}">${piezaSVG(k * p.turno, 64)}<b>${mayus(PIEZAS[k].es)}</b><small lang="en">${PIEZAS[k].en}</small></button>`).join('')}</div>`;
    d.querySelectorAll('button').forEach(b => { b.onclick = () => { d.remove(); sfx('click'); animar(l.find(m => m.pro === +b.dataset.k)); }; });
    caja.appendChild(d);
  }
  start.onclick = () => { start.style.display = 'none'; empezar(); };

  // ---------- Toques ----------
  function marcarSel(i) {
    sel = i; avisos = null; vetadas = [];
    if (i < 0) return;
    const l = ops.filter(m => m.de === i), k = Math.abs(p.b[i]);
    if (modo.nivel?.aviso) avisos = new Set(l.filter(m => riesgo(p, m) > 0).map(m => m.a));
    if (k === 6) { const b = p.b.slice(); b[i] = 0; for (let f = -1; f < 2; f++) for (let c = -1; c < 2; c++) { const y = (i >> 3) + f, x = i % 8 + c, j = y * 8 + x; if ((f || c) && y >= 0 && x >= 0 && y < 8 && x < 8 && b[j] * p.turno <= 0 && atacada(b, j, -p.turno)) vetadas.push(j); } } // cruces: ahí el rey no puede ir
  }
  cv.onpointerdown = e => {
    if (!mio() || caja.querySelector('.aj-elige')) return;
    const r = cv.getBoundingClientRect(), g = geo(), d = devicePixelRatio, x = ((e.clientX - r.left) * d - g.x) / g.c, y = ((e.clientY - r.top) * d - g.y) / g.c;
    if (x < 0 || y < 0 || x >= 8 || y >= 8) return;
    const i = Math.floor(y) * 8 + Math.floor(x); haptic(8);
    if (ej?.toca) {
      const [a, b] = g.xy(i);
      if (nombre(i) !== tocar[0]) { fx.pop(a, b, nombre(i)); sfx('bad'); return msg(`Esa es ${nombre(i)}. Busca ${tocar[0]}: letra ${tocar[0][0]}, número ${tocar[0][1]}.`); }
      tocar.shift(); fx.burst(a, b, '#ffd23f', 16, 340); fx.pop(a, b, nombre(i)); sfx('coin'); marca = { de: i, a: i };
      return tocar.length ? msg(`¡Eso es ${nombre(i)}! Ahora busca ${tocar[0]}.`) : bien();
    }
    const v = p.b[i], mia = v * p.turno > 0 && v !== ROCA;
    if (mia) {
      if (!clase()) presenta(Math.abs(v));
      if (ops.some(m => m.de === i)) {
        if (sel === i && !ej) return marcarSel(-1);
        marcarSel(i); guia = null; sfx('click');
        if (!clase()) msg(avisos?.size ? 'Cuidado: en los círculos rojos pierdes puntos.' : jaqueEn >= 0 ? 'Así puedes salvar a tu rey.' : 'Toca un círculo para mover.');
        return;
      }
      tiembla = { i, t: .3 }; sfx('bad');
      return msg(jaqueEn >= 0 ? 'Tu rey está en jaque y esa pieza no puede ayudarlo.' : enganchada(i) ? 'Esa pieza protege a tu rey: si se mueve, le dan jaque.' : 'Esa pieza está bloqueada. Prueba con otra.');
    }
    if (sel < 0) { if (v && v !== ROCA && !clase()) presenta(Math.abs(v)); return; }
    const l = ops.filter(m => m.de === sel && m.a === i);
    if (l.length > 1 && !p.peones) return elegirPieza(l);
    if (l.length) return animar(l[0]);
    tiembla = { i: sel, t: .3 };
    msg(vetadas.includes(i) ? 'Ahí atacarían a tu rey. Busca otra casilla.' : jaqueEn >= 0 ? 'Con eso tu rey sigue en jaque.' : 'Ahí no puede ir. Toca uno de los círculos.');
  };
  const enganchada = i => { const b = p.b.slice(); b[i] = 0; const k = b.indexOf(6 * p.turno); return k >= 0 && i !== k && atacada(b, k, -p.turno); };

  // ---------- Dibujo ----------
  function geo() { // apaisado: tablero al centro y paneles a los lados; vertical: rival arriba y botones abajo
    const w = cv.width, h = cv.height, d = devicePixelRatio, apaisado = w - h > 250 * d;
    const s = apaisado ? h - 40 * d : Math.min(w - 36 * d, h - 350 * d), x = (w - s) / 2, y = apaisado ? 20 * d : Math.max(195 * d, (h - s) / 2 - 20 * d);
    return { s, x, y, c: s / 8, apaisado, d, xy: i => [x + (i % 8 + .5) * s / 8, y + ((i >> 3) + .5) * s / 8] };
  }
  function colocar() { const g = geo(); ui.classList.toggle('vertical', !g.apaisado); ui.style.setProperty('--tab', `${g.s / g.d + 32}px`); ui.style.setProperty('--arriba', `${g.y / g.d - 16}px`); }
  function pieza(v, x, y, c) {
    const k = c * .96 / 100; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-50, -51); ctx.lineJoin = ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(20,16,50,.28)'; ctx.beginPath(); ctx.ellipse(50, 92, 32, 7, 0, 0, 7); ctx.fill();
    if (v === ROCA) {
      ctx.lineWidth = 5; ctx.strokeStyle = TINTA; ctx.fillStyle = '#9aa3b5'; ctx.beginPath(); ctx.moveTo(14, 88); ctx.lineTo(20, 52); ctx.lineTo(40, 26); ctx.lineTo(66, 30); ctx.lineTo(84, 58); ctx.lineTo(88, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c3cad8'; ctx.beginPath(); ctx.moveTo(26, 56); ctx.lineTo(42, 34); ctx.lineTo(60, 37); ctx.lineTo(48, 56); ctx.closePath(); ctx.fill(); ctx.restore(); return;
    }
    const d = P2[Math.abs(v)], [claro, sombra, det] = COLOR[Math.sign(v)];
    ctx.lineWidth = 9; ctx.strokeStyle = TINTA; d.r.forEach(q => ctx.stroke(q)); // contorno grueso por fuera
    const gr = ctx.createLinearGradient(25, 0, 78, 0); gr.addColorStop(0, claro); gr.addColorStop(.55, claro); gr.addColorStop(1, sombra); ctx.fillStyle = gr;
    ctx.lineWidth = 3; d.r.forEach(q => { ctx.fill(q); ctx.stroke(q); });
    ctx.lineWidth = 4.500; ctx.strokeStyle = det; d.l.forEach(q => ctx.stroke(q));
    if (d.ojo) { ctx.fillStyle = v > 0 ? TINTA : '#fff'; ctx.beginPath(); ctx.arc(...d.ojo, 4.200, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  function estrella(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.lineWidth = r * .16; ctx.lineJoin = 'round'; ctx.strokeStyle = TINTA; ctx.stroke(); }
  function flecha(m, g) {
    const [a, b] = g.xy(m.de), [e, f] = g.xy(m.a), t = Math.atan2(f - b, e - a), c = g.c; ctx.lineCap = ctx.lineJoin = 'round';
    for (const [an, co] of [[.17, TINTA], [.1, '#ffd23f']]) { ctx.lineWidth = c * an; ctx.strokeStyle = co; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(e, f); for (const q of [2.5, -2.5]) { ctx.moveTo(e, f); ctx.lineTo(e + Math.cos(t + q) * c * .3, f + Math.sin(t + q) * c * .3); } ctx.stroke(); }
  }
  function cuadro(dt, now) {
    reloj = now / 1000; const w = cv.width, h = cv.height, g = geo(), { x, y, s, c, d } = g;
    for (const q of [...cola]) { q.s -= dt; if (q.s <= 0 && cola.includes(q)) { cola.splice(cola.indexOf(q), 1); q.f(); } }
    if (anim) { anim.t += dt; if (anim.t >= SEG) llegada(); }
    if (tiembla.t > 0) tiembla.t -= dt;
    esc.fondo(ctx, w, h, reloj);
    if (panel.hidden) {
      madera(ctx, w, h, k => { // el tablero no cambia: se pinta una vez
        k.clearRect(0, 0, w, h); const m = 15 * d;
        k.fillStyle = 'rgba(20,16,60,.35)'; k.beginPath(); k.roundRect(x - m, y - m + 7 * d, s + 2 * m, s + 2 * m, 16 * d); k.fill();
        const gr = k.createLinearGradient(0, y - m, 0, y + s + m); gr.addColorStop(0, '#5b4a8f'); gr.addColorStop(1, '#3a2c66'); k.fillStyle = gr; k.beginPath(); k.roundRect(x - m, y - m, s + 2 * m, s + 2 * m, 16 * d); k.fill();
        k.strokeStyle = 'rgba(255,210,63,.55)'; k.lineWidth = 2 * d; k.beginPath(); k.roundRect(x - 4 * d, y - 4 * d, s + 8 * d, s + 8 * d, 5 * d); k.stroke();
        for (let i = 0; i < 64; i++) { k.fillStyle = ((i >> 3) + i) % 2 ? '#6fa3d8' : '#f6ead0'; k.fillRect(x + i % 8 * c, y + (i >> 3) * c, c + .5, c + .5); }
        k.font = `${Math.max(10 * d, c * (ej?.toca ? .36 : .24))}px 'Lilita One',system-ui`; // letras y números dentro del borde de las casillas
        for (let i = 0; i < 8; i++) { k.fillStyle = i % 2 ? '#3f74ab' : '#fff'; k.textAlign = 'right'; k.textBaseline = 'alphabetic'; k.fillText('abcdefgh'[i], x + (i + 1) * c - 3 * d, y + s - 4 * d); k.fillStyle = i % 2 ? '#fff' : '#3f74ab'; k.textAlign = 'left'; k.textBaseline = 'top'; k.fillText(8 - i, x + 3 * d, y + i * c + 3 * d); }
        k.textBaseline = 'alphabetic';
      }, `${Math.round(x)}-${Math.round(y)}-${!!ej?.toca}`);
      const color = (i, col) => { ctx.fillStyle = col; ctx.fillRect(x + i % 8 * c, y + (i >> 3) * c, c, c); }, late = .5 + .5 * Math.sin(reloj * 5);
      if (marca && !anim) [marca.de, marca.a].forEach(i => color(i, 'rgba(255,214,70,.42)'));
      if (jaqueEn >= 0) color(jaqueEn, `rgba(255,60,80,${.45 + .3 * late})`);
      enPeligro.forEach(i => { const [a, b] = g.xy(i); ctx.strokeStyle = `rgba(255,77,94,${.5 + .5 * late})`; ctx.lineWidth = c * .07; ctx.beginPath(); ctx.roundRect(a - c * .45, b - c * .45, c * .9, c * .9, c * .16); ctx.stroke(); });
      const puede = mio(); if (puede && sel >= 0) color(sel, 'rgba(78,224,107,.6)');
      if (guia) [guia.de, guia.a].forEach(i => color(i, `rgba(255,210,63,${.45 + .25 * late})`));
      estrellas.forEach(i => { const [a, b] = g.xy(i); estrella(a, b, c * (.3 + .03 * late)); });
      p.b.forEach((v, i) => {
        if (!v || anim?.l.some(q => q[0] === i)) return;
        const [a, b] = g.xy(i), tx = tiembla.i === i && tiembla.t > 0 ? Math.sin(tiembla.t * 45) * c * .07 : 0;
        pieza(v, a + tx, b - (sel === i && puede ? c * .05 : 0), c);
      });
      if (puede && sel >= 0) {
        new Set(ops.filter(m => m.de === sel).map(m => m.a)).forEach(i => {
          const [a, b] = g.xy(i), mal = avisos?.has(i), come = p.b[i] || estrellas.includes(i) || i === p.ep && Math.abs(p.b[sel]) === 1; ctx.beginPath();
          if (come) { ctx.arc(a, b, c * .43, 0, 7); for (const [an, co] of [[.13, TINTA], [.08, mal ? '#ff4d5e' : '#4ee06b']]) { ctx.lineWidth = c * an; ctx.strokeStyle = co; ctx.stroke(); } }
          else { ctx.arc(a, b, c * (.17 + .02 * late), 0, 7); ctx.fillStyle = mal ? '#ff4d5e' : '#4ee06b'; ctx.fill(); ctx.lineWidth = 2.5 * d; ctx.strokeStyle = TINTA; ctx.stroke(); }
          if (mal) text(ctx, '!', a, b + c * .1, c * .28);
        });
        vetadas.forEach(i => { const [a, b] = g.xy(i), r = c * .15; ctx.lineCap = 'round'; for (const [an, co] of [[.13, TINTA], [.08, '#ff4d5e']]) { ctx.lineWidth = c * an; ctx.strokeStyle = co; ctx.beginPath(); ctx.moveTo(a - r, b - r); ctx.lineTo(a + r, b + r); ctx.moveTo(a + r, b - r); ctx.lineTo(a - r, b + r); ctx.stroke(); } });
      }
      if (guia) flecha(guia, g);
      if (anim) { const q = Math.min(1, anim.t / SEG), z = q * q * (3 - 2 * q); for (const [de, a, v] of anim.l) { const [e, f] = g.xy(de), [k, l] = g.xy(a), salta = Math.abs(v) === 2 || v !== anim.l[0][2]; pieza(v, e + (k - e) * z, f + (l - f) * z - (salta ? Math.sin(q * Math.PI) * c * .5 : 0), c); } }
    }
    fx.draw(ctx, dt);
  }
  cv.addEventListener('lp-resize', colocar); colocar();
  menu(); bucle(cv, cuadro);
}
