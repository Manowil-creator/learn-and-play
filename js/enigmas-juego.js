// «La mansión de los enigmas» en pantalla: seis salas con ocho enigmas cada una y un enigma nuevo cada día. Las reglas, los niveles y las soluciones están en enigmas.js.
// No hay tiempo ni se pierde nada por fallar. La pista da el siguiente paso de verdad, contando con lo que ya ha hecho el niño, y hay cinco al día (pistas.js).
import { load, save, marcarDia, anota, localDay, cursoActual, ganaTiempo } from './progress.js';
import { masTiempo } from './gana.js';
import * as E from './enigmas.js';
import { icon } from './art.js';
import { sfx, haptic } from './audio.js';
import { decir as dice, paraVoz } from './speech.js';
import { ponVoz, avisa as aviso, JUSTO, TODO } from './voz.js';
import { botonPista, cuentaPistas, recupera, MAS_PISTA } from './pistas.js';
const decir = partes => dice(partes, 'hugo'), avisa = (partes, desde = TODO) => aviso(partes, desde, 'hugo'); // quien habla aquí

// ---------- Progreso ----------
const PREMIO_SALA = 5, PREMIO_DIA = 2, { SALAS, NIVELES } = E;
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, salaDe = v => SALAS.find(s => s.id === v.sala);
// n: 1 = resuelto con ayuda, 2 = resuelto sin pistas. dia: último enigma del día resuelto. Se valida: puede venir de un archivo importado
export function datos(p) { const d = obj(p.enigmas), n = obj(d.n); return { n: Object.fromEntries(NIVELES.filter(x => n[x.id] === 1 || n[x.id] === 2).map(x => [x.id, n[x.id]])), dia: typeof d.dia === 'string' ? d.dia : '' }; }
const hechos = (d, s) => s.niveles.filter(x => d.n[x.id]).length;
// Los mayores no tienen que pasar por los más fáciles
export const inicio = curso => +curso <= 2 ? 0 : +curso <= 4 ? 2 : 4;
export const abierto = (d, s, i, curso) => i <= inicio(curso) + 1 + s.niveles.filter((x, j) => j >= inicio(curso) && d.n[x.id]).length;
const pendiente = (d, s, curso) => s.niveles.find((x, i) => !d.n[x.id] && i >= inicio(curso)) || s.niveles.find(x => !d.n[x.id]);
// Para seguir se propone la sala con menos enigmas resueltos, y así van cambiando
export const siguiente = (d, curso) => { const s = SALAS.filter(x => hechos(d, x) < x.niveles.length).sort((a, b) => hechos(d, a) - hechos(d, b))[0]; return s ? pendiente(d, s, curso) : null; };
export function apunta(v, ayudado) {
  const p = load(), d = datos(p), hoy = localDay(); let estrellas = 0, sala = false, nuevo = false, pista = false;
  if (v.id === 'dia') { if (d.dia !== hoy) { d.dia = hoy; estrellas = PREMIO_DIA; nuevo = true; } }
  else {
    const s = salaDe(v), antes = d.n[v.id] || 0, llena = hechos(d, s) === s.niveles.length; nuevo = !antes;
    d.n[v.id] = Math.max(antes, ayudado ? 1 : 2); sala = !llena && hechos(d, s) === s.niveles.length;
    estrellas = d.n[v.id] - antes + (sala ? PREMIO_SALA : 0);
  }
  p.enigmas = { ...obj(p.enigmas), ...d }; p.stars += estrellas;
  if (nuevo) { pista = !ayudado && recupera(p, 'e:' + v.id); p.played.enigmas = (p.played.enigmas || 0) + 1; anota(p, 'enigmas'); marcarDia(p); }
  const min = ganaTiempo(p, 'e:' + v.id, nuevo); save(p); return { estrellas, sala, pista, min };
}

// ---------- Dibujos ----------
const TINTA = '#1d1440', S = `stroke="${TINTA}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
export function monstruo({ color, ojos, cuernos, gorro }) {
  const x = [[], [50], [36, 64], [26, 50, 74]][ojos], r = ojos === 1 ? 15 : ojos === 2 ? 11 : 9;
  return `<svg viewBox="0 0 100 104" aria-hidden="true"><path d="M32 92V100M68 92V100" ${S} stroke-width="7"/>
    ${cuernos ? `<path d="M22 40Q4 34 8 10Q20 16 34 28ZM78 40Q96 34 92 10Q80 16 66 28Z" fill="#ffe8cc" ${S}/>` : ''}
    <path d="M50 22Q88 22 90 62Q92 95 72 95Q62 95 60 90Q50 98 40 90Q38 95 28 95Q8 95 10 62Q12 22 50 22Z" fill="${E.COLORES[color]}" ${S}/>
    ${gorro ? `<path d="M27 31Q30 5 50 5Q70 5 73 31Z" fill="#7048e8" ${S}/><rect x="22" y="26" width="56" height="10" rx="5" fill="#fff" ${S}/><circle cx="50" cy="6" r="6" fill="#fff" ${S}/>` : ''}
    ${x.map(c => `<circle cx="${c}" cy="54" r="${r}" fill="#fff" ${S}/><circle cx="${c}" cy="55" r="${r / 2.4}" fill="${TINTA}"/>`).join('')}
    <path d="M34 75Q50 88 66 75Z" fill="#fff" ${S}/></svg>`;
}
const describe = m => `Monstruo ${m.color}, con ${['', 'un ojo', 'dos ojos', 'tres ojos'][m.ojos]}${m.cuernos ? ', con cuernos' : ''}${m.gorro ? ', con gorro' : ''}`;
// Cada sala enciende su ventana según lo que lleva resuelto. l: de 0 a 1, una por sala
export function mansionSVG(l) {
  const V = [[90, 114], [134, 114], [178, 114], [241, 48], [104, 76], [164, 76]];
  return `<svg viewBox="0 0 320 170" class="ti-puesto" role="img" aria-label="La mansión: ${l.filter(x => x === 1).length} de 6 salas encendidas" preserveAspectRatio="xMidYMax meet"><rect x="-800" y="-400" width="1920" height="570" fill="#2b2d6e"/>
    <circle cx="44" cy="34" r="17" fill="#fff3bf"/><circle cx="52" cy="29" r="15" fill="#2b2d6e"/><path d="M20 78h.1M92 18h.1M150 12h.1M286 22h.1M300 70h.1M190 26h.1" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="-800" y="146" width="1920" height="24" fill="#2f7d4f"/>
    <rect x="76" y="62" width="150" height="88" fill="#8c6bd6" ${S}/><path d="M64 64L88 34H214L238 64Z" fill="#4a2f8a" ${S}/><rect x="216" y="30" width="56" height="120" fill="#7a58c9" ${S}/><path d="M208 32L244 2L280 32Z" fill="#4a2f8a" ${S}/>
    <path d="M232 150V122Q244 108 256 122V150Z" fill="#e8a25c" ${S}/><circle cx="251" cy="136" r="2.500" fill="${TINTA}"/>
    ${V.map(([x, y], i) => `<rect x="${x - (i === 3 ? 10 : 0)}" y="${y}" width="26" height="24" rx="4" fill="#2b2d6e" ${S}/><rect x="${x - (i === 3 ? 10 : 0)}" y="${y}" width="26" height="24" rx="4" fill="#ffd43b" opacity="${(l[i] || 0) && .25 + l[i] * .75}" ${S}/><path d="M${x + 13 - (i === 3 ? 10 : 0)} ${y}V${y + 24}M${x - (i === 3 ? 10 : 0)} ${y + 12}h26" ${S} stroke-width="2"/>`).join('')}</svg>`;
}
const ventana = '<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="6" y="6" width="48" height="48" rx="8" class="en-cristal" stroke="#1d1440" stroke-width="4"/><path d="M30 6V54M6 30H54" stroke="#1d1440" stroke-width="3"/></svg>';
const NOMBRE = { dog: 'el perro', cat: 'el gato', fox: 'el zorro', duck: 'el pato', ball: 'el balón', rabbit: 'el conejo', carrot: 'la zanahoria', mouse: 'un ratón', cheese: 'el queso', elephant: 'un elefante', ovejita: 'una oveja', wolf: 'un lobo' };
const lista = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l.at(-1)}`, a = n => ('a ' + n).replace(/^a el /, 'al ');
const litros = n => `${n} ${n === 1 ? 'litro' : 'litros'}`;

export function enigmasGame(app, back, curso = cursoActual()) {
  let viva = 0, oida = -1, voz = '';
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f);
  const di = (t, clase = '') => { const m = $('#en-msg'); if (!m) return; m.innerHTML = `<span>${t}</span>`; m.className = 'rb-msg ' + clase; voz = paraVoz(t); avisa([voz], clase === 'pista' || oida !== viva ? JUSTO : TODO); oida = viva; }; // lo justo: lo primero de cada pantalla y las pistas

  // ---------- Menú ----------
  function menu(abre) {
    viva++; decir([]); const d = datos(load()), sig = siguiente(d, curso), n = SALAS.map(s => hechos(d, s)), llaves = n.filter(x => x === 8).length, foco = abre || sig?.sala, hoy = d.dia === localDay();
    app.innerHTML = `<section class="game-screen en-menu"><div class="mat-cab"><button id="en-x" class="ghost">◀ Volver</button><h2>${icon('mansion')} Enigmas</h2></div>
      <div class="ti-marco">${mansionSVG(n.map(x => x / 8))}</div>
      ${sig ? `<button class="rb-sigue" id="en-sigue">${icon(salaDe(sig).ic)}<span><b>${n.some(Boolean) ? 'Seguir' : 'Entrar'}</b><small>${salaDe(sig).n}: ${salaDe(sig).lema}</small></span><em>▶</em></button>` : ''}
      <button class="rb-sigue en-hoy" id="en-hoy">${icon('calendar')}<span><b>Enigma de hoy</b><small>${hoy ? 'Ya lo has resuelto. Mañana hay otro' : 'Uno distinto cada día'}</small></span>${hoy ? icon('check', 'art-icon', 'Resuelto') : '<em>▶</em>'}</button>
      <p class="hint">${llaves === 6 ? '¡Tienes las seis llaves! La mansión entera está encendida.' : 'Resuelve los enigmas de cada sala para encender su ventana y ganar su llave.'}</p>${cuentaPistas()}
      ${SALAS.map((s, j) => `<details class="rb-mundo" ${s.id === foco ? 'open' : ''}><summary style="--s:${s.color}"><i>${icon(s.ic)}</i><span><b>${s.n}</b><small>${s.lema}</small></span><em>${n[j] === 8 ? icon('llave', 'art-icon', 'Tienes la llave') : `${n[j]} de 8`}</em></summary><div class="rb-niveles">${s.niveles.map((x, i) => { const v = d.n[x.id], ok = v || abierto(d, s, i, curso); return `<button data-n="${x.id}" class="${v ? 'hecho' : ''} ${sig?.id === x.id ? 'sig' : ''}" ${ok ? '' : 'disabled'} aria-label="${s.n}, enigma ${i + 1}${v ? ', resuelto' : ''}"><b>${i + 1}</b>${v === 2 ? icon('star', 'art-icon', 'Sin pistas') : v ? icon('check', 'art-icon', 'Resuelto') : ok ? '' : icon('lock')}</button>`; }).join('')}</div></details>`).join('')}</section>`;
    $('#en-x').onclick = () => { viva++; decir([]); back(); };
    if (sig) $('#en-sigue').onclick = () => { sfx('click'); jugar(sig); };
    $('#en-hoy').onclick = () => { sfx('click'); jugar(E.delDia(localDay(), curso)); };
    todos('[data-n]', b => { b.onclick = () => { sfx('click'); jugar(NIVELES.find(x => x.id === b.dataset.n)); }; });
    ponVoz($('.en-menu')); if (abre) $('.rb-mundo[open]').scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0 });
  }

  // ---------- Un enigma ----------
  function jugar(v) {
    const yo = ++viva, s = salaDe(v), P = E.hazNivel(v), diario = v.id === 'dia', salir = () => menu(diario ? undefined : s.id); let ayudado = false, fin = false;
    app.innerHTML = `<section class="ti en" aria-label="${s.lema}"><header class="rb-top"><button id="en-x" class="ghost" aria-label="Volver a la mansión">◀</button><h2><small>${diario ? 'Enigma de hoy' : `${s.n} · ${s.niveles.indexOf(v) + 1} de 8`}</small>${s.lema}</h2><button id="en-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header>
      <p class="rb-msg" id="en-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo" id="en-c"></div>
      <div class="ti-pie"><button id="en-otra" class="en-sec">${icon('repeat')}<small>De nuevo</small></button><button id="en-pista" class="en-sec">${icon('bulb')}<small>Pista</small></button><button id="en-ya" class="rb-ya" hidden></button></div></section>`;
    $('#en-x').onclick = () => { viva++; decir([]); salir(); }; $('#en-oye').onclick = () => decir([voz]);
    const z = {
      P, caja: $('#en-c'), ya: $('#en-ya'), acabado: () => fin,
      regla: t => di(t), mal: t => { sfx('bad'); haptic(20); di(t, 'pista'); },
      luego: (f, ms) => setTimeout(() => { if (viva === yo && !fin) f(); }, ms),
      gana(t = '¡Resuelto!') {
        if (fin) return; fin = true; const r = apunta(v, ayudado), i = s.niveles.indexOf(v), sig = diario ? null : s.niveles[i + 1]; sfx('win'); haptic(30); z.caja.classList.add('en-fin');
        di(`${t}${r.estrellas ? ` <span class="ti-junto">+${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</span>` : ''}${masTiempo(r.min)}${r.pista ? ' ' + MAS_PISTA : ''}`, 'bien');
        const pie = $('.ti-pie');
        const sigue = () => { pie.innerHTML = `${sig ? '<button id="en-sala" class="en-sec ancho">La mansión</button>' : ''}<button id="en-sig" class="rb-ya">${sig ? 'Siguiente ▶' : 'Volver a la mansión'}</button>`; if (sig) $('#en-sala').onclick = () => { sfx('click'); salir(); }; $('#en-sig').onclick = () => { sfx('click'); if (sig) jugar(sig); else salir(); }; };
        if (!r.sala) return sigue();
        const d = datos(load()), n = SALAS.map(x => hechos(d, x) / 8), todas = n.every(x => x === 1);
        pie.innerHTML = '<button id="en-sig" class="rb-ya">Recoger la llave ▶</button>';
        $('#en-sig').onclick = () => { sfx('win'); z.caja.className = 'ti-cuerpo'; z.caja.innerHTML = `<div class="ti-marco en-llave">${mansionSVG(n)}</div><div class="ti-carta">${icon(todas ? 'trophy' : 'llave')}<p>${todas ? '¡Has resuelto la mansión entera!' : `Has encendido la ventana ${('de ' + s.n.toLowerCase()).replace('de el ', 'del ')}.`}</p></div>`; di(todas ? '¡Tienes las seis llaves!' : '¡Tienes una llave nueva!', 'bien'); pie.innerHTML = '<button id="en-sig" class="rb-ya">Volver a la mansión</button>'; $('#en-sig').onclick = () => { sfx('click'); salir(); }; };
      },
    };
    const juego = JUEGOS[s.id](z);
    $('#en-otra').onclick = () => { if (!fin) { sfx('click'); juego.empieza(); } };
    juego.empieza();
    botonPista($('#en-pista'), { clave: 'e:' + v.id, caja: z.caja, pista: () => juego.pista(), usada: x => { ayudado = x; }, di: t => { sfx('click'); di(t, 'pista'); } }); window.scrollTo({ top: 0 });
  }

  // Pistas escritas: al tocarlas se escuchan
  const pistas = l => `<ol class="en-pistas">${l.map((p, i) => `<li><button data-p="${i}"><b>${i + 1}</b><span>${p.t}</span>${icon('speaker')}</button></li>`).join('')}</ol>`;
  const oyePistas = l => todos('[data-p]', b => { b.onclick = () => decir([l[+b.dataset.p].t]); });
  const marca = i => todos('[data-p]', b => b.classList.toggle('ojo', +b.dataset.p === i));

  const JUEGOS = {
    quien(z) {
      const { P } = z, { l } = P; let no = new Set();
      const quedan = () => l.filter(m => !no.has(m.i)), pinta = () => { todos('[data-m]', b => { const x = no.has(+b.dataset.m); b.classList.toggle('no', x); b.setAttribute('aria-pressed', x); }); z.ya.disabled = quedan().length !== 1; };
      const motivo = m => { const f = P.pistas.filter(p => !p.v(m, l)); if (!P.miente) { marca(P.pistas.indexOf(f[0])); return `no cumple la pista ${P.pistas.indexOf(f[0]) + 1}`; } return f.length ? `con este serían mentira ${f.length} pistas, y solo lo es una` : 'con este todas serían verdad, y una es mentira'; };
      return {
        empieza() {
          no = new Set(); z.caja.innerHTML = `<div class="en-lados">${pistas(P.pistas)}<div class="en-mons" style="--n:${l.cols};--f:${l.length / l.cols}">${l.map(m => `<button data-m="${m.i}" aria-label="${describe(m)}">${monstruo(m)}</button>`).join('')}</div></div>`; oyePistas(P.pistas);
          todos('[data-m]', b => { b.onclick = () => { if (z.acabado()) return; const i = +b.dataset.m; if (!no.delete(i)) no.add(i); sfx('click'); marca(-1); pinta(); if (quedan().length === 1) z.regla('Queda uno. ¿Lo acusas?'); }; });
          z.ya.hidden = false; z.ya.textContent = '¡Ha sido este!'; z.ya.onclick = () => { const m = quedan()[0]; if (m.i === P.malo) { $(`[data-m="${m.i}"]`).classList.add('si'); return z.gana('¡Lo has descubierto!'); } z.mal(`No ha sido este: ${motivo(m)}. Toca los tachados para quitarles la cruz.`); };
          pinta(); z.regla(P.miente ? '¡Ojo! Una de las pistas es mentira y las demás son verdad. Tacha a los que no pueden ser.' : salaDe({ sala: 'quien' }).regla);
        },
        pista() {
          if (no.has(P.malo)) { no.delete(P.malo); pinta(); return 'Has tachado a uno que sí puede ser. Le quito la cruz.'; }
          const m = quedan().find(x => x.i !== P.malo); if (!m) return 'Ya solo queda uno. ¡Acúsalo!';
          no.add(m.i); pinta(); return `Tacho a uno: ${motivo(m)}.`;
        },
      };
    },

    sillas(z) {
      const { P } = z, n = P.inv.length; let en, sel = null;
      const pinta = () => {
        $('.en-mesa').innerHTML = en.map((x, s) => `<button data-s="${s}" class="${x !== null && x === sel ? 'sel' : ''}" aria-label="Silla ${s + 1}${x === null ? ', vacía' : `: ${P.inv[x].n}`}">${x === null ? icon('silla') : icon(P.inv[x].i)}<b>${s + 1}</b></button>`).join('');
        $('.en-cola').innerHTML = P.inv.map((x, i) => en.includes(i) ? '' : `<button data-i="${i}" class="${i === sel ? 'sel' : ''}">${icon(x.i)}<small>${x.n.replace(/^(el|la) /, '')}</small></button>`).join('');
        todos('[data-i]', b => { b.onclick = () => { if (z.acabado()) return; sel = sel === +b.dataset.i ? null : +b.dataset.i; sfx('click'); pinta(); }; });
        todos('[data-s]', b => { b.onclick = () => {
          if (z.acabado()) return; const s = +b.dataset.s, x = en[s]; sfx('pop'); limpia();
          if (sel === null) sel = x; else if (sel === x) { en[s] = null; sel = null; } else { const de = en.indexOf(sel); if (de >= 0) en[de] = x; en[s] = sel; sel = null; }
          pinta();
        }; });
        z.ya.disabled = en.includes(null);
      };
      const limpia = () => todos('[data-p]', b => b.classList.remove('va', 'falla', 'ojo'));
      return {
        empieza() {
          en = Array(n).fill(null); sel = null; z.caja.innerHTML = `<div class="en-lados">${pistas(P.pistas)}<div class="en-sitio"><p class="en-dir"><span>◀ izquierda</span><span>derecha ▶</span></p><div class="en-mesa" style="--n:${n}"></div><div class="en-cola" style="--n:${n}"></div></div></div>`; oyePistas(P.pistas);
          z.ya.hidden = false; z.ya.textContent = 'Comprobar'; z.ya.onclick = () => {
            const mal = P.pistas.map(p => !p.v(en)); todos('[data-p]', b => { b.classList.toggle('va', !mal[+b.dataset.p]); b.classList.toggle('falla', mal[+b.dataset.p]); });
            const k = mal.filter(Boolean).length; if (!k) { sel = null; return z.gana('¡Todos en su silla!'); } z.mal(k === 1 ? `Falla la pista ${mal.indexOf(true) + 1}. Cámbialos de silla.` : `Fallan ${k} pistas. Cámbialos de silla.`);
          };
          pinta(); z.regla(salaDe({ sala: 'sillas' }).regla);
        },
        pista() {
          const s = en.findIndex((x, i) => x !== P.sol[i]); if (s < 0) return 'Ya están todos bien. ¡Compruébalo!';
          const x = P.sol[s], de = en.indexOf(x); if (de >= 0) en[de] = en[s]; en[s] = x; sel = null; limpia(); pinta(); return `Siento ${a(P.inv[x].n)} en la silla ${s + 1}.`;
        },
      };
    },

    cuadro(z) {
      const { P } = z, { n } = P, cosas = E.COSAS.slice(0, n); let g, sel;
      const pinta = () => {
        todos('[data-c]', b => { const i = +b.dataset.c, v = g[i], mal = v >= 0 && g.some((x, j) => x === v && E.chocan(n, i, j)); b.innerHTML = v < 0 ? '' : icon(cosas[v][1]); b.classList.toggle('sel', i === sel); b.classList.toggle('falla', mal); b.setAttribute('aria-label', `Fila ${Math.floor(i / n) + 1}, columna ${i % n + 1}: ${v < 0 ? 'vacía' : cosas[v][0]}`); });
        const mal = g.some((v, i) => v >= 0 && g.some((x, j) => x === v && E.chocan(n, i, j))); if (!g.includes(-1) && !mal) z.gana('¡Todo en su sitio!'); return mal;
      };
      const regla = `En cada fila${n > 3 ? ', en cada columna y en cada recuadro' : ' y en cada columna'} tiene que haber una cosa de cada. Toca una casilla vacía y elige.`;
      const pon = (i, v) => { g[i] = v; sfx('pop'); if (pinta()) di('Hay algo repetido. Mira las casillas rojas.', 'pista'); else if (!z.acabado()) { di(regla); } };
      return {
        empieza() {
          g = [...P.g]; sel = g.indexOf(-1); z.caja.innerHTML = `<div class="en-lados"><div class="en-cuadro" style="--n:${n}">${g.map((v, i) => `<button data-c="${i}" class="${v >= 0 ? 'fija' : ''} ${n > 3 && i % n && E.cajaDe(n, i) !== E.cajaDe(n, i - 1) ? 'bi' : ''} ${n > 3 && i >= n && E.cajaDe(n, i) !== E.cajaDe(n, i - n) ? 'ba' : ''}"></button>`).join('')}</div>
            <div class="en-cosas">${cosas.map(([t, ic], v) => `<button data-v="${v}" aria-label="Poner ${t}">${icon(ic)}</button>`).join('')}<button data-v="-1" aria-label="Vaciar la casilla">${icon('trash')}</button></div></div>`;
          todos('[data-c]', b => { b.onclick = () => { const i = +b.dataset.c; if (z.acabado()) return; if (P.g[i] >= 0) return di('Esta ya viene puesta y no se cambia.', 'pista'); sel = i; sfx('click'); pinta(); }; });
          todos('[data-v]', b => { b.onclick = () => { if (!z.acabado()) pon(sel, +b.dataset.v); }; });
          pinta(); z.regla(regla);
        },
        pista() {
          const m = g.findIndex((v, i) => v >= 0 && v !== P.sol[i]); if (m >= 0) { g[m] = -1; sel = m; pinta(); return 'La que había en esta casilla no iba ahí. La quito.'; }
          const i = E.facil(P, g), v = P.sol[i]; sel = i; todos('[data-v]', b => b.classList.toggle('ojo', +b.dataset.v === v)); z.luego(() => todos('[data-v]', b => b.classList.remove('ojo')), 4000); pinta(); return `Mira su fila${n > 3 ? ', su columna y su recuadro' : ' y su columna'}. En la casilla marcada va: ${cosas[v][0]}.`;
        },
      };
    },

    luces(z) {
      const { P } = z, { n } = P; let l, t;
      const pinta = () => { todos('[data-l]', b => { const on = l[+b.dataset.l]; b.classList.toggle('on', on); b.classList.remove('ojo'); b.setAttribute('aria-pressed', on); }); $('#en-n').textContent = `Encendidas: ${l.filter(Boolean).length} de ${n * n} · Toques: ${t}`; };
      return {
        empieza() {
          l = [...P.l]; t = 0; z.caja.innerHTML = `<div class="en-torre" style="--n:${n}">${l.map((_, i) => `<button data-l="${i}" aria-label="Ventana ${i + 1}">${ventana}</button>`).join('')}</div><p class="hint" id="en-n"></p>`;
          todos('[data-l]', b => { b.onclick = () => { if (z.acabado()) return; l = E.toca(n, l, +b.dataset.l); t++; sfx('click'); pinta(); if (l.every(Boolean)) z.gana('¡Todas encendidas!'); }; });
          pinta(); z.regla(salaDe({ sala: 'luces' }).regla);
        },
        pista() { const s = E.solLuces(n, l); $(`[data-l="${s[0]}"]`).classList.add('ojo'); return s.length === 1 ? 'Toca la ventana marcada y listo.' : `Toca la ventana marcada. Desde aquí se puede en ${s.length} toques.`; },
      };
    },

    rio(z) {
      const { P } = z; let e, sube, viajes, quieto;
      const pieza = i => `<button data-r="${i}" class="${(P.l[i].p || 1) > 1 ? 'grande' : ''}" aria-label="${NOMBRE[P.l[i].i]}">${icon(P.l[i].i)}</button>`;
      const pinta = () => {
        for (const o of [0, 1]) $(`#en-o${o}`).innerHTML = P.l.map((_, i) => e.o[i] === o && !sube.includes(i) ? pieza(i) : '').join('') || '<i></i>';
        $('#en-barca').className = 'en-barca' + (e.b ? ' alla' : ''); $('#en-abordo').innerHTML = (P.capitan ? `<i class="en-cap">${monstruo({ color: 'azul', ojos: 2, cuernos: false, gorro: true })}</i>` : '') + sube.map(pieza).join('');
        $('#en-n').textContent = `Viajes: ${viajes}`; z.ya.disabled = !P.capitan && !sube.length;
        todos('[data-r]', b => { b.onclick = () => {
          if (z.acabado() || quieto) return; const i = +b.dataset.r;
          if (sube.includes(i)) sube = sube.filter(x => x !== i);
          else if (e.o[i] !== e.b) return z.mal('La barca está en la otra orilla.');
          else if (!E.cabe(P, [...sube, i])) return z.mal('No cabe nadie más. Toca a quien esté en la barca para bajarlo.');
          else sube.push(i);
          sfx('pop'); pinta();
        }; });
      };
      return {
        empieza() {
          e = E.inicioRio(P); sube = []; viajes = 0; quieto = false; z.caja.innerHTML = '<div class="en-rio"><div class="en-orilla" id="en-o1"></div><div class="en-agua"><div class="en-barca" id="en-barca"><div id="en-abordo"></div></div></div><div class="en-orilla" id="en-o0"></div></div><p class="hint" id="en-n"></p>';
          z.ya.hidden = false; z.ya.textContent = '¡A remar!'; z.ya.onclick = () => {
            if (quieto) return; const antes = e, van = [...sube], x = E.cruza(e, van), r = E.riesgo(P, x); e = x; viajes++; quieto = true; sfx('click');
            $('#en-barca').classList.toggle('alla', !!e.b); z.ya.disabled = true;
            z.luego(() => {
              quieto = false;
              if (r) { e = antes; sube = van; viajes--; pinta(); return z.mal(`${r} Volvemos atrás: prueba otra cosa.`); }
              sube = []; pinta(); if (E.finRio(e)) z.gana('¡Todos al otro lado!'); else z.regla(P.t);
            }, 650);
          };
          pinta(); z.regla(P.t);
        },
        pista() {
          if (quieto) return 'Espera a que llegue la barca.';
          const [g] = E.solRio(P, e); sube = [...g]; pinta(); return g.length ? `Sube a la barca ${lista(g.map(i => a(NOMBRE[P.l[i].i])))}, y a remar.` : 'Ahora vuelve tú solo.';
        },
      };
    },

    jarras(z) {
      const { P } = z, max = Math.max(...P.c); let e, sel, pasos;
      const meta = `${P.grifo ? 'Llena, vacía o pasa agua de una jarra a otra' : 'Pasa agua de una jarra a otra'} hasta que en una queden justo ${litros(P.meta)}. Para pasarla, toca una jarra y luego la otra.`;
      const dib = i => { const H = 26 + 84 * P.c[i] / max, y = 118 - H, w = (H - 6) * e[i] / P.c[i]; return `<svg viewBox="0 0 80 122" aria-hidden="true"><path d="M62 ${y + 12}Q78 ${y + 12} 78 ${y + H / 2}Q78 ${y + H - 12} 62 ${y + H - 12}" fill="none" stroke="${TINTA}" stroke-width="5"/><rect x="8" y="${y}" width="54" height="${H}" rx="8" fill="#fff" stroke="${TINTA}" stroke-width="4"/><rect x="11" y="${y + H - 3 - w}" width="48" height="${w}" rx="5" fill="#4dabf7"/>${Array.from({ length: P.c[i] - 1 }, (_, k) => `<path d="M10 ${y + H - 3 - (H - 6) * (k + 1) / P.c[i]}h10" stroke="${TINTA}" stroke-width="2"/>`).join('')}</svg>`; };
      const pinta = () => {
        $('.en-jarras').innerHTML = P.c.map((c, i) => `<div><button data-j="${i}" class="en-jarra ${i === sel ? 'sel' : ''}" aria-label="Jarra de ${litros(c)}, tiene ${e[i]}">${dib(i)}<b>${e[i]} de ${c}</b></button>${P.grifo ? `<button data-g="llena" data-k="${i}" ${e[i] === c ? 'disabled' : ''}>Llenar</button><button data-g="vacia" data-k="${i}" ${e[i] ? '' : 'disabled'}>Vaciar</button>` : ''}</div>`).join(''); $('#en-n').textContent = `Pasos: ${pasos}`;
        todos('[data-j]', b => { b.onclick = () => { if (z.acabado()) return; const i = +b.dataset.j; if (sel === null) { if (!e[i]) return z.mal('Esa jarra está vacía. Toca primero la que tiene agua.'); sel = i; sfx('click'); return pinta(); } if (sel === i) { sel = null; sfx('click'); return pinta(); } const de = sel; sel = null; if (e[i] === P.c[i]) { pinta(); return z.mal('Esa jarra ya está llena.'); } haz(['echa', de, i]); }; });
        todos('[data-g]', b => { b.onclick = () => { if (!z.acabado()) { sel = null; haz([b.dataset.g, +b.dataset.k]); } }; });
      };
      const haz = j => { e = E.vierte(P, e, j); pasos++; sfx('pop'); pinta(); if (E.finJarras(P, e)) z.gana(`¡Justo ${litros(P.meta)}!`); else z.regla(meta); };
      return {
        empieza() { e = [...P.ini]; sel = null; pasos = 0; z.caja.innerHTML = `<p class="en-meta">${icon('droplet')} Hay que dejar <b>${litros(P.meta)}</b></p><div class="en-jarras"></div><p class="hint" id="en-n"></p>`; pinta(); z.regla(meta); },
        pista() { const [q, x, y] = E.solJarras(P, e)[0]; return q === 'llena' ? `Llena la jarra de ${litros(P.c[x])}.` : q === 'vacia' ? `Vacía la jarra de ${litros(P.c[x])}.` : `Pasa el agua de la jarra de ${litros(P.c[x])} a la de ${litros(P.c[y])}.`; },
      };
    },
  };
  menu();
}
