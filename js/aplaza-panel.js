// Lo que se ve de los temas que aún no ha dado (v4.69): el botón y la pregunta en la lección, y la lista de Familia. Las cuentas, en aplaza.js
import { load, save, cursoActual } from './progress.js';
import { aplaza, retoma, aplazados, porVenir } from './aplaza.js';
import { learnState, startLevel } from './subjects.js';
import { temasDeNivel } from './dominio.js';
import { nombreGuia } from './guias/index.js';
import { casaDe } from './guias/casa.js';
import { may } from './temario/util.js';
import { avisa, JUSTO } from './voz.js';
import { calla } from './speech.js';
import { icon } from './art.js';

export const FRASES = ['¿Aún no lo has dado en clase?', 'Lo guardo para más adelante y seguimos con otra cosa.'];
export const botonAplaza = `<button id="aplaza" class="ver-ejemplo">${icon('seedling')} Aún no lo he dado</button>`;
// Se pregunta antes, por si ha tocado sin querer
export function preguntaAplaza(m, id, si) {
  const antes = document.activeElement, d = document.createElement('div');
  d.className = 'ex-capa ap-capa'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'ap-t');
  d.innerHTML = `<section class="ex-hoja"><p class="ap-tema">${icon('seedling')} ${may(que(m, id))}</p><h2 id="ap-t">${FRASES[0]}</h2><p>${FRASES[1]}</p><div class="ap-b"><button class="play-big" data-si>Sí, más adelante</button><button class="ghost" data-no>No, voy a probar</button></div></section>`;
  const cierra = () => { calla(); d.remove(); document.removeEventListener('keydown', tecla, true); }, no = () => { cierra(); if (antes && antes.isConnected) antes.focus({ preventScroll: true }); };
  const [a, b] = d.querySelectorAll('button');
  const tecla = e => { if (e.key === 'Escape') { e.preventDefault(); no(); } else if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === a ? b : a).focus(); } };
  a.onclick = () => { cierra(); si(); }; b.onclick = no;
  document.body.append(d); document.addEventListener('keydown', tecla, true); a.focus({ preventScroll: true });
  avisa(FRASES, JUSTO);
}

// ---- En Familia ----
const MATS = [['maths', 'Mates'], ['lengua', 'Lengua'], ['natura', 'Naturaleza'], ['sociales', 'Sociales'], ['ingles', 'Inglés']], MAT = Object.fromEntries(MATS);
const que = (m, id) => (casaDe(m, id) || {}).que || nombreGuia(m, id), fecha = d => new Date(d + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
export function aplazadosHtml(p, nombre) {
  const L = learnState(p), l = aplazados(L), curso = cursoActual();
  const grupos = MATS.map(([m, n]) => [n, porVenir(L, m, L.lvl[m] || startLevel(m, curso)).map(x => `<option value="${m}:${x.nivel}:${x.id}">${may(que(m, x.id))}${Math.ceil(x.nivel / 2) > +curso ? ` (${Math.ceil(x.nivel / 2)}.º)` : ''}</option>`)]).filter(([, o]) => o.length);
  return `<details id="aplazados" data-d="aplazados"><summary>${icon('seedling')} Temas que aún no ha dado${l.length ? ` (${l.length})` : ''}</summary>
    <p>Lo que está aquí no le sale en ejercicios, repasos ni juegos, y no le frena para subir de nivel. ${nombre} puede apuntarlo en la lección con el botón «Aún no lo he dado».</p>
    ${l.length ? `<ul class="ap-l">${l.map(x => `<li><span><b>${may(que(x.m, x.id))}</b> <small>${MAT[x.m]}, ${x.c > +curso ? `hasta que esté en ${x.c}.º` : `hasta el ${fecha(x.d)}`}${x.con.length ? `. Con él ${x.con.length > 1 ? `esperan otros ${x.con.length} que lo necesitan` : 'espera otro que lo necesita'}` : ''}</small></span><button class="ghost" data-retoma="${x.m}:${x.id}">Ya lo ha dado</button></li>`).join('')}</ul>` : ''}
    <label for="ap-que">Dejar otro para más adelante</label><div class="row ap-f"><select id="ap-que"><option value="">Elige un tema</option>${grupos.map(([n, o]) => `<optgroup label="${n}">${o.join('')}</optgroup>`).join('')}</select><button id="ap-ok">Dejar para más adelante</button></div><p id="ap-msg" role="status" aria-live="polite"></p>
    <p class="nota">Los de su curso vuelven solos al mes; los de un curso más alto, cuando pase a ese curso. Al volver, se le explican desde el principio.</p></details>`;
}
// en, di, guarda: las ayudas de familia-panel.js
export function aplazadosActivos({ en, di, guarda, $ }) {
  const cambia = f => p => { const L = learnState(p); f(L); p.learn = L; };
  en('[data-retoma]', b => { const [m, id] = b.dataset.retoma.split(':'); guarda(cambia(L => retoma(L, m, id)), '#aplazados summary', '#ap-msg', 'Hecho: volverá a salirle.'); });
  en('#ap-ok', () => {
    const [m, n, id] = $('#ap-que').value.split(':'); if (!id || !temasDeNivel(m, +n).some(x => x.id === id)) { di('#ap-msg', 'Elige antes un tema.'); return $('#ap-que').focus(); }
    guarda(cambia(L => aplaza(L, m, id, +n)), '#ap-ok', '#ap-msg', 'Guardado para más adelante.');
  });
}
