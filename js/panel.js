// La pestaña Yo por dentro (vitrina, lo que sabe, sus cosas y su héroe; el cuarto está en casa.js), elección de jugador y ficha con apodo y curso. No envía nada.
import { cerrado, conCodigo, entra, pideCodigo } from './cerrojo.js';
import { load, save, perfiles, perfilActual, elegirPerfil, limpiaNombre, guardarCurso, cursoActual, sumarCreditos, limiteHeredado, primeroHeredado } from './progress.js';
import { medallas, siguientes, recoger, RANGOS } from './logros.js';
import { trofeos, COPAS, avance } from './campeonatos.js';
import { learnState, startLevel, superados, TEMARIO } from './subjects.js';
import { sabidos } from './dominio.js';
import { trofeoSVG } from './rivales.js';
import { CHARACTERS, characterArt } from './characters.js';
import { icon, wordArt, artPath } from './art.js';
import { sfx } from './audio.js';
import { decir } from './speech.js';
import { cuartoSVG, cosasDe, cosasNuevas, cosasVistas, cambiaCosa } from './casa.js';
import { ponVoz } from './voz.js';
import { temaDe, ponTema, temasHtml } from './temas.js';
import { mapaHtml, diplomasHtml, verDiploma } from './mapa.js';

export const CURSOS = [['1', '6-7 años'], ['2', '7-8 años'], ['3', '8-9 años'], ['4', '9-10 años'], ['5', '10-11 años'], ['6', '11-12 años']];
const SUBJ = { ingles: ['ingles', 'Inglés'], maths: ['mates', 'Mates'], lengua: ['lengua', 'Lengua'], natura: ['natura', 'Naturaleza'], sociales: ['sociales', 'Sociales'] };
const INSIGNIAS = [['first-mission', 'rocket', 'Primera misión'], ['perfect', 'trophy', 'Sesión perfecta'], ['hero-50', 'hero', '50 estrellas'], ['streak-3', 'fire', 'Racha de 3 días'], ['explorer', 'map', 'A explorar temas']];
const barra = (pct, texto) => `<span class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${texto}"><i style="width:${pct}%"></i></span>`;
const miles = n => String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Personaje de cada niño. Antes era uno para todo el dispositivo: quien aún no lo ha elegido parte de ese.
export function personajeDe(p, antes = localStorage.getItem('learn-and-play-character')) {
  const vale = id => CHARACTERS.some(c => c.id === id && (p.stars || 0) >= c.stars);
  return vale(p.personaje) ? p.personaje : vale(antes) ? antes : 'captain';
}
// El siguiente personaje que se abre con estrellas, y cuánto falta
export function proximoPersonaje(p) {
  const next = CHARACTERS.find(c => c.stars > p.stars), antes = Math.max(0, ...CHARACTERS.filter(c => c.stars <= p.stars).map(c => c.stars));
  return next && { ...next, nombres: CHARACTERS.filter(c => c.stars === next.stars).map(c => c.name).join(' y '), faltan: next.stars - p.stars, pct: Math.min(100, Math.round((p.stars - antes) / (next.stars - antes) * 100)) };
}
const dibujo = d => `<img src="${artPath(d)}" alt="" draggable="false">`;
export const medallaSVG = (m, r = m.rango) => `<span class="medalla r${r}">${icon(m.i)}</span>`;

// ---------- Panel ----------
// La casa es la primera; las demás se abren desde ella
export const PESTANAS = [['casa', 'yo', 'Mi casa'], ['medallas', 'trophy', 'Mi vitrina'], ['sabe', 'bulb', 'Lo que ya sé'], ['cosas', 'gift', 'Mis cosas'], ['heroe', 'hero', 'Mi personaje']];
// Palabras que ya domina, primero las últimas; palabras: las de los temas, con su dibujo
export function palabrasSabidas(p, palabras) {
  const M = p.mastery || {}, vistas = new Set();
  return palabras.filter(w => M[w.en] && M[w.en].level >= 4 && !vistas.has(w.en) && vistas.add(w.en)).sort((a, b) => M[b.en].due - M[a.en].due);
}
export function panelHtml(p, nombre, pestana, palabras = []) {
  const curso = cursoActual(), L = learnState(p), lista = medallas(p), nuevas = lista.filter(m => m.nueva), next = proximoPersonaje(p);
  const insignias = INSIGNIAS.filter(([id]) => p.badges.includes(id)), dominadas = Object.values(p.mastery || {}).filter(m => m.level >= 4).length;
  const cosas = cosasDe(p), regalo = nuevas.length ? `<button id="recoger" class="recoger">${icon('gift')}<span><b>${nuevas.length === 1 ? '¡Una medalla nueva!' : `¡${nuevas.length} medallas nuevas!`}</b></span></button>` : '';
  const cuerpo = {
    sabe: () => {
      const sabidas = palabrasSabidas(p, palabras);
      // De cada materia, sus destrezas; al final, los últimos temas aprendidos y el botón para seguir
      return `<p class="hint">Tus destrezas de ${curso}.º. Sube cada barra aprendiendo sus temas.</p>${mapaHtml(p, { pie: s => { const n = L.lvl[s] || startLevel(s, curso), [ic, t] = SUBJ[s], ya = sabidos(L.dom, s); return `<div class="materias"><button data-materia="${s}">${icon(ic)}<span><b>Ir a ${t}</b>${ya.length ? `<ul class="ya">${ya.slice(0, 4).map(x => `<li>${x.nombre[0].toUpperCase() + x.nombre.slice(1)}</li>`).join('')}</ul>${ya.length > 4 ? `<small>Y ${ya.length - 4} ${ya.length === 5 ? 'tema' : 'temas'} más</small>` : ''}` : ''}<small>${ya.length ? 'Ahora' : 'Estás aprendiendo'}: ${TEMARIO[s][n - 1].nombre}</small></span><em>▶</em></button></div>`; } })}
      <h3>Palabras en inglés: ${dominadas}</h3>${sabidas.length ? `<ul class="sabidas">${sabidas.slice(0, 12).map(w => `<li>${wordArt(w)}<b lang="en">${w.en}</b><small>${w.es}</small></li>`).join('')}</ul>${sabidas.length > 12 ? `<p class="hint">Y ${sabidas.length - 12} más.</p>` : ''}` : '<p class="hint">Haz la misión de inglés y aquí saldrán tus palabras.</p>'}`;
    },
    medallas: () => {
      const ganadas = lista.filter(m => m.rango).sort((a, b) => b.rango - a.rango);
      return `${regalo}<div class="mueble"><div>${trofeos(p).map(x => `<span title="${x.n}">${trofeoSVG(x.id, 62, x.ganado > 0)}${x.ganado > 1 ? `<i>x${x.ganado}</i>` : ''}<span class="solo-lector">${x.n}: ${x.ganado ? 'ganado' : 'por ganar'}</span></span>`).join('')}</div><div>${ganadas.map(m => `<span title="${m.n}">${medallaSVG(m)}<span class="solo-lector">${m.n}: ${RANGOS[m.rango].n}</span></span>`).join('') || '<p>Aquí van tus medallas.</p>'}</div></div>
      ${diplomasHtml(p)}
      <h3>Las más cercanas</h3><div class="proximas">${siguientes(p).map(m => `<button class="proxima" data-ir="${m.ir}">${medallaSVG(m, m.rango + 1)}<span><b>${m.n}</b><small>${m.texto}</small>${barra(m.pct, m.n)}<small>${miles(m.valor)} de ${miles(m.meta)}</small></span><em>▶</em></button>`).join('')}</div>
      <details class="mas-v"><summary>${icon('medal')} Todas las medallas</summary>${['Aprender', 'Jugar', 'Cada día'].map(g => `<h3>${g}</h3><ul class="medallero">${lista.filter(m => m.g === g).map(m => `<li class="${m.nueva ? 'nueva' : ''}">${m.nueva ? '<em>¡Nueva!</em>' : ''}${medallaSVG(m)}<b>${m.n}</b><small>${m.meta ? m.texto : '¡La tienes toda!'}</small>${m.meta ? barra(m.pct, m.n) + `<small>${miles(m.valor)} de ${miles(m.meta)}</small>` : ''}</li>`).join('')}</ul>`).join('')}
      ${insignias.length ? `<h3>También ganaste</h3><div class="badge-shelf">${insignias.map(([, ic, t]) => `<span>${icon(ic)} ${t}</span>`).join('')}</div>` : ''}</details>
      <details class="mas-v"><summary>${icon('trophy')} Cómo van tus copas</summary><ul class="filas">${COPAS.map(c => { const a = avance(p, c.id), n = c.rondas.length; return `<li><b>${c.nombre}</b>${barra(Math.round(100 * a.cur / n), c.nombre)}<small>${a.campeon ? '¡Copa ganada!' : `${a.w.filter(Boolean).length} de ${n} rivales`}</small></li>`; }).join('')}</ul><button class="grande-b" data-ir="copa">${icon('trophy')} Ir al estadio</button></details>`;
    },
    cosas: () => `<p class="hint">Enciende luces en el valle y gana cosas para tu cuarto.</p><div class="cosas">${cosas.map(c => c.ganada ? `<button class="cosa" data-cosa="${c.id}" aria-pressed="${c.puesta}">${dibujo(c.d)}<b>${c.n}</b><small>${c.puesta ? 'En mi cuarto' : 'Guardado'}</small></button>` : `<button class="cosa falta" ${c.m ? `data-materia="${c.m}"` : `data-ir="${c.ir}"`}><span class="sombra">${dibujo(c.d)}</span><b>${c.m ? SUBJ[c.m][1] : c.que}</b><small>${c.m ? `${c.faltan === 1 ? 'Falta 1 luz' : `Faltan ${c.faltan} luces`}` : 'Gana su medalla'}</small></button>`).join('')}</div>`,
    heroe: () => `<div class="ficha"><div class="ficha-cara">${characterArt(personajeDe(p))}</div><div class="ficha-txt"><b class="ficha-n1">${nombre}</b><p>${curso}.º de primaria </p>${next ? barra(next.pct, 'Próximo personaje') : ''}<p class="ficha-falta">${next ? `${next.faltan === 1 ? 'Te falta 1' : `Te faltan ${next.faltan}`} ${icon('star')} para abrir a ${next.nombres}` : '¡Has abierto todos los personajes!'}</p></div><button id="editar" class="ghost">${icon('pencil')} Cambiar nombre</button></div>
      <h3>Elige tus colores</h3>${temasHtml(temaDe(p))}
      <h3>Elige tu personaje</h3><div class="character-grid">${CHARACTERS.map(c => { const ok = p.stars >= c.stars, yo = personajeDe(p) === c.id; return `<button class="character ${yo ? 'selected' : ''}" data-character="${c.id}" ${ok ? '' : 'disabled'}><span class="${ok ? '' : 'sombra'}">${characterArt(c.id)}</span><strong>${c.name}</strong><small>${ok ? (yo ? '¡Eres tú!' : 'Tócame') : `Con ${c.stars} ${icon('star')}`}</small></button>`; }).join('')}</div>`,
  };
  if (!cuerpo[pestana]) { // la casa: cabe entera, sin deslizar
    const nuevo = cosasNuevas(p)[0], cuantas = cosas.filter(c => c.ganada).length;
    return `<section class="panel casa"><h1>La casa de ${nombre}</h1><div class="c-cuadro">${cuartoSVG(p, personajeDe(p))}${nuevo ? `<p class="c-nuevo" role="status">¡Nuevo! ${nuevo.n}</p>` : ''}${regalo && `<button id="recoger" class="recoger">${icon('gift')}<b aria-hidden="true">${nuevas.length}</b><span class="solo-lector">Tienes un premio</span></button>`}</div>
      <div class="c-puertas">${PESTANAS.slice(1).map(([id, ic, t]) => `<button data-pestana="${id}">${icon(ic)}<b>${t}</b>${id === 'cosas' ? `<em>${cuantas}/${cosas.length}</em>` : ''}</button>`).join('')}</div></section>`;
  }
  const [, ic, titulo] = PESTANAS.find(x => x[0] === pestana);
  return `<section class="panel"><div class="mat-cab"><button data-pestana="casa" class="ghost">◀ Casa</button><h2>${icon(ic)} ${titulo}</h2></div>${cuerpo[pestana]()}</section>`;
}

// acciones: ir(destino), materia(id), pestana(id), pinta() y editar()
export function panelActivo(app, acciones) {
  const caja = app.querySelector('.panel'), en = (s, f) => caja.querySelectorAll(s).forEach(b => { b.onclick = e => { e.preventDefault(); f(b); }; });
  en('[data-ir]', b => acciones.ir(b.dataset.ir));
  en('[data-materia]', b => acciones.materia(b.dataset.materia));
  en('[data-pestana]', b => acciones.pestana(b.dataset.pestana));
  if (caja.classList.contains('casa')) cosasVistas(load());
  en('[data-diploma]', b => verDiploma(app, b.dataset.diploma, acciones.pinta));
  en('[data-cosa]', b => { const p = load(); cambiaCosa(p, b.dataset.cosa); save(p); acciones.pinta(); });
  en('[data-character]', b => { const p = load(); p.personaje = b.dataset.character; save(p); acciones.pinta(); });
  en('[data-tema-c]', b => { const p = load(); p.tema = b.dataset.temaC; save(p); acciones.pinta(); });
  en('#editar', acciones.editar);
  en('#recoger', () => {
    const p = load(), { nuevas, creditos } = recoger(p);
    if (!nuevas.length) return acciones.pinta();
    sumarCreditos(creditos); p.creditsEarned = (p.creditsEarned || 0) + creditos; save(p);
    sfx('win');
    const d = document.createElement('div'); d.className = 'premio'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Medallas nuevas');
    d.innerHTML = `<div class="confeti" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<i style="left:${i * 29 % 100}%;background:${['#ffd23f', '#ff5d6c', '#3fa7ff', '#5fd068', '#b67bff'][i % 5]};--t:${2.4 + i % 5 * .4}s;--d:-${i % 7 * .5}s"></i>`).join('')}</div>
      <div class="premio-caja"><h2>¡Enhorabuena!</h2><ul>${nuevas.map(m => `<li>${medallaSVG(m)}<b>${m.n}</b><small>${RANGOS[m.rango].n}</small></li>`).join('')}</ul><p>${icon('gift')} Tienes un regalo en Friends Stars.</p><button id="premio-ok">¡Genial!</button></div>`;
    document.body.append(d);
    const fuera = () => { d.remove(); acciones.pinta(); };
    d.onkeydown = e => { if (e.key === 'Escape') fuera(); };
    d.querySelector('#premio-ok').onclick = fuera; d.querySelector('#premio-ok').focus({ preventScroll: true });
  });
}

// ---------- ¿Quién juega? ----------
// familia: abre la zona de los mayores sin tener que entrar antes como un niño
export const botonFamilia = '<p class="quien-fam"><button id="quien-f" class="ghost">' + icon('family') + '<span>Familia y ajustes</span></button></p>';
export function quienJuega(app, sigue, volver, familia) {
  ponTema(); // aquí aún no juega nadie: los colores de siempre
  const l = perfiles(), actual = perfilActual(), libre = l.find(x => !x.usado && x.id !== actual);
  app.innerHTML = `<section class="quien">${familia ? botonFamilia : ''}<h1>¿Quién juega?</h1><div class="quien-l">${l.filter(x => x.usado || x.id === actual).map(x => `<button data-p="${x.id}" class="${x.id === actual ? 'yo' : ''}">${characterArt(personajeDe(x.p, x.id ? 'captain' : undefined))}<b>${x.nombre}</b><small>${icon('star')} ${miles(x.p.stars)}</small>${conCodigo(x.p) ? `<i class="candado">${icon('lock', 'art-icon', 'Con código')}</i>` : ''}</button>`).join('')}${libre ? `<button data-nuevo="${libre.id}" class="mas"><span>+</span><b>Otro jugador</b><small>Con su propio progreso</small></button>` : ''}</div>
    ${volver ? '<button id="quien-x" class="ghost">Volver</button>' : ''}</section>`;
  ponVoz(app); const f = app.querySelector('#quien-f'); if (f) f.onclick = familia;
  app.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => {
    const x = perfiles().find(q => q.id === b.dataset.p), va = () => { elegirPerfil(x.id); entra(x.id); sigue(); };
    if (cerrado(x.id, x.p)) pideCodigo(app, x, personajeDe(x.p, x.id ? 'captain' : undefined), va, () => quienJuega(app, sigue, volver, familia)); else va();
  }; });
  const n = app.querySelector('[data-nuevo]'); if (n) n.onclick = async () => (!window.LPPadres || !window.LPPadres.hayCodigo() || await window.LPPadres.pedir('Para añadir un jugador.')) && ficha(app, n.dataset.nuevo, sigue, () => quienJuega(app, sigue, volver, familia));
  const x = app.querySelector('#quien-x'); if (x) x.onclick = volver;
  window.scrollTo({ top: 0 });
}
// Ficha del jugador: apodo y, si es nuevo, curso (después, el curso solo se cambia en Familia). No cambia de jugador hasta que se guarda.
export function ficha(app, id, sigue, volver, { bienvenida = false, conCurso = true, familia } = {}) {
  const x = perfiles().find(q => q.id === id), antes = perfilActual(), nuevo = !x.usado;
  let curso = nuevo ? '' : cursoActual(), quien = '', tema = temaDe(x.p); ponTema(tema);
  app.innerHTML = `<section class="quien ficha-n">${familia ? botonFamilia : ''}<h1>${bienvenida ? '¡Hola!' : nuevo ? 'Nuevo jugador' : 'Tu ficha'} <button id="ficha-oir" class="hear" aria-label="Escuchar">${icon('speaker')}</button></h1>
    <label for="apodo">¿Cómo te llamas?</label><input id="apodo" class="spell-input" maxlength="14" autocomplete="off" placeholder="Tu nombre o apodo" value="${x.conNombre ? x.nombre : ''}">
    ${conCurso ? `<p id="curso-t">¿En qué curso estás?</p><div class="cursos" role="group" aria-labelledby="curso-t">${CURSOS.map(([c, e]) => `<button data-c="${c}" aria-pressed="${c === curso}"><b>${c}.º</b><small>${e}</small></button>`).join('')}</div>` : ''}
    ${nuevo ? `<p id="pers-t" class="pide-t">¿Con quién quieres jugar?</p><div class="elige-p" role="group" aria-labelledby="pers-t">${CHARACTERS.filter(c => !c.stars).map(c => `<button data-pers="${c.id}" aria-pressed="false">${characterArt(c.id, '')}<b lang="en">${c.name}</b></button>`).join('')}</div><p class="nota">Con estrellas abrirás más.</p><p class="pide-t">Elige tus colores</p>${temasHtml(tema)}` : ''}
    <p id="ficha-msg" role="alert"></p><button id="ficha-ok" class="grande-b">${nuevo ? '▶ ¡A jugar!' : 'Guardar'}</button>${volver ? '<button id="ficha-x" class="ghost">Volver</button>' : ''}
    <p class="nota">El nombre se queda en este dispositivo, salvo que un adulto active la cuenta de familia o lo use como alias para jugar en línea.</p>${bienvenida ? `<p class="nota">Si ya tenéis cuenta de familia o queréis prepararlo todo antes, entrad arriba, en Familia. · <a href="privacidad.html">Privacidad</a></p>` : ''}</section>`;
  const f = app.querySelector('#quien-f'); if (f) f.onclick = familia;
  app.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => { curso = b.dataset.c; app.querySelectorAll('[data-c]').forEach(y => y.setAttribute('aria-pressed', y === b)); app.querySelector('#ficha-msg').textContent = ''; }; });
  const marca = (s, b) => app.querySelectorAll(s).forEach(y => y.setAttribute('aria-pressed', y === b));
  app.querySelectorAll('[data-pers]').forEach(b => { b.onclick = () => { quien = b.dataset.pers; marca('[data-pers]', b); }; });
  app.querySelectorAll('[data-tema-c]').forEach(b => { b.onclick = () => { tema = b.dataset.temaC; marca('[data-tema-c]', b); ponTema(tema); }; });
  app.querySelector('#ficha-ok').onclick = () => {
    if (!curso) { app.querySelector('#ficha-msg').textContent = 'Toca tu curso para empezar.'; return; }
    elegirPerfil(id); if (conCurso) guardarCurso(curso);
    const p = load(), n = limpiaNombre(app.querySelector('#apodo').value); p.listo = true; if (nuevo && limiteHeredado()) p.limiteFs = limiteHeredado(); if (nuevo && primeroHeredado()) p.primero = true; if (n) p.nombre = n; else delete p.nombre; if (quien) p.personaje = quien; if (nuevo) p.tema = tema;
    save(p); sigue();
  };
  app.querySelector('#ficha-oir').onclick = () => decir(['¿Cómo te llamas? Escribe tu nombre.', conCurso && '¿En qué curso estás? Toca tu curso.', nuevo && '¿Con quién quieres jugar?', nuevo && 'Elige tus colores.', `Después, toca el botón verde.`]);
  const v = app.querySelector('#ficha-x'); if (v) v.onclick = () => { elegirPerfil(antes); volver(); };
  window.scrollTo({ top: 0 });
}
