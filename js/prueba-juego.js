// La prueba de nivel en pantalla (v4.18): la entrada, las preguntas y dónde empieza. No hay notas ni se dice qué ha fallado: solo se busca su sitio.
import { load, save, cursoActual } from './progress.js';
import { TEMARIO, enunciado, enunciadoVoz, paraDecir, largas, hayVoz } from './subjects.js';
import { empieza, siguiente, responde, acabada, coloca, ahoraNo, hecha, CON_PRUEBA } from './prueba.js';
import { icon } from './art.js';
import { sfx, isMuted } from './audio.js';
import { speak, decir, calla } from './speech.js';
import { avisa, conVoz, nivelVoz, JUSTO, TODO } from './voz.js';
import { pide, pantallaFinal } from './final.js';
import { figura } from './temario/figuras.js';
import { materialDe, conDibujo } from './material.js';
import { shuffle } from './temario/util.js';
import { botonMesa, mesaActiva } from './mesa.js';

const NOMBRE = { maths: ['mates', 'Mates'], ingles: ['ingles', 'Inglés'] };
const igual = (a, b) => String(a).replace(/[\s\u00a0]/g, '').replace('.', ',') === String(b).replace(/[\s\u00a0]/g, '');

// leccion(): empieza una lección de esa materia; back(): vuelve a donde estaba. quieta: abierta desde Familia, sin «Ahora no»
export function pruebaGame(el, m, { leccion, back, quieta = false }) {
  const curso = cursoActual(), [ic, n] = NOMBRE[m];
  el.innerHTML = `<section class="game-screen lesson prueba"><div class="hud"><span>${icon(ic)} ${n} · Prueba de nivel</span></div>${pide('<h2>¿Buscamos tu sitio?</h2>')}
    <ul class="pr-reglas"><li>${icon('stopwatch')} Son unas diez preguntas.</li><li>${icon('target')} Unas serán fáciles y otras difíciles. Es normal.</li><li>${icon('bulb')} Si no sabes una, toca «Aún no lo sé».</li></ul>
    <button id="pr-si" class="play-big">▶ Empezar</button><div class="row"><button id="pr-no" class="ghost">${quieta ? 'Volver' : 'Ahora no'}</button></div></section>`;
  el.querySelector('#pr-si').onclick = () => preguntas(el, m, curso, { leccion, back });
  el.querySelector('#pr-no').onclick = () => { calla(); if (quieta) return back(); const p = load(); ahoraNo(p, m, curso); save(p); leccion(); };
  window.scrollTo({ top: 0 });
  avisa(['¿Buscamos tu sitio?', 'Son unas diez preguntas.', 'Si no sabes una, toca «Aún no lo sé».'], JUSTO);
}
function preguntas(el, m, curso, { leccion, back }) {
  const e = empieza(m, curso), [ic, n] = NOMBRE[m], sirve = q => !q.oir || (hayVoz() && !isMuted());
  const otra = () => {
    if (acabada(e)) return fin();
    const q = siguiente(e, sirve), opts = shuffle(q.options), mat = materialDe(m, q, q.guia), dib = Object.fromEntries((mat.opciones || []).map((s, i) => [q.options[i], s])), escribe = q.escribir && +curso >= 3; // escribiendo no vale acertar por descarte
    // Sin los dibujos de ayuda de las lecciones: contando bolitas se acierta una tabla que aún no se sabe
    const oir = q.decir ? !q.alFinal : conVoz();
    el.innerHTML = `<section class="game-screen lesson prueba${+curso <= 2 ? ' big' : ''}"><div class="hud"><button id="pr-x" class="ghost">Salir</button><span>${icon(ic)} ${n}</span><span>Pregunta ${e.hechas + 1}</span></div>
      <div class="cuerpo"><div class="enun">${q.lee ? `<p class="lee">${q.lee}</p>` : ''}${pide(`<h2>${enunciado(q)}</h2>${oir ? `<button id="say" class="say" aria-label="Escuchar">${icon('speaker')} <span>Escuchar</span></button>` : ''}`)}${figura(q.fig)}</div>
      <div class="resp">${escribe ? `<div class="teclado"><input id="num" inputmode="none" autocomplete="off" aria-label="Escribe el resultado" placeholder="Escribe el resultado"><div>${[...'1234567890,'].map(t => `<button data-t="${t}">${t}</button>`).join('')}<button data-t="x" aria-label="Borrar">⌫</button></div><button id="ok">Listo</button></div>` : `<div class="answers${largas(opts)}${mat.opciones ? ' con-dib' : ''}">${opts.map((o, k) => `<button class="answer" data-i="${k}">${conDibujo(dib[o], o)}</button>`).join('')}</div>`}<div class="ayudas">${m === 'maths' ? botonMesa.replace('Mesa de cuentas', 'Apuntar') : ''}<button id="pr-ns" class="ghost">Aún no lo sé</button></div></div></div></section>`;
    const $ = s => el.querySelector(s), di = () => speak(paraDecir(q), q.idioma || 'es-ES'); let ya = false;
    const da = (bien, b) => { if (ya) return; ya = true; calla(); if (b) { b.classList.add('elegida'); sfx('click'); } responde(e, bien); el.querySelectorAll('.resp button').forEach(x => { x.disabled = true; }); setTimeout(() => { if ($('.prueba')) otra(); }, 350); };
    el.querySelectorAll('.answer').forEach(b => { b.onclick = () => da(String(opts[+b.dataset.i]) === String(q.correct), b); });
    if (m === 'maths') mesaActiva(el, q, { curso: +curso, texto: enunciado(q), soloHoja: true }); // como en papel: apuntar sí, bolsas no
    $('#pr-ns').onclick = () => da(false, $('#pr-ns')); $('#pr-x').onclick = () => { calla(); back(); };
    if ($('#say')) $('#say').onclick = di;
    if (!isMuted() && (q.oir || ($('#say') && nivelVoz() >= TODO))) di();
    if (escribe) {
      const inp = $('#num'), listo = () => { if (/\d/.test(inp.value)) da(igual(inp.value, q.correct), $('#ok')); };
      el.querySelectorAll('[data-t]').forEach(t => { t.onclick = () => { inp.value = t.dataset.t === 'x' ? inp.value.slice(0, -1) : (inp.value + t.dataset.t).slice(0, 12); }; });
      $('#ok').onclick = listo; inp.onkeydown = k => { if (k.key === 'Enter') { k.preventDefault(); listo(); } };
    }
    window.scrollTo({ top: 0 });
  };
  const fin = () => {
    const p = load(), { nivel, antes, premio } = coloca(p, e, curso); save(p);
    const titulo = '¡Ya tengo tu sitio!', sube = nivel > antes, frase = sube ? 'Ya sabes mucho. Te salto lo que ya dominas.' : nivel < antes ? 'Empezamos por lo de antes, paso a paso.' : 'Estás justo donde toca.';
    pantallaFinal(el, { m, curso, titulo, frase: `${frase}<br>Empiezas en «${TEMARIO[m][nivel - 1].nombre}».`, estrellas: premio, volver: 'Volver', back, otra: { b: '▶ Empezar lección', ir: leccion, antes: true } });
    avisa([titulo, frase], JUSTO);
  };
  otra();
}
// En Familia: qué ha salido y los botones para hacerla o repetirla
export function pruebaFamiliaHtml(p, nombre, curso) {
  return `<details><summary>${icon('target')} Prueba de nivel</summary><p>Unas diez preguntas de Mates o de Inglés, en unos cinco minutos, para que ${nombre} empiece en su sitio y no en el principio de su curso. Que la haga sin ayuda: si no sabe algo, puede tocar «Aún no lo sé».</p>
    <ul class="fam-temas">${CON_PRUEBA.map(m => { const h = hecha(p, m, curso), [ic, n] = NOMBRE[m]; return `<li>${icon(ic)} <b>${n}</b>: ${h && h.nivel ? `le salió ${Math.ceil(h.nivel / 2)}.º, ${TEMARIO[m][h.nivel - 1].nombre.toLowerCase()} (${h.dia.split('-').reverse().join('/')})` : 'sin hacer'} <button class="ghost" data-prueba="${m}">${h && h.nivel ? 'Repetir' : 'Hacer'}</button></li>`; }).join('')}</ul>
    <p class="hint">Los temas que se salta quedan «por confirmar»: no suman en el mapa de destrezas hasta que los acierta en los repasos. Si ya lleva tiempo practicando, la prueba puede subirle de nivel, pero no bajarle.</p></details>`;
}
export const filaPrueba = (p, m, curso) => CON_PRUEBA.includes(m) && !hecha(p, m, curso)?.nivel ? `<button class="fila-b" data-ir="prueba:${m}">${icon('target')}<span><b>Prueba de nivel</b><small>Unas diez preguntas para buscar tu sitio</small></span><em>▶</em></button>` : '';
