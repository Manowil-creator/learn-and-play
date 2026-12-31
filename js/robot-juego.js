// Programar: guiar al robot Tuerca con bloques. Menú de mundos, tablero, editor con el dedo y «Inventa tu nivel». Las reglas están en robot.js y los niveles en robot-niveles.js.
// Todo se hace tocando (sin arrastrar): se toca una orden y entra donde está el hueco marcado. No hay preguntas entre niveles ni se pierde nada por fallar.
import { load, save, marcarDia, anota, ganaTiempo } from './progress.js';
import { masTiempo } from './gana.js';
import { lee, escribe, ejecuta, mapa, cuenta, ordenes, ramas, camino, python, MAX_REP } from './robot.js';
import { MUNDOS, NIVELES } from './robot-niveles.js';
import { icon } from './art.js';
import { sfx, haptic } from './audio.js';
import { decir as dice } from './speech.js';
import { ponVoz, avisa as aviso, conVoz, JUSTO, TODO } from './voz.js';
import { gasta, vistas, recupera, cuentaPistas, pintaBoton, SIN_PISTAS, MAS_PISTA } from './pistas.js';
const decir = partes => dice(partes, 'hugo'), avisa = (partes, desde = TODO) => aviso(partes, desde, 'hugo'); // quien habla aquí

// ---------- Progreso ----------
const PASAR = 5, PREMIO_MUNDO = 5, HUECOS = 3, ANCHO = 6, ALTO = 5; // niveles de un mundo para abrir el siguiente; estrellas por acabarlo; niveles propios y su tamaño
const VACIO = '>...../....../....../....../.....F', obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const mapaPropio = v => typeof v === 'string' && /^[.#*F><^v/]+$/.test(v) && v.split('/').length === ALTO && v.split('/').every(f => f.length === ANCHO) && /^[^><^v]*[><^v][^><^v]*$/.test(v) && v.split('F').length === 2;
// n: 1 = superado, 2 = superado con un programa corto. mios: mapas inventados. Se valida: puede venir de un archivo importado
export function datos(p) {
  const d = obj(p.robot), n = obj(d.n);
  return { n: Object.fromEntries(NIVELES.filter(x => n[x.id] === 1 || n[x.id] === 2).map(x => [x.id, n[x.id]])), mios: Array.from({ length: HUECOS }, (_, i) => Array.isArray(d.mios) && mapaPropio(d.mios[i]) ? d.mios[i] : ''), giros: d.giros === true };
}
const hechos = (d, m) => m.niveles.filter(x => d.n[x.id]).length;
export const abierto = (d, m, curso) => +curso >= m.desde || hechos(d, m) > 0 || hechos(d, MUNDOS[MUNDOS.indexOf(m) - 1]) >= PASAR;
// Dentro de un mundo se puede dejar un nivel atrás y seguir
export const nivelAbierto = (d, m, i) => i <= hechos(d, m) + 1;
// El siguiente por hacer: detrás del último superado o, si no queda, el primero pendiente
export function siguiente(d, curso, tras = -1) {
  const puede = x => !d.n[x.id] && abierto(d, x.mundo, curso) && nivelAbierto(d, x.mundo, x.mundo.niveles.findIndex(y => y.id === x.id));
  return NIVELES.slice(tras + 1).find(puede) || NIVELES.find(puede) || null;
}
// Apunta un nivel superado y da sus estrellas una sola vez: 1 por superarlo, 1 por el programa corto y 5 al acabar el mundo. Con la solución a la vista, ninguna. limpio: sin ninguna pista
export function apuntaNivel(nivel, corto, ayudado, limpio = !ayudado) {
  const p = load(), d = datos(p), antes = d.n[nivel.id] || 0, vale = corto && !ayudado ? 2 : 1, falta = hechos(d, nivel.mundo) === nivel.mundo.niveles.length;
  d.n[nivel.id] = Math.max(antes, vale);
  const mundo = !falta && hechos(d, nivel.mundo) === nivel.mundo.niveles.length;
  const estrellas = (ayudado ? 0 : (antes ? 0 : 1) + (vale === 2 && antes < 2 ? 1 : 0)) + (mundo ? PREMIO_MUNDO : 0), pista = !antes && limpio && recupera(p, 'r:' + nivel.id);
  p.robot = { ...obj(p.robot), ...d }; p.stars += estrellas;
  if (!antes) { p.played.programar = (p.played.programar || 0) + 1; anota(p, 'programar'); marcarDia(p); }
  const min = ayudado ? 0 : ganaTiempo(p, 'r:' + nivel.id, !antes); save(p); return { estrellas, mundo, pista, min }; // con la solución a la vista, tampoco da minutos
}
const guarda = f => { const p = load(), d = datos(p); f(d); p.robot = { ...obj(p.robot), ...d }; save(p); };

// ---------- Dibujos ----------
const trazo = (d, giro = 0) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" transform="rotate(${giro} 12 12)" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const FLECHA = 'M4 12H19M13 6L19 12L13 18', CURVA = 'M18 20V13Q18 7 12 7H5M9 3L5 7L9 11', VUELTA = 'M19 9A8 8 0 1 0 20 13M20 4V9H15';
const PILA = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="12.500" y="3" width="7" height="5" rx="1.500" fill="#868e96"/><rect x="8" y="6.500" width="16" height="23" rx="4" fill="#ffd43b" stroke="#1d1440" stroke-width="2"/><path d="M8 13V10.500Q8 6.500 12 6.500H20Q24 6.500 24 10.500V13Z" fill="#ef476f" stroke="#1d1440" stroke-width="2"/><path d="M17 15L12.500 21.500H16L15 26.500L19.800 19.500H16.200Z" fill="#1d1440"/></svg>';
const ROBOT = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="20" y="6" width="52" height="18" rx="8" fill="#1d1440"/><rect x="20" y="76" width="52" height="18" rx="8" fill="#1d1440"/><path d="M30 9V21M42 9V21M54 9V21M66 9V21M30 79V91M42 79V91M54 79V91M66 79V91" stroke="#5c7a99" stroke-width="4"/><rect x="12" y="17" width="72" height="66" rx="20" fill="#22b8cf" stroke="#1d1440" stroke-width="5"/><path d="M58 24Q86 26 86 50Q86 74 58 76Q66 50 58 24Z" fill="#1d1440"/><circle cx="72" cy="39" r="8" fill="#fff"/><circle cx="72" cy="61" r="8" fill="#fff"/><circle cx="75" cy="39" r="4" fill="#1d1440"/><circle cx="75" cy="61" r="4" fill="#1d1440"/><circle cx="34" cy="50" r="11" fill="#ffd166" stroke="#1d1440" stroke-width="4"/><path d="M88 42L98 50L88 58Z" fill="#ef476f" stroke="#1d1440" stroke-width="3" stroke-linejoin="round"/></svg>';
const NUT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H17L22 12L17 21H7L2 12Z" fill="#ffd43b" stroke="#1d1440" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="4.200" fill="#fff" stroke="#1d1440" stroke-width="2"/></svg>'; // una tuerca: «Mi orden»
const baldosa = q => `<i class="rb-bald ${q}">${q === 'a' ? 'A' : 'N'}</i>`;
// [nombre, dibujo, color]
const ORDEN = {
  N: ['Arriba', trazo(FLECHA, -90), 'mueve'], S: ['Abajo', trazo(FLECHA, 90), 'mueve'], E: ['Derecha', trazo(FLECHA), 'mueve'], O: ['Izquierda', trazo(FLECHA, 180), 'mueve'],
  A: ['Avanza', trazo(FLECHA), 'mueve'], I: ['Gira a la izquierda', trazo(CURVA), 'gira'], D: ['Gira a la derecha', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${CURVA}" transform="matrix(-1 0 0 1 24 0)" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`, 'gira'],
  J: ['Salta', trazo('M4 18Q12 -2 19 15M13 14L19.500 16L21 9'), 'salta'], rep: ['Repite', trazo(VUELTA), 'repite'], U: ['Hasta la bandera', trazo(VUELTA) + icon('flag'), 'repite'],
  '?r': ['Si hay algo delante', `<b>?</b>${icon('rock')}`, 'si'], '?a': ['Si pisa azul', `<b>?</b>${baldosa('a')}`, 'si'], '?n': ['Si pisa naranja', `<b>?</b>${baldosa('n')}`, 'si'], M: ['Mi orden', NUT, 'mia'],
};
const CORTO = { I: 'Gira izq.', D: 'Gira dcha.', U: 'Hasta', '?r': '¿Algo delante?', '?a': '¿Pisa azul?', '?n': '¿Pisa naranja?' };
const tipo = b => b.k === 'si' ? '?' + b.q : b.k, nueva = k => k === 'rep' ? { k, n: 2, c: [] } : k === 'U' ? { k, c: [] } : k[0] === '?' ? { k: 'si', q: k[1], c: [], e: [] } : { k };

// Pinta un mapa. obst: dibujo de los obstáculos. Los que no tocan ninguna casilla libre no se dibujan, para que se vea el camino
function pintaMapa(caja, texto, mundo, tocar) {
  const M = mapa(texto), libre = (x, y) => x >= 0 && y >= 0 && x < M.w && y < M.h && M.c[y * M.w + x] !== '#', el = document.createElement('div');
  el.className = 'rb-mapa'; el.style.cssText = `--w:${M.w};--h:${M.h};--s1:${mundo.suelo[0]};--s2:${mundo.suelo[1]}`;
  el.innerHTML = M.c.map((c, i) => {
    const x = i % M.w, y = Math.floor(i / M.w), o = c === '#', lejos = o && !tocar && ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => libre(x + a, y + b));
    const dentro = o ? (lejos ? '' : icon(mundo.obst)) : i === M.fin ? icon('flag') : M.pilas.includes(i) ? `<span class="rb-pila">${PILA}</span>` : c !== '.' ? baldosa(c) : '';
    return `<${tocar ? 'button' : 'div'} class="rb-cas ${o ? 'obst' : (x + y) % 2 ? 'b' : 'a'}${lejos ? ' nada' : ''}" data-c="${i}"${tocar ? ` aria-label="Fila ${y + 1}, columna ${x + 1}"` : ''}>${dentro}</${tocar ? 'button' : 'div'}>`;
  }).join('') + `<div class="rb-tuerca" style="--v:0ms"><div class="rb-gira">${ROBOT}</div><em class="rb-duda"></em></div>`;
  caja.replaceChildren(el);
  const mide = () => { const r = caja.getBoundingClientRect(); if (r.width) el.style.setProperty('--c', Math.max(24, Math.floor(Math.min((r.width - 12) / M.w, (r.height - 12) / M.h, 92))) + 'px'); };
  mide(); caja._ro?.disconnect(); if (window.ResizeObserver) { caja._ro = new ResizeObserver(mide); caja._ro.observe(caja); }
  const t = el.querySelector('.rb-tuerca'), g = el.querySelector('.rb-gira'); let ang = 0;
  const pon = (x, y, d) => { t.style.setProperty('--x', x); t.style.setProperty('--y', y); ang += ((d * 90 - ang) % 360 + 540) % 360 - 180; g.style.transform = `rotate(${ang}deg)`; };
  pon(M.x, M.y, M.d);
  if (tocar) el.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => tocar(+b.dataset.c); });
  return { M, el, t, pon, casilla: i => el.querySelector(`[data-c="${i}"]`) };
}

export function robotGame(app, back, curso = '4') {
  let viva = 0; // cambia al salir de una pantalla: lo que quedara en marcha se para
  const arriba = () => window.scrollTo({ top: 0 });

  // ---------- Menú ----------
  function menu(abre) {
    viva++; decir([]);
    const d = datos(load()), sig = siguiente(d, curso), total = Object.keys(d.n).length, foco = abre || sig?.mundo.id;
    app.innerHTML = `<section class="game-screen rb-menu"><div class="mat-cab"><button id="rb-x" class="ghost">◀ Volver</button><h2>${icon('robot')} Programar</h2></div>
      <button class="rb-sigue" id="rb-sigue">${icon('robot')}<span><b>${total ? sig ? 'Seguir' : '¡Todo superado!' : 'Empezar'}</b><small>${sig ? `${sig.mundo.n}: ${sig.t}` : 'Inventa ahora tus propios niveles'}</small></span><em>▶</em></button>
      <p class="hint">Dale órdenes al robot Tuerca y mira qué hace. Si falla, cámbialas y prueba otra vez.</p>${cuentaPistas()}
      ${MUNDOS.map((m, i) => { const ok = abierto(d, m, curso), n = hechos(d, m); return `<details class="rb-mundo" ${m.id === foco ? 'open' : ''}><summary style="--s:${m.suelo[1]}"><i>${ok ? icon(m.ic) : icon('lock')}</i><span><b>${i + 1}. ${m.n}</b><small>${m.idea}</small></span><em>${n === 8 ? icon('trophy', 'art-icon', 'Mundo superado') : `${n} de 8`}</em></summary>
        ${ok ? `<div class="rb-niveles">${m.niveles.map((x, j) => { const v = d.n[x.id], a = v || nivelAbierto(d, m, j); return `<button data-n="${x.id}" class="${v ? 'hecho' : ''} ${sig?.id === x.id ? 'sig' : ''}" ${a ? '' : 'disabled'} aria-label="Nivel ${j + 1}: ${x.t}${v ? ', superado' : ''}"><b>${j + 1}</b><small>${x.t}</small>${v === 2 ? icon('star', 'art-icon', 'Programa corto') : v ? icon('check', 'art-icon', 'Superado') : a ? '' : icon('lock')}</button>`; }).join('')}</div>` : `<p class="hint">Se abre con ${PASAR} niveles de «${MUNDOS[i - 1].n}».</p>`}</details>`; }).join('')}
      <h3>${icon('pencil')} Inventa tu nivel</h3><p class="hint">Dibuja un mapa, prográmalo y rétale a alguien a superarlo.</p>
      <div class="rb-mios">${d.mios.map((m, i) => `<button data-mio="${i}">${icon(m ? 'map' : 'pencil')}<b>${m ? `Mi nivel ${i + 1}` : 'Nuevo'}</b></button>`).join('')}</div></section>`;
    const $ = s => app.querySelector(s);
    $('#rb-x').onclick = () => { viva++; decir([]); back(); };
    $('#rb-sigue').onclick = () => { sfx('click'); if (sig) jugar(sig); else inventar(0); };
    app.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => { sfx('click'); jugar(NIVELES.find(x => x.id === b.dataset.n)); }; });
    app.querySelectorAll('[data-mio]').forEach(b => { b.onclick = () => { sfx('click'); inventar(+b.dataset.mio); }; });
    ponVoz($('.rb-menu'));
    if (abre) app.querySelector('.rb-mundo[open]').scrollIntoView({ block: 'start' }); else arriba();
  }

  // ---------- Jugar un nivel ----------
  // salir: adónde vuelve; los niveles inventados no llevan mundo, ni pista, ni estrellas
  function jugar(nivel, salir = () => menu(nivel.mundo.id)) {
    const yo = ++viva, mundo = nivel.mundo || MUNDOS[3], propio = !nivel.mundo, d0 = datos(load()), idx = propio ? -1 : mundo.niveles.findIndex(x => x.id === nivel.id);
    const guiado = idx === 0 && !d0.n[nivel.id], conMia = nivel.b.includes('M');
    let prog = lee(nivel.ini || ''), cur, sel = null, atras = [], run = null, vista = 0, tab = null, pistas = 0, ayudado = false, chips = new Map(), rojo = null;
    cur = { l: conMia && !prog.f.length ? prog.f : prog.m, i: 99 }; cur.i = cur.l.length;
    app.innerHTML = `<section class="rb" aria-label="${nivel.t}"><header class="rb-top"><button id="rb-x" class="ghost" aria-label="Volver a los niveles">◀</button><h2>${propio ? '' : `<small>${mundo.n} · ${idx + 1} de 8</small>`}${nivel.t}</h2><button id="rb-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header>
      <p class="rb-msg" id="rb-msg" role="status" aria-live="polite"></p>
      <div class="rb-izq">${nivel.m.length > 1 ? `<div class="rb-tabs" role="group" aria-label="Mapas">${nivel.m.map((_, i) => `<button data-tab="${i}">Mapa ${i + 1}</button>`).join('')}</div>` : ''}<div class="rb-tablero" id="rb-tab"></div></div>
      <div class="rb-der"><div class="rb-prog" id="rb-prog"></div>
      <div class="rb-paleta" role="group" aria-label="Órdenes">${nivel.b.map(k => { const [n, dib, c] = ORDEN[k]; return `<button data-k="${k}" class="rb-o ${c}" aria-label="${n}"><span>${dib}</span><small>${CORTO[k] || n}</small></button>`; }).join('')}</div>
      <div class="rb-mandos"><button id="rb-borra" aria-label="Borrar la orden elegida o la última">${icon('trash')}<small>Borrar</small></button><button id="rb-atras" aria-label="Deshacer">${trazo('M9 5L4 10L9 15M4 10H14Q20 10 20 15Q20 19 15 19')}<small>Deshacer</small></button>${propio ? '' : `<button id="rb-pista" aria-label="Pista">${icon('bulb')}<small>Pista</small></button>`}<button id="rb-paso" aria-label="Paso a paso">${trazo('M5 5L14 12L5 19ZM19 5V19')}<small>Paso</small></button><button id="rb-ya" class="rb-ya">▶ ¡Ya!</button></div></div></section>`;
    // Lo que pide el mapa más grande; el resto de la pantalla es para el programa
    const ancho = Math.min(innerWidth, 760) - 32, alto = Math.max(...nivel.m.map(m => { const M = mapa(m); return M.h * Math.min(ancho / M.w, 72); })) + (nivel.m.length > 1 ? 64 : 14); app.querySelector('.rb').style.setProperty('--alto', Math.max(170, Math.round(alto)) + 'px');
    const $ = s => app.querySelector(s), dile = (t, clase = '') => { const m = $('#rb-msg'); m.textContent = t; m.className = 'rb-msg ' + clase; }, enPie = () => viva === yo && $('.rb');
    const tablero = i => { vista = i; tab = pintaMapa($('#rb-tab'), nivel.m[i], mundo); app.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tab === i)); };

    // ----- El programa -----
    function lista(l, caja) {
      l.forEach((b, i) => {
        if (cur.l === l && cur.i === i) { const m = document.createElement('i'); m.className = 'rb-aqui'; caja.append(m); }
        caja.append(orden(b, l, i));
      });
      const h = document.createElement('button'); h.className = 'rb-hueco' + (cur.l === l && cur.i >= l.length && !sel ? ' aqui' : ''); h.textContent = '+'; h.setAttribute('aria-label', 'Poner órdenes aquí');
      h.onclick = e => { e.stopPropagation(); para(); sel = null; cur = { l, i: l.length }; pinta(); }; caja.append(h);
    }
    function orden(b, l, i) {
      const [n, dib, c] = ORDEN[tipo(b)], el = document.createElement('div'), cab = document.createElement('button');
      el.className = `rb-b ${c}${b.c ? ' caja' : ''}${sel === b ? ' sel' : ''}${rojo === b ? ' mal' : ''}`; cab.className = 'rb-cab'; cab.innerHTML = `<span>${dib}</span>${b.c ? `<small>${b.k === 'rep' ? 'Repite' : CORTO[tipo(b)] === 'Hasta' ? 'Hasta la bandera' : CORTO[tipo(b)]}</small>` : ''}`;
      cab.setAttribute('aria-label', n + (b.k === 'rep' ? ` ${b.n} veces` : '')); cab.setAttribute('aria-pressed', sel === b);
      cab.onclick = () => { para(); sel = sel === b ? null : b; cur = { l, i: i + 1 }; sfx('click'); pinta(); };
      const fila = document.createElement('div'); fila.className = 'rb-fila'; fila.append(cab); el.append(fila); chips.set(b, el);
      if (b.k === 'rep') { const n = document.createElement('span'); n.className = 'rb-num'; n.innerHTML = `<button data-m="-1" aria-label="Una vez menos" ${b.n <= 2 ? 'disabled' : ''}>−</button><b>${b.n}</b><button data-m="1" aria-label="Una vez más" ${b.n >= MAX_REP ? 'disabled' : ''}>+</button>`; n.querySelectorAll('button').forEach(x => { x.onclick = () => { para(); apunta(); b.n += +x.dataset.m; sfx('click'); pinta(); }; }); fila.append(n); }
      ramas(b).forEach((r, j) => { const q = document.createElement('div'); q.className = 'rb-dentro'; if (b.k === 'si') q.insertAdjacentHTML('beforeend', `<small class="rb-sino">${j ? 'No' : 'Sí'}</small>`); lista(r, q); el.append(q); });
      return el;
    }
    const apunta = () => { atras.push(escribe(prog)); if (atras.length > 60) atras.shift(); };
    function pinta() {
      chips = new Map(); const caja = $('#rb-prog'), y = caja.scrollTop, n = cuenta(prog); caja.replaceChildren();
      if (conMia) { const f = document.createElement('div'); f.className = 'rb-def'; f.innerHTML = `<small>${NUT} Mi orden</small>`; lista(prog.f, f); caja.append(f); }
      const m = document.createElement('div'); m.className = 'rb-lista'; if (conMia) m.innerHTML = '<small>Programa</small>'; lista(prog.m, m); caja.append(m);
      caja.insertAdjacentHTML('beforeend', `<p class="rb-cuenta">${n} de ${nivel.max} órdenes</p>`); caja.scrollTop = y;
      caja.querySelector('.rb-aqui,.rb-hueco.aqui,.sel')?.scrollIntoView({ block: 'nearest' });
      const dentroF = ordenes({ m: prog.f, f: [] }), enMia = cur.l === prog.f || dentroF.some(b => ramas(b).includes(cur.l));
      app.querySelectorAll('[data-k]').forEach(b => { b.disabled = n >= nivel.max || (b.dataset.k === 'M' && enMia); });
      $('#rb-borra').disabled = !n; $('#rb-atras').disabled = !atras.length; $('#rb-ya').innerHTML = run?.auto ? '■ Parar' : '▶ ¡Ya!';
      guia();
    }
    // En el primer nivel de cada mundo se ilumina lo que toca
    function guia() {
      app.querySelectorAll('.rb .toca').forEach(b => b.classList.remove('toca')); if (!guiado || run || nivel.ini) return;
      const van = ordenes(prog).map(tipo), meta = ordenes(lee(nivel.sol)), falta = meta.map(tipo).find((k, i, a) => van.filter(x => x === k).length < a.slice(0, i + 1).filter(x => x === k).length);
      const rep = meta.find(b => b.k === 'rep'), mio = ordenes(prog).find(b => b.k === 'rep');
      (falta ? $(`[data-k="${falta}"]`) : rep && mio && mio.n < rep.n ? $('[data-m="1"]') : $('#rb-ya'))?.classList.add('toca');
    }
    function mete(k) {
      para(); if (cuenta(prog) >= nivel.max) return; apunta(); const b = nueva(k); cur.l.splice(cur.i, 0, b); sel = null; rojo = null;
      cur = b.c ? { l: b.c, i: 0 } : { l: cur.l, i: Math.min(cur.i, cur.l.length - 1) + 1 };
      sfx('click'); if (conVoz()) avisa([ORDEN[k][0]]); pinta();
      if (cuenta(prog) >= nivel.max) dile('Ya no caben más órdenes. Dale a «¡Ya!» o borra alguna.');
    }
    // Borra la orden elegida; si no hay, la de antes del hueco; y si el hueco está al principio de una caja, la caja
    function borra() {
      para(); const listas = [prog.m, prog.f, ...ordenes(prog).flatMap(ramas)]; let b = sel || cur.l[cur.i - 1];
      if (!b) b = ordenes(prog).find(x => ramas(x).includes(cur.l)); if (!b) { cur = { l: prog.m, i: prog.m.length }; b = prog.m.at(-1); } if (!b) return dile('Toca primero la orden que quieras borrar.', 'pista');
      apunta(); const l = listas.find(x => x.includes(b)), i = l.indexOf(b); l.splice(i, 1); cur = { l, i }; sel = rojo = null; sfx('pop'); pinta();
    }
    function carga(texto) { prog = lee(texto); sel = rojo = null; cur = { l: prog.m, i: prog.m.length }; pinta(); }

    // ----- Ejecutar -----
    function para() { if (run) { clearTimeout(run.reloj); run = null; tablero(vista); } if (rojo) { rojo = null; tablero(vista); } chips.forEach(e => e.classList.remove('ahora', 'mal')); if ($('#rb-ya')) $('#rb-ya').textContent = '▶ ¡Ya!'; }
    function empieza(auto) {
      para(); sel = null; if (!cuenta({ m: prog.m, f: [] })) { pinta(); return dile(conMia && prog.f.length ? 'Has escrito «Mi orden», pero falta usarla en el programa.' : 'Primero pon alguna orden.', 'pista'); }
      run = { i: 0, mi: 0, auto, res: nivel.m.map(m => ejecuta(prog, m)) }; tablero(0); pinta(); dile(nivel.m.length > 1 ? 'Mapa 1…' : 'Mira qué hace Tuerca…'); if (auto) run.reloj = setTimeout(sigue, 350); else sigue();
    }
    function sigue() {
      if (!run || !enPie()) return; const r = run.res[run.mi], e = r.ev[run.i++]; clearTimeout(run.reloj);
      chips.forEach(x => x.classList.remove('ahora')); tab.t.querySelector('.rb-duda').textContent = '';
      if (!e) return acaba(r);
      const c = chips.get(e.b); if (c) { c.classList.add('ahora'); c.scrollIntoView({ block: 'nearest' }); }
      const v = r.ev.length > 24 ? 260 : 430; tab.t.style.setProperty('--v', v * .8 + 'ms');
      tab.pon(e.x, e.y, e.d); tab.t.classList.remove('salta', 'choca'); void tab.t.offsetWidth;
      if (e.t === 'salta') { tab.t.classList.add('salta'); sfx('pop'); } else if (e.t === 'choca') { tab.t.style.setProperty('--hx', Math.sign(e.hx - e.x)); tab.t.style.setProperty('--hy', Math.sign(e.hy - e.y)); tab.t.classList.add('choca'); sfx('land'); haptic(30); }
      else if (e.t === 'mira') tab.t.querySelector('.rb-duda').textContent = e.si ? '¡Sí!' : 'No';
      if (e.pila >= 0) { const p = tab.casilla(e.pila).querySelector('.rb-pila'), yaRun = run; setTimeout(() => { p?.classList.add('fuera'); if (run === yaRun) sfx('coin'); }, v * .5); }
      if (run.i >= r.ev.length && r.por === 'bucle') return acaba(r);
      if (run.auto) run.reloj = setTimeout(sigue, v);
      else dile(run.i < r.ev.length ? `Paso ${run.i}: ${ORDEN[tipo(e.b)][0].toLowerCase()}. Toca «Paso» otra vez.` : 'Último paso. Toca «Paso» para ver el resultado.');
    }
    function acaba(r) {
      if (r.ok && run.mi < nivel.m.length - 1) { const f = () => { if (!run || !enPie()) return; run.mi++; run.i = 0; tablero(run.mi); dile(`¡Mapa ${run.mi} superado! Ahora, el mapa ${run.mi + 1}…`, 'bien'); if (run.auto) run.reloj = setTimeout(sigue, 700); }; if (run.auto) run.reloj = setTimeout(f, 500); else f(); return; }
      const donde = nivel.m.length > 1 ? `En el mapa ${run.mi + 1}: ` : ''; clearTimeout(run.reloj); run = null; $('#rb-ya').textContent = '▶ ¡Ya!';
      if (r.ok) return gana();
      rojo = r.b || true; if (r.b) chips.get(r.b)?.classList.add('mal'); sfx('bad');
      const t = donde + { choca: '¡Toc! Por ahí no puede pasar. Mira la orden en rojo.', pilas: r.faltan === 1 ? 'Ha llegado, pero falta una pila.' : `Ha llegado, pero faltan ${r.faltan} pilas.`, bucle: 'Tuerca da vueltas sin parar: así no acaba nunca.', vacio: 'Tuerca no se ha movido.', lejos: r.paso ? 'Ha pasado por la bandera, pero no se ha parado allí. ¿Sobra algo?' : 'Se acabaron las órdenes y no ha llegado. ¿Qué falta?' }[r.por];
      dile(t, 'pista'); avisa([t], JUSTO);
    }
    function gana() {
      const n = cuenta(prog), meta = propio ? n : cuenta(lee(nivel.sol)), corto = n <= meta, da = propio ? { estrellas: 0 } : apuntaNivel(nivel, corto, ayudado, !pistas), d = datos(load()), otra = propio ? null : siguiente(d, curso, NIVELES.findIndex(x => x.id === nivel.id));
      tab.t.classList.add('baila'); sfx('win'); haptic(40);
      const h = da.mundo ? `¡Mundo «${mundo.n}» superado!` : '¡Lo has conseguido!';
      const t = propio ? 'Tu nivel se puede superar. ¡Rétale a alguien de casa!' : ayudado ? 'Ahora ya sabes cómo se hace. Bórralo cuando quieras y prueba tú.' : corto ? `Con ${n} ${n === 1 ? 'orden' : 'órdenes'}. ¡Programa corto!` : `Has usado ${n} órdenes. También se puede con ${meta}. ¿Lo intentas?`;
      const c = document.createElement('div'); c.className = 'rb-fin'; c.innerHTML = `<div role="dialog" aria-label="${h}">${icon(da.mundo ? 'trophy' : 'robot')}<h3>${h}</h3><p>${t}</p>${da.estrellas || da.pista || da.min ? `<p class="rb-mas">${da.estrellas ? `+${da.estrellas} ${icon('star', 'art-icon', 'estrellas')}` : ''}${masTiempo(da.min)}${da.pista ? ' ' + MAS_PISTA : ''}</p>` : ''}
        ${+curso >= 3 ? `<details><summary>Así se escribe en Python</summary><pre>${python(prog)}</pre></details>` : ''}<div class="row">${otra ? `<button id="rb-otra">${otra.mundo === mundo ? 'Siguiente' : otra.mundo.n} ▶</button>` : ''}<button id="rb-rep" class="ghost">↻ ${corto ? 'Otra vez' : 'Mejorarlo'}</button><button id="rb-lista" class="ghost">${propio ? 'Volver al mapa' : 'Niveles'}</button></div></div>`;
      setTimeout(() => { if (!enPie()) return; $('.rb').append(c); (c.querySelector('#rb-otra') || c.querySelector('#rb-lista')).focus({ preventScroll: true });
        if (otra) c.querySelector('#rb-otra').onclick = () => { sfx('click'); jugar(otra); };
        c.querySelector('#rb-rep').onclick = () => { c.remove(); tablero(0); dile(nivel.p); pinta(); }; c.querySelector('#rb-lista').onclick = salir; avisa([h, t]); }, 700);
    }
    // Tres ayudas, de menos a más: una frase, el camino pintado y la solución (que no da estrellas). Cada una gasta una pista del día; las que ya vio hoy en este nivel, no
    function pista() {
      para(); const clave = 'r:' + nivel.id;
      if (pistas < 3) { if (pistas >= vistas(load(), clave) && !gasta(clave)) return dile(SIN_PISTAS, 'pista'), avisa([SIN_PISTAS], JUSTO); pistas++; pintaBoton($('#rb-pista'), pistas > 1 ? 'Solución' : 'Pista'); }
      if (pistas === 1) { dile(nivel.h, 'pista'); avisa([nivel.h], JUSTO); return; }
      if (pistas === 2) { const M = tab.M; [...new Set(ejecuta(lee(nivel.sol), nivel.m[vista]).ev.map(e => e.y * M.w + e.x))].forEach(i => tab.casilla(i).classList.add('camino')); return dile('Este es el camino. Si tocas otra vez, verás una solución.', 'pista'); }
      apunta(); ayudado = true; carga(nivel.sol); dile('Esta es una solución. Dale a «¡Ya!» y mira cómo funciona.', 'pista');
    }

    $('#rb-x').onclick = () => { para(); decir([]); salir(); };
    $('#rb-oye').onclick = () => decir([$('#rb-msg').textContent.replace(/^(Mira qué|Mapa).*…$/, nivel.p)]);
    app.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => mete(b.dataset.k); });
    app.querySelectorAll('[data-tab]').forEach(b => { b.onclick = () => { para(); tablero(+b.dataset.tab); }; });
    $('#rb-borra').onclick = borra;
    $('#rb-atras').onclick = () => { para(); if (atras.length) { sfx('click'); carga(atras.pop()); } };
    if (!propio) { $('#rb-pista').onclick = pista; pintaBoton($('#rb-pista')); }
    $('#rb-paso').onclick = () => { if (run) { run.auto = false; clearTimeout(run.reloj); $('#rb-ya').textContent = '▶ ¡Ya!'; sigue(); } else empieza(false); };
    $('#rb-ya').onclick = () => { if (run?.auto) { para(); pinta(); return dile(nivel.p); } if (run) { run.auto = true; $('#rb-ya').textContent = '■ Parar'; return sigue(); } empieza(true); };
    tablero(0); pinta(); dile(nivel.p); avisa([nivel.p], JUSTO);
  }

  // ---------- Inventa tu nivel ----------
  const FLECHAS = ['N', 'S', 'E', 'O', 'rep'], GIROS = ['A', 'I', 'D', 'J', 'rep', 'U', '?r'];
  function inventar(n) {
    viva++; let d = datos(load()), m = d.mios[n] || VACIO, util = '#';
    const HERR = [['#', icon('rock'), 'Roca'], ['*', PILA, 'Pila'], ['F', icon('flag'), 'Bandera'], ['>', ROBOT, 'Tuerca'], ['.', icon('trash'), 'Quitar']];
    app.innerHTML = `<section class="rb rb-crea" style="--alto:62vh" aria-label="Inventa tu nivel"><header class="rb-top"><button id="rb-x" class="ghost" aria-label="Volver">◀</button><h2>Mi nivel ${n + 1}</h2><button id="rb-limpia" class="ghost" aria-label="Empezar de nuevo">${icon('trash')}</button></header>
      <p class="rb-msg" id="rb-msg" role="status" aria-live="polite">Elige una cosa y toca el mapa para ponerla.</p><div class="rb-izq"><div class="rb-tablero" id="rb-tab"></div></div>
      <div class="rb-der"><div class="rb-paleta" role="group" aria-label="Qué poner">${HERR.map(([k, dib, t]) => `<button data-h="${k}" class="rb-o"><span>${dib}</span><small>${t}</small></button>`).join('')}</div>
      <div class="rb-modo" role="group" aria-label="Con qué se programa"><button data-g="0">Con flechas</button><button data-g="1">Con giros y saltos</button></div><div class="rb-mandos"><button id="rb-ya" class="rb-ya">▶ Probar</button></div></div></section>`;
    const $ = s => app.querySelector(s), dile = (t, c = '') => { $('#rb-msg').textContent = t; $('#rb-msg').className = 'rb-msg ' + c; };
    const marca = () => { app.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === util)); app.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.g === '1') === d.giros)); };
    const pinta = () => pintaMapa($('#rb-tab'), m, MUNDOS[3], pon);
    function pon(i) {
      const f = m.split('/').join('').split(''), v = f[i], robot = '>v<^'.includes(v);
      if (util === '>') { if (robot) f[i] = '>v<^'['>v<^'.indexOf(v) + 1] || '>'; else if (v === 'F') return dile('Ahí está la bandera. Ponlo en otra casilla.', 'pista'); else { const j = f.findIndex(x => '>v<^'.includes(x)); f[i] = f[j]; f[j] = '.'; } }
      else if (robot || v === 'F') return dile(robot ? 'Ahí está Tuerca. Muévelo con su botón.' : 'Ahí está la bandera. Muévela con su botón.', 'pista');
      else if (util === 'F') { f[f.indexOf('F')] = '.'; f[i] = 'F'; }
      else if (util === '*' && v !== '*' && f.filter(x => x === '*').length >= 6) return dile('Seis pilas son bastantes.', 'pista');
      else f[i] = v === util ? '.' : util;
      m = f.join('').match(new RegExp(`.{${ANCHO}}`, 'g')).join('/'); sfx('click'); guarda(x => { x.mios[n] = m; }); pinta(); app.querySelector(`[data-c="${i}"]`).focus({ preventScroll: true }); dile(util === '>' ? 'Toca a Tuerca otra vez para que mire a otro lado.' : 'Cuando acabes, dale a «Probar».');
    }
    app.querySelectorAll('[data-h]').forEach(b => { b.onclick = () => { util = b.dataset.h; sfx('click'); marca(); }; });
    app.querySelectorAll('[data-g]').forEach(b => { b.onclick = () => { d.giros = b.dataset.g === '1'; guarda(x => { x.giros = d.giros; }); sfx('click'); marca(); }; });
    $('#rb-x').onclick = () => menu();
    $('#rb-limpia').onclick = () => { const antes = m; m = VACIO; guarda(x => { x.mios[n] = ''; }); pinta(); $('#rb-msg').innerHTML = 'Mapa vacío. <button id="rb-vuelve" class="ghost">Recuperar el de antes</button>'; $('#rb-vuelve').onclick = () => { m = antes; guarda(x => { x.mios[n] = m; }); pinta(); dile('Aquí lo tienes otra vez.'); }; };
    $('#rb-ya').onclick = () => {
      if (camino(m, d.giros) < 0) { sfx('bad'); return dile('Así no se puede: hay algo que cierra el paso. Quita alguna roca.', 'pista'); }
      guarda(x => { x.mios[n] = m; }); jugar({ id: 'mio', t: `Mi nivel ${n + 1}`, p: 'Este nivel es tuyo. ¿Sabes resolverlo?', m: [m], b: d.giros ? GIROS : FLECHAS, max: 30 }, () => inventar(n));
    };
    pinta(); marca();
  }
  menu();
}
