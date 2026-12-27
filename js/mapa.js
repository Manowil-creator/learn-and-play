// El mapa de destrezas y los diplomas en pantalla (v4.17). Las cuentas están en destrezas.js
import { load, cursoActual, perfiles, perfilActual } from './progress.js';
import { learnState } from './subjects.js';
import { mapaDe, diplomas } from './destrezas.js';
import { icon } from './art.js';
import { sfx } from './audio.js';
import { ponVoz } from './voz.js';

export const MATS = [['ingles', 'ingles', 'Inglés'], ['maths', 'mates', 'Mates'], ['lengua', 'lengua', 'Lengua'], ['natura', 'natura', 'Naturaleza'], ['sociales', 'sociales', 'Sociales']];
const may = s => s[0].toUpperCase() + s.slice(1);
const barra = (pct, texto) => `<span class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${texto}"><i style="width:${pct}%"></i></span>`;
// familia: con los temas que faltan de cada destreza. pie(materia): lo que va al final de cada una
export function mapaHtml(p, { familia = false, pie = () => '' } = {}) {
  const c = +cursoActual(), L = learnState(p);
  return `<div class="mapa-d">${MATS.map(([m, ic, n]) => { const x = mapaDe(L.dom, m, c); return `<details><summary>${icon(ic)}<span><b>${n}</b>${barra(x.pct, n)}</span><em>${x.pct} %</em></summary><ul>${x.l.map(d => `<li><b>${d.n}</b><em>${d.pct === 100 ? `${icon('medal')} ` : ''}${d.pct} %</em>${barra(d.pct, d.n)}<small>${d.si} de ${d.de} ${d.de === 1 ? 'tema' : 'temas'}${familia && d.faltan.length ? `. Le falta: ${d.faltan.join(', ')}` : ''}</small></li>`).join('')}</ul>${pie(m)}</details>`; }).join('')}</div>`;
}
export function diplomasHtml(p) {
  const l = diplomas(p);
  return `<h3>Mis diplomas</h3>${l.length ? `<div class="diplomas">${l.map(d => `<button data-diploma="${d.clave}">${icon('scroll')}<b>${d.n}</b><small>${d.materia} · ${d.curso}.º</small></button>`).join('')}</div>` : '<p class="hint">Completa una destreza y ganarás su diploma.</p>'}`;
}
// Un diploma entero, para verlo o imprimirlo
export function verDiploma(app, clave, back) {
  const d = diplomas(load()).find(x => x.clave === clave); if (!d) return back();
  const yo = perfiles().find(x => x.id === perfilActual());
  app.innerHTML = `<section class="imprimir"><div class="row no-papel"><button id="di-x" class="ghost">Volver</button><button id="di-ok">${icon('printer')} Imprimir</button></div>
    <article class="hoja diploma"><p>Learn and Play</p><h2>Diploma</h2>${icon('medal')}<p>para</p><p class="di-n">${yo && yo.conNombre ? yo.nombre : '<span class="hueco"></span>'}</p><p>porque ya sabe</p><p class="di-q">${d.n}</p><p>${d.materia}, ${d.curso}.º de primaria</p><p class="di-t">${d.temas.map(may).join(' · ')}</p><p>${d.dia.split('-').reverse().join('/')}</p></article></section>`;
  app.querySelector('#di-x').onclick = back; app.querySelector('#di-ok').onclick = () => window.print();
  ponVoz(app); sfx('win'); window.scrollTo({ top: 0 });
}
