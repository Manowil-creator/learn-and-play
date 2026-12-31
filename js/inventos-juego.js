// «El taller de inventos» en pantalla: ocho bancos de máquinas que se montan y se prueban, y uno libre para inventar. Cada máquina tiene una meta (subir el cubo, abrir el telón) y se ve cómo la cumple: las escenas están en inventos-escenas.js. Las reglas, los niveles y las soluciones están en inventos.js.
// No hay tiempo ni se pierde nada por fallar: se cambia una pieza y se prueba otra vez. La pista parte de lo que ya ha montado el niño, y hay cinco al día (pistas.js).
import { load, save, marcarDia, anota, cursoActual, ganaTiempo } from './progress.js';
import { masTiempo } from './gana.js';
import * as I from './inventos.js';
import { escena, hayEscena, metaDe } from './inventos-escenas.js';
import { icon, artPath } from './art.js';
import { sfx, haptic } from './audio.js';
import { decir as dice, paraVoz } from './speech.js';
import { ponVoz, avisa as aviso, JUSTO, TODO } from './voz.js';
import { botonPista, cuentaPistas, recupera, MAS_PISTA } from './pistas.js';
const decir = partes => dice(partes, 'hugo'), avisa = (partes, desde = TODO) => aviso(partes, desde, 'hugo'); // quien habla aquí

// ---------- Progreso ----------
const PREMIO_BANCO = 5, { BANCOS, NIVELES } = I;
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, bancoDe = v => BANCOS.find(b => b.id === v.banco);
// n: 1 = funciona, 2 = funciona sin pistas. mias: las máquinas inventadas. Se valida: puede venir de un archivo importado
export function datos(p) { const d = obj(p.inventos), n = obj(d.n), m = Array.isArray(d.mias) ? d.mias : []; return { n: Object.fromEntries(NIVELES.filter(x => n[x.id] === 1 || n[x.id] === 2).map(x => [x.id, n[x.id]])), mias: Array.from({ length: I.HUECOS }, (_, i) => I.mia(m[i])) }; }
const hechos = (d, b) => b.niveles.filter(x => d.n[x.id]).length;
export const inicio = curso => +curso <= 2 ? 0 : +curso <= 4 ? 2 : 4;
export const abierto = (d, b, i, curso) => i <= inicio(curso) + 1 + b.niveles.filter((x, j) => j >= inicio(curso) && d.n[x.id]).length;
// Se propone el banco con menos máquinas hechas, y así van cambiando
export function siguiente(d, curso) { const b = BANCOS.filter(x => hechos(d, x) < x.niveles.length).sort((a, c) => hechos(d, a) - hechos(d, c))[0]; return b ? b.niveles.find((x, i) => !d.n[x.id] && i >= inicio(curso)) || b.niveles.find(x => !d.n[x.id]) : null; }
export function apunta(v, limpio) {
  const p = load(), d = datos(p), b = bancoDe(v), antes = d.n[v.id] || 0, lleno = hechos(d, b) === b.niveles.length;
  d.n[v.id] = Math.max(antes, limpio ? 2 : 1); const pieza = !lleno && hechos(d, b) === b.niveles.length, estrellas = d.n[v.id] - antes + (pieza ? PREMIO_BANCO : 0), pista = !antes && limpio && recupera(p, 'i:' + v.id);
  p.inventos = { ...obj(p.inventos), ...d }; p.stars += estrellas; if (!antes) { p.played.inventos = (p.played.inventos || 0) + 1; anota(p, 'inventos'); marcarDia(p); }
  const min = ganaTiempo(p, 'i:' + v.id, !antes); save(p); return { estrellas, pieza, pista, min };
}

// ---------- Dibujos ----------
const T = '#1d1440', S = `stroke="${T}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
// El autogiro de Juan de la Cierva: cada banco trae una pieza. o: { banco: de 0 a 1 }
export function autogiroSVG(o) {
  const l = BANCOS.map(b => o[b.id] || 0), todo = l.every(x => x === 1), pieza = (id, d) => `<g opacity="${o[id] ? .3 + o[id] * .7 : .13}">${d}</g>`;
  return `<svg viewBox="0 0 320 170" class="ti-puesto ${todo ? 'iv-vuela' : ''}" role="img" aria-label="Tu autogiro: ${l.filter(x => x === 1).length} de ${l.length} piezas" preserveAspectRatio="xMidYMid meet"><rect x="-800" y="-400" width="1920" height="970" fill="#aee3ff"/><path d="M-800 150H1120V500H-800Z" fill="#9bd18b"/><g fill="#fff" opacity=".8"><circle cx="40" cy="42" r="14"/><circle cx="58" cy="36" r="18"/><circle cx="78" cy="44" r="13"/><circle cx="276" cy="66" r="11"/><circle cx="291" cy="60" r="15"/></g><g class="iv-nave">
    ${pieza('averia', `<path d="M250 98L318 78V128Z" fill="#ffe066"/><circle cx="238" cy="114" r="6" fill="#fff" ${S}/>`)}
    ${pieza('grua', `<path d="M172 122V146M166 150Q172 162 178 150" fill="none" ${S}/><circle cx="172" cy="146" r="4" fill="#ff8787" ${S}/>`)}
    ${pieza('cerebro', `<path d="M104 88V58M96 50Q104 42 112 50M90 44Q104 30 118 44" fill="none" ${S}/><circle cx="104" cy="58" r="5" fill="#da77f2" ${S}/>`)}
    ${pieza('linea', `<path d="M68 74L92 70L104 98L78 104Z" fill="#1c7ed6" ${S}/><path d="M84 96Q140 70 206 78Q236 82 236 104Q234 126 200 126Q140 122 84 106Z" fill="#339af0" ${S}/><path d="M140 80Q160 62 186 78Z" fill="#fff" ${S}/>`)}
    ${pieza('palanca', `<path d="M196 124V140M150 120V140" ${S}/><circle cx="196" cy="142" r="10" fill="#495057" ${S}/><circle cx="150" cy="142" r="10" fill="#495057" ${S}/>`)}
    ${pieza('circuito', `<path d="M124 102H204" stroke="#ffd43b" stroke-width="12" stroke-linecap="round"/><circle cx="82" cy="101" r="6" fill="#ff6b6b" ${S}/><circle cx="216" cy="98" r="7" fill="#ffe066" ${S}/>`)}
    ${pieza('giro', `<ellipse class="iv-helice" cx="246" cy="103" rx="6" ry="32" fill="#e8590c" ${S}/><circle cx="246" cy="103" r="6" fill="#ffd43b" ${S}/>`)}
    ${pieza('loca', `<path d="M160 72V30" ${S} stroke-width="6"/><rect class="iv-rotor" x="70" y="20" width="180" height="10" rx="5" fill="#ff922b" ${S}/>`)}</g></svg>`;
}
const PIEZA = {
  '#': '<rect x="2" y="2" width="96" height="96" rx="14" fill="#8c6bd6" stroke="#1d1440" stroke-width="5"/><path d="M16 34H84M16 66H84" stroke="#6741d9" stroke-width="6"/>',
  R: '<path d="M4 6L96 96H4Z" fill="#ff922b" stroke="#1d1440" stroke-width="6" stroke-linejoin="round"/>',
  L: '<path d="M96 6L4 96H96Z" fill="#ff922b" stroke="#1d1440" stroke-width="6" stroke-linejoin="round"/>',
  '>': '<rect x="3" y="6" width="94" height="42" rx="21" fill="#495057" stroke="#1d1440" stroke-width="6"/><path d="M26 15L40 27L26 39M56 15L70 27L56 39" fill="none" stroke="#ffd43b" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>',
  '<': '<rect x="3" y="6" width="94" height="42" rx="21" fill="#495057" stroke="#1d1440" stroke-width="6"/><path d="M44 15L30 27L44 39M74 15L60 27L74 39" fill="none" stroke="#ffd43b" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>',
  T: '<path d="M20 88L80 72L20 56L80 40L50 24" fill="none" stroke="#868e96" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><rect x="6" y="6" width="88" height="20" rx="10" fill="#e64980" stroke="#1d1440" stroke-width="6"/>',
  P: '<path d="M14 4H86V34H76V74H24V34H14Z" fill="#40c057" stroke="#1d1440" stroke-width="6" stroke-linejoin="round"/>',
};
const dib = q => q === 'C' ? icon('basket') : `<svg viewBox="0 0 100 100" aria-hidden="true">${PIEZA[q]}</svg>`;
const NOMBRE = { ...I.PIEZAS, '#': 'Bloque', P: 'Salida de la bola', C: 'Meta', '.': 'Vacío' };
// Rueda dentada de radio t con 4 dientes por unidad de radio
function dentada(t) { const n = t * 4, p = 2 * Math.PI / n, en = (a, r) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; return 'M' + Array.from({ length: n }, (_, i) => [[-.3, -.24], [-.17, .24], [.17, .24], [.3, -.24]].map(([a, d]) => en((i + a) * p, t + d)).join('L')).join('L') + 'Z'; }
const TONO = { 2: '#ff8787', 3: '#4dabf7', 4: '#69db7c' };

export function inventosGame(app, back, curso = cursoActual()) {
  let viva = 0, oida = -1, voz = '';
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f), toca = (s, f) => { $(s).onclick = () => { sfx('click'); f(); }; };
  const di = (t, clase = '', mas = '') => { const m = $('#iv-msg'); if (!m) return; m.innerHTML = `<span>${t}</span>`; m.className = 'rb-msg ' + clase; voz = paraVoz(t + mas); avisa([voz], clase === 'pista' || oida !== viva ? JUSTO : TODO); oida = viva; }; // lo justo: lo primero de cada pantalla y las pistas

  const foto = s => s ? `<img class="art-icon" src="${artPath(s)}" alt="" draggable="false">` : '', titulo = v => v.meta || bancoDe(v).lema, de8 = d => Object.fromEntries(BANCOS.map(b => [b.id, hechos(d, b) / 8]));

  // ---------- Menú ----------
  function menu(abre) {
    viva++; decir([]); const d = datos(load()), sig = siguiente(d, curso), n = BANCOS.map(b => hechos(d, b)), piezas = de8(d), foco = abre || sig?.banco;
    app.innerHTML = `<section class="game-screen iv-menu"><div class="mat-cab"><button id="iv-x" class="ghost">◀ Volver</button><h2>${icon('taller')} Taller de inventos</h2></div>
      <div class="ti-marco">${autogiroSVG(piezas)}</div>
      ${sig ? `<button class="rb-sigue" id="iv-sigue">${foto(sig.ic) || icon(bancoDe(sig).ic)}<span><b>${n.some(Boolean) ? 'Seguir' : 'Empezar'}</b><small>${titulo(sig)}</small></span><em>▶</em></button>` : ''}
      <button class="rb-sigue iv-libre" id="iv-libre">${icon('basket')}<span><b>Inventa tu máquina</b><small>Con las piezas que quieras</small></span><em>▶</em></button>
      <p class="hint">${sig ? 'Cada banco del taller trae una pieza del autogiro, la máquina voladora que inventó un murciano: Juan de la Cierva.' : '¡Autogiro terminado! Ya puede volar.'}</p>${cuentaPistas()}
      ${BANCOS.map((b, j) => `<details class="rb-mundo" ${b.id === foco ? 'open' : ''}><summary style="--s:${b.color}"><i>${icon(b.ic)}</i><span><b>${b.n}</b><small>${b.lema}</small></span><em>${n[j] === 8 ? icon('check', 'art-icon', 'Pieza conseguida') : `${n[j]} de 8`}</em></summary><div class="rb-niveles">${b.niveles.map((x, i) => { const v = d.n[x.id], ok = v || abierto(d, b, i, curso); return `<button data-n="${x.id}" class="${v ? 'hecho' : ''} ${sig?.id === x.id ? 'sig' : ''}" ${ok ? '' : 'disabled'} aria-label="${b.n}, máquina ${i + 1}${x.meta ? `: ${x.meta}` : ''}${v ? ', hecha' : ''}">${x.ic ? `<span class="iv-ic">${foto(x.ic)}</span>` : ''}<b>${i + 1}</b>${v === 2 ? icon('star', 'art-icon', 'Sin pistas') : v ? icon('check', 'art-icon', 'Hecha') : ok ? '' : icon('lock')}</button>`; }).join('')}</div></details>`).join('')}</section>`;
    $('#iv-x').onclick = () => { viva++; decir([]); back(); }; if (sig) toca('#iv-sigue', () => jugar(sig)); toca('#iv-libre', () => inventa());
    todos('[data-n]', b => { b.onclick = () => { sfx('click'); jugar(NIVELES.find(x => x.id === b.dataset.n)); }; });
    ponVoz($('.iv-menu')); if (abre) $('.rb-mundo[open]').scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0 });
  }
  const marco = (chico, titulo, pie) => { app.innerHTML = `<section class="ti iv" aria-label="${titulo}"><header class="rb-top"><button id="iv-x" class="ghost" aria-label="Volver al taller">◀</button><h2><small>${chico}</small>${titulo}</h2><button id="iv-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header>
      <p class="rb-msg" id="iv-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo" id="iv-c"></div><div class="ti-pie">${pie}</div></section>`; $('#iv-oye').onclick = () => decir([voz]); window.scrollTo({ top: 0 }); };

  // ---------- Una máquina ----------
  function jugar(v) {
    const yo = ++viva, b = bancoDe(v), k = b.niveles.indexOf(v), sig = b.niveles[k + 1]; let ayudado = false, fin = false;
    marco(`${b.n} · ${k + 1} de 8`, titulo(v), `<button id="iv-otra" class="en-sec">${icon('repeat')}<small>De nuevo</small></button><button id="iv-pista" class="en-sec">${icon('bulb')}<small>Pista</small></button><button id="iv-ya" class="rb-ya" hidden></button>`);
    const sale = () => { viva++; decir([]); menu(b.id); }; $('#iv-x').onclick = sale;
    const z = {
      v, caja: $('#iv-c'), ya: $('#iv-ya'), acabado: () => fin, regla: `${v.orden ? `${v.orden} ` : ''}${b.regla}${v.t ? ` ${v.t}` : ''}`, di, vivo: () => viva === yo, mas: v.filas ? ` ${I.AVISO}` : '', // el aviso de seguridad se ve y se oye en todas las averías
     
      mal: t => { sfx('bad'); haptic(20); di(t, 'pista'); }, luego: (f, ms) => setTimeout(() => { if (viva === yo && !fin) f(); }, ms),
      gana(t) {
        if (fin) return; fin = true; const r = apunta(v, !ayudado), pie = $('.ti-pie'); sfx('win'); haptic(30); z.caja.classList.add('iv-fin'); $('.iv-esc')?.classList.add('hecho');
        di(`${t}${r.estrellas ? ` <span class="ti-junto">+${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</span>` : ''}${masTiempo(r.min)}${r.pista ? ' ' + MAS_PISTA : ''}`, 'bien');
        if (!r.pieza) { pie.innerHTML = `${sig ? '<button id="iv-taller" class="en-sec ancho">El taller</button>' : ''}<button id="iv-sig" class="rb-ya">${sig ? 'Siguiente ▶' : 'Volver al taller'}</button>`; if (sig) toca('#iv-taller', sale); return toca('#iv-sig', () => sig ? jugar(sig) : sale()); }
        pie.innerHTML = '<button id="iv-sig" class="rb-ya">Recoger la pieza ▶</button>';
        $('#iv-sig').onclick = () => {
          const d = datos(load()), n = de8(d), todas = Object.values(n).every(x => x === 1); sfx('win'); z.caja.className = 'ti-cuerpo';
          z.caja.innerHTML = `<div class="ti-marco en-llave">${autogiroSVG(n)}</div><div class="ti-carta">${icon(todas ? 'trophy' : b.ic)}<p>${b.oro}</p></div>`; di(todas ? '¡Autogiro terminado! A volar.' : '¡Tienes una pieza nueva del autogiro!', 'bien'); voz += ' ' + b.oro;
          pie.innerHTML = '<button id="iv-sig" class="rb-ya">Volver al taller</button>'; toca('#iv-sig', sale);
        };
      },
    };
    const juego = JUEGOS[b.id](z); if (v.filas) z.caja.insertAdjacentHTML('beforebegin', `<p class="iv-meta iv-ojo">${icon('plug')}<span>${I.AVISO}</span></p>`); if (hayEscena(v.id)) z.caja.insertAdjacentHTML('beforebegin', `<div class="iv-meta">${escena(v.id)}</div>`);
    $('#iv-otra').onclick = () => { if (!fin) { sfx('click'); juego.empieza(); } };
    juego.empieza();
    botonPista($('#iv-pista'), { clave: 'i:' + v.id, caja: z.caja, pista: () => juego.pista(), usada: x => { ayudado = x; }, di: t => { sfx('click'); di(t, 'pista'); } }); di(z.regla, '', z.mas); if (v.meta) voz = `${v.meta}. ${voz}`;
  }

  // Tablero de la máquina loca, para los niveles y para inventar
  const tablero = M => `<div class="iv-tab" style="--w:${M.w};--h:${M.h}">${M.c.map((q, i) => `<button data-i="${i}"></button>`).join('')}<i class="iv-bola"></i></div>`;
  const pintaTab = (M, puestas) => todos('.iv-tab [data-i]', b => { const i = +b.dataset.i, q = puestas[i] || M.c[i]; b.innerHTML = q === '.' ? '' : dib(q); b.className = `q${puestas[i] ? ' mia' : M.c[i] === '.' ? ' libre' : ''}`; b.setAttribute('aria-label', `Fila ${Math.floor(i / M.w) + 1}, columna ${i % M.w + 1}: ${NOMBRE[q]}`); });
  const bola = (x, y) => { const e = $('.iv-bola'); e.style.setProperty('--x', x); e.style.setProperty('--y', y); };
  const alSitio = M => { const p = M.c.indexOf('P'); $('.iv-bola').classList.add('ya'); bola(p % M.w, Math.floor(p / M.w)); };
  function rueda(M, puestas, vivo, acaba) {
    const r = I.suelta(M, puestas), via = r.fin === 'bucle' ? [...r.via, ...r.via.slice(-6)] : r.via; let k = 0; todos('.iv-tab .paso', b => b.classList.remove('paso')); alSitio(M); void $('.iv-bola').offsetWidth; $('.iv-bola').classList.remove('ya');
    const da = () => { if (!vivo()) return; if (k === via.length) return acaba(r); const [x, y] = via[k++]; bola(x, y); const b = $(`.iv-tab [data-i="${y * M.w + x}"]`); if (b) b.classList.add('paso'); const abajo = puestas[(y + 1) * M.w + x] || M.c[(y + 1) * M.w + x]; if (abajo === 'T') sfx('pop'); setTimeout(da, 125); };
    sfx('click'); da();
  }
  const FALLO = { fuera: 'La bola se ha caído fuera. Mira por dónde ha pasado y cambia una pieza.', parada: 'La bola se ha quedado parada. ¿Qué pieza la empujaría desde ahí?', bucle: 'La bola se queda dando vueltas sin parar. Cambia algo para que salga.' };

  const JUEGOS = {
    giro(z) {
      const { v } = z, { ejes } = v, u = ejes.length - 1, sol = I.solucionesGiro(v); let pu, sel;
      const W = Math.max(...ejes.map(e => e[0] + (e[2] || 2.4))) + .6, H = Math.max(...ejes.map(e => e[1] + (e[2] || 2.4))) + .6;
      const quedan = () => { const l = [...v.ruedas]; for (const t of Object.values(pu)) l.splice(l.indexOf(t), 1); return l; };
      // Gira cada rueda lo justo para que sus dientes encajen con los de la vecina
      const fases = g => { const f = g.r.map((t, i) => i === u ? 0 : t ? Math.PI / (t * 4) : 0), ok = new Set([0]), cola = [0]; for (const i of cola) g.r.forEach((t, j) => { if (!t || ok.has(j)) return; const dx = ejes[j][0] - ejes[i][0], dy = ejes[j][1] - ejes[i][1]; if (Math.abs(Math.hypot(dx, dy) - g.r[i] - t) > .12) return; const a = Math.atan2(dy, dx), pi = 2 * Math.PI / (g.r[i] * 4), pj = 2 * Math.PI / (t * 4); f[j] = a + Math.PI - pj * (.5 - (a - f[i]) / pi); ok.add(j); cola.push(j); }); return f; };
      const flecha = d => `<path d="M-1.300 .75A1.500 1.500 0 1 1 1.300 .75" transform="scale(${d} 1)" fill="none" stroke="#1d1440" stroke-width=".4" stroke-linecap="round"/><path d="M.6 .5L1.200 1.250L1.900 .55" transform="scale(${d} 1)" fill="none" stroke="#1d1440" stroke-width=".4" stroke-linecap="round" stroke-linejoin="round"/>`;
      const pinta = () => {
        const g = I.gira(v, pu), quieto = g.choca.length || g.traba, f = fases(g), l = quedan(); if (!l.includes(sel)) sel = l[0];
        const rueda = (t, i) => `<g transform="translate(${ejes[i][0]} ${ejes[i][1]})" class="${g.choca.includes(i) || g.traba && g.dir[i] ? 'mal' : ''}"><g transform="rotate(${(f[i] * 180 / Math.PI).toFixed(1)})"><g class="${!quieto && g.dir[i] ? 'gira' : ''}" style="animation-duration:${t * 2}s;animation-direction:${g.dir[i] < 0 ? 'reverse' : 'normal'}"><path d="${dentada(t)}" fill="${i === u ? '#ffd43b' : i ? TONO[t] : '#adb5bd'}" stroke="${T}" stroke-width=".22" stroke-linejoin="round"/>${i === u ? `<path d="M0 -1.700L.5 -.6L1.700 -.5L.8 .3L1.100 1.500L0 .85L-1.100 1.500L-.8 .3L-1.700 -.5L-.5 -.6Z" fill="#fff" stroke="${T}" stroke-width=".2" stroke-linejoin="round"/>` : `<circle r="${t * .62}" fill="none" stroke="#fff" stroke-width=".35" stroke-dasharray="${(t * .62 * Math.PI / 3).toFixed(2)}" opacity=".85"/><circle r=".45" fill="${T}"/>`}</g></g>${i ? '' : '<path d="M.35 -1.200L-.75 .2H0L-.35 1.200L.75 -.2H0Z" fill="#ffd43b" stroke="#1d1440" stroke-width=".15"/>'}</g>`;
        z.caja.innerHTML = `<svg class="iv-ejes" viewBox="0 0 ${W} ${H}" role="group" aria-label="Tablero de ruedas">${ejes.map((e, i) => e[2] || pu[i] ? '' : `<g data-e="${i}" role="button" tabindex="0" aria-label="Eje vacío ${i}"><circle cx="${e[0]}" cy="${e[1]}" r="1.900" class="hueco"/><circle cx="${e[0]}" cy="${e[1]}" r=".45" fill="${T}"/></g>`).join('')}${ejes.map((e, i) => { const t = e[2] || pu[i]; return !t ? '' : e[2] ? rueda(t, i) : `<g data-e="${i}" role="button" tabindex="0" aria-label="Quitar la rueda del eje ${i}">${rueda(t, i)}</g>`; }).join('')}${v.quiere ? `<g transform="translate(${ejes[u][0]} ${ejes[u][1]})" class="iv-flecha">${flecha(v.quiere)}</g>` : ''}</svg>
          <div class="iv-cola">${l.map((t, i) => `<button data-t="${t}" class="${t === sel && l.indexOf(t) === i ? 'sel' : ''}" aria-label="Rueda ${['', '', 'pequeña', 'mediana', 'grande'][t]}"><svg viewBox="-4.500 -4.500 9 9" aria-hidden="true"><path d="${dentada(t)}" fill="${TONO[t]}" stroke="${T}" stroke-width=".3"/><circle r=".6" fill="${T}"/></svg></button>`).join('') || '<small>No quedan ruedas. Toca una puesta para quitarla.</small>'}</div>`;
        todos('[data-t]', b => { b.onclick = () => { if (z.acabado()) return; sel = +b.dataset.t; sfx('click'); pinta(); }; });
        todos('[data-e]', b => { const f = () => { if (z.acabado()) return; const i = +b.dataset.e; if (pu[i]) { sel = pu[i]; delete pu[i]; } else if (sel) pu[i] = sel; else return z.mal('No te quedan ruedas. Toca una puesta para quitarla.'); sfx('pop'); mira(); }; b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
      };
      const mira = () => {
        pinta(); const g = I.gira(v, pu);
        if (I.funciona(v, pu)) return z.gana(v.si);
        if (g.choca.length) return z.mal('Esas ruedas no caben tan juntas: se han trabado. Prueba con una más pequeña.');
        if (g.traba) return z.mal('Hay un corro de ruedas que se frenan unas a otras. Quita una.');
        if (g.dir[u]) return z.mal('Gira, pero al revés que la flecha. Con una rueda más o una menos, cambia.');
        di(Object.keys(pu).length ? 'La rueda gris es el motor. Las ruedas tienen que tocarse para pasarse el giro.' : z.regla + (v.quiere ? ' Tiene que girar como la flecha.' : ''));
      };
      if (v.quiere) z.regla += ' Tiene que girar como la flecha.';
      return {
        empieza() { pu = {}; sel = 0; pinta(); di(z.regla); },
        pista() {
          const van = s => Object.entries(pu).filter(([i, t]) => s[i] === t).length, s = [...sol].sort((a, b) => van(b) - van(a))[0], mal = Object.keys(pu).find(i => s[i] !== pu[i]);
          if (mal) { delete pu[mal]; pinta(); return 'Quito una rueda que no iba ahí.'; }
          const i = Object.keys(s).find(i => !pu[i]); pu[i] = s[i]; pinta(); if (I.funciona(v, pu)) { z.gana(v.si); return ''; } return `Pongo una rueda ${['', '', 'pequeña', 'mediana', 'grande'][s[i]]} en su eje. Sigue tú.`;
        },
      };
    },

    palanca(z) {
      const { v } = z; let pu, sel, suelto;
      const x = p => 160 + p * 34, caja = (w, fija) => { const t = 20 + w * 2.2; return `<rect x="${-t / 2}" y="${-t}" width="${t}" height="${t}" rx="4" fill="${fija ? '#adb5bd' : ['', '#ffe066', '#ffd43b', '#ffa94d', '#ff922b', '#ff8787', '#fa5252', '#da77f2', '#be4bdb'][w]}" stroke="${T}" stroke-width="2.500"/><text y="${-t / 2 + 6}" text-anchor="middle">${w}</text>`; };
      const quedan = () => { const l = [...v.pesos]; for (const w of Object.values(pu)) l.splice(l.indexOf(w), 1); return l; };
      const pinta = () => {
        const l = quedan(), f = I.fuerza(v.fijos) + I.fuerza(pu), a = suelto ? Math.sign(f) * Math.min(13, 5 + Math.abs(f)) : 0; if (!l.includes(sel)) sel = l[0]; z.ya.disabled = !!l.length || suelto;
        z.caja.innerHTML = `<svg class="iv-balancin" viewBox="0 20 320 150" role="group" aria-label="Balancín"><path d="M160 104L186 160H134Z" fill="#8c6bd6" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><path d="M10 162H310" stroke="#69b34c" stroke-width="6" stroke-linecap="round"/>${suelto ? '' : `<path d="M34 110V158M286 110V158" stroke="#adb5bd" stroke-width="8" stroke-linecap="round"/>`}
          <g class="iv-viga" style="transform:rotate(${a}deg)"><rect x="12" y="92" width="296" height="13" rx="6" fill="#e8a25c" stroke="${T}" stroke-width="3"/>${[-4, -3, -2, -1, 1, 2, 3, 4].map(p => { const w = v.fijos[p] || pu[p], puede = !v.fijos[p] && (v.dos || p > 0), dist = `<text class="d" x="${x(p)}" y="120" text-anchor="middle">${Math.abs(p)}</text>`; return puede ? `<g data-p="${p}" role="button" tabindex="0" aria-label="${p < 0 ? 'Izquierda' : 'Derecha'}, a ${Math.abs(p)} del centro: ${w ? `caja de ${w}` : 'vacío'}"><rect x="${x(p) - 17}" y="44" width="34" height="80" fill="transparent"/>${w ? '' : `<rect class="hueco" x="${x(p) - 13}" y="65" width="26" height="26" rx="5"/>`}${w ? `<g transform="translate(${x(p)} 91)">${caja(w)}</g>` : ''}${dist}</g>` : `${w ? `<g transform="translate(${x(p)} 91)">${caja(w, true)}</g>` : ''}${dist}`; }).join('')}<circle cx="160" cy="98" r="5" fill="${T}"/></g></svg>
          <div class="iv-cola">${l.map((w, i) => `<button data-w="${w}" class="${w === sel && l.indexOf(w) === i ? 'sel' : ''}" aria-label="Caja de ${w}"><svg viewBox="-20 -40 40 42" aria-hidden="true">${caja(w)}</svg></button>`).join('') || '<small>Toca una caja puesta para quitarla.</small>'}</div>`;
        todos('[data-w]', b => { b.onclick = () => { if (z.acabado()) return; sel = +b.dataset.w; sfx('click'); pinta(); }; });
        todos('[data-p]', b => { const f = () => { if (z.acabado()) return; const p = +b.dataset.p; suelto = false; if (pu[p]) { sel = pu[p]; delete pu[p]; } else if (sel) pu[p] = sel; else return; sfx('pop'); pinta(); if (!quedan().length) di('Todas puestas. ¿Quedará recto? ¡Suéltalo!'); else di(z.regla); }; b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
      };
      z.ya.hidden = false; z.ya.textContent = '¡Suelta!'; z.ya.onclick = () => {
        if (z.acabado() || suelto) return; suelto = true; const f = I.fuerza(v.fijos) + I.fuerza(pu), viga = $('.iv-viga'); z.ya.disabled = true; sfx('click'); viga.style.transform = `rotate(${Math.sign(f) * Math.min(13, 5 + Math.abs(f))}deg)`;
        if (!f) { viga.classList.add('duda'); return z.luego(() => z.gana(v.si), 900); }
        z.luego(() => { if (!suelto) return; z.mal(f < 0 ? 'Gana el lado izquierdo. Aleja del centro alguna caja del derecho.' : 'Gana el lado derecho. Acerca al centro alguna de sus cajas.'); }, 700);
      };
      return {
        empieza() { pu = {}; sel = 0; suelto = false; pinta(); di(z.regla); },
        pista() {
          let s = null; suelto = false; while (!(s = I.solPalanca(v, pu))) delete pu[Object.keys(pu).at(-1)];
          const quita = Object.keys(s).length !== v.pesos.length, p = Object.keys(s).find(k => !pu[k]); if (!p || quita) { pinta(); return 'Así está bien. ¡Suéltalo!'; }
          pu[p] = s[p]; pinta(); return `La caja de ${s[p]} va ${p < 0 ? 'a la izquierda' : 'a la derecha'}, a ${Math.abs(p)} del centro: hace una fuerza de ${s[p]} por ${Math.abs(p)}, ${s[p] * Math.abs(p)}.`;
        },
      };
    },

    circuito(z) {
      const P = I.hazCircuito(z.v), { n } = P; let g, giros, dado;
      const cable = t => t === 'r' ? 'M0 50H100' : 'M50 0V30Q50 50 70 50H100';
      const cosa = q => q === 'b' ? '<rect x="22" y="30" width="50" height="40" rx="7" fill="#40c057" stroke="#1d1440" stroke-width="6"/><rect x="72" y="41" width="9" height="18" rx="3" fill="#1d1440"/><path d="M34 50H46M60 42V58M53 50H67" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' : q === 'l' ? '<circle cx="50" cy="50" r="27" class="iv-luz" stroke="#1d1440" stroke-width="6"/><path d="M38 52L45 42L52 56L62 44" fill="none" stroke="#1d1440" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' : q === 'i' ? `<rect x="18" y="24" width="64" height="52" rx="10" fill="#fff" stroke="#1d1440" stroke-width="6"/><path class="iv-llave" d="M30 58L${dado ? '70 58' : '62 34'}" stroke="#e03131" stroke-width="9" stroke-linecap="round"/><circle cx="30" cy="58" r="6" fill="#1d1440"/><circle cx="70" cy="58" r="6" fill="#1d1440"/>` : '';
      const pinta = () => {
        const c = I.corriente(P, g), on = I.luce(P, g, dado);
        todos('[data-c]', b => { const i = +b.dataset.c, t = P.t[i], s = b.firstChild; s.style.transform = `rotate(${giros[i] * 90}deg)`; s.querySelector('.iv-llave')?.setAttribute('d', `M30 58L${dado ? '70 58' : '62 34'}`); b.classList.toggle('va', c.via.includes(i)); b.classList.toggle('on', on && c.via.includes(i)); b.classList.remove('ojo'); b.setAttribute('aria-label', `${t.q === 'b' ? 'Pila' : t.q === 'l' ? 'Bombilla' : t.q === 'i' ? 'Interruptor' : 'Cable'}, une ${I.lados(t.t, g[i]).map(l => ['arriba', 'derecha', 'abajo', 'izquierda'][l]).join(' y ')}`); });
        if (P.llave) { z.ya.disabled = false; }
        if (on) z.gana(z.v.si); return c;
      };
      const mira = () => { const c = pinta(); if (z.acabado()) return; if (I.luce(P, g)) di('¡El camino está cerrado! Ahora dale al interruptor.', 'bien'); else if (c.cerrado) z.mal('El camino está cerrado, pero deja fuera alguna bombilla.'); else di(z.regla); };
      if (P.llave) { z.regla += ' Al final, dale al interruptor.'; z.ya.hidden = false; z.ya.textContent = 'Interruptor'; z.ya.onclick = () => { if (z.acabado()) return; dado = !dado; sfx('click'); pinta(); if (!z.acabado()) { if (dado) { z.mal('Todavía no pasa la corriente: el camino está cortado en algún sitio.'); z.luego(() => { dado = false; pinta(); }, 900); } } }; }
      return {
        empieza() {
          g = [...P.g]; giros = [...g]; dado = !P.llave; z.caja.innerHTML = `<div class="iv-red" style="--n:${n}">${P.t.map((t, i) => t ? `<button data-c="${i}" class="${t.q || ''}"><svg viewBox="0 0 100 100" aria-hidden="true"><path class="iv-cable" d="${cable(t.t)}"/>${cosa(t.q)}</svg></button>` : '<i></i>').join('')}</div>`;
          todos('[data-c]', b => { b.onclick = () => { const i = +b.dataset.c; if (z.acabado()) return; if (P.t[i].q === 'b') return z.mal('La pila no se mueve. Gira los cables de alrededor.'); g[i] = (g[i] + 1) % 4; giros[i]++; sfx('click'); mira(); }; });
          pinta(); di(z.regla);
        },
        pista() {
          const i = I.malPuesta(P, g); if (i < 0) return 'Ya está todo unido. ¡Dale al interruptor!';
          while (!I.lados(P.t[i].t, g[i]).every(l => I.lados(P.t[i].t, P.sol[i]).includes(l))) { g[i] = (g[i] + 1) % 4; giros[i]++; } pinta(); if (z.acabado()) return ''; $(`[data-c="${i}"]`).classList.add('ojo'); return I.luce(P, g) ? 'Esta era la última. ¡Dale al interruptor!' : 'He girado la pieza marcada: así va bien.';
        },
      };
    },

    loca(z) {
      const { v } = z, M = I.lee(v.m); let pu, sel, corre;
      const quedan = () => { const q = { ...v.q }; for (const t of Object.values(pu)) q[t]--; return q; };
      const pinta = () => {
        const q = quedan(); if (!q[sel]) sel = Object.keys(q).find(t => q[t]); pintaTab(M, pu); const c = $(`.iv-tab [data-i="${M.c.indexOf('C')}"]`); c.innerHTML = metaDe(v.id); c.classList.add('iv-fina'); z.ya.disabled = corre;
        $('.iv-cola').innerHTML = Object.keys(v.q).map(t => `<button data-q="${t}" class="${t === sel ? 'sel' : ''}" ${q[t] ? '' : 'disabled'} aria-label="${NOMBRE[t]}, quedan ${q[t]}">${dib(t)}<b>${q[t]}</b></button>`).join(''); todos('[data-q]', b => { b.onclick = () => { sel = b.dataset.q; sfx('click'); pinta(); }; });
      };
      z.ya.hidden = false; z.ya.textContent = '¡Suelta la bola!'; z.ya.onclick = () => { if (corre || z.acabado()) return; corre = true; pinta(); rueda(M, pu, z.vivo, r => { corre = false; if (r.fin === 'cesta') { z.ya.disabled = true; return z.gana(v.si); } z.ya.disabled = false; z.mal(FALLO[r.fin]); }); };
      return {
        empieza() {
          if (corre) return; pu = {}; sel = Object.keys(v.q)[0]; corre = false; z.caja.innerHTML = `<div class="iv-lados">${tablero(M)}<div class="iv-cola"></div></div>`;
          todos('.iv-tab [data-i]', b => { b.onclick = () => { if (corre || z.acabado()) return; const i = +b.dataset.i; if (pu[i]) { sel = pu[i]; delete pu[i]; } else if (M.c[i] !== '.') return; else if (sel) pu[i] = sel; else return z.mal('Ya no quedan piezas. Toca una puesta para quitarla.'); alSitio(M); sfx('pop'); pinta(); }; });
          pinta(); alSitio(M); di(z.regla);
        },
        pista() {
          if (corre) return 'Espera a que pare la bola.'; alSitio(M);
          let s = I.resuelve(M, quedan(), pu, 4000);
          if (!s) { // alguna pieza estorba: se quita la que deje la máquina en buen camino
            const i = Object.keys(pu).find(k => { const q = { ...pu }; delete q[k]; const r = quedan(); r[pu[k]]++; return I.resuelve(M, r, q, 4000); }); if (i) delete pu[i]; else pu = {}; pinta(); return i ? 'He quitado una pieza que estorbaba.' : 'Con esas piezas ahí no sale. Las quito y empezamos de nuevo.';
          }
          const i = Object.keys(s).find(k => !pu[k]); if (!i) return 'Ya está lista. ¡Suelta la bola!'; pu[i] = s[i]; pinta(); $(`.iv-tab [data-i="${i}"]`).classList.add('ojo'); return `He puesto una pieza en su sitio: ${NOMBRE[s[i]].toLowerCase()}. ${Object.keys(s).length > Object.keys(pu).length ? 'Sigue tú.' : '¡Suelta la bola!'}`;
        },
      };
    },

    grua(z) {
      const { v } = z; let k, poleas, metros, corre, alto;
      const Y = 222, P = 42, carga = () => v.cargas[k], plural = (n, u) => `${n} ${u}${n === 1 ? '' : 's'}`;
      const num = x => String(Math.round(x * 10) / 10).replace('.', ',');
      const dibuja = () => {
        const c = carga(), x = 150, base = Y - alto * P, sep = 11, x0 = x - (poleas - 1) * sep / 2, hx = [...Array(poleas).keys()].map(i => x0 + i * sep), quien = v.cargas.slice(0, k);
        $('.iv-grua').innerHTML = `<rect x="-300" y="-200" width="1000" height="700" fill="#aee3ff"/><rect x="-300" y="${Y}" width="1000" height="300" fill="#9bd18b"/>
          <rect x="206" y="${Y - 5 * P + 4}" width="100" height="${5 * P - 4}" fill="#ffd8a8" ${S}/>${[1, 2, 3, 4].map(i => { const y = Y - i * P, meta = i === c.h; return `<path d="M${meta ? 172 : 206} ${y}H306" stroke="${meta ? '#e03131' : T}" stroke-width="${meta ? 7 : 3}" stroke-linecap="round"/><rect x="${meta ? 206 : 252}" y="${y - 34}" width="${meta ? 100 : 26}" height="${meta ? 32 : 24}" rx="3" fill="${meta ? '#ffe066' : '#fff'}" ${meta ? '' : S}/><text x="222" y="${y - 10}" text-anchor="middle">${i}</text>`; }).join('')}
          ${quien.map((q, i) => { const j = v.cargas.slice(0, i).filter(a => a.h === q.h).length; return `<image href="${artPath(q.c)}" x="${238 + j * 26}" y="${Y - q.h * P - 34}" width="32" height="32"/>`; }).join('')}
          <image href="${artPath('raised-hand')}" x="270" y="${Y - c.h * P - 30}" width="26" height="26"/>
          <path d="M34 10H206M34 10V${Y}" stroke="#f08c00" stroke-width="10" stroke-linecap="round"/><path d="M34 10H206M34 10V${Y}" stroke="${T}" stroke-width="2" stroke-dasharray="8 6"/>
          <path d="M${x0} 20H72V${Y - 34}" fill="none" stroke="#7a4b00" stroke-width="3"/>${hx.map(a => `<path d="M${a} 20V${base - 40}" stroke="#7a4b00" stroke-width="3"/>`).join('')}
          ${hx.map((a, i) => `<circle cx="${a}" cy="${i % 2 ? base - 42 : 20}" r="6" fill="#ffd43b" ${S} stroke-width="3"/>`).join('')}<circle cx="72" cy="20" r="6" fill="#ced4da" ${S} stroke-width="3"/>
          <image href="${artPath(c.c)}" x="${x - 20}" y="${base - 40}" width="40" height="40" class="iv-carga"/><g transform="translate(${x + 24} ${base - 12})"><rect x="-11" y="-11" width="24" height="22" rx="6" fill="${T}"/><text y="6" x="1" text-anchor="middle" fill="#fff" class="cl">${c.w}</text></g>
          <image href="${artPath('construction-worker')}" x="50" y="${Y - 42}" width="42" height="42"/><g transform="translate(60 ${Y + 12})"><image href="${artPath('flexed-biceps')}" x="-20" y="-11" width="22" height="22"/><text x="12" y="6" text-anchor="middle">${c.f}</text></g>`;
      };
      const mandos = () => { const c = carga(); $('.iv-mandos').innerHTML = [['poleas', 'Poleas', poleas, v.poleas], ['metros', 'Metros', metros, v.cuerda]].map(([id, n, x, max]) => `<div role="group" aria-label="${n}, hasta ${max}"><small>${n} (hasta ${max})</small><button data-m="${id}" data-d="-1" aria-label="Menos" ${x <= 1 || corre ? 'disabled' : ''}>−</button><b>${x}</b><button data-m="${id}" data-d="1" aria-label="Más" ${x >= max || corre ? 'disabled' : ''}>+</button></div>`).join('') + `<p>${c.n} pesa <b>${c.w}</b>. ${poleas === 1 ? 'Con 1 polea, tiras' : `Entre ${poleas} poleas, tiras`} de <b>${num(c.w / poleas)}</b>. Tu fuerza es <b>${c.f}</b>.</p>`;
        todos('[data-m]', b => { b.onclick = () => { if (corre || z.acabado()) return; const d = +b.dataset.d; if (b.dataset.m === 'poleas') poleas += d; else metros += d; alto = 0; sfx('click'); dibuja(); mandos(); }; }); z.ya.disabled = corre; };
      const pide = () => { poleas = 1; metros = 1; alto = 0; corre = false; dibuja(); mandos(); };
      const orden = c => `${c.n}, al piso ${c.h}.`;
      z.ya.hidden = false; z.ya.textContent = '¡Tira!'; z.ya.onclick = () => {
        if (corre || z.acabado()) return; const c = carga(), h = I.sube(c, poleas, metros); alto = 0; dibuja(); corre = true; mandos(); sfx('click');
        if (h < 0) { $('.iv-carga').classList.add('pesa'); return z.luego(() => { corre = false; mandos(); z.mal(`Pesa demasiado y no se mueve. ${poleas < v.poleas ? 'Pon otra polea.' : ''}`.trim()); }, 700); }
        const t0 = performance.now(), dura = 500 + h * 350, paso = t => {
          if (!z.vivo() || !corre) return; const q = Math.min(1, (t - t0) / dura); alto = h * q; dibuja(); if (q < 1) return requestAnimationFrame(paso);
          corre = false; if (h !== c.h) { mandos(); return z.mal(h < c.h ? 'Se ha quedado corta. Tira de más cuerda.' : 'Se ha pasado de piso. Tira de menos cuerda.'); }
          k++; if (k === v.cargas.length) { k--; return z.gana(v.si); } sfx('good'); haptic(15); pide(); di(`¡Muy bien! Ahora, otra carga. ${orden(carga())}`, 'bien');
        }; requestAnimationFrame(paso);
      };
      return {
        empieza() { if (corre) return; k = 0; z.caja.innerHTML = `<svg class="iv-grua" viewBox="0 0 320 246" role="img" aria-label="Una grúa junto a una casa de cuatro pisos"></svg><div class="iv-mandos"></div>`; pide(); di(v.cargas.length > 1 ? `${orden(carga())} ${z.regla}` : z.regla); },
        pista() {
          if (corre) return 'Espera a que pare la carga.'; const c = carga(), [n, m] = I.solGrua(v, c); alto = 0;
          if (c.w / poleas > c.f || poleas * c.h > v.cuerda) { poleas = n; dibuja(); mandos(); return `${n === 1 ? 'Con 1 polea' : `Con ${n} poleas`} puedes con la carga. Ahora calcula la cuerda.`; }
          if (metros === poleas * c.h) return 'Ya está lista. ¡Tira!';
          metros = poleas * c.h; dibuja(); mandos(); return `Para subir ${plural(c.h, 'piso')} con ${plural(poleas, 'polea')} hay que tirar ${plural(metros, 'metro')}. ¡Tira!`;
        },
      };
    },

    averia(z) {
      const { v } = z, sitios = I.sitiosDe(v), F = v.filas.length, comun = v.comun || [], H = 58, alto = 42 + H * F, sol = I.arreglos(v); let pu, inter, sel, res;
      const quedan = () => { const l = [...v.obj]; for (const o of Object.values(pu)) l.splice(l.indexOf(o), 1); return l; };
      const elemento = (e, x, y, k, on) => {
        const pon = pu[k], g = (d, t, cls = '') => `<g data-a="${k}" role="button" tabindex="0" aria-label="${t}" class="${cls}" transform="translate(${x} ${y})"><rect x="-24" y="-26" width="48" height="52" fill="transparent"/>${d}</g>`, obj = pon ? `<rect x="-19" y="-19" width="38" height="38" rx="9" fill="#fff" ${S} stroke-width="3"/><image href="${artPath(pon)}" x="-15" y="-15" width="30" height="30"/>` : '';
        if (e === 'h') return g(obj || `<rect x="-19" y="-8" width="38" height="16" class="fondo"/><path d="M-19 0L-13 -6M19 0L13 6" ${S} stroke-width="3"/><rect x="-18" y="-18" width="36" height="36" rx="9" class="hueco"/>`, `Cable roto${pon ? `, con ${I.OBJETOS[pon][0].toLowerCase()}` : ''}`);
        if (e === 'p') return g(obj || '<path d="M-17 0L-10 -6L-4 6L3 -6L10 6L17 0" fill="none" stroke="#e8590c" stroke-width="5" stroke-linejoin="round"/><path d="M-9 -15L-12 -21M0 -15V-22M9 -15L12 -21" stroke="#fab005" stroke-width="3" stroke-linecap="round"/>', `Cable pelado${pon ? `, tapado con ${I.OBJETOS[pon][0].toLowerCase()}` : ''}`);
        if (e[0] === 'i') return g(`<rect x="-17" y="-9" width="34" height="18" class="fondo"/><path d="M-15 0L${inter[k] ? '15 0' : '10 -17'}" stroke="#e03131" stroke-width="6" stroke-linecap="round"/><circle cx="-15" r="5" fill="${T}"/><circle cx="15" r="5" fill="${T}"/>`, `Interruptor ${inter[k] ? 'cerrado' : 'abierto'}`);
        return `<g transform="translate(${x} ${y})" class="iv-apa ${on ? 'on' : ''}"><circle r="22" fill="${on ? '#ffe066' : '#fff'}" ${S} stroke-width="3"/><image href="${artPath(e.c)}" x="-15" y="-15" width="30" height="30" opacity="${on ? 1 : .5}"/><g transform="translate(20 -14)"><circle r="9" fill="${e.va ? '#2b8a3e' : '#868e96'}" stroke="#fff" stroke-width="2"/><path d="${e.va ? 'M-4 0L-1 4L5 -4' : 'M-4 0H4'}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>`;
      };
      const pinta = () => {
        const l = quedan(); if (!l.includes(sel)) sel = l[0]; const fila = (els, y, r, on) => els.map((e, k) => elemento(e, 24 + 272 * (k + 1) / (els.length + 1), y, `${r}-${k}`, on)).join('');
        const color = r => res?.corto && res.camino[r] && !I.aparato(v.filas[r]) ? 'corto' : res?.filas[r] ? 'va' : '', algo = res?.filas.some(Boolean);
        const yb = 34 + H * F, xs = [...Array(comun.length + 1).keys()].map(k => 24 + 272 * (k + 1) / (comun.length + 2));
        z.caja.innerHTML = `<svg class="iv-cuadro" viewBox="0 0 320 ${alto + 24}" role="group" aria-label="Cuadro eléctrico"><path d="M24 ${34}V${yb}H296V34" class="hilo ${res?.corto ? 'corto' : algo ? 'va' : ''}"/>${v.filas.map((f, r) => `<path d="M24 ${34 + H * r}H296" class="hilo ${color(r)}"/>${fila(f, 34 + H * r, r, res?.filas[r])}`).join('')}
          <g transform="translate(${xs[0]} ${yb})"><rect x="-23" y="-15" width="44" height="30" rx="6" fill="#40c057" ${S} stroke-width="3"/><path d="M-15 0H-5M5 0H15M10 -5V5" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>${comun.map((e, k) => elemento(e, xs[k + 1], yb, `c-${k}`)).join('')}</svg>
          <div class="iv-cola">${l.map((o, i) => `<button data-o="${o}" class="${o === sel && l.indexOf(o) === i ? 'sel' : ''}" aria-label="${I.OBJETOS[o][0]}">${foto(o)}</button>`).join('') || '<small>Toca un objeto puesto para quitarlo.</small>'}</div>`;
        todos('[data-o]', b => { b.onclick = () => { if (z.acabado()) return; sel = b.dataset.o; sfx('click'); pinta(); di(`${I.OBJETOS[sel][0]}. Toca dónde va.`); }; });
        todos('[data-a]', b => { const f = () => { if (z.acabado()) return; const k = b.dataset.a; res = null; if (k in inter) { inter[k] = inter[k] ? 0 : 1; sfx('click'); } else { if (pu[k]) { sel = pu[k]; delete pu[k]; } else if (sel) pu[k] = sel; else return z.mal('Ya no quedan objetos. Toca uno puesto para quitarlo.'); sfx('pop'); } pinta(); }; b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
      };
      z.ya.hidden = false; z.ya.textContent = '¡Probar!'; z.ya.onclick = () => {
        if (z.acabado()) return; res = I.enciende(v, pu, inter); pinta(); if (I.arreglada(v, pu, inter)) return z.gana(v.si);
        if (res.corto) return z.mal('¡Cortocircuito! La corriente se escapa por el cable pelado. Tápalo con cinta aislante.');
        const r = v.filas.findIndex((l, i) => I.aparato(l) && res.filas[i] !== !!I.aparato(l).va), a = I.aparato(v.filas[r]); z.mal(a.va ? `${a.n} no funciona. Busca dónde se corta su camino.` : `${a.n} no tenía que funcionar. Corta su camino.`);
      };
      return {
        empieza() { pu = {}; inter = I.interDe(v); sel = 0; res = null; pinta(); di(z.regla, '', z.mas); },
        pista() {
          res = null; const van = s => sitios.filter(k => pu[k] && s.pu[k] === pu[k]).length - sitios.filter(k => pu[k] && s.pu[k] !== pu[k]).length + Object.keys(inter).filter(k => s.inter[k] === inter[k]).length * .1, s = [...sol].sort((a, b) => van(b) - van(a))[0];
          const mal = sitios.find(k => pu[k] && s.pu[k] !== pu[k]); if (mal) { delete pu[mal]; pinta(); return 'Quito un objeto que no iba ahí.'; }
          const k = sitios.find(x => s.pu[x] && !pu[x]); if (k) { const metal = I.OBJETOS[s.pu[k]][1]; pu[k] = s.pu[k]; pinta(); $(`[data-a="${k}"]`).classList.add('ojo'); return metal ? 'Donde el cable está roto, pongo un cable nuevo.' : 'Tapo el cable pelado con cinta aislante.'; }
          const i = Object.keys(inter).find(x => inter[x] !== s.inter[x]); if (i) { inter[i] = s.inter[i]; pinta(); $(`[data-a="${i}"]`).classList.add('ojo'); return 'Cambio un interruptor. ¡Pruébalo!'; } return 'Ya está arreglado. ¡Pruébalo!';
        },
      };
    },

    cerebro(z) {
      const { v } = z, todosLos = I.casos(v), sol = I.chips(v), S1 = I.SENSORES; let q, caso, corre, notas;
      z.regla = v.una ? v.no ? `${v.orden} Elige el sensor y si hace falta el NO.` : `${v.orden} Elige el sensor del chip.` : v.no ? `${v.orden} Elige los sensores, Y u O, y dónde hace falta el NO.` : `${v.orden} Elige los sensores, y si va una Y o una O.`;
      const pinta = () => {
        const lleno = I.entero(v, q), on = lleno && I.piensa(v, q, caso), hueco = (s, no) => `<div class="iv-sen">${v.no ? `<button data-no="${no}" aria-label="${q[no] ? 'NO, al revés' : 'SÍ, tal cual'}" aria-pressed="${!!q[no]}" class="${q[no] ? 'si' : ''}">${q[no] ? 'NO' : 'SÍ'}</button>` : ''}<button data-s="${s}" class="${q[s] ? '' : 'vacio'}" aria-label="${q[s] ? S1[q[s]][4] : 'Sensor vacío'}">${q[s] ? `${foto(S1[q[s]][1])}<small>${S1[q[s]][4]}</small>` : '<b>?</b><small>Sensor</small>'}</button></div>`;
        z.caja.innerHTML = `<div class="iv-caso ${caso.noche ? 'noche' : ''}"><div class="iv-mundo">${v.sens.map(s => { const [si, a, no, b] = S1[s]; return `<button data-c="${s}" aria-pressed="${caso[s]}" class="${caso[s] ? 'on' : ''}">${caso[s] ? foto(a) : b ? foto(b) : `<span class="apagado">${foto(a)}</span>`}<small>${(caso[s] ? si : no).slice(0, -1)}</small></button>`; }).join('')}</div><div class="iv-sal ${on ? 'on' : ''}">${foto(v.sal[0])}<small>${on ? 'En marcha' : 'Parado'}</small></div></div>
          <div class="iv-chip" role="group" aria-label="Chip">${hueco('a', 'na')}${v.una ? '' : `<button data-y class="${q.y ? '' : 'vacio'}" aria-label="${q.y ? `Se juntan con ${q.y}` : 'Elige Y u O'}"><b>${q.y || '?'}</b><small>${q.y === 'Y' ? 'los dos' : q.y ? 'basta uno' : 'Y / O'}</small></button>${hueco('b', 'nb')}`}<span class="iv-va">▶</span>${icon('chip')}</div>
          <p class="iv-notas" aria-hidden="true">${todosLos.map((_, i) => `<i class="${notas[i] === undefined ? '' : notas[i] ? 'bien' : 'mal'}"></i>`).join('')}</p>`; z.ya.disabled = corre || !lleno;
        const cambia = f => () => { if (corre || z.acabado()) return; f(); sfx('click'); pinta(); }, rueda = (l, x) => l[(l.indexOf(x) + 1) % l.length];
        todos('[data-c]', b => { b.onclick = cambia(() => { caso = { ...caso, [b.dataset.c]: !caso[b.dataset.c] }; notas = []; }); });
        todos('[data-s]', b => { b.onclick = cambia(() => { const s = b.dataset.s, t = s === 'a' ? 'b' : 'a', l = v.sens.filter(x => x !== q[t]); if (q[s] && l.length < 2 && !v.una) [q[s], q[t]] = [q[t], q[s]]; else q[s] = rueda(l, q[s]); notas = []; // nunca el mismo en los dos; si solo hay dos, se cambian de sitio
        }); });
        todos('[data-no]', b => { b.onclick = cambia(() => { q[b.dataset.no] = !q[b.dataset.no]; notas = []; }); }); todos('[data-y]', b => { b.onclick = cambia(() => { q.y = q.y === 'Y' ? 'O' : 'Y'; notas = []; }); });
      };
      z.ya.hidden = false; z.ya.textContent = '¡Probar!'; z.ya.onclick = () => {
        if (corre || z.acabado() || !I.entero(v, q)) return; corre = true; notas = []; let i = 0; di('Probamos todo lo que puede pasar.');
        const da = () => {
          if (!z.vivo()) return; if (i === todosLos.length) { corre = false; pinta(); return z.gana(v.si); }
          caso = todosLos[i]; const bien = I.piensa(v, q, caso) === v.quiere(caso); notas[i] = bien; pinta(); if (bien) { sfx('pop'); i++; return setTimeout(da, 480); }
          corre = false; pinta(); z.mal(`${v.sens.map(s => S1[s][caso[s] ? 0 : 2]).join(' ')} ${v.sal[1]} ${v.quiere(caso) ? 'tenía que funcionar.' : 'no tenía que funcionar.'}`);
        }; da();
      };
      return {
        empieza() { if (corre) return; q = {}; notas = []; caso = todosLos[0]; pinta(); di(z.regla); },
        pista() {
          if (corre) return 'Espera a que acabe la prueba.'; const cs = v.una ? ['a', 'na'] : ['a', 'b', 'y', 'na', 'nb'], igual = (s, c) => (s[c] || false) === (q[c] || false), s = [...sol].sort((x, y) => cs.filter(c => igual(y, c)).length - cs.filter(c => igual(x, c)).length)[0], c = cs.find(c => !igual(s, c)); notas = [];
          if (!c) return 'Ya está listo. ¡Pruébalo!'; q[c] = s[c]; pinta(); $(c === 'y' ? '[data-y]' : c[0] === 'n' ? `[data-no="${c}"]` : `[data-s="${c}"]`).classList.add('ojo');
          return c === 'y' ? s.y === 'Y' ? 'Tienen que cumplirse las dos cosas: va una Y.' : 'Basta con una de las dos cosas: va una O.' : c[0] === 'n' ? s[c] ? 'Aquí hace falta el NO, porque es justo al revés.' : 'Aquí sobra el NO.' : 'Pongo un sensor en su sitio. Sigue tú.';
        },
      };
    },

    linea(z) {
      const { v } = z, { COSAS } = I; let l, cola;
      const pinta = (nuevo = '') => {
        const x = cola[0], hueco = i => x ? `<button class="iv-hueco" data-h="${i}" aria-label="${i === 0 ? `Antes de ${COSAS[l[0]][0]}` : i === l.length ? `Después de ${COSAS[l.at(-1)][0]}` : `Entre ${COSAS[l[i - 1]][0]} y ${COSAS[l[i]][0]}`}">▼</button>` : '';
        z.caja.innerHTML = `${x ? `<div class="iv-nuevo">${icon(COSAS[x][1])}<b>${COSAS[x][0]}</b></div>` : ''}<p class="en-dir"><span>◀ más antiguo</span><span>más nuevo ▶</span></p><div class="iv-linea">${l.map((c, i) => `<span class="iv-par">${hueco(i)}<span class="iv-cosa ${c === nuevo ? 'nueva' : ''}">${icon(COSAS[c][1])}<small>${COSAS[c][0].replace(/^(El primer|El viaje a|El|La|Las) | (de (escribir|Gutenberg|aire caliente|vapor|Edison|Peral|pasajeros))$/g, '')}</small><em>${COSAS[c][2] < 0 ? `${-COSAS[c][2]} a. C.` : COSAS[c][3].replace(/^en |el año /g, '')}</em></span>${i === l.length - 1 ? hueco(l.length) : ''}</span>`).join('')}</div>`;
        todos('[data-h]', b => { b.onclick = () => {
          if (z.acabado()) return; const i = +b.dataset.h, bien = I.sitio(l, x), [nom, , , cuando, dato] = COSAS[x];
          if (i !== bien) { b.disabled = true; return z.mal(i < bien ? `${nom}: se inventó después. Prueba más adelante.` : `${nom}: se inventó antes. Prueba más atrás.`); }
          pon(); if (!cola.length) return z.gana(`${nom}, ${cuando}. ${dato} ¡Línea completa!`); sfx('good'); haptic(15); di(`${nom}, ${cuando}. ${dato}`, 'bien');
        }; });
      };
      const pon = () => { const x = cola.shift(); l.splice(I.sitio(l, x), 0, x); pinta(x); };
      return {
        empieza() { l = [...v.pon]; cola = [...v.van]; pinta(); di(z.regla); },
        pista() { const x = cola[0], i = I.sitio(l, x); todos('[data-h]', b => b.classList.toggle('ojo', +b.dataset.h === i)); return `${COSAS[x][0]}: ${COSAS[x][3]}. Va en el hueco marcado.`; },
      };
    },
  };

  // ---------- Inventa tu máquina ----------
  function inventa(k = 0) {
    const yo = ++viva, M = I.lee(datos(load()).mias[k]); let sel = '#', corre = false;
    marco('Inventa tu máquina', 'Tu máquina', `<button id="iv-borra" class="en-sec">${icon('trash')}<small>Vaciar</small></button><button id="iv-ya" class="rb-ya">¡Suelta la bola!</button>`);
    $('#iv-x').onclick = () => { viva++; decir([]); menu(); };
    const guarda = () => { const p = load(), d = datos(p); d.mias[k] = M.c.join('').match(/.{6}/g).join('/'); p.inventos = { ...obj(p.inventos), ...d }; save(p); };
    $('#iv-c').innerHTML = `<div class="iv-lados">${tablero(M)}<div class="iv-mesa iv-cola"><div class="iv-tabs" role="group" aria-label="Tus máquinas">${Array.from({ length: I.HUECOS }, (_, i) => `<button data-k="${i}" aria-pressed="${i === k}">${i + 1}</button>`).join('')}</div>${['#', 'R', 'L', '>', '<', 'T', 'P', 'C'].map(q => `<button data-q="${q}" aria-label="${NOMBRE[q]}">${dib(q)}</button>`).join('')}</div></div>`;
    const pinta = () => { pintaTab(M, {}); alSitio(M); todos('[data-q]', b => b.classList.toggle('sel', b.dataset.q === sel)); };
    todos('[data-k]', b => { b.onclick = () => { sfx('click'); inventa(+b.dataset.k); }; }); todos('[data-q]', b => { b.onclick = () => { sel = b.dataset.q; sfx('click'); pinta(); di(`${NOMBRE[sel]}. Toca dónde va.`); }; });
    todos('.iv-tab [data-i]', b => { b.onclick = () => { if (corre) return; const i = +b.dataset.i, q = M.c[i]; if ('PC'.includes(q)) return di(`${NOMBRE[q]}: para moverla, elígela abajo y toca otro sitio.`, 'pista'); if ('PC'.includes(sel)) { M.c[M.c.indexOf(sel)] = '.'; M.c[i] = sel; } else M.c[i] = q === sel ? '.' : sel; sfx('pop'); guarda(); pinta(); }; });
    let seguro = false; $('#iv-borra').onclick = () => { if (corre) return; sfx('click'); if (!seguro) { seguro = true; return di('¿Seguro? Toca otra vez Vaciar para borrar esta máquina.', 'pista'); } seguro = false; M.c = I.lee(I.VACIA).c; guarda(); pinta(); di('Tablero vacío. ¡A inventar!'); };
    $('#iv-ya').onclick = () => { if (corre) return; corre = true; $('#iv-ya').disabled = true; rueda(M, {}, () => viva === yo, r => { corre = false; $('#iv-ya').disabled = false; if (r.fin === 'cesta') { sfx('win'); haptic(30); di(`¡Funciona! La bola ha dado ${r.via.length - 1} pasos. ¿Puedes hacer una más larga?`, 'bien'); } else { sfx('bad'); di(FALLO[r.fin], 'pista'); } }); };
    pinta(); di('Elige una pieza y toca dónde va. Tócala otra vez para quitarla.');
  }
  menu();
}
