// Campeonatos en pantalla: índice con trofeos, copas con historia, Liga de las Estrellas y Copa Relámpago.
// Reutilizan los juegos de fun.js: copaHook avisa de las estrellas de cada partida. Datos y reglas, en campeonatos.js.
import { load, save } from './progress.js';
import { ponVoz } from './voz.js';
import { copaHook } from './fun.js?v=4.53.0';
import { icon } from './art.js';
import { estadioSVG } from './feria.js';
import { rivalSVG, trofeoSVG } from './rivales.js';
import { COPAS, JUEGOS, DIVISIONES, JORNADAS, FASES, copaDe, rival, avance, apuntar, objetivo, meta, paso, marca, trofeos,
  ligaNueva, leerLiga, jugarJornada, partidos, clasificacion, rayoNuevo, leerRayo, rivalRayo, nivelRayo, jugarRayo } from './campeonatos.js';
export { RONDAS } from './campeonatos.js';

const PREMIO = 10, PREMIO_CORTO = 5; // estrellas por ganar una copa con historia (la primera vez) y por ganar la Liga o el Relámpago
const est = n => `<span class="est">${n} ${icon('star', 'art-icon', n === 1 ? 'estrella' : 'estrellas')}</span>`;
const soltar = () => { copaHook.fn = null; copaHook.vel = 1; copaHook.moto = 3; };
const arriba = () => window.scrollTo({ top: 0 });
const cabecera = (titulo, salir) => `<div class="mission-head"><h2>${titulo}</h2><div class="game-tools"><button id="copa-x">${salir}</button></div></div>`;

// ---------- Índice de campeonatos ----------
export function copaScreen(app, L, back) {
  soltar();
  const p = load(), l = leerLiga(p), t = leerRayo(p), ganados = trofeos(p), menu = () => copaScreen(app, L, back);
  const tarjeta = (id, nombre, etiqueta, estado, pct, cara) => `<button class="camp camp-${id}" data-c="${id}">${trofeoSVG(id, 92)}${cara ? `<span class="rival">${rivalSVG(cara, 46)}</span>` : ''}<span><em>${etiqueta}</em><b>${nombre}</b><i class="camp-barra"><i style="width:${pct}%"></i></i><small>${estado}</small></span></button>`;
  app.innerHTML = `<section class="copa">${cabecera(`${icon('trophy')} Campeonatos`, '✕ Salir')}
    <div class="estadio">${estadioSVG()}<b class="marcador">${ganados.filter(x => x.ganado).length} de ${ganados.length} trofeos</b><div class="podio">${ganados.map(x => `<span title="${x.n}">${trofeoSVG(x.id, 58, x.ganado > 0)}${x.ganado > 1 ? `<i>x${x.ganado}</i>` : ''}<span class="solo-lector">${x.n}: ${x.ganado ? 'ganado' : 'por ganar'}</span></span>`).join('')}</div></div>
    <h3>Copas</h3><div class="camps">${COPAS.map(c => { const a = avance(p, c.id), n = c.rondas.length; return tarjeta(c.id, c.nombre, c.nivel, a.campeon ? '¡Copa ganada!' : `Rival ${a.cur + 1} de ${n}`, 100 * a.cur / n, a.campeon ? '' : c.rondas[a.cur].id); }).join('')}</div>
    <h3>Torneos</h3><div class="camps">
      ${tarjeta('liga', 'Liga de las Estrellas', `División ${DIVISIONES[l.div].n}`, l.empezada && l.j >= JORNADAS ? 'Liga terminada' : `Partido ${(l.empezada ? l.j : 0) + 1} de ${JORNADAS}`, 100 * (l.empezada ? l.j : 0) / JORNADAS)}
      ${tarjeta('rayo', 'Copa Relámpago', 'Rápida', t.empezada && !t.fin ? FASES[t.fase] : '3 partidos', t.empezada && !t.fin ? 100 * t.fase / 3 : 0)}</div></section>`;
  ponVoz(app);
  app.querySelector('#copa-x').onclick = back;
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { ({ liga: ligaScreen, rayo: rayoScreen }[b.dataset.c] || ((a, j, m) => historia(a, j, m, b.dataset.c)))(app, L, menu); arriba(); });
}

// ---------- Copas con historia ----------
function historia(app, L, back, id) {
  soltar();
  const c = copaDe(id), n = c.rondas.length, { w, f, cur, campeon } = avance(load(), id);
  app.innerHTML = `<section class="copa">${cabecera(c.nombre, '◀ Campeonatos')}
  <div class="copa-cab camp-${id}">${clima(c.clima)}${trofeoSVG(id, 110, campeon)}<p>${campeon ? `<b>¡Has ganado esta copa!</b><br>${c.fin} Repite rondas para mejorar tus estrellas.` : c.historia}</p></div>
  <ol class="copa-list">${c.rondas.map((r, i) => `<li class="${i < cur ? 'won' : i === cur ? 'now' : 'lock'}"><span class="ci">${i <= cur ? rivalSVG(r.id, 58, i < cur ? 'sad' : 'mad') : `<span class="sombra">${rivalSVG(r.id, 58)}</span>`}</span><div><strong>${i === n - 1 ? 'FINAL' : 'Ronda ' + (i + 1)}: ${i <= cur ? r.n : '???'}</strong><small>${JUEGOS[r.g]}${i < cur ? ` · Tu mejor: ${est(w[i])}` : i === cur ? ` · Objetivo: ${est(objetivo(r, f[i]))}` : ''}</small></div>${i <= cur ? `<button data-r="${i}">${i < cur ? 'Repetir' : '¡Jugar!'}</button>` : icon('lock', 'art-icon', 'Ronda bloqueada')}</li>`).join('')}</ol></section>`;
  app.querySelector('#copa-x').onclick = () => { back(); arriba(); };
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ronda(app, L, back, id, +b.dataset.r); arriba(); });
}

function ronda(app, L, back, id, i) {
  const c = copaDe(id), r = c.rondas[i], menu = () => historia(app, L, back, id), ultima = i === c.rondas.length - 1;
  const obj = () => { const a = avance(load(), id); return objetivo(r, a.w[i] ? 0 : a.f[i]); }, t = obj();
  duelo(app, { r, titulo: `${c.nombre} · ${ultima ? 'Final' : `Ronda ${i + 1} de ${c.rondas.length}`}`, texto: r.intro, meta: t < r.t ? `${r.n} se ha cansado un poco. Ahora te basta con esto: ${meta(r.g, t).toLowerCase()}` : meta(r.g, t), objetivo: t, menu, clima: c.clima,
    jugar: () => jugar(app, L, { r, clima: c.clima, menu, chip: obj, fin(estrellas) {
      const antes = obj(), p = load(), { gana, estreno } = apuntar(p, id, i, estrellas);
      if (estreno) p.stars += PREMIO;
      save(p);
      const ahora = obj();
      if (estreno) return { trofeo: id, h: '¡GANAS LA COPA!', t: c.fin, extra: `Premio: +${est(PREMIO)}`, en: 'You are the champion!', b: [['Ver mi trofeo', menu]] };
      return gana ? { humor: 'sad', h: '¡Ganas!', marcador: [estrellas, antes], t: r.win, en: r.en, b: [ultima ? ['Ver la copa', menu] : ['Siguiente ronda ▶', () => ronda(app, L, back, id, i + 1)]] }
        : { humor: 'smirk', h: 'Casi…', marcador: [estrellas, antes], t: ahora < antes ? `¡No te rindas! ${r.n} empieza a cansarse: ahora te basta con ${est(ahora)}.` : `¡Inténtalo otra vez, tú puedes! ${meta(r.g, antes)}.`, en: r.en, b: [['↻ Revancha', 'otra']] };
    } }) });
}

// ---------- Liga de las Estrellas ----------
function ligaScreen(app, L, back) {
  soltar();
  const p = load(); let l = leerLiga(p);
  if (!l.empezada) { p.liga = l; save(p); } // los rivales quedan fijados al entrar
  const D = DIVISIONES[l.div], fin = l.j >= JORNADAS, tabla = clasificacion(l), puesto = tabla.findIndex(x => !x.i) + 1, nombre = i => i ? rival(l.r[i - 1]).n : 'Tú';
  const cara = (i, s) => i ? rivalSVG(l.r[i - 1], s) : `<img src="icon.svg" alt="" width="${s}" height="${s}">`, yo = () => ligaScreen(app, L, back);
  const sig = fin ? null : partidos(l.j), R = sig && rival(l.r[sig[0][1] - 1]), m = R && marca(R.id, l.div), gana = R && paso(R.g, m + 1, 0);
  const sube = puesto <= 2 && l.div < 3;
  app.innerHTML = `<section class="copa">${cabecera('Liga de las Estrellas', '◀ Campeonatos')}
  <div class="copa-cab camp-liga">${trofeoSVG('liga', 110, l.oros.some(Boolean))}<p><b>División ${D.n}</b><br>${fin ? (puesto === 1 ? '¡Has ganado la Liga!' : `Has quedado en el puesto ${puesto}.`) + (sube ? ` ¡Subes a la división ${DIVISIONES[l.div + 1].n}!` : puesto > 2 ? ' Los dos primeros suben de división. ¡A por la siguiente!' : '') : 'Juegas un partido contra cada rival. Ganar da 3 puntos y empatar, 1. Los dos primeros suben de división.'}</p></div>
  <div class="liga"><table class="liga-tabla"><thead><tr><th>Puesto</th><th>Equipo</th><th>Puntos</th></tr></thead><tbody>${tabla.map((x, k) => `<tr class="${x.i ? '' : 'yo'}${k < 2 ? ' sube' : ''}"><td>${k + 1}</td><td><span>${cara(x.i, 34)}${nombre(x.i)}</span></td><td><b>${x.pts}</b></td></tr>`).join('')}</tbody></table>
  <div class="liga-sig">${fin ? `${trofeoSVG('liga', 120, puesto === 1)}<button id="liga-go">${sube ? 'Subir y jugar otra ▶' : 'Jugar otra liga ▶'}</button>` : `<h3>Jornada ${l.j + 1} de ${JORNADAS}</h3><div class="rv">${rivalSVG(R.id, 110)}</div><b>${R.n}</b><p>${JUEGOS[R.g]}</p><button id="liga-go">▶ Jugar partido</button><small>También juegan: ${sig.slice(1).map(([a, b]) => `${nombre(a)} contra ${nombre(b)}`).join(' y ')}</small>`}</div></div></section>`;
  app.querySelector('#copa-x').onclick = () => { back(); arriba(); };
  app.querySelector('#liga-go').onclick = () => {
    arriba();
    if (fin) { const q = load(); q.liga = ligaNueva(sube ? l.div + 1 : l.div, l.oros); save(q); return yo(); }
    duelo(app, { r: R, titulo: `Liga ${D.n} · Jornada ${l.j + 1}`, texto: `${R.n} ya ha jugado y ha hecho ${est(m)}. ¿Puedes hacer más?`, meta: `Para ganar: ${meta(R.g, gana).toLowerCase()}`, objetivo: gana, menu: yo, clima: '',
      jugar: () => jugar(app, L, { r: R, vel: D.vel, menu: yo, chip: () => gana, fin(estrellas) {
        copaHook.fn = null; // en la Liga cuenta la primera partida
        const q = load(), x = leerLiga(q), res = jugarJornada(x, estrellas), oro = x.j >= JORNADAS && clasificacion(x)[0].i === 0;
        if (oro) { x.oros[x.div]++; q.stars += PREMIO_CORTO; }
        q.liga = x; save(q);
        if (oro) return { trofeo: 'liga', h: '¡GANAS LA LIGA!', t: `Has quedado por delante de todos en la división ${D.n}.`, extra: `Premio: +${est(PREMIO_CORTO)}`, en: 'You are the champion!', b: [['Ver la clasificación', yo]] };
        return { humor: res === 'pierde' ? 'smirk' : 'sad', h: { gana: '¡Ganas!', empata: '¡Empate!', pierde: 'Casi…' }[res], marcador: [estrellas, m], t: { gana: '+3 puntos en la clasificación.', empata: '+1 punto en la clasificación.', pierde: 'Hoy no hay puntos, pero la Liga sigue.' }[res], en: { gana: 'Well played!', empata: 'It\'s a draw!', pierde: 'Never give up!' }[res], b: [['Ver la clasificación', yo]] };
      } }) });
  };
}

// ---------- Copa Relámpago ----------
function rayoScreen(app, L, back) {
  soltar();
  const p = load(); let t = leerRayo(p);
  if (!t.empezada) { p.rayo = t; save(p); }
  const yo = () => rayoScreen(app, L, back), R = rival(rivalRayo(t)), m = marca(R.id, nivelRayo(t)), fuera = t.fin === 'fuera', gana = t.fin === 'gana';
  const caraYo = (s, no) => `<span class="rayo-c yo${no ? ' no' : ''}"><img src="icon.svg" alt="Tú" width="${s}" height="${s}"></span>`, cara = (id, s, no) => `<span class="rayo-c${no ? ' no' : ''}">${rivalSVG(id, s, no ? 'sad' : 'mad')}</span>`, nadie = '<span class="rayo-c vacio">?</span>';
  const pasada = k => t.fase > k || (gana && k === 2), caigo = k => fuera && t.fase === k; // fase k ya resuelta / el niño cae en la fase k
  const jugada = k => pasada(k) || caigo(k);
  const q = [[caraYo(44, caigo(0)), cara(t.r[0], 44, pasada(0))], ...[0, 1, 2].map(i => [1, 2].map(d => { const id = t.r[i * 2 + d]; return cara(id, 44, jugada(0) && t.s[i] !== id); }))];
  const s = [[pasada(0) ? caraYo(48, caigo(1)) : caigo(0) ? cara(t.r[0], 48) : nadie, jugada(0) ? cara(t.s[0], 48, pasada(1)) : nadie], [1, 2].map(i => jugada(0) ? cara(t.s[i], 48, jugada(1) && t.f !== t.s[i]) : nadie)];
  const f = [[pasada(1) ? caraYo(54, caigo(2)) : caigo(1) ? cara(t.s[0], 54) : nadie, jugada(1) ? cara(t.f, 54, pasada(2)) : nadie]];
  const col = (titulo, l) => `<div class="rayo-col"><h4>${titulo}</h4>${l.map(x => `<div class="rayo-p">${x.join('')}</div>`).join('')}</div>`;
  app.innerHTML = `<section class="copa">${cabecera('Copa Relámpago', '◀ Campeonatos')}
  <div class="copa-cab camp-rayo">${trofeoSVG('rayo', 110, t.oros > 0)}<p>${gana ? '<b>¡Has ganado la Copa Relámpago!</b><br>En el próximo torneo te esperan otros rivales.' : fuera ? `<b>${R.n} te ha dejado fuera.</b><br>No pasa nada: hay otro torneo listo para ti.` : `<b>${FASES[t.fase]}</b><br>Gana tres partidos seguidos y el trofeo es tuyo. ${t.repesca ? 'Si pierdes uno, puedes repetirlo una vez.' : 'Ya has usado la repesca: ¡ahora hay que ganar!'}`}</p></div>
  <div class="rayo-cuadro">${col('Cuartos', q)}${col('Semifinal', s)}${col('Final', f)}</div>
  <div class="rayo-sig">${t.fin ? '<button id="rayo-go">Jugar otro torneo ▶</button>' : `<span class="rv">${rivalSVG(R.id, 84)}</span><span><b>Contra ${R.n}</b><small>${JUEGOS[R.g]} · Objetivo: ${est(m)}</small></span><button id="rayo-go">▶ Jugar</button>`}</div></section>`;
  app.querySelector('#copa-x').onclick = () => { back(); arriba(); };
  app.querySelector('#rayo-go').onclick = () => {
    arriba();
    if (t.fin) { const x = load(); x.rayo = rayoNuevo(t.oros); save(x); return yo(); }
    duelo(app, { r: R, titulo: `Copa Relámpago · ${FASES[t.fase]}`, texto: t.repesca ? `${R.n} quiere pasar de ronda. ¡Tú también!` : 'Es tu repesca. ¡Esta vez sí!', meta: meta(R.g, m), objetivo: m, menu: yo, clima: '',
      jugar: () => jugar(app, L, { r: R, vel: 1 + .05 * t.fase, menu: yo, chip: () => m, fin(estrellas) {
        const x = load(), y = leerRayo(x), res = jugarRayo(y, estrellas);
        if (res === 'campeon') x.stars += PREMIO_CORTO;
        if (res !== 'repesca') copaHook.fn = null;
        x.rayo = y; save(x);
        if (res === 'campeon') return { trofeo: 'rayo', h: '¡GANAS LA COPA!', t: 'Tres victorias como tres relámpagos.', extra: `Premio: +${est(PREMIO_CORTO)}`, en: 'Fast as lightning!', b: [['Ver el cuadro', yo]] };
        return { humor: res === 'pasa' ? 'sad' : 'smirk', h: { pasa: '¡Pasas de ronda!', repesca: 'Casi…', fuera: '¡Buen torneo!' }[res], marcador: [estrellas, m], t: { pasa: `Siguiente parada: ${FASES[y.fase].toLowerCase()}.`, repesca: 'Tienes una repesca: juega otra vez el mismo partido.', fuera: 'Esta vez no ha podido ser. Hay otro torneo esperándote.' }[res], en: { pasa: 'Next round!', repesca: 'Try again!', fuera: 'Good game!' }[res], b: [res === 'repesca' ? ['↻ Repesca', 'otra'] : ['Ver el cuadro', yo]] };
      } }) });
  };
}

// ---------- Presentación del duelo, partida y resultado ----------
function duelo(app, o) {
  const { r } = o;
  app.innerHTML = `<section class="copa duelo${o.clima ? ' con-clima clima-' + o.clima : ''}">${clima(o.clima)}<p class="duelo-t">${o.titulo}</p>
  <div class="copa-vs"><div><span><img src="icon.svg" alt="" width="104" height="104"></span><b>Tú</b></div><em>VS</em><div><span class="rv">${rivalSVG(r.id, 130)}</span><b>${r.n}</b></div></div>
  <p class="copa-story">${o.texto}</p><p class="copa-en" lang="en">“${r.en}”</p>
  <p class="duelo-meta"><b>${JUEGOS[r.g]}</b> ${o.meta} · ${est(o.objetivo)}</p>
  <div class="duelo-b"><button id="copa-go">▶ ¡A jugar!</button> <button id="copa-menu">Volver</button></div></section>`;
  app.querySelector('#copa-menu').onclick = o.menu;
  app.querySelector('#copa-go').onclick = o.jugar;
}

function jugar(app, L, o) {
  const { r } = o; let espera = false;
  copaHook.vel = o.vel || r.vel || 1; copaHook.moto = r.moto || 3; copaHook.rana = Math.max(2, Math.min(5, r.t || 2));
  const caja = () => document.querySelector('.lp-fs'), salir = () => { soltar(); o.menu(); arriba(); };
  const chip = () => { const box = caja(); if (!box) return; box.querySelector('.copa-chip')?.remove(); const d = document.createElement('div'); d.className = 'copa-chip'; d.innerHTML = `${rivalSVG(r.id, 40)}<b>${est(o.chip())}</b>`; box.append(d); };
  copaHook.fn = estrellas => {
    if (espera) return; espera = true; // un solo resultado por partida
    setTimeout(() => {
      espera = false; const box = caja(); if (!box || !copaHook.fn) return;
      const x = o.fin(estrellas), d = document.createElement('div'); d.className = 'copa-res copa-fin';
      d.innerHTML = `${x.trofeo ? confeti() : ''}<div class="rv">${x.trofeo ? trofeoSVG(x.trofeo, 130) : rivalSVG(r.id, 100, x.humor)}</div><h3>${x.h}</h3>${x.marcador ? `<p>Tú ${est(x.marcador[0])} · ${r.n} ${est(x.marcador[1])}</p>` : ''}<p>${x.t}</p>${x.extra ? `<p>${x.extra}</p>` : ''}<p class="copa-en" lang="en">“${x.en}”</p>
        <div>${x.b.map(([n], i) => `<button data-b="${i}">${n}</button>`).join(' ')}${x.trofeo ? '' : ' <button id="cr-menu">Salir</button>'}</div>`;
      box.querySelectorAll('.copa-fin').forEach(e => e.remove()); box.append(d);
      x.b.forEach(([, f], i) => { d.querySelector(`[data-b="${i}"]`).onclick = () => { if (f === 'otra') { d.remove(); chip(); box.querySelector('#start').click(); } else { soltar(); f(); arriba(); } }; });
      const m = d.querySelector('#cr-menu'); if (m) m.onclick = salir;
    }, 900);
  };
  L[r.g](app, salir, r.damas);
  const box = caja(); if (!box) return;
  chip();
  if (o.clima) { const d = document.createElement('div'); d.className = `copa-clima clima-${o.clima}`; d.innerHTML = clima(o.clima, 9); box.querySelector('#cv').after(d); }
}

// Ambiente de cada copa: burbujas, nieve, letras o estrellas. Solo decora, no se puede tocar.
function clima(tipo, n = 14) {
  if (!tipo) return '';
  return `<div class="clima ${tipo}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="left:${(i * 37 + 5) % 100}%;top:${(i * 53 + 8) % 92}%;--t:${6 + i * 5 % 7}s;--d:-${i * 1.7 % 11}s;--s:${8 + i * 7 % 13}px">${tipo === 'sabios' ? 'ABC123+=?'[i % 9] : ''}</i>`).join('')}</div>`;
}
const confeti = () => `<div class="confeti" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${i * 29 % 100}%;background:${['#ffd23f', '#ff5d6c', '#3fa7ff', '#5fd068', '#b67bff'][i % 5]};--t:${2.4 + i % 5 * .4}s;--d:-${i % 7 * .5}s"></i>`).join('')}</div>`;
