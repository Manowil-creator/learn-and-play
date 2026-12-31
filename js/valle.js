// El Valle de la Estrella (v4.3): el mapa de Hoy y de Aprender, el sendero de temas de cada materia y las luces que se encienden al aprenderlos.
// Solo pinta: los toques los lleva app.js con data-ir. Las posiciones van en tantos por ciento, así que el mapa se adapta a cualquier pantalla.
import { diario, localDay, perfilActual } from './progress.js';
import { learnState, startLevel, superados } from './subjects.js';
import { sinDar } from './aplaza.js';
import { temasDeNivel, estadoTema, avanceTema, cuantosGanados } from './dominio.js';
import { MATERIAS } from './logros.js';
import { icon } from './art.js';

// Cada materia es un lugar. Las frases van enteras porque están grabadas (tools/voces)
export const LUGARES = {
  ingles: { n: 'Inglés', ic: 'ingles', brilla: '¡El faro brilla!', va: 'Ahora, al faro. ¡Lección de Inglés!', luz: '¡Una luz nueva en el faro!', luces: '¡Luces nuevas en el faro!' },
  maths: { n: 'Mates', ic: 'mates', brilla: '¡La torre brilla!', va: 'Ahora, a la torre. ¡Lección de Mates!', luz: '¡Una luz nueva en la torre!', luces: '¡Luces nuevas en la torre!' },
  lengua: { n: 'Lengua', ic: 'lengua', brilla: '¡La biblioteca brilla!', va: 'Ahora, a la biblioteca. ¡Lección de Lengua!', luz: '¡Una luz nueva en la biblioteca!', luces: '¡Luces nuevas en la biblioteca!' },
  natura: { n: 'Naturaleza', ic: 'natura', brilla: '¡El bosque brilla!', va: 'Ahora, al bosque. ¡Lección de Naturaleza!', luz: '¡Una luz nueva en el bosque!', luces: '¡Luces nuevas en el bosque!' },
  sociales: { n: 'Sociales', ic: 'sociales', brilla: '¡El observatorio brilla!', va: 'Ahora, al observatorio. ¡Lección de Sociales!', luz: '¡Una luz nueva en el observatorio!', luces: '¡Luces nuevas en el observatorio!' },
};
// 5.º y 6.º ven el mismo valle de noche; los pequeños, sin cifras
const deNoche = curso => +curso >= 5, conCifras = curso => +curso >= 3;

// Luces de una materia: una por tema del nivel en el que está
export function lucesDe(p, m, curso) {
  const L = learnState(p), no = sinDar(L, m), temas = temasDeNivel(m, L.lvl[m] || startLevel(m, curso)).filter(x => !no.has(x.id)).map(x => estadoTema(L.dom, m, x));
  return { temas, si: temas.filter(e => e.n).length, de: temas.length, niveles: superados(L, m).length };
}
// Temas aprendidos desde la última vez que se vio el mapa: { materia: cuántos }. Se apunta en este dispositivo; no forma parte del progreso
export function lucesNuevas(p) {
  const L = learnState(p), k = 'lp-luces-' + perfilActual(), ahora = Object.fromEntries(MATERIAS.map(m => [m, cuantosGanados(L.dom, m)]));
  let antes = null; try { antes = JSON.parse(localStorage.getItem(k)); } catch {}
  localStorage.setItem(k, JSON.stringify(ahora));
  return antes ? Object.fromEntries(MATERIAS.map(m => [m, ahora[m] - antes[m]]).filter(([, n]) => n > 0)) : {};
}
// La materia de la lección de hoy, si ya la ha hecho
export const materiaDeHoy = p => { const d = diario(p)[localDay()] || {}; return MATERIAS.filter(m => d[m] > 0).sort((a, b) => d[b] - d[a])[0]; };

// Guirnalda de bombillas alrededor del edificio, primero las encendidas
function guirnalda({ temas, si, de }, nuevas = 0) {
  if (!de) return '';
  const hoy = localDay(), r = de > 18 ? 3.1 : 4, l = [...temas].sort((a, b) => (b.n > 0) - (a.n > 0) || (a.a === hoy) - (b.a === hoy));
  return `<svg class="luces" viewBox="0 0 120 100" aria-hidden="true"><path d="M6 92Q2 6 60 6T114 92" class="cable"/>${l.map((e, i) => {
    const t = Math.PI * (de === 1 ? .5 : i / (de - 1)), x = 60 - 54 * Math.cos(t), y = 92 - 84 * Math.sin(t) ** .8;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="${e.n ? 'si' : ''}${nuevas && e.n && i >= si - nuevas ? ' nueva' : ''}"/>`; }).join('')}</svg>`;
}
const edificio = (ic, luces, nuevas) => `<span class="edificio${luces && luces.de && luces.si === luces.de ? ' brilla' : ''}">${luces ? guirnalda(luces, nuevas) : ''}${icon(ic)}</span>`;

// Fondo: colinas estiradas a lo que mida el mapa y un camino con el trazo siempre igual de grueso
const camino = (d, cls) => `<g class="via ${cls}"><path d="${d}"/><path d="${d}"/><path d="${d}"/></g>`;
const paisaje = caminos => `<svg class="paisaje" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="lejos" d="M-2 26Q14 12 32 23Q52 8 72 21Q88 12 102 23V102H-2Z"/><path class="medio" d="M-2 38Q24 26 50 36Q76 27 102 38V102H-2Z"/><path class="cerca" d="M-2 70Q30 60 56 69Q82 61 102 69V102H-2Z"/>${caminos}</svg><i class="astro"></i><i class="nube n1"></i><i class="nube n2"></i>`;
const sitio = ([x, y], [h, v] = [x, y]) => `--x:${x}%;--y:${y}%;--h:${h}%;--v:${v}%`;
const heroeEn = (heroe, [h, v], [hh, hv] = [h, v]) => `<span class="heroe" style="--h:${h}%;--v:${v}%;--hh:${hh}%;--hv:${hv}%">${heroe}</span>`;

// ---------- Hoy: las paradas del plan en un camino ----------
// paradas: [{ hecho, ir, n, ic, m }]. La primera sin hacer es la de ahora, y allí está el héroe
const HOY = {
  3: { en: [[22, 41], [77, 47], [37, 79]], heroe: [[49, 45], [50, 50], [65, 82]], d: 'M22 48C45 44 60 50 77 55S60 84 37 86' },
  4: { en: [[22, 38], [77, 38], [24, 78], [77, 80]], heroe: [[49, 40], [51, 42], [50, 82], [51, 82]], d: 'M22 44C40 40 60 40 77 46S40 62 24 84S60 90 77 87' },
};
export function valleHoy({ p, curso, paradas, titulo, heroe, nuevas }) {
  const F = HOY[paradas.length], ahora = paradas.findIndex(x => !x.hecho);
  return `<div class="valle v-hoy${deNoche(curso) ? ' noche' : ''}">${paisaje(camino(F.d, ''))}<h1>${titulo}</h1>
    <ol>${paradas.map((x, i) => `<li><button class="lugar${x.grande ? ' grande' : ''}${x.hecho ? ' hecho' : i === ahora ? ' ahora' : ''}" data-ir="${x.ir}" style="${sitio(F.en[i])}"${i === ahora ? ' aria-current="step"' : ''}>${edificio(x.ic, x.m && lucesDe(p, x.m, curso), nuevas[x.m])}<span class="cartel"><i>${x.hecho ? icon('check', 'art-icon', 'Hecho') : i + 1}</i><b>${x.n}</b></span></button></li>`).join('')}</ol>
    ${heroeEn(heroe, F.heroe[ahora])}${avisoLuces(nuevas)}</div>`;
}
// ---------- El final de una lección: el lugar, con el héroe delante ----------
export function escenaFinal({ p, m, curso, luces, titulo, heroe }) {
  const l = LUGARES[m === 'mision' ? 'ingles' : m];
  return `<div class="valle v-final${deNoche(curso) ? ' noche' : ''}">${paisaje(camino('M50 104C46 92 50 84 50 74', ''))}<h2>${titulo}</h2>
    <span class="lugar">${l ? edificio(l.ic, lucesDe(p, m === 'mision' ? 'ingles' : m, curso), luces) : edificio('fuente')}</span>${heroeEn(heroe, [24, 90])}</div>`;
}
// Lo que se ha encendido desde la última vez
export const fraseLuces = nuevas => { const [m, n] = Object.entries(nuevas)[0] || []; return m ? LUGARES[m][n > 1 ? 'luces' : 'luz'] : ''; };
const avisoLuces = nuevas => { const t = fraseLuces(nuevas); return t && `<p class="luz-nueva" role="status">${icon('bulb')} ${t}</p>`; };

// ---------- Aprender: el valle entero ----------
// El faro, más grande y en el centro: el inglés es el área principal y de él salen los caminos a las demás.
// Dos trazados: en vertical, tres filas; en horizontal, una sola
const MAPA = {
  ingles: [[50, 30], [50, 42], [50, 51], [50, 76]], maths: [[20, 50], [30, 56], [37, 60], [20, 74]], lengua: [[80, 50], [70, 56], [63, 60], [80, 74]],
  natura: [[24, 75], [11, 44], [50, 78], [20, 66]], sociales: [[76, 75], [89, 44], [50, 78], [80, 66]],
};
export function valleMapa({ p, curso, medias, donde, heroe, nuevas }) {
  const [, , hv, hh] = MAPA[donde];
  return `<section class="aprender"><div class="valle v-mapa${deNoche(curso) ? ' noche' : ''}">${paisaje(camino('M50 34V57M20 55C30 61 40 59 50 57S70 61 80 55M50 57C48 66 36 72 24 80M50 57C52 66 64 72 76 80', 'vert') + camino('M11 54C18 56 24 64 30 66S42 58 50 58S62 66 70 66S82 56 89 54', 'horiz'))}
    <h2>¿Adónde vamos hoy?</h2>${MATERIAS.map(m => { const l = lucesDe(p, m, curso), [v, h] = MAPA[m];
    return `<button class="lugar ${LUGARES[m].ic}${m === 'ingles' ? ' grande' : ''}" data-ir="camino:${m}" style="${sitio(v, h)}" aria-label="${LUGARES[m].n}: ${l.si} de ${l.de} luces encendidas${medias.has(m) ? '. A medias' : ''}">${edificio(LUGARES[m].ic, l, nuevas[m])}<span class="cartel"><b>${LUGARES[m].n}</b>${medias.has(m) ? '<small>A medias</small>' : conCifras(curso) ? `<em>${l.si}/${l.de}</em>` : ''}${l.niveles ? `<em class="pasados">${icon('star')}${l.niveles}</em>` : ''}</span></button>`; }).join('')}
    ${heroeEn(heroe, hv, hh)}${avisoLuces(nuevas)}<button class="a-calle" data-ir="calle">${icon('robot')}<b>Calle de los talleres</b> ▶</button></div></section>`;
}
// La calle: un puesto por taller. talleres: [clave, , dibujo, nombre, qué se hace]
export const calleHtml = talleres => `<section class="calle-t"><div class="mat-cab"><button data-ir="learn" class="ghost">◀ Mapa</button><h2>Calle de los talleres</h2></div>
  <div class="puestos">${talleres.map(([id, , ic, n, que]) => `<button class="puesto" data-ir="${id}">${icon(ic)}<b>${n}</b><small>${que}</small></button>`).join('')}</div></section>`;

// ---------- Sendero de temas de una materia ----------
const farol = (id, pct) => `<svg class="farol" viewBox="0 0 48 60" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="${pct}%" stop-color="var(--amar)"/><stop offset="${pct}%" stop-color="var(--gris)"/></linearGradient></defs><path d="M18 42H30V54Q24 60 18 54Z" fill="var(--gris2)"/><path d="M24 4A19 19 0 0 1 34 39Q31 42 31 45H17Q17 42 14 39A19 19 0 0 1 24 4Z" fill="url(#${id})"/><path d="M18 50H30" fill="none"/></svg>`;
// temas: [{ nombre, e, visto, id, conCuento }]. Con id, el farol se toca para ver su explicación (js/explica.js). Tres paradas por fila en el móvil y seis en pantalla ancha; en las filas pares se camina al revés
export function senderoHtml(temas, heroe = '') {
  const aqui = temas.findIndex(x => !x.e.n), pos = (i, n) => { const f = Math.floor(i / n), c = i % n; return [f % 2 ? n - c : c + 1, f + 1, i === temas.length - 1 ? 'fin' : c === n - 1 ? 'baja' : f % 2 ? 'izq' : 'der']; };
  return `<ol class="sendero">${temas.map(({ nombre, e, visto, id, conCuento }, i) => { const pct = avanceTema(e), [a, b, c] = pos(i, 3), [d, f, g] = pos(i, 6);
    return `<li class="parada m-${c} a-${g}${e.n ? ' sabe' : ''}" style="--c:${a};--f:${b};--ca:${d};--fa:${f}">${farol('farol' + i, pct)}${i === aqui ? `<span class="heroe">${heroe}</span>` : ''}<b>${nombre.replace(/\p{L}/u, l => l.toUpperCase())}</b><span class="solo-lector">${e.n ? 'Aprendido' : visto || pct ? `${pct} de 100` : 'Por ver'}</span>${id ? `<button class="farol-b" data-explica="${id}" aria-label="Ver cómo se hace: ${nombre}">${icon(conCuento ? 'book' : 'bulb')}</button>` : ''}</li>`; }).join('')}</ol>`;
}
