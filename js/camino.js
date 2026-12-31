// Camino de niveles de cada materia e informe para familias. Todo local: no sale nada del dispositivo.
import { load, localDay, cursoActual } from './progress.js';
import { temasDeNivel, estadoTema, cuantosSabe, cuantosComprobados, cuantosSeguros, aprendido, objetivos } from './dominio.js';
import { lecciones as hechas } from './logros.js';
import { learnState, startLevel, temaDe, TEMARIO, topeNivel, cursoDeNivel } from './subjects.js';
import { juegos } from './retos.js';
import { sinDar } from './aplaza.js';
import { semanaDe, SUBJ } from './familia.js';
import { pausa } from './pausa.js';
import { senderoHtml } from './valle.js';
import { cuento } from './cuentos/index.js';
import { abreExplica } from './explica.js';
import { icon } from './art.js';

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// Camino de una materia: arriba, su nivel de ahora con el botón para empezar; debajo, el sendero con un farol por tema y, plegados, todos los niveles
export function caminoHtml(p, curso, subj, extra = '', heroe = '') {
  const L = learnState(p), cur = L.lvl[subj] || startLevel(subj, curso), nodes = TEMARIO[subj].map(x => x.nombre), tope = topeNivel(curso), no = sinDar(L, subj), todos = temasDeNivel(subj, cur), luego = todos.filter(x => no.has(x.id)), suyos = todos.filter(x => !no.has(x.id)), sabe = suyos.filter(x => aprendido(L.dom, subj, x)).length;
  return `<div class="nivel-ahora"><div><small>${cursoDeNivel(cur)}.º de primaria</small><b>${nodes[cur - 1]}</b></div><button class="play-big" data-l="${cur}">▶ ${pausa(subj) ? 'Seguir' : 'Empezar'}</button></div>
  <h3>Luces encendidas: ${sabe} de ${suyos.length}</h3><p class="sendero-t">Toca un farol para ver cómo se hace.</p>${senderoHtml(suyos.map(x => ({ nombre: x.nombre, e: estadoTema(L.dom, subj, x), visto: (L.guias[subj] || []).includes(x.id), id: x.id, conCuento: !!cuento(subj, x.id) })), heroe)}${luego.length ? `<p class="hint">${icon('seedling')} Para más adelante: ${luego.map(x => x.nombre).join(', ')}.</p>` : ''}${extra}
  <details class="niveles"><summary>${icon('map')} Todos tus niveles</summary><p class="hint">Enciende todas las luces y subes de nivel.${(l => l.length ? ` Con estas basta con probar, son un extra: ${l.join(', ')}.` : '')(suyos.filter(x => x.t[3] === 'ext').map(x => x.nombre))}</p>
  <ol class="cm-path">${nodes.map((label, i) => { const n = i + 1, st = n < cur ? 'done' : n === cur ? 'now' : 'lock';
    return `${i % 2 ? '' : `<li class="cm-curso${cursoDeNivel(n) === +curso ? ' tuyo' : ''}">${cursoDeNivel(n)}.º de primaria${cursoDeNivel(n) === +curso ? ' · tu curso' : ''}</li>`}<li class="${st}" style="--o:${[0, 1, 2, 1, 0, -1, -2, -1][i % 8]}"><button data-l="${n}" ${st === 'lock' ? 'disabled' : ''} aria-label="${label}">${st === 'done' ? icon('star') : st === 'now' ? '▶' : icon('lock')}</button><div><b>${label}</b><small>${st === 'now' ? 'Tu nivel: ¡a por él!' : st === 'done' ? 'Toca para practicar' : n <= tope ? 'Se desbloquea al subir de nivel' : 'De un curso más alto'}</small></div></li>`; }).join('')}</ol>
  <p class="hint">Una luz se enciende al acertar a la primera las 5 primeras preguntas u 8 de 10. Otro día te lo volvemos a preguntar. Practicar un nivel anterior no cambia el tuyo y da menos estrellas.</p></details>`;
}
// launch(level|null): level = practicar ese nivel; null = lección normal en tu nivel actual
export function caminoActivo(caja, subj, curso, launch) {
  const cur = learnState(load()).lvl[subj] || startLevel(subj, curso);
  caja.querySelectorAll('[data-l]:not([disabled])').forEach(b => { b.onclick = () => launch(+b.dataset.l === cur ? null : +b.dataset.l); });
  caja.querySelectorAll('[data-explica]').forEach(b => { b.onclick = () => abreExplica(subj, b.dataset.explica); });
}

// Detalle por materias. Cuenta como aprendido solo lo que la app ha comprobado; lo que venía de antes se dice aparte
export function familyReport(p) {
  const L = learnState(p), S = semanaDe(p), days = [...Array(7)].map((_, i) => localDay(-(6 - i))), vals = days.map(d => L.hist[d] || 0), max = Math.max(1, ...vals);
  const lv = s => L.lvl[s] ? cursoDeNivel(L.lvl[s]) + '.º, ' + esc(TEMARIO[s][L.lvl[s] - 1].nombre.toLowerCase()) : 'sin empezar', temas = n => `${n} ${n === 1 ? 'tema' : 'temas'}`;
  const weak = SUBJ.flatMap(([id, ic]) => { // los dos temas con más fallos pendientes de cada materia
    const n = {}; for (const x of L.miss[id] || []) { const t = temaDe(id, x); n[t] = (n[t] || 0) + 1; }
    return Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => `<li>${icon(ic)} ${esc(t[0].toUpperCase() + t.slice(1))}</li>`);
  });
  const fila = ([id, ic, n]) => {
    const si = cuantosComprobados(L.dom, id), antes = cuantosSabe(L.dom, id) - si, seguros = cuantosSeguros(L.dom, id), sem = S.materias[id];
    const datos = [sem && `${sem} ${sem === 1 ? 'lección' : 'lecciones'} esta semana`, si && `${temas(si)} ${si === 1 ? 'aprendido' : 'aprendidos'}${seguros ? `, ${seguros} ${seguros === 1 ? 'recordado' : 'recordados'} días después` : ''}`, antes && `${antes} por confirmar`].filter(Boolean);
    return `<li>${icon(ic)}<div><b>${n}</b>: ${lv(id)}${datos.length ? `<small>${datos.join(' · ')}</small>` : ''}</div></li>`;
  };
  const hayAntes = SUBJ.some(([id]) => cuantosSabe(L.dom, id) > cuantosComprobados(L.dom, id));
  return `<div class="fam-bars" role="img" aria-label="Lecciones de los últimos 7 días: ${vals.join(', ')}">${vals.map((v, i) => `<i title="${days[i]}: ${v}" style="height:${8 + v / max * 42}px"></i>`).join('')}</div><p class="hint">Lecciones de los últimos 7 días</p>
  <ul class="fam-materias">${SUBJ.map(fila).join('')}</ul>
  ${(o => o ? `<p><b>Temas de ${cursoActual()}.º que ya sabe:</b></p><ul class="fam-temas">${[['min', 'Mínimos', 'lo básico del curso'], ['des', 'Deseables', 'lo que le conviene saber'], ['ext', 'Extra', 'para quien quiere más']].map(([k, n, q]) => `<li><b>${n}</b> (${q}): ${o[k][0]} de ${o[k][1]}</li>`).join('')}</ul>` : '')(objetivos(L.dom, +cursoActual()))}
  ${hayAntes ? '<p class="hint">«Por confirmar» son temas que se saltó en la prueba de nivel, o de niveles que pasó antes de que la app comprobara cada tema. Se los irá preguntando en los repasos.</p>' : ''}
  ${(j => { const l = [...SUBJ, ['medio', 'globe', 'Naturaleza y Sociales, cuando iban juntas']].filter(([id]) => j[id]); return l.length ? `<p><b>Retos dentro de los juegos:</b></p><ul class="fam-temas">${l.map(([id, ic, n]) => `<li>${icon(ic)} ${n}: <b>${j[id].ok}</b> aciertos de ${j[id].n}</li>`).join('')}</ul>` : ''; })(juegos(p))}
  ${weak.length ? `<p><b>Ha fallado hace poco en:</b></p><ul class="fam-temas">${weak.join('')}</ul><p class="hint">Lo que falla vuelve a salir al día siguiente, y otra vez a los 4 y a los 10 días.</p>` : ''}`;
}

// Una sola recomendación para la familia, según lo que ha hecho esta semana. Se usa cuando no hay un tema concreto con el que ayudar
export function consejo(p, nombre) {
  const L = learnState(p), S = semanaDe(p), dias = S.dias;
  const flojos = SUBJ.map(([id, , n]) => { const c = {}; for (const x of L.miss[id] || []) { const t = temaDe(id, x); c[t] = (c[t] || 0) + 1; } const m = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return m && { n, t: m[0], k: m[1] }; }).filter(Boolean).sort((a, b) => b.k - a.k), sin = SUBJ.find(([id]) => !hechas(p, id));
  const t = !S.lecciones && !S.misiones ? `Esta semana ${nombre} aún no ha hecho lecciones. Empezad juntos la sesión de hoy: son unos 15 minutos.`
    : flojos[0] && flojos[0].k > 1 ? `Lo que más le cuesta ahora es ${esc(flojos[0].t.toLowerCase())} (${flojos[0].n}). Volverá a salir en su próximo repaso: podéis hacerlo juntos.`
    : sin ? `Aún no ha probado ${sin[2]}. Proponle una lección corta.`
    : dias < 3 ? `Ha practicado ${dias} ${dias === 1 ? 'día' : 'días'} esta semana. Un poco cada día funciona mejor que mucho de golpe.`
    : `¡Buen ritmo! Ha practicado ${dias} días esta semana. Pídele que te enseñe sus medallas.`;
  return t;
}
