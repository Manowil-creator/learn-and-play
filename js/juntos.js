// Repasar juntos (v4.37): unos cinco minutos con lo que ha fallado, para un adulto y un niño con la misma pantalla. Se abre desde Familia.
// El niño piensa en voz alta; el adulto tiene cómo explicárselo y dice cómo ha ido. No sube nivel ni da temas por aprendidos: eso solo lo hace lo que responde por su cuenta.
import { load, save, localDay } from './progress.js';
import { learnState, preguntaDeGuia, clave, huella, enunciado, paraDecir, largas, sinPunto } from './subjects.js';
import { enMarcha } from './dominio.js';
import { guia, idGuia, facilDe, nombreGuia, ejemploHtml } from './guias/index.js';
import { casaDe } from './guias/casa.js';
import { palabrasDeFrase } from './temario/ordenar.js';
import { materialDe } from './material.js';
import { figura } from './temario/figuras.js';
import { shuffle } from './temario/util.js';
import { speak, calla } from './speech.js';
import { icon, wordArt } from './art.js';
import { sfx } from './audio.js';

export const TOPE = 5, PREMIO = 5; // cosas por rato y estrellas, una vez al día
const PALABRAS = 2, POR_MATERIA = 2, MATS = ['ingles', 'maths', 'lengua', 'natura', 'sociales'];
const IC = { ingles: 'ingles', maths: 'mates', lengua: 'lengua', natura: 'natura', sociales: 'sociales' };

// Lo que conviene repasar: las palabras de inglés que más falla y, de cada materia, los temas con más fallos sin recordar
// [{ w }] o [{ mat, id, que, q, n }]; q: la última pregunta que falló de ese tema
export function paraJuntos(p, words = []) {
  const L = learnState(p), M = p.mastery || {}, vistas = new Set();
  const palabras = words.filter(w => M[w.en] && M[w.en].ko > 0 && M[w.en].level < 3 && !vistas.has(w.en) && vistas.add(w.en)).sort((a, b) => M[b.en].ko - M[a.en].ko).slice(0, PALABRAS).map(w => ({ w }));
  const temas = MATS.flatMap(mat => {
    const m = new Map();
    for (const q of L.rep[mat] || []) { const id = idGuia(mat, q); if (!guia(mat, id)) continue; const x = m.get(id); m.set(id, { mat, id, q, n: (x ? x.n : 0) + 1 }); }
    for (const t of enMarcha(L.dom, mat)) if (t.flojo && guia(mat, t.id)) { const x = m.get(t.id); if (x) x.n += 2; else m.set(t.id, { mat, id: t.id, q: preguntaDeGuia(mat, L.lvl[mat] || 1, t.id), n: 2 }); }
    return [...m.values()].sort((a, b) => b.n - a.n).slice(0, POR_MATERIA);
  }).sort((a, b) => b.n - a.n).map(x => ({ ...x, que: (casaDe(x.mat, x.id) || {}).que || nombreGuia(x.mat, x.id) }));
  return [...palabras, ...temas].slice(0, TOPE);
}
const nat = x => Number.isInteger(x) && x > 0 ? Math.min(99, x) : 0;
export function ratos(p) { const o = p.juntos && typeof p.juntos === 'object' && !Array.isArray(p.juntos) ? p.juntos : {}; return Object.fromEntries(Object.keys(o).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && o[d] && nat(o[d].n)).sort().slice(-14).map(d => [d, { n: nat(o[d].n), si: Math.min(nat(o[d].n), nat(o[d].si)) }])); }
// Se apunta el rato y lo repasado se vuelve a preguntar mañana, ya sin ayuda. Cambia p; devuelve las estrellas
export function anotaJuntos(p, hechas) {
  const hoy = localDay(), R = ratos(p), ya = R[hoy], L = learnState(p);
  for (const { x } of hechas) if (x.q) { const k = clave(x.q); L.rep[x.mat] = (L.rep[x.mat] || []).map(q => clave(q) === k && !(q.dia > hoy) ? { ...q, dia: localDay(1) } : q); }
  p.learn = L; R[hoy] = { n: (ya ? ya.n : 0) + hechas.length, si: (ya ? ya.si : 0) + hechas.filter(h => h.como === 'si').length }; p.juntos = R; p.juntos = ratos(p);
  const gana = ya || !hechas.length ? 0 : PREMIO; p.stars += gana; return gana;
}

const nombreDe = x => x.w ? x.w.es : x.que, may = s => s[0].toUpperCase() + s.slice(1);
export function juntosHtml(p, nombre, words) {
  const l = paraJuntos(p, words), dias = Object.keys(ratos(p)), ult = dias[dias.length - 1], cuando = ult && (ult === localDay() ? 'hoy' : ult === localDay(-1) ? 'ayer' : `el ${ult.split('-').reverse().slice(0, 2).join('/')}`);
  return `<section class="semana-fam juntos-fam" aria-labelledby="jun-t"><h3 id="jun-t">${icon('family')} Repasar juntos</h3>${l.length ? `<p>Unos ${Math.max(2, l.length)} minutos con lo que más le cuesta a ${nombre}. Tú preguntas y la app te ayuda a explicarlo.</p><ul>${l.map(x => `<li>${may(nombreDe(x))}${x.w ? ' <small>palabra en inglés</small>' : ''}</li>`).join('')}</ul><p class="row"><button id="juntos" class="play-big">▶ Empezar</button></p>` : `<p>${nombre} no tiene fallos que repasar ahora. Cuando algo le cueste, saldrá aquí.</p>`}${ult ? `<p class="hint">La última vez, ${cuando}.</p>` : ''}</section>`;
}

const CONSEJO = {
  palabra: 'Pregúntale cómo se dice y dale tiempo. Si no le sale, dile el primer sonido.',
  ingles: 'Que lo diga en voz alta. Si duda, leed juntos la frase entera.',
  maths: 'Pídele que te cuente cada paso, con papel si quiere. Si se para, pregunta: «¿Qué sabes ya?».',
  otras: 'Léela en voz alta y pídele que te diga por qué. Si se para, dale una pista, no la respuesta.',
};
const COMO = [['si', 'check', 'Sin ayuda'], ['ayuda', 'family', 'Con ayuda'], ['no', 'repeat', 'Todavía no']];

export function juntosGame(el, back, words) {
  const l = paraJuntos(load(), words), hechas = []; let i = 0;
  if (!l.length) return back();
  const marco = html => {
    calla();
    el.innerHTML = `<section class="game-screen lesson juntos"><div class="hud"><button id="jx" class="ghost">${hechas.length ? 'Terminar' : 'Salir'}</button><span>${icon('family')} Juntos · ${i + 1} de ${l.length}</span></div><div class="lbar"><i style="width:${Math.round(i / l.length * 100)}%"></i></div>${html}</section>`;
    el.querySelector('#jx').onclick = () => hechas.length ? final() : back(); window.scrollTo({ top: 0 });
  };
  const paraTi = (texto, mas) => `<aside class="para-ti"><p><b>Para ti:</b> ${texto}</p>${mas ? `<details><summary>${icon('bulb')} Cómo explicárselo</summary>${mas}</details>` : ''}</aside>`;
  // Primero se piensa; la respuesta sale cuando el adulto la pide
  function pon(x, q, otra) {
    let cuerpo, sol, mas = '', oye = null, consejo;
    if (x.w) {
      cuerpo = `<div class="j-palabra">${wordArt(x.w)}</div><h2>¿Cómo se dice «${x.w.es}» en inglés?</h2>`; sol = `<b lang="en">${x.w.en}</b> <button id="oir" class="ghost" aria-label="Escuchar">${icon('speaker')}</button>`; oye = () => speak(x.w.en); consejo = CONSEJO.palabra;
    } else {
      const g = guia(x.mat, x.id), c = casaDe(x.mat, x.id), numero = x.mat === 'maths' && /^[\d.,\s]+$/.test(String(q.correct)), ops = q.ordena ? shuffle(palabrasDeFrase(q.correct)) : numero ? [] : shuffle(q.options);
      cuerpo = `${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<h2>${enunciado(q)}${q.oir ? ` <button id="oir-q" class="ghost" aria-label="Escuchar">${icon('speaker')}</button>` : ''}</h2>${figura(q.fig)}${materialDe(x.mat, q, x.id).html}${ops.length ? `<ul class="j-ops${q.ordena ? ' sueltas' : largas(ops)}"${q.idioma ? ' lang="en"' : ''}>${ops.map(o => `<li>${o}</li>`).join('')}</ul>` : ''}`;
      sol = `<b>${sinPunto(q.correct)}</b>${q.why ? `<br>${q.why}` : ''}`; mas = `${ejemploHtml(g)}${c ? `<p>${icon('home')} <b>En casa:</b> ${c.idea}</p>` : ''}`; consejo = CONSEJO[x.mat] || CONSEJO.otras;
    }
    marco(`<p class="hint">${otra ? 'Otra parecida, más fácil' : x.w ? 'Una palabra que se le resiste' : `${icon(IC[x.mat])} ${may(x.que)}`}</p>${cuerpo}${paraTi(consejo, mas)}<div id="j-pie"><button id="j-ver" class="play-big">Ver la respuesta</button></div>`);
    const $ = s => el.querySelector(s);
    if ($('#oir-q')) $('#oir-q').onclick = () => speak(paraDecir(q), q.idioma || 'es-ES');
    $('#j-ver').onclick = () => {
      $('#j-pie').innerHTML = `<p class="j-sol">${sol}</p><h3>¿Cómo le ha salido?</h3><div class="j-como">${COMO.map(([k, ic, t]) => `<button data-como="${k}">${icon(ic)} ${t}</button>`).join('')}</div>`;
      if ($('#oir')) { $('#oir').onclick = oye; oye(); }
      el.querySelectorAll('[data-como]').forEach(b => { b.onclick = () => {
        const como = b.dataset.como; if (!otra) hechas.push({ x, como }); if (como === 'si') sfx('good');
        const r = !otra && como !== 'si' && !x.w && facilDe(x.mat, x.id, x.que, () => preguntaDeGuia(x.mat, q.nivel || 1, x.id, [huella(q)]));
        if (r) return pon(x, r, true);
        ++i < l.length ? pon(l[i], l[i].q) : final();
      }; });
      $('#j-pie').scrollIntoView({ block: 'nearest' });
    };
  }
  function final() {
    calla(); const p = load(), gana = anotaJuntos(p, hechas); save(p); sfx('win');
    el.innerHTML = `<section class="game-screen celebration juntos"><div class="burst">${icon('family')}</div><h2>¡Buen equipo!</h2><ul class="j-fin">${hechas.map(({ x, como }) => { const [, ic, t] = COMO.find(c => c[0] === como); return `<li>${icon(ic)}<span><b>${may(nombreDe(x))}</b><small>${t}</small></span></li>`; }).join('')}</ul>${gana ? `<p>+${gana} ${icon('star')} por repasar juntos</p>` : ''}<p class="hint">La app volverá a preguntárselo para ver si lo recuerda por su cuenta. Este rato no cambia su nivel.</p><button id="j-fin" class="play-big">Volver a Familia</button></section>`;
    el.querySelector('#j-fin').onclick = back; window.scrollTo({ top: 0 });
  }
  pon(l[0], l[0].q);
}
