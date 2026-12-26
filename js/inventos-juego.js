// «El taller de inventos» en pantalla: cinco bancos de máquinas que se montan y se prueban, y uno libre para inventar. Las reglas, los niveles y las soluciones están en inventos.js.
// No hay tiempo ni se pierde nada por fallar: se cambia una pieza y se prueba otra vez. La pista parte de lo que ya ha montado el niño, y hay cinco al día (pistas.js).
import { load, save, marcarDia, anota, cursoActual } from './progress.js';
import * as I from './inventos.js';
import { icon } from './art.js';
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
  save(p); return { estrellas, pieza, pista };
}

// ---------- Dibujos ----------
const T = '#1d1440', S = `stroke="${T}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
// El autogiro de Juan de la Cierva: cada banco trae una pieza. l: de 0 a 1, una por banco
export function autogiroSVG(l) {
  const todo = l.every(x => x === 1), pieza = (i, d) => `<g opacity="${l[i] ? .3 + l[i] * .7 : .13}">${d}</g>`;
  return `<svg viewBox="0 0 320 170" class="ti-puesto ${todo ? 'iv-vuela' : ''}" role="img" aria-label="Tu autogiro: ${l.filter(x => x === 1).length} de 5 piezas" preserveAspectRatio="xMidYMid meet"><rect x="-800" y="-400" width="1920" height="970" fill="#aee3ff"/><path d="M-800 150H1120V500H-800Z" fill="#9bd18b"/><g fill="#fff" opacity=".8"><circle cx="40" cy="42" r="14"/><circle cx="58" cy="36" r="18"/><circle cx="78" cy="44" r="13"/><circle cx="276" cy="66" r="11"/><circle cx="291" cy="60" r="15"/></g><g class="iv-nave">
    ${pieza(4, `<path d="M68 74L92 70L104 98L78 104Z" fill="#1c7ed6" ${S}/><path d="M84 96Q140 70 206 78Q236 82 236 104Q234 126 200 126Q140 122 84 106Z" fill="#339af0" ${S}/><path d="M140 80Q160 62 186 78Z" fill="#fff" ${S}/>`)}
    ${pieza(1, `<path d="M196 124V140M150 120V140" ${S}/><circle cx="196" cy="142" r="10" fill="#495057" ${S}/><circle cx="150" cy="142" r="10" fill="#495057" ${S}/>`)}
    ${pieza(2, `<path d="M124 102H204" stroke="#ffd43b" stroke-width="12" stroke-linecap="round"/><circle cx="82" cy="101" r="6" fill="#ff6b6b" ${S}/><circle cx="216" cy="98" r="7" fill="#ffe066" ${S}/>`)}
    ${pieza(0, `<ellipse class="iv-helice" cx="246" cy="103" rx="6" ry="32" fill="#e8590c" ${S}/><circle cx="246" cy="103" r="6" fill="#ffd43b" ${S}/>`)}
    ${pieza(3, `<path d="M160 72V30" ${S} stroke-width="6"/><rect class="iv-rotor" x="70" y="20" width="180" height="10" rx="5" fill="#ff922b" ${S}/>`)}</g></svg>`;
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
const NOMBRE = { ...I.PIEZAS, '#': 'Bloque', P: 'Salida de la bola', C: 'Cesta', '.': 'Vacío' };
// Rueda dentada de radio t con 4 dientes por unidad de radio
function dentada(t) { const n = t * 4, p = 2 * Math.PI / n, en = (a, r) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; return 'M' + Array.from({ length: n }, (_, i) => [[-.3, -.24], [-.17, .24], [.17, .24], [.3, -.24]].map(([a, d]) => en((i + a) * p, t + d)).join('L')).join('L') + 'Z'; }
const TONO = { 2: '#ff8787', 3: '#4dabf7', 4: '#69db7c' };

export function inventosGame(app, back, curso = cursoActual()) {
  let viva = 0, oida = -1, voz = '';
  const $ = s => app.querySelector(s), todos = (s, f) => app.querySelectorAll(s).forEach(f), toca = (s, f) => { $(s).onclick = () => { sfx('click'); f(); }; };
  const di = (t, clase = '') => { const m = $('#iv-msg'); if (!m) return; m.innerHTML = `<span>${t}</span>`; m.className = 'rb-msg ' + clase; voz = paraVoz(t); avisa([voz], clase === 'pista' || oida !== viva ? JUSTO : TODO); oida = viva; }; // lo justo: lo primero de cada pantalla y las pistas

  // ---------- Menú ----------
  function menu(abre) {
    viva++; decir([]); const d = datos(load()), sig = siguiente(d, curso), n = BANCOS.map(b => hechos(d, b)), foco = abre || sig?.banco;
    app.innerHTML = `<section class="game-screen iv-menu"><div class="mat-cab"><button id="iv-x" class="ghost">◀ Volver</button><h2>${icon('taller')} Taller de inventos</h2></div>
      <div class="ti-marco">${autogiroSVG(n.map(x => x / 8))}</div>
      ${sig ? `<button class="rb-sigue" id="iv-sigue">${icon(bancoDe(sig).ic)}<span><b>${n.some(Boolean) ? 'Seguir' : 'Empezar'}</b><small>${bancoDe(sig).n}: ${bancoDe(sig).lema}</small></span><em>▶</em></button>` : ''}
      <button class="rb-sigue iv-libre" id="iv-libre">${icon('basket')}<span><b>Inventa tu máquina</b><small>Con las piezas que quieras</small></span><em>▶</em></button>
      <p class="hint">${sig ? 'Cada banco del taller trae una pieza del autogiro, la máquina voladora que inventó un murciano: Juan de la Cierva.' : '¡Autogiro terminado! Ya puede volar.'}</p>${cuentaPistas()}
      ${BANCOS.map((b, j) => `<details class="rb-mundo" ${b.id === foco ? 'open' : ''}><summary style="--s:${b.color}"><i>${icon(b.ic)}</i><span><b>${b.n}</b><small>${b.lema}</small></span><em>${n[j] === 8 ? icon('check', 'art-icon', 'Pieza conseguida') : `${n[j]} de 8`}</em></summary><div class="rb-niveles">${b.niveles.map((x, i) => { const v = d.n[x.id], ok = v || abierto(d, b, i, curso); return `<button data-n="${x.id}" class="${v ? 'hecho' : ''} ${sig?.id === x.id ? 'sig' : ''}" ${ok ? '' : 'disabled'} aria-label="${b.n}, máquina ${i + 1}${v ? ', hecha' : ''}"><b>${i + 1}</b>${v === 2 ? icon('star', 'art-icon', 'Sin pistas') : v ? icon('check', 'art-icon', 'Hecha') : ok ? '' : icon('lock')}</button>`; }).join('')}</div></details>`).join('')}</section>`;
    $('#iv-x').onclick = () => { viva++; decir([]); back(); }; if (sig) toca('#iv-sigue', () => jugar(sig)); toca('#iv-libre', () => inventa());
    todos('[data-n]', b => { b.onclick = () => { sfx('click'); jugar(NIVELES.find(x => x.id === b.dataset.n)); }; });
    ponVoz($('.iv-menu')); if (abre) $('.rb-mundo[open]').scrollIntoView({ block: 'start' }); else window.scrollTo({ top: 0 });
  }
  const marco = (chico, titulo, pie) => { app.innerHTML = `<section class="ti iv" aria-label="${titulo}"><header class="rb-top"><button id="iv-x" class="ghost" aria-label="Volver al taller">◀</button><h2><small>${chico}</small>${titulo}</h2><button id="iv-oye" class="ghost" aria-label="Escuchar">${icon('speaker')}</button></header>
      <p class="rb-msg" id="iv-msg" role="status" aria-live="polite"></p><div class="ti-cuerpo" id="iv-c"></div><div class="ti-pie">${pie}</div></section>`; $('#iv-oye').onclick = () => decir([voz]); window.scrollTo({ top: 0 }); };

  // ---------- Una máquina ----------
  function jugar(v) {
    const yo = ++viva, b = bancoDe(v), k = b.niveles.indexOf(v), sig = b.niveles[k + 1]; let ayudado = false, fin = false;
    marco(`${b.n} · ${k + 1} de 8`, b.lema, `<button id="iv-otra" class="en-sec">${icon('repeat')}<small>De nuevo</small></button><button id="iv-pista" class="en-sec">${icon('bulb')}<small>Pista</small></button><button id="iv-ya" class="rb-ya" hidden></button>`);
    const sale = () => { viva++; decir([]); menu(b.id); }; $('#iv-x').onclick = sale;
    const z = {
      v, caja: $('#iv-c'), ya: $('#iv-ya'), acabado: () => fin, regla: `${b.regla}${v.t ? ` ${v.t}` : ''}`, di, vivo: () => viva === yo,
      mal: t => { sfx('bad'); haptic(20); di(t, 'pista'); }, luego: (f, ms) => setTimeout(() => { if (viva === yo && !fin) f(); }, ms),
      gana(t) {
        if (fin) return; fin = true; const r = apunta(v, !ayudado), pie = $('.ti-pie'); sfx('win'); haptic(30); z.caja.classList.add('iv-fin');
        di(`${t}${r.estrellas ? ` <span class="ti-junto">+${r.estrellas} ${icon('star', 'art-icon', 'estrellas')}</span>` : ''}${r.pista ? ' ' + MAS_PISTA : ''}`, 'bien');
        if (!r.pieza) { pie.innerHTML = `${sig ? '<button id="iv-taller" class="en-sec ancho">El taller</button>' : ''}<button id="iv-sig" class="rb-ya">${sig ? 'Siguiente ▶' : 'Volver al taller'}</button>`; if (sig) toca('#iv-taller', sale); return toca('#iv-sig', () => sig ? jugar(sig) : sale()); }
        pie.innerHTML = '<button id="iv-sig" class="rb-ya">Recoger la pieza ▶</button>';
        $('#iv-sig').onclick = () => {
          const d = datos(load()), n = BANCOS.map(x => hechos(d, x) / 8), todas = n.every(x => x === 1); sfx('win'); z.caja.className = 'ti-cuerpo';
          z.caja.innerHTML = `<div class="ti-marco en-llave">${autogiroSVG(n)}</div><div class="ti-carta">${icon(todas ? 'trophy' : b.ic)}<p>${b.oro}</p></div>`; di(todas ? '¡Autogiro terminado! A volar.' : '¡Tienes una pieza nueva del autogiro!', 'bien'); voz += ' ' + b.oro;
          pie.innerHTML = '<button id="iv-sig" class="rb-ya">Volver al taller</button>'; toca('#iv-sig', sale);
        };
      },
    };
    const juego = JUEGOS[b.id](z);
    $('#iv-otra').onclick = () => { if (!fin) { sfx('click'); juego.empieza(); } };
    juego.empieza();
    botonPista($('#iv-pista'), { clave: 'i:' + v.id, caja: z.caja, pista: () => juego.pista(), usada: x => { ayudado = x; }, di: t => { sfx('click'); di(t, 'pista'); } }); di(z.regla);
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
        if (I.funciona(v, pu)) return z.gana('¡Funciona! Todo gira.');
        if (g.choca.length) return z.mal('Esas ruedas no caben tan juntas: se han trabado. Prueba con una más pequeña.');
        if (g.traba) return z.mal('Hay un corro de ruedas que se frenan unas a otras. Quita una.');
        if (g.dir[u]) return z.mal('Gira, pero al revés que la flecha. Con una rueda más o una menos, cambia.');
        di(Object.keys(pu).length ? 'La rueda gris es el motor. Las ruedas tienen que tocarse para pasarse el giro.' : z.regla + (v.quiere ? ' Fíjate en la flecha: tiene que girar hacia ese lado.' : ''));
      };
      if (v.quiere) z.regla += ' Fíjate en la flecha: tiene que girar hacia ese lado.';
      return {
        empieza() { pu = {}; sel = 0; pinta(); di(z.regla); },
        pista() {
          const van = s => Object.entries(pu).filter(([i, t]) => s[i] === t).length, s = [...sol].sort((a, b) => van(b) - van(a))[0], mal = Object.keys(pu).find(i => s[i] !== pu[i]);
          if (mal) { delete pu[mal]; pinta(); return 'Quito una rueda que no iba ahí.'; }
          const i = Object.keys(s).find(i => !pu[i]); pu[i] = s[i]; pinta(); if (I.funciona(v, pu)) { z.gana('¡Funciona! Todo gira.'); return ''; } return `Pongo una rueda ${['', '', 'pequeña', 'mediana', 'grande'][s[i]]} en su eje. Sigue tú.`;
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
        if (!f) { viga.classList.add('duda'); return z.luego(() => z.gana('¡Equilibrado! Los dos lados hacen la misma fuerza.'), 900); }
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
        if (on) z.gana('¡Se ha hecho la luz!'); return c;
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
        const q = quedan(); if (!q[sel]) sel = Object.keys(q).find(t => q[t]); pintaTab(M, pu); z.ya.disabled = corre;
        $('.iv-cola').innerHTML = Object.keys(v.q).map(t => `<button data-q="${t}" class="${t === sel ? 'sel' : ''}" ${q[t] ? '' : 'disabled'} aria-label="${NOMBRE[t]}, quedan ${q[t]}">${dib(t)}<b>${q[t]}</b></button>`).join(''); todos('[data-q]', b => { b.onclick = () => { sel = b.dataset.q; sfx('click'); pinta(); }; });
      };
      z.ya.hidden = false; z.ya.textContent = '¡Suelta la bola!'; z.ya.onclick = () => { if (corre || z.acabado()) return; corre = true; pinta(); rueda(M, pu, z.vivo, r => { corre = false; if (r.fin === 'cesta') { z.ya.disabled = true; return z.gana('¡Canasta! La máquina funciona.'); } z.ya.disabled = false; z.mal(FALLO[r.fin]); }); };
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
