// "Mi camino" (mapa de niveles por asignatura, estilo Duolingo) e informe para familias. Todo local: no sale nada del dispositivo.
import { load, localDay, rachaActual } from './progress.js';
import { medallas } from './logros.js';
import { learnState, startLevel, temaDe, TEMARIO, topeNivel, cursoDeNivel } from './subjects.js';
import { juegos } from './retos.js';
import { icon } from './art.js';
import { ponVoz } from './voz.js';

const SUBJ = [['ingles', 'letters', 'Inglés'], ['maths', 'numbers', 'Mates'], ['lengua', 'books', 'Lengua'], ['medio', 'globe', 'Medio']];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// launch(subject, level|null): level = practicar ese nivel; null = lección normal en tu nivel actual
export function caminoScreen(app, back, curso, subj, launch) {
  const L = learnState(load()), cur = L.lvl[subj] || startLevel(subj, curso), nodes = TEMARIO[subj].map(x => x.nombre), tope = topeNivel(curso);
  app.innerHTML = `<section class="camino"><div class="mission-head"><h2>${icon('map')} Mi camino</h2><div class="game-tools"><button id="cm-x">✕ Salir</button></div></div>
  <div class="row">${SUBJ.map(([id, ic, n]) => `<button class="cm-tab ${id === subj ? 'selected' : ''}" data-s="${id}">${icon(ic)} ${n}</button>`).join('')}</div>
  <ol class="cm-path">${nodes.map((label, i) => { const n = i + 1, st = n < cur ? 'done' : n === cur ? 'now' : 'lock';
    return `${i % 2 ? '' : `<li class="cm-curso${cursoDeNivel(n) === +curso ? ' tuyo' : ''}">${cursoDeNivel(n)}.º de primaria${cursoDeNivel(n) === +curso ? ' · tu curso' : ''}</li>`}<li class="${st}" style="--o:${[0, 1, 2, 1, 0, -1, -2, -1][i % 8]}"><button data-l="${n}" ${st === 'lock' ? 'disabled' : ''} aria-label="${label}">${st === 'done' ? icon('star') : st === 'now' ? '▶' : icon('lock')}</button><div><b>${label}</b><small>${st === 'now' ? 'Tu nivel: ¡a por él!' : st === 'done' ? 'Toca para practicar' : n <= tope ? 'Se desbloquea al subir de nivel' : 'De un curso más alto'}</small></div></li>`; }).join('')}</ol>
  <p class="hint">El nivel sube cuando aciertas 5 seguidas, uno por lección, y baja si fallas 2. Practicar un nivel anterior no cambia tu nivel.</p></section>`;
  const ahora = app.querySelector('.cm-path .now'); if (ahora && ahora.scrollIntoView) ahora.scrollIntoView({ block: 'center' });
  ponVoz(app);
  app.querySelector('#cm-x').onclick = back;
  app.querySelectorAll('.cm-tab').forEach(b => b.onclick = () => caminoScreen(app, back, curso, b.dataset.s, launch));
  app.querySelectorAll('.cm-path button:not([disabled])').forEach(b => b.onclick = () => launch(subj, +b.dataset.l === cur ? null : +b.dataset.l));
}

export function familyReport(p) {
  const L = learnState(p), days = [...Array(7)].map((_, i) => localDay(-(6 - i))), vals = days.map(d => L.hist[d] || 0);
  const max = Math.max(1, ...vals), week = vals.reduce((a, b) => a + b, 0), lv = s => L.lvl[s] ? cursoDeNivel(L.lvl[s]) + '.º, ' + esc(TEMARIO[s][L.lvl[s] - 1].nombre.toLowerCase()) : 'sin empezar';
  const weak = SUBJ.flatMap(([id, ic]) => { // los dos temas con más fallos pendientes de cada materia
    const n = {}; for (const x of L.miss[id] || []) { const t = temaDe(id, x); n[t] = (n[t] || 0) + 1; }
    return Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => `<li>${icon(ic)} ${esc(t[0].toUpperCase() + t.slice(1))}</li>`);
  });
  return `<div class="fam-grid"><div><b>${rachaActual(p)}</b><small>días seguidos ${icon('fire')}</small></div><div><b>${week}</b><small>lecciones esta semana</small></div><div><b>${medallas(p).reduce((s, m) => s + m.rango, 0)}</b><small>medallas ${icon('medal')}</small></div></div>
  <div class="fam-bars" role="img" aria-label="Lecciones de los últimos 7 días">${vals.map((v, i) => `<i title="${days[i]}: ${v}" style="height:${8 + v / max * 42}px"></i>`).join('')}</div><p class="hint">Lecciones de los últimos 7 días</p>
  <p><b>Por dónde va:</b></p><ul class="fam-temas">${SUBJ.map(([id, ic, n]) => `<li>${icon(ic)} ${n}: <b>${lv(id)}</b></li>`).join('')}</ul>
  ${(j => { const l = SUBJ.filter(([id]) => j[id]); return l.length ? `<p><b>Retos dentro de los juegos:</b></p><ul class="fam-temas">${l.map(([id, ic, n]) => `<li>${icon(ic)} ${n}: <b>${j[id].ok}</b> aciertos de ${j[id].n}</li>`).join('')}</ul>` : ''; })(juegos(p))}
  ${weak.length ? `<p><b>Le conviene practicar:</b></p><ul class="fam-temas">${weak.join('')}</ul><p class="hint">Las preguntas que falla vuelven a salir en su próxima lección.</p>` : ''}`;
}

// Una sola recomendación para la familia, según lo que ha hecho esta semana
export function consejo(p, nombre) {
  const L = learnState(p), semana = [...Array(7)].map((_, i) => L.hist[localDay(-i)] || 0), lecciones = semana.reduce((a, b) => a + b, 0), dias = semana.filter(Boolean).length;
  const flojos = SUBJ.map(([id, , n]) => { const c = {}; for (const x of L.miss[id] || []) { const t = temaDe(id, x); c[t] = (c[t] || 0) + 1; } const m = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return m && { n, t: m[0], k: m[1] }; }).filter(Boolean).sort((a, b) => b.k - a.k), sin = SUBJ.find(([id]) => !p.played?.[id]);
  const t = !lecciones && p.lastSessionDay !== localDay() ? `Esta semana ${nombre} aún no ha hecho lecciones. Empezad por el plan de hoy: una misión de inglés y una lección, unos 10 minutos.`
    : flojos[0] && flojos[0].k > 1 ? `Lo que más le cuesta ahora es ${esc(flojos[0].t.toLowerCase())} (${flojos[0].n}). Volverá a salir en su próxima lección: podéis hacerla juntos.`
    : sin ? `Aún no ha probado ${sin[2]}. Proponle una lección corta.`
    : dias < 3 ? `Ha practicado ${dias} ${dias === 1 ? 'día' : 'días'} esta semana. Un poco cada día funciona mejor que mucho de golpe.`
    : `¡Buen ritmo! Ha practicado ${dias} días esta semana. Pídele que te enseñe sus medallas.`;
  return `<p class="consejo">${icon('bulb')} <span><b>Consejo:</b> ${t}</span></p>`;
}
