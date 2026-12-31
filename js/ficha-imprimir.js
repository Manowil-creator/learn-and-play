// Ficha en papel a medida de cada niño: primero lo que falló o le toca repasar y, si falta, algo nuevo de su nivel.
import { load, cursoActual, localDay, perfiles, perfilActual } from './progress.js';
import { learnState, startLevel, preguntaNueva, clave, huella, largas } from './subjects.js';
import { sinDar } from './aplaza.js';
import { elegirPalabras, cursoPalabra } from './temario/ingles.js';
import { figura } from './temario/figuras.js';
import { shuffle } from './temario/util.js';
import { icon, wordArt } from './art.js';

const PALABRAS = 6, PREGUNTAS = 5;
const enPapel = q => !q.oir && !(q.lee && q.lee.length > 260); // lo de escuchar no se puede imprimir

// Lo que lleva la ficha, sin pantalla: { palabras, ingles, maths, lengua, natura, sociales }; cada cosa con repaso: true si es algo pendiente
export function fichaDe(p, curso, words) {
  const n = +curso || 4, L = learnState(p), M = p.mastery || {}, usados = new Set();
  const nueva = w => !usados.has(w.es) && !usados.has(w.art) && usados.add(w.es) && usados.add(w.art); // dos dibujos iguales confundirían
  const pendientes = words.filter(w => M[w.en] && M[w.en].level < 3).sort((a, b) => (M[b.en].ko > 0) - (M[a.en].ko > 0) || M[a.en].level - M[b.en].level);
  const palabras = pendientes.filter(nueva).slice(0, PALABRAS).map(w => ({ w, repaso: true }));
  usados.clear(); palabras.forEach(x => nueva(x.w));
  for (const w of elegirPalabras(words.filter(x => cursoPalabra(x.en) <= n), M, n, 40)) if (palabras.length < PALABRAS && nueva(w)) palabras.push({ w, repaso: false });
  const deMateria = (s, total, completa) => {
    const l = (L.rep[s] || []).filter(enPapel).slice(-total).map(q => ({ q, repaso: true })), claves = new Set(l.map(x => clave(x.q)));
    for (let i = 0; completa && l.length < total && i < 80; i++) {
      const q = preguntaNueva(s, L.lvl[s] || startLevel(s, curso), [...(L.vis[s] || []), ...l.map(x => huella(x.q))], l.length ? l[l.length - 1].q.tema : '', false, sinDar(L, s));
      if (enPapel(q) && !claves.has(clave(q))) { claves.add(clave(q)); l.push({ q, repaso: false }); }
    }
    return l;
  };
  return { palabras, ingles: deMateria('ingles', 3, false), maths: deMateria('maths', PREGUNTAS, true), lengua: deMateria('lengua', PREGUNTAS, true), natura: deMateria('natura', 3, false), sociales: deMateria('sociales', 3, false) };
}

const marca = x => x.repaso ? '<i class="repaso" title="Para repasar">↻</i>' : '';
function pregunta(x) {
  const { q } = x, cuenta = / = \?$/.test(q.prompt);
  return `<li>${marca(x)}${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<b>${cuenta ? q.prompt.replace(/\?$/, '') + '<span class="hueco"></span>' : q.prompt}</b>${figura(q.fig)}${cuenta ? '' : `<div class="ops${largas(q.options)}">${shuffle(q.options).map(o => `<span>◯ ${o}</span>`).join('')}</div>`}</li>`;
}
// En 1.º y 2.º se une con una línea; desde 3.º se escribe la palabra
function palabrasHtml(l, curso) {
  if (+curso > 2) return `<p>Escribe cada palabra en inglés.</p><ul class="escribe">${l.map(x => `<li>${marca(x)}${wordArt(x.w)} <span>${x.w.es}</span><span class="hueco">${+curso < 5 ? x.w.en[0] : ''}</span></li>`).join('')}</ul>`;
  const der = shuffle(l);
  return `<p>Une cada dibujo con su palabra en inglés.</p><ul class="une">${l.map((x, i) => `<li><span>${marca(x)}${wordArt(x.w)} ${x.w.es}</span><i>●</i><i>●</i><b lang="en">${der[i].w.en}</b></li>`).join('')}</ul>`;
}
export function fichaHtml(f, curso, nombre) {
  const bloque = (ic, t, l) => l.length ? `<section><h3>${icon(ic)} ${t}</h3><ol>${l.map(pregunta).join('')}</ol></section>` : '';
  const sol = (t, l) => l.length ? `<p><b>${t}:</b> ${l.map((x, i) => `${i + 1}) ${x.q.correct}`).join(' · ')}</p>` : '';
  return `<article class="hoja"><header><h2>Ficha de repaso · ${curso}.º</h2><p>Nombre: ${nombre ? `<b>${nombre}</b>` : '<span class="hueco"></span>'} · Fecha: ${localDay().split('-').reverse().join('/')}</p></header>
    <section><h3>${icon('letters')} Inglés: palabras</h3>${palabrasHtml(f.palabras, curso)}</section>
    ${bloque('letters', 'Inglés: frases', f.ingles)}${bloque('numbers', 'Matemáticas', f.maths)}${bloque('books', 'Lengua', f.lengua)}${bloque('seedling', 'Ciencias de la Naturaleza', f.natura)}${bloque('globe', 'Ciencias Sociales', f.sociales)}
    <footer><h3>Soluciones (para el adulto)</h3><p><b>Palabras:</b> ${f.palabras.map(x => `${x.w.es}: <span lang="en">${x.w.en}</span>`).join(' · ')}</p>${sol('Inglés', f.ingles)}${sol('Matemáticas', f.maths)}${sol('Lengua', f.lengua)}${sol('Naturaleza', f.natura)}${sol('Sociales', f.sociales)}<p>↻ Falló esto o le toca repasarlo. Lo demás es nuevo, de su nivel.</p></footer></article>`;
}
export function fichaImprimir(app, words, back) {
  const p = load(), curso = cursoActual(), yo = perfiles().find(x => x.id === perfilActual());
  app.innerHTML = `<section class="imprimir"><div class="row no-papel"><button id="fi-x" class="ghost">Volver</button><button id="fi-otra">${icon('repeat')} Cambiar preguntas</button><button id="fi-ok">${icon('printer')} Imprimir</button></div>${fichaHtml(fichaDe(p, curso, words), curso, yo.conNombre ? yo.nombre : '')}</section>`;
  app.querySelector('#fi-x').onclick = back;
  app.querySelector('#fi-otra').onclick = () => fichaImprimir(app, words, back);
  app.querySelector('#fi-ok').onclick = () => window.print();
  window.scrollTo({ top: 0 });
}
