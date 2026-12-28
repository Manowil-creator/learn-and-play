// Las pantallas de memoria visual y lógica de la sesión (v4.35). Un ejercicio suelto lo usan también los vistazos de la Lectura (js/lectura-juego.js)
import { load, save } from './progress.js';
import { icon, artPath } from './art.js';
import { sfx } from './audio.js';
import { calla, decir } from './speech.js';
import { avisa, conVoz, JUSTO } from './voz.js';
import { botonPausa, pantallaPausa, guardaPausa, pausa, quitaPausa } from './pausa.js';
import { sesionGame } from './subjects.js';
import { menteDeHoy, anotaMente, dondeEstaba, COSAS } from './mente.js';

const dib = slug => `<img src="${artPath(slug)}" alt="${(COSAS.find(c => c.slug === slug) || { n: '' }).n}" draggable="false">`;
const NOMBRE = { circulo: ['círculo', 'círculos'], cuadrado: ['cuadrado', 'cuadrados'], triangulo: ['triángulo', 'triángulos'], estrella: ['estrella', 'estrellas'], rojo: 'rojo', azul: 'azul', amar: 'amarillo', verde2: 'verde' };
const TRAZO = { circulo: '<circle cx="0" cy="0" r="9"/>', cuadrado: '<rect x="-8.5" y="-8.5" width="17" height="17" rx="1.5"/>', triangulo: '<path d="M0-10 10 8H-10Z"/>', estrella: '<path d="M0-11 3-3.6 11-3.2 4.8 1.8 7 9.6 0 5.2-7 9.6-4.8 1.8-11-3.2-3-3.6Z"/>' };
const SITIOS = { 1: [[0, 0, 2]], 2: [[-13, 0, 1.1], [13, 0, 1.1]], 3: [[-13, 11, 1], [13, 11, 1], [0, -12, 1]] };
export const figuraHtml = ([forma, color, n]) => `<svg viewBox="-28 -28 56 56" role="img" aria-label="${n} ${NOMBRE[forma][n > 1 ? 1 : 0]}, color ${NOMBRE[color]}"><g fill="var(--${color})" stroke="var(--tinta)" stroke-width="1.6" stroke-linejoin="round">${SITIOS[n].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${TRAZO[forma]}</g>`).join('')}</g></svg>`;
const carga = l => Promise.race([Promise.all(l.map(s => { const i = new Image(); i.src = artPath(s); return i.decode().catch(() => {}); })), new Promise(f => setTimeout(f, 2500))]);
const QUE = { sitio: 'Mira dónde está cada cosa.', falta: 'Mira bien estas cosas.', casillas: 'Mira qué casillas se encienden.' };

// Pinta el ejercicio x en caja. fin(bien, ok): bien, a la primera y sin ayuda. Todo lo que tarda se para si la caja se va de la pantalla
export function ejercicio(caja, x, fin) {
  const $ = s => caja.querySelector(s), todos = (s, f) => caja.querySelectorAll(s).forEach(f), rejilla = (cols, celdas) => `<div class="mt-red" style="--c:${cols};--f:${celdas.length / cols}">${celdas.join('')}</div>`;
  const acaba = (bien, ok, html) => { calla(); $('#feedback').className = `fb ${ok ? 'good' : 'bad'}`; $('#feedback').innerHTML = `<span><b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${html}</span><button id="next">Continuar</button>`; sfx(ok ? 'good' : 'casi'); fin(bien, ok); $('#next').focus({ preventScroll: true }); $('#feedback').scrollIntoView({ block: 'nearest' }); };
  const pie = '<div id="feedback" class="fb" role="status" aria-live="polite"></div>';
  x.clase === 'm' ? memoria() : logica();

  // ---------- Memoria: se ve un momento, se tapa y se pregunta. Se puede volver a ver una vez ----------
  function memoria() {
    const lleno = x.tipo === 'falta' ? `<div class="mt-cosas">${x.cosas.map(c => `<span>${dib(c.slug)}</span>`).join('')}</div>`
      : rejilla(x.cols, [...Array(x.celdas)].map((_, i) => x.tipo === 'casillas' ? `<span class="mt-c${x.correct.includes(i) ? ' luz' : ''}"></span>` : `<span class="mt-c">${(c => c ? dib(c.slug) : '')(x.cosas.find(c => c.en === i))}</span>`));
    caja.innerHTML = `<p class="hint">${QUE[x.tipo]}</p><div class="vistazo" id="vis"><button id="ya" class="play-big">¡Ya!</button></div><div id="tras"></div>`;
    avisa([QUE[x.tipo], 'Toca cuando quieras empezar.'], JUSTO);
    const cargadas = carga([...(x.cosas || []), ...(x.tipo === 'falta' ? x.options : [])].map(c => c.slug)); // que el tiempo no empiece a contar antes de que se vean
    $('#ya').onclick = async () => { calla(); $('#ya').disabled = true; await cargadas; if ($('#ya')) muestra(false, lleno); }; $('#ya').focus({ preventScroll: true });
  }
  function muestra(otra, lleno) { const vis = $('#vis'); $('#tras').innerHTML = ''; vis.innerHTML = `${lleno}<i class="mt-t" style="animation-duration:${x.ms}ms"></i>`; vis.scrollIntoView({ block: 'nearest' }); setTimeout(() => { if (vis.isConnected) pregunta(otra, lleno); }, x.ms); }
  function pregunta(otra, lleno) {
    const vis = $('#vis'), tras = $('#tras'), ver = otra ? '' : `<button id="otra" class="ver-ejemplo">${icon('eyes')} Verlo otra vez</button>`;
    const titulo = x.tipo === 'sitio' ? dondeEstaba(x.pide) : x.tipo === 'falta' ? '¿Cuál falta?' : 'Toca las que se han encendido.';
    const lista = `<h2>${titulo}</h2>`;
    const resuelve = ok => { if ($('#otra')) $('#otra').remove(); acaba(ok && !otra, ok, ok ? '' : 'Mira cómo era.'); };
    if (x.tipo === 'falta') {
      vis.innerHTML = `<div class="mt-cosas">${x.quedan.map(c => `<span>${dib(c.slug)}</span>`).join('')}</div>`;
      tras.innerHTML = `${lista}<div class="answers mt-ops">${x.options.map(c => `<button class="answer" data-s="${c.slug}">${dib(c.slug)}</button>`).join('')}</div>${ver}${pie}`;
      todos('.answer', b => { b.onclick = () => { const ok = b.dataset.s === x.correct; todos('.answer', y => { y.disabled = true; if (y.dataset.s === x.correct) y.classList.add('ok'); }); if (!ok) { b.classList.add('bad'); vis.innerHTML = lleno; } resuelve(ok); }; });
    } else {
      vis.innerHTML = rejilla(x.cols, [...Array(x.celdas)].map((_, i) => `<button class="mt-c" data-c="${i}" aria-label="Casilla ${i + 1}"></button>`)); tras.innerHTML = `${lista}${x.tipo === 'casillas' ? `<p class="hint">Son ${x.correct.length}.</p>` : ''}${ver}${pie}`;
      if (x.tipo === 'sitio') $('h2').insertAdjacentHTML('afterbegin', `<span class="mt-pide" aria-hidden="true">${dib(x.slug)}</span> `);
      const puestas = new Set();
      todos('[data-c]', b => { b.onclick = () => {
        const i = +b.dataset.c;
        if (x.tipo === 'casillas') { puestas.has(i) ? puestas.delete(i) : puestas.add(i); b.classList.toggle('luz', puestas.has(i)); b.setAttribute('aria-pressed', puestas.has(i)); if (puestas.size < x.correct.length) return; }
        const ok = x.tipo === 'casillas' ? x.correct.every(k => puestas.has(k)) : i === x.correct;
        vis.innerHTML = lleno; if (x.tipo === 'casillas') vis.querySelectorAll('.mt-c').forEach((c, k) => { if (puestas.has(k)) c.classList.add(x.correct.includes(k) ? 'ok' : 'mal'); }); else { vis.querySelectorAll('.mt-c')[x.correct].classList.add('ok'); if (!ok) vis.querySelectorAll('.mt-c')[i].classList.add('mal'); }
        resuelve(ok);
      }; });
    }
    if ($('#otra')) $('#otra').onclick = () => { calla(); muestra(true, lleno); };
    avisa([titulo], JUSTO);
    tras.scrollIntoView({ block: 'nearest' });
  }

  // ---------- Lógica: sin prisa, con una pista en el primer fallo ----------
  function logica() {
    const fig = x.tipo === 'cuadro' ? rejilla(x.k, x.celdas.map(z => `<span class="mt-c">${z ? figuraHtml(z) : '<b>?</b>'}</span>`)) : x.tipo === 'dibujos' ? `<div class="mt-fila">${x.fila.map(s => `<span>${dib(s)}</span>`).join('')}<b>?</b></div>` : x.tipo === 'numeros' ? `<div class="mt-fila">${x.fila.map(s => `<span>${s}</span>`).join('')}<b>?</b></div>` : x.tipo === 'deduce' ? `<div class="mt-frases">${x.frases.map(f => `<p>${f}</p>`).join('')}</div>` : '';
    const val = o => Array.isArray(o) ? o.join('-') : o.slug || o, pinta = o => Array.isArray(o) ? figuraHtml(o) : o.slug ? dib(o.slug) : o, dibujos = typeof x.options[0] !== 'string'; let ayuda = false;
    caja.innerHTML = `<h2>${x.prompt}${conVoz() ? ` <button id="say" class="say" aria-label="Escuchar">${icon('speaker')} <span>Escuchar</span></button>` : ''}</h2>${fig}<div class="answers${dibujos ? ' mt-ops' : ''}">${x.options.map((o, i) => `<button class="answer" data-i="${i}">${pinta(o)}</button>`).join('')}</div>${pie}`;
    const di = () => [...(x.frases || []), x.prompt]; if ($('#say')) $('#say').onclick = () => decir(di());
    avisa(di(), JUSTO);
    todos('.answer', b => { b.onclick = () => {
      const ok = val(x.options[+b.dataset.i]) === x.correct;
      if (!ok && !ayuda && x.options.length > 2) { ayuda = true; b.disabled = true; b.classList.add('fuera'); $('#feedback').className = 'fb pista'; $('#feedback').innerHTML = `${icon('bulb')} <span><b>Casi. Una pista:</b> ${x.pista}</span>`; sfx('casi'); avisa(['Casi. Una pista.', x.pista], JUSTO); return $('#feedback').scrollIntoView({ block: 'nearest' }); }
      todos('.answer', y => { y.disabled = true; if (val(x.options[+y.dataset.i]) === x.correct) y.classList.add('ok'); }); if (!ok) b.classList.add('bad');
      acaba(ok && !ayuda, ok, `${ok ? '' : dibujos ? 'Mira la que está en verde. ' : `La respuesta es <b>${x.correct}</b>. `}${x.why}${x.trozo ? ` <span class="mt-trozo">${x.trozo.map(dib).join('')}</span>` : ''}`);
    }; });
  }
}

// ---------- El principio del día de Mates: cuatro ejercicios y, sin salir, las cuentas ----------
const ID = 'sesion';
export function menteGame(el, back, curso) {
  const g = pausa(ID); if (g && g.e.pasos) return sesionGame(el, back, curso); // ya iba por Mates
  const e = g && Array.isArray(g.e.mente) ? g.e : { mente: menteDeHoy(load(), curso), i: 0, bien: 0 }, n = e.mente.length, estrellas = () => Math.ceil(e.bien / 2);
  const pinta = () => {
    if (e.i >= n) { quitaPausa(ID); sesionGame(el, back, curso, { estrellas: estrellas(), mente: e.bien, de: n }); return window.scrollTo({ top: 0 }); }
    const x = e.mente[e.i], ya = () => guardaPausa(ID, e.i, n, e);
    el.innerHTML = `<section class="game-screen lesson mente${+curso <= 2 ? ' big' : ''}"><div class="hud">${botonPausa}<span>${icon('brain')} ${x.clase === 'm' ? 'Memoria' : 'Lógica'} · ${e.i + 1} de ${n}</span><span>${icon('star')} ${estrellas()}</span></div><div class="lbar"><i style="width:${Math.round(e.i / n * 100)}%"></i></div><div id="mt"></div></section>`; ya();
    el.querySelector('#pausa').onclick = () => { calla(); pantallaPausa(el, { icono: icon('brain'), hechas: e.i, total: n, seguir: () => menteGame(el, back, curso), salir: back }); };
    ejercicio(el.querySelector('#mt'), x, bien => {
      const p = load(); anotaMente(p, curso, x.clase, bien); save(p); if (bien) e.bien++; e.i++; ya();
      el.querySelector('.lbar i').style.width = `${Math.round(e.i / n * 100)}%`; el.querySelector('#next').onclick = () => { pinta(); window.scrollTo({ top: 0 }); };
    });
  };
  pinta();
}
