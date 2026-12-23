// "Mi camino" (mapa de niveles por asignatura, estilo Duolingo) e informe para familias. Todo local: no sale nada del dispositivo.
import { load, localDay } from './progress.js';
import { learnState, startLevel, temaDe } from './subjects.js';
import { icon } from './art.js';

const SUBJ = [['maths', 'numbers', 'Mates'], ['lengua', 'books', 'Lengua'], ['medio', 'globe', 'Medio']];
const NODES = {
  maths: ['Sumas y restas hasta 10', 'Sumas y restas hasta 20', 'Hasta 100 y tablas del 2 al 5', 'Tablas hasta el 6', 'Tablas completas y divisiones', 'Divisiones y problemas', 'Fracciones y problemas', 'Problemas mixtos'],
  lengua: ['Sílabas y contrarios', 'Plurales', 'Femeninos y sinónimos', 'Ortografía', 'Maestro: todo mezclado'],
  medio: ['Animales y cuerpo humano', 'Las plantas', 'Los planetas', 'Comunidades autónomas', 'Maestro: todo mezclado'],
};
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// launch(subject, level|null): level = practicar ese nivel; null = lección normal en tu nivel actual
export function caminoScreen(app, back, curso, subj, launch) {
  const L = learnState(load()), cur = L.lvl[subj] || startLevel(subj, curso), nodes = NODES[subj];
  app.innerHTML = `<section class="camino"><div class="mission-head"><h2>${icon('map')} Mi camino</h2><div class="game-tools"><button id="cm-x">✕ Salir</button></div></div>
  <div class="row">${SUBJ.map(([id, ic, n]) => `<button class="cm-tab ${id === subj ? 'selected' : ''}" data-s="${id}">${icon(ic)} ${n}</button>`).join('')}</div>
  <ol class="cm-path">${nodes.map((label, i) => { const n = i + 1, st = n < cur ? 'done' : n === cur ? 'now' : 'lock';
    return `<li class="${st}" style="--o:${[0, 1, 2, 1, 0, -1, -2, -1][i % 8]}"><button data-l="${n}" ${st === 'lock' ? 'disabled' : ''} aria-label="Nivel ${n}: ${label}">${st === 'done' ? icon('star') : st === 'now' ? '▶' : icon('lock')}</button><div><b>${label}</b><small>${st === 'now' ? 'Tu nivel: ¡a por él!' : st === 'done' ? 'Superado · toca para practicar' : 'Se desbloquea al subir de nivel'}</small></div></li>`; }).join('')}</ol>
  <p class="hint">El nivel sube solo cuando aciertas 3 seguidas y baja si fallas 2. Practicar un nivel anterior no cambia tu nivel.</p></section>`;
  app.querySelector('#cm-x').onclick = back;
  app.querySelectorAll('.cm-tab').forEach(b => b.onclick = () => caminoScreen(app, back, curso, b.dataset.s, launch));
  app.querySelectorAll('.cm-path button:not([disabled])').forEach(b => b.onclick = () => launch(subj, +b.dataset.l === cur ? null : +b.dataset.l));
}

export function familyReport(p) {
  const L = learnState(p), days = [...Array(7)].map((_, i) => localDay(-(6 - i))), vals = days.map(d => L.hist[d] || 0);
  const max = Math.max(1, ...vals), week = vals.reduce((a, b) => a + b, 0), lv = s => L.lvl[s] ? 'nivel ' + L.lvl[s] : 'sin empezar';
  const weak = SUBJ.flatMap(([id, ic]) => { // los dos temas con más fallos pendientes de cada materia
    const n = {}; for (const x of L.miss[id] || []) { const t = temaDe(id, x); n[t] = (n[t] || 0) + 1; }
    return Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => `<li>${icon(ic)} ${esc(t[0].toUpperCase() + t.slice(1))}</li>`);
  });
  return `<div class="fam-grid"><div><b>${p.streak || 0}</b><small>días seguidos ${icon('fire')}</small></div><div><b>${week}</b><small>lecciones esta semana</small></div><div><b>${p.stars || 0}</b><small>estrellas ${icon('star')}</small></div></div>
  <div class="fam-bars" role="img" aria-label="Lecciones de los últimos 7 días">${vals.map((v, i) => `<i title="${days[i]}: ${v}" style="height:${8 + v / max * 42}px"></i>`).join('')}</div><p class="hint">Lecciones de los últimos 7 días</p>
  <p>${icon('numbers')} Mates: <b>${lv('maths')}</b> · ${icon('books')} Lengua: <b>${lv('lengua')}</b> · ${icon('globe')} Medio: <b>${lv('medio')}</b></p>
  ${weak.length ? `<p><b>Le conviene practicar:</b></p><ul class="fam-temas">${weak.join('')}</ul><p class="hint">Las preguntas que falla vuelven a salir en su próxima lección.</p>` : ''}`;
}
