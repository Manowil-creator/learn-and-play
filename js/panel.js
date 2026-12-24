// Panel de cada niño («Mis logros»), elección de jugador y ficha con apodo y curso. Todo se queda en el dispositivo.
import { load, save, perfiles, perfilActual, elegirPerfil, limpiaNombre, guardarCurso, cursoActual, rachaActual, sumarCreditos, fsSaveKey, pendientesKey } from './progress.js';
import { medallas, siguientes, recoger, RANGOS, MATERIAS } from './logros.js';
import { trofeos, COPAS, avance } from './campeonatos.js';
import { learnState, startLevel, TEMARIO, cursoDeNivel } from './subjects.js';
import { trofeoSVG } from './rivales.js';
import { LEVELS, CHARACTERS, characterArt } from './characters.js';
import { icon } from './art.js';
import { sfx } from './audio.js';
import { decir } from './speech.js';
import { ponVoz } from './voz.js';

export const CURSOS = [['1', '6-7 años'], ['2', '7-8 años'], ['3', '8-9 años'], ['4', '9-10 años'], ['5', '10-11 años'], ['6', '11-12 años']];
const SUBJ = { ingles: ['letters', 'Inglés'], maths: ['numbers', 'Mates'], lengua: ['books', 'Lengua'], medio: ['globe', 'Medio'] };
const INSIGNIAS = [['first-mission', 'rocket', 'Primera misión'], ['perfect', 'trophy', 'Sesión perfecta'], ['hero-50', 'hero', 'Héroe de 50 estrellas'], ['streak-3', 'fire', 'Racha de 3 días'], ['explorer', 'map', 'Explorador de temas']];
const barra = (pct, texto) => `<span class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${texto}"><i style="width:${pct}%"></i></span>`;
const miles = n => String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Personaje de cada niño. Antes era uno para todo el dispositivo: quien aún no lo ha elegido parte de ese.
export function personajeDe(p, antes = localStorage.getItem('learn-and-play-character')) {
  const vale = id => CHARACTERS.some(c => c.id === id && (p.stars || 0) >= c.stars);
  return vale(p.personaje) ? p.personaje : vale(antes) ? antes : 'captain';
}
export const nivelHeroe = p => {
  const cur = [...LEVELS].reverse().find(l => p.stars >= l.stars) || LEVELS[0], next = LEVELS.find(l => l.stars > p.stars);
  return { cur, next, pct: next ? Math.min(100, Math.round((p.stars - cur.stars) / (next.stars - cur.stars) * 100)) : 100 };
};
export function hucha() { // créditos de Friends Stars; si aún no se ha abierto el juego están apuntados aparte
  try { const fs = JSON.parse(localStorage.getItem(fsSaveKey()) || 'null'); return Math.max(0, Math.floor(Number(fs ? fs.coins : localStorage.getItem(pendientesKey())) || 0)); } catch { return 0; }
}
export const medallaSVG = (m, r = m.rango) => `<span class="medalla r${r}">${icon(m.i)}</span>`;

// ---------- Panel ----------
export const PESTANAS = [['medallas', 'medal', 'Medallas'], ['trofeos', 'trophy', 'Trofeos'], ['materias', 'books', 'Materias'], ['heroe', 'hero', 'Mi héroe']];
export function panelHtml(p, nombre, pestana) {
  const curso = cursoActual(), L = learnState(p), lista = medallas(p), nuevas = lista.filter(m => m.nueva), { cur, next, pct } = nivelHeroe(p), racha = rachaActual(p);
  const mejor = Math.max(p.bestStreak || 0, p.streak || 0), dominadas = Object.values(p.mastery || {}).filter(m => m.level >= 4).length;
  const cuerpo = {
    medallas: () => `<h3>A por la siguiente</h3><div class="proximas">${siguientes(p).map(m => `<button class="proxima" data-ir="${m.ir}">${medallaSVG(m, m.rango + 1)}<span><b>${m.n}</b><small>${m.texto}</small>${barra(m.pct, m.n)}<small>Llevas ${miles(m.valor)} de ${miles(m.meta)}</small></span><em>Ir ▶</em></button>`).join('')}</div>
      ${['Aprender', 'Jugar', 'Cada día'].map(g => `<h3>${g}</h3><ul class="medallero">${lista.filter(m => m.g === g).map(m => `<li class="${m.nueva ? 'nueva' : ''}">${m.nueva ? '<em>¡Nueva!</em>' : ''}${medallaSVG(m)}<b>${m.n}</b><small class="rango">${m.rango ? 'Medalla de ' + RANGOS[m.rango].n.toLowerCase() : 'Por ganar'}</small><small>${m.meta ? m.texto : '¡La tienes toda!'}</small>${m.meta ? barra(m.pct, m.n) + `<small>${miles(m.valor)} de ${miles(m.meta)}</small>` : ''}</li>`).join('')}</ul>`).join('')}
      <h3>Insignias especiales</h3><div class="badge-shelf">${INSIGNIAS.map(([id, ic, t]) => `<span class="${p.badges.includes(id) ? '' : 'falta'}">${icon(p.badges.includes(id) ? ic : 'lock')} ${t}</span>`).join('')}</div>`,
    trofeos: () => `<div class="vitrina grande"><b>Tus trofeos</b><div>${trofeos(p).map(x => `<span>${trofeoSVG(x.id, 92, x.ganado > 0)}${x.ganado > 1 ? `<i>x${x.ganado}</i>` : ''}<small>${x.n}${x.ganado ? '' : ' · por ganar'}</small></span>`).join('')}</div></div>
      <h3>Cómo van tus copas</h3><ul class="filas">${COPAS.map(c => { const a = avance(p, c.id), n = c.rondas.length; return `<li><b>${c.nombre}</b>${barra(Math.round(100 * a.cur / n), c.nombre)}<small>${a.campeon ? '¡Copa ganada!' : `${a.w.filter(Boolean).length} de ${n} rivales`}</small></li>`; }).join('')}</ul><button class="grande-b" data-ir="copa">${icon('trophy')} Ir a los campeonatos</button>`,
    materias: () => `<p class="hint">Toca una materia para ver tu camino.</p><div class="materias">${MATERIAS.map(s => { const n = L.lvl[s] || startLevel(s, curso), [ic, t] = SUBJ[s], v = Math.floor(p.played?.[s] || 0); return `<button data-materia="${s}">${icon(ic)}<span><b>${t}</b><small>${cursoDeNivel(n)}.º: ${TEMARIO[s][n - 1].nombre}</small>${barra(Math.round(100 * n / 12), t)}<small>Nivel ${n} de 12 · ${v} ${v === 1 ? 'lección o ejercicio' : 'lecciones y ejercicios'}</small></span></button>`; }).join('')}</div>`,
    heroe: () => `<h3>Elige tu personaje</h3><div class="character-grid">${CHARACTERS.map(c => { const ok = p.stars >= c.stars, yo = personajeDe(p) === c.id; return `<button class="character ${yo ? 'selected' : ''}" data-character="${c.id}" ${ok ? '' : 'disabled'}>${ok ? characterArt(c.id) : `<span class="lock">${icon('lock')}</span>`}<strong>${c.name}</strong><small>${ok ? (yo ? '¡Eres tú!' : 'Tócame') : `Con ${c.stars} estrellas`}</small></button>`; }).join('')}</div>
      <h3>Camino de héroes</h3><ol class="path-nodes">${LEVELS.map(l => `<li class="${p.stars >= l.stars ? 'done' : ''}"><span>${icon(p.stars >= l.stars ? l.icon : 'lock')}</span><strong>${l.name}</strong><small>${l.stars} ${icon('star')}</small></li>`).join('')}</ol>`,
  };
  return `<section class="panel">
    <div class="ficha"><div class="ficha-cara">${characterArt(personajeDe(p))}</div><div class="ficha-txt"><h2>${nombre}</h2><p>${curso}.º de primaria · ${icon(cur.icon)} ${cur.name}</p>${barra(pct, 'Camino de héroes')}<p class="ficha-falta">${next ? `Te faltan ${next.stars - p.stars} ${icon('star')} para ser ${next.name}` : '¡Has completado el Camino de héroes!'}</p></div><button id="editar" class="ghost">${icon('pencil')} Nombre y curso</button></div>
    <div class="datos"><div>${icon('star')}<b>${miles(p.stars)}</b><small>estrellas</small></div><div>${icon('fire')}<b>${racha}</b><small>${racha === 1 ? 'día seguido' : 'días seguidos'}${mejor > racha ? ` · récord ${mejor}` : ''}</small></div><div>${icon('letters')}<b>${dominadas}</b><small>palabras aprendidas</small></div><div>${icon('medal')}<b>${lista.reduce((s, m) => s + m.rango, 0)}</b><small>medallas de ${lista.length * 3}</small></div></div>
    ${nuevas.length ? `<button id="recoger" class="recoger">${icon('gift')}<span><b>${nuevas.length === 1 ? '¡Tienes una medalla nueva!' : `¡Tienes ${nuevas.length} medallas nuevas!`}</b><small>Tócame para recoger tu premio</small></span></button>` : ''}
    <a class="hucha" data-ir="reward" href="#">${icon('coin')} <b>${miles(hucha())}</b> créditos · ${icon('stopwatch')} <b>${Math.ceil(p.playMinutes || 0)}</b> min para Friends Stars</a>
    <div class="pestanas" role="tablist">${PESTANAS.map(([id, ic, t]) => `<button role="tab" data-pestana="${id}" aria-selected="${id === pestana}">${icon(ic)} ${t}</button>`).join('')}</div>
    <div role="tabpanel">${cuerpo[pestana]()}</div></section>`;
}

// acciones: ir(destino), materia(id), pestana(id), pinta() y editar()
export function panelActivo(app, acciones) {
  const caja = app.querySelector('.panel'), en = (s, f) => caja.querySelectorAll(s).forEach(b => { b.onclick = e => { e.preventDefault(); f(b); }; });
  en('[data-ir]', b => acciones.ir(b.dataset.ir));
  en('[data-materia]', b => acciones.materia(b.dataset.materia));
  en('[data-pestana]', b => acciones.pestana(b.dataset.pestana));
  en('[data-character]', b => { const p = load(); p.personaje = b.dataset.character; save(p); acciones.pinta(); });
  en('#editar', acciones.editar);
  en('#recoger', () => {
    const p = load(), { nuevas, creditos } = recoger(p);
    if (!nuevas.length) return acciones.pinta();
    sumarCreditos(creditos); p.creditsEarned = (p.creditsEarned || 0) + creditos; save(p);
    sfx('win');
    const d = document.createElement('div'); d.className = 'premio'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Medallas nuevas');
    d.innerHTML = `<div class="confeti" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<i style="left:${i * 29 % 100}%;background:${['#ffd23f', '#ff5d6c', '#3fa7ff', '#5fd068', '#b67bff'][i % 5]};--t:${2.4 + i % 5 * .4}s;--d:-${i % 7 * .5}s"></i>`).join('')}</div>
      <div class="premio-caja"><h2>¡Enhorabuena!</h2><ul>${nuevas.map(m => `<li>${medallaSVG(m)}<b>${m.n}</b><small>${RANGOS[m.rango].n}</small></li>`).join('')}</ul><p>${icon('coin')} +${creditos} créditos para Friends Stars</p><button id="premio-ok">¡Genial!</button></div>`;
    document.body.append(d);
    const fuera = () => { d.remove(); acciones.pinta(); };
    d.onkeydown = e => { if (e.key === 'Escape') fuera(); };
    d.querySelector('#premio-ok').onclick = fuera; d.querySelector('#premio-ok').focus({ preventScroll: true });
  });
}

// ---------- ¿Quién juega? ----------
export function quienJuega(app, sigue, volver) {
  const l = perfiles(), actual = perfilActual(), libre = l.find(x => !x.usado && x.id !== actual);
  app.innerHTML = `<section class="quien"><h1>¿Quién juega?</h1><div class="quien-l">${l.filter(x => x.usado || x.id === actual).map(x => `<button data-p="${x.id}" class="${x.id === actual ? 'yo' : ''}">${characterArt(personajeDe(x.p, x.id ? 'captain' : undefined))}<b>${x.nombre}</b><small>${icon('star')} ${miles(x.p.stars)}</small></button>`).join('')}${libre ? `<button data-nuevo="${libre.id}" class="mas"><span>+</span><b>Otro jugador</b><small>Con su propio progreso</small></button>` : ''}</div>
    ${volver ? '<button id="quien-x" class="ghost">Volver</button>' : ''}</section>`;
  ponVoz(app);
  app.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => { elegirPerfil(b.dataset.p); sigue(); }; });
  const n = app.querySelector('[data-nuevo]'); if (n) n.onclick = () => ficha(app, n.dataset.nuevo, sigue, () => quienJuega(app, sigue, volver));
  const x = app.querySelector('#quien-x'); if (x) x.onclick = volver;
  window.scrollTo({ top: 0 });
}
// Ficha del jugador: apodo y curso. No cambia de jugador hasta que se guarda.
export function ficha(app, id, sigue, volver, bienvenida = false) {
  const x = perfiles().find(q => q.id === id), antes = perfilActual(), nuevo = !x.usado;
  let curso = nuevo ? '' : cursoActual();
  app.innerHTML = `<section class="quien ficha-n"><h1>${bienvenida ? '¡Hola!' : nuevo ? 'Nuevo jugador' : 'Tu ficha'} <button id="ficha-oir" class="hear" aria-label="Escuchar">${icon('speaker')}</button></h1>
    <label for="apodo">¿Cómo te llamas?</label><input id="apodo" class="spell-input" maxlength="14" autocomplete="off" placeholder="Tu nombre o apodo" value="${x.conNombre ? x.nombre : ''}">
    <p id="curso-t">¿En qué curso estás?</p><div class="cursos" role="group" aria-labelledby="curso-t">${CURSOS.map(([c, e]) => `<button data-c="${c}" aria-pressed="${c === curso}"><b>${c}.º</b><small>${e}</small></button>`).join('')}</div>
    <p id="ficha-msg" role="alert"></p><button id="ficha-ok" class="grande-b">${nuevo ? '▶ ¡A jugar!' : 'Guardar'}</button>${volver ? '<button id="ficha-x" class="ghost">Volver</button>' : ''}
    <p class="nota">El nombre se queda en este dispositivo. No se envía a nadie.</p></section>`;
  app.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => { curso = b.dataset.c; app.querySelectorAll('[data-c]').forEach(y => y.setAttribute('aria-pressed', y === b)); app.querySelector('#ficha-msg').textContent = ''; }; });
  app.querySelector('#ficha-ok').onclick = () => {
    if (!curso) { app.querySelector('#ficha-msg').textContent = 'Toca tu curso para empezar.'; return; }
    elegirPerfil(id); guardarCurso(curso);
    const p = load(), n = limpiaNombre(app.querySelector('#apodo').value); p.listo = true; if (n) p.nombre = n; else delete p.nombre;
    save(p); sigue();
  };
  app.querySelector('#ficha-oir').onclick = () => decir(['¿Cómo te llamas? Escribe tu nombre.', '¿En qué curso estás? Toca tu curso.', `Después, toca el botón verde.`]);
  const v = app.querySelector('#ficha-x'); if (v) v.onclick = () => { elegirPerfil(antes); volver(); };
  window.scrollTo({ top: 0 });
}
