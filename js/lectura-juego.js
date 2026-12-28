// Las pantallas de la Lectura diaria (v4.34): 1) leer de un vistazo, 2) un texto con sus preguntas y 3) Lengua, que va en el motor de lecciones (js/subjects.js).
import { load, save } from './progress.js';
import { icon } from './art.js';
import { sfx } from './audio.js';
import { decir, calla, paraVoz } from './speech.js';
import { avisa, conVoz, JUSTO } from './voz.js';
import { pide, reacciona } from './final.js';
import { botonPausa, pantallaPausa, guardaPausa, pausa, quitaPausa } from './pausa.js';
import { reloj } from './ritmo.js';
import { conMarca, pistaDe, sobra } from './guias/index.js';
import { anotaRespuesta } from './dominio.js';
import { learnState, anotaRepaso, anotaGuias, clave, huella, largas, sinPunto, lenguaDeHoy } from './subjects.js';
import { shuffle } from './temario/util.js';
import { mente, anotaMente } from './mente.js';
import { ejercicio } from './mente-juego.js';
import { vistazos, duracion, ajustaV, textoDeHoy, textoPorId, palabrasDe, ritmoLectura, lectura, anotaV, anotaTexto } from './lectura.js';

const ID = 'lectura', PASOS = ['De un vistazo', 'Un texto', 'Lengua'];
const cab = (paso, hecho, estrellas) => `<div class="hud">${botonPausa}<span>${icon('book')} ${PASOS[paso]} · ${paso + 1} de 3</span><span>${icon('star')} ${estrellas}</span></div><div class="lbar"><i style="width:${Math.round(hecho * 100)}%"></i></div>`;

export function lecturaGame(el, back, curso) {
  const c = +curso, big = c <= 2, g = pausa(ID);
  // La tercera parte la guarda el motor de lecciones, con sus pasos
  if (g && g.e.pasos) return lenguaDeHoy(el, back, curso);
  const p0 = load(), e = g && Array.isArray(g.e.items) && textoPorId(g.e.texto) ? g.e : { items: vistazos(c, mente(p0, c).m), i: 0, v: lectura(p0, c).v, bien: 0, texto: textoDeHoy(p0, c).id, q: -1, ppm: 0, res: [] };
  const T = textoPorId(e.texto), total = e.items.length + T.preguntas.length + 1, hechas = () => e.i + Math.max(0, e.q + 1), estrellas = () => Math.round(e.bien / 3) + e.res.filter(Boolean).length;
  let vivo = 0; // cambia al salir de una pantalla: lo que estuviera a punto de aparecer ya no aparece
  const guarda = () => guardaPausa(ID, hechas(), total, e);
  const marco = (paso, html) => { vivo++; el.innerHTML = `<section class="game-screen lesson lectura${big ? ' big' : ''}">${cab(paso, hechas() / total, estrellas())}${html}</section>`; el.querySelector('#pausa').onclick = () => { vivo++; pantallaPausa(el, { icono: icon('book'), hechas: hechas(), total, seguir: () => lecturaGame(el, back, curso), salir: back }); }; guarda(); };
  const sigue = () => { e.i < e.items.length ? vistazo() : e.q < T.preguntas.length ? texto() : lengua(); window.scrollTo({ top: 0 }); };
  const $ = s => el.querySelector(s);

  // ---------- 1. De un vistazo ----------
  const sabeQue = {};
  function vistazo() {
    const x = e.items[e.i], primera = !sabeQue[x.tipo]; sabeQue[x.tipo] = true;
    if (x.tipo === 'busca') return busca(x);
    if (x.clase === 'm') { marco(0, '<div id="mt"></div>'); return ejercicio($('#mt'), x, bien => { const p = load(); anotaMente(p, c, 'm', bien); save(p); cuenta(bien); $('#next').onclick = sigue; }); }
    const que = x.tipo === 'frase' ? 'Lee la frase. Se irá enseguida.' : 'Lee la palabra. Se irá enseguida.';
    marco(0, `<p class="hint">${que}</p><div class="vistazo" id="vis"><button id="ya" class="play-big">¡Ya!</button></div><div id="tras"></div>`);
    if (primera) avisa([que, 'Toca cuando quieras empezar.'], JUSTO);
    $('#ya').onclick = () => { calla(); muestra(x); };
    $('#ya').focus({ preventScroll: true });
  }
  function muestra(x, otra = false) {
    const mio = vivo, caja = $('#vis'); caja.innerHTML = '<span class="punto-v" aria-hidden="true"></span>';
    setTimeout(() => {
      if (mio !== vivo || !caja.isConnected) return;
      caja.innerHTML = `<b class="${x.tipo}">${x.muestra}</b>`;
      setTimeout(() => { if (mio !== vivo || !caja.isConnected) return; caja.innerHTML = '<span class="tapa" aria-hidden="true"></span>'; elige(x, otra); }, duracion(e.v, x.muestra) * (otra ? 2 : 1));
    }, 600);
  }
  function elige(x, otra) {
    const tras = $('#tras');
    tras.innerHTML = `<h2>${x.prompt}</h2><div class="answers${largas(x.options)}">${x.options.map((o, k) => `<button class="answer" data-i="${k}">${o}</button>`).join('')}</div>${otra ? '' : `<button id="otra" class="ver-ejemplo">${icon('eyes')} Verla otra vez</button>`}<div id="feedback" class="fb" role="status" aria-live="polite"></div>`;
    if ($('#otra')) $('#otra').onclick = () => { tras.innerHTML = ''; muestra(x, true); };
    tras.querySelectorAll('.answer').forEach(b => { b.onclick = () => {
      const ok = x.options[+b.dataset.i] === x.correct; b.classList.add(ok ? 'ok' : 'bad');
      tras.querySelectorAll('.answer').forEach(y => { y.disabled = true; if (x.options[+y.dataset.i] === x.correct) y.classList.add('ok'); });
      if ($('#otra')) $('#otra').remove(); $('#vis').innerHTML = `<b class="${x.tipo}">${x.muestra}</b>`;
      hecho(ok && !otra, ok);
    }; });
    tras.scrollIntoView({ block: 'nearest' });
  }
  // Encontrar una palabra entre otras que se le parecen: sin que se vaya nada y sin tiempo
  function busca(x) {
    const son = x.casillas.filter(y => y === x.correct).length; let van = 0, fallos = 0;
    marco(0, `<h2>Toca todas las que digan <mark>${x.correct}</mark></h2><p class="hint">Hay ${son}.</p><div class="busca">${x.casillas.map((y, k) => `<button class="answer" data-i="${k}">${y}</button>`).join('')}</div><div id="feedback" class="fb" role="status" aria-live="polite"></div>`);
    el.querySelectorAll('.busca .answer').forEach(b => { b.onclick = () => {
      const ok = x.casillas[+b.dataset.i] === x.correct; b.disabled = true; b.classList.add(ok ? 'ok' : 'fuera');
      if (!ok) { fallos++; return sfx('casi'); }
      if (++van < son) return sfx('good');
      el.querySelectorAll('.busca .answer').forEach(y => { y.disabled = true; }); hecho(!fallos, true, false);
    }; });
  }
  function hecho(alaPrimera, ok, mide = true) {
    if (mide) e.v = ajustaV(e.v, alaPrimera);
    cuenta(alaPrimera); sfx(ok ? 'good' : 'casi');
    pie(ok, ok ? '' : 'Mírala con calma.');
  }
  function cuenta(bien) {
    if (bien) e.bien++;
    e.i++; if (e.i === e.items.length) { const p = load(); anotaV(p, c, e.v); save(p); }
    guarda(); $('.lbar i').style.width = `${Math.round(hechas() / total * 100)}%`;
  }
  function pie(ok, html) {
    const fb = $('#feedback'); fb.className = `fb ${ok ? 'good' : 'bad'}`; fb.innerHTML = `<span><b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${html}</span><button id="next">Continuar</button>`;
    $('#next').onclick = sigue; $('#next').focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' });
  }

  // ---------- 2. Un texto: primero se lee entero y después se pregunta, con el texto a mano ----------
  const lee = T.parrafos.join(' '), parrafos = marca => T.parrafos.map(t => `<p>${(marca ? conMarca({ ...marca, lee: t }) : t).replace(/\n/g, '<br>')}</p>`).join('');
  const titulo = T.titulo ? `<h3>${T.titulo}</h3>` : '';
  function texto() {
    if (e.q >= 0) return pregunta();
    marco(1, `<p class="hint">Lee el texto con calma. Después te pregunto.</p><article class="lee largo">${titulo}${parrafos()}</article><button id="leido" class="play-big">Ya lo he leído</button>`);
    avisa(['Lee el texto con calma. Después te pregunto.'], JUSTO);
    const van = reloj(); $('#leido').onclick = () => { calla(); e.ppm = ritmoLectura(palabrasDe(lee), van()); e.q = 0; sigue(); };
  }
  function pregunta() {
    const x = T.preguntas[e.q], q = { ...x, lee, tema: 'lectura', guia: 'lectura', nivel: T.nivel }, ops = shuffle(x.options); let ayuda = false;
    marco(1, `<details class="lee largo" ${big ? 'open' : ''}><summary>${icon('book')} ${T.titulo || 'El texto'}</summary><div id="cuerpo-t">${parrafos()}</div></details>${pide(`<h2>${x.prompt}</h2>${conVoz() ? `<button id="say" class="say" aria-label="Escuchar">${icon('speaker')} <span>Escuchar</span></button>` : ''}`)}
      <div class="answers${largas(ops)}">${ops.map((o, k) => `<button class="answer" data-i="${k}">${o}</button>`).join('')}</div><div id="feedback" class="fb" role="status" aria-live="polite"></div>`);
    if ($('#say')) $('#say').onclick = () => decir([paraVoz(x.prompt)]);
    el.querySelectorAll('.answer').forEach(b => { b.onclick = () => {
      const ok = ops[+b.dataset.i] === x.correct;
      if (!ok && !ayuda) { // primer fallo: vuelve al texto, con la parte que lo dice marcada si está escrita
        ayuda = true; const pi = pistaDe('lengua', q), fuera = pi.quita ? sobra(ops, x.correct, ops[+b.dataset.i]) : null;
        el.querySelectorAll('.answer').forEach(y => { if (y === b || (fuera !== null && ops[+y.dataset.i] === String(fuera))) { y.disabled = true; y.classList.add('fuera'); } });
        const d = el.querySelector('details'); d.open = true; if (pi.marca) $('#cuerpo-t').innerHTML = parrafos(q);
        const fb = $('#feedback'); fb.className = 'fb pista'; fb.innerHTML = `${icon('bulb')} <span><b>Casi. Una pista:</b> ${pi.texto}</span>`; reacciona(el, 'casi'); if (big) avisa(['Casi. Una pista.', paraVoz(pi.texto)], JUSTO);
        return (d.querySelector('mark') || fb).scrollIntoView({ block: 'center' });
      }
      calla(); reacciona(el, ok ? 'bien' : 'casi'); if (!ok) b.classList.add('bad');
      el.querySelectorAll('.answer').forEach(y => { y.disabled = true; if (ops[+y.dataset.i] === x.correct) y.classList.add('ok'); });
      e.res.push(ok && !ayuda); e.q++;
      if (e.q === T.preguntas.length) apunta();
      guarda(); $('.lbar i').style.width = `${Math.round(hechas() / total * 100)}%`;
      pie(ok, `${ok ? '' : `La respuesta es <b>${sinPunto(x.correct)}</b>. `}${x.why}`);
    }; });
  }
  // El texto acabado: sus respuestas cuentan para el tema «lectura», y lo fallado vuelve otro día si el texto es corto
  function apunta() {
    const p = load(), S = learnState(p), qs = T.preguntas.map((x, i) => [{ ...x, lee, tema: 'lectura', guia: 'lectura', nivel: T.nivel }, e.res[i]]);
    qs.forEach(([q, bien]) => anotaRespuesta(S.dom, 'lengua', q, bien, huella(q)));
    anotaRepaso(S, 'lengua', qs.filter(x => !x[1]).map(x => x[0]), new Set(qs.filter(x => x[1]).map(x => clave(x[0]))));
    anotaGuias(S, 'lengua', ['lectura']); p.learn = S; anotaTexto(p, c, T.id, e.ppm, e.res.filter(Boolean).length, e.res.length); save(p);
  }

  // ---------- 3. Lengua ----------
  function lengua() { const previo = { estrellas: estrellas(), palabras: palabrasDe(lee), titulo: T.titulo, bien: e.res.filter(Boolean).length, de: e.res.length }; quitaPausa(ID); lenguaDeHoy(el, back, curso, previo); }
  sigue();
}
