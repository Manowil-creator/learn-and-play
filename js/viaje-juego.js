// Las pantallas del viaje del inglés (v4.12): el pasaporte con sus sellos, el cuento de cada capítulo y «Ahora hablas tú».
import { load, save, anota, marcarDia, cursoActual } from './progress.js';
import { capitulosDe, CAPITULOS, GENTE } from './temario/viajes.js';
import { marcha, capituloActual, abierto, sellos, apuntaCuento, ponSello, estadoViaje } from './viaje.js';
import { characterArt } from './characters.js';
import { personajeDe } from './panel.js';
import { icon, artPath } from './art.js';
import { decir, speak } from './speech.js';
import { avisa, JUSTO } from './voz.js';
import { isMuted, sfx } from './audio.js';
import { pronuncia, compara, VALE } from './pronuncia.js';
import { escucha, modoMicro, paraMicro } from './microfono.js';

const dib = (slug, cls = 'art-icon') => `<img class="${cls}" src="${artPath(slug)}" alt="" draggable="false">`;
const mezcla = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const cara = quien => GENTE[quien][1] ? dib(GENTE[quien][1]) : characterArt(personajeDe(load()), 'hero-art');
const escena = cap => `<div class="vj-escena" aria-hidden="true">${cap.dibujos.map(d => dib(d)).join('')}</div>`;
const nombreCap = cap => `Capítulo ${cap.n}`;
const lectura = curso => +curso <= 2; // los pequeños ven siempre la frase en español; desde 3.º, al pedirla

// ---------- El pasaporte: la primera página de Inglés ----------
const PASOS = m => [[m.cuento, 'book', 'Cuento', ''], [m.bien === m.de, 'letters', 'Palabras', `${m.bien}/${m.de}`], [m.sello, 'microphone', 'Hablar', '']];
const pasosHtml = m => `<ol class="vj-pasos">${PASOS(m).map(([si, ic, n, x]) => `<li class="${si ? 'si' : ''}">${icon(si ? 'check' : ic, 'art-icon', si ? 'Hecho' : '')}<span>${n}${!si && x ? ` ${x}` : ''}</span></li>`).join('')}</ol>`;
const selloHtml = (p, cap, curso) => {
  const m = marcha(p, cap), si = abierto(p, cap, curso), ahora = cap === capituloActual(p, curso);
  return `<button class="sello${m.sello ? ' ganado' : ahora ? ' ahora' : ''}" data-cap="${cap.id}" ${si ? '' : 'disabled'}><span>${dib(cap.dibujos[0])}${si ? '' : icon('lock', 'art-icon candado')}</span><b lang="en">${cap.en}</b><small>${m.sello ? `Ya sé ${cap.puedo}` : ahora ? 'Vas por aquí' : si ? cap.es : 'Más adelante'}</small></button>`;
};
export function viajeHtml(p, curso, abiertos, aMedias = false) {
  const cap = capituloActual(p, curso), n = +curso, lista = c => `<div class="sellos">${capitulosDe(c).map(x => selloHtml(p, x, curso)).join('')}</div>`, sig = cap && cap.curso > n;
  const otros = [...Array(n - 1)].map((_, i) => n - 1 - i);
  return `${cap ? `<div class="nivel-ahora vj-ahora"><div class="vj-foto">${escena(cap)}</div><div><small>${nombreCap(cap)}${sig ? ` de ${cap.curso}.º` : ''}</small><b lang="en">${cap.en}</b><p>Al acabar dirás: «Ya sé ${cap.puedo}».</p>${pasosHtml(marcha(p, cap))}</div><button class="play-big" data-ir="mision:ingles">▶ ${aMedias || marcha(p, cap).cuento ? 'Seguir' : 'Empezar'}</button></div>`
    : `<div class="nivel-ahora"><div><b>¡Has terminado el viaje!</b><small>Sigue repasando tus palabras.</small></div><button class="play-big" data-ir="mision:ingles">▶ Repasar</button></div>`}
    <h3>Mi pasaporte: ${sellos(p, curso).length} de ${capitulosDe(curso).length} sellos</h3>${lista(n)}${sig ? `<h3>El viaje sigue: ${cap.curso}.º</h3>${lista(cap.curso)}` : ''}
    ${otros.length ? `<details class="ver-mas" data-mas="viaje" ${abiertos.has('viaje') ? 'open' : ''}><summary>Ver el viaje desde el principio</summary>${otros.reverse().map(c => `<h3>Viaje de ${c}.º</h3>${lista(c)}`).join('')}</details>` : ''}`;
}

const marco = (el, cap, html, salir, extra = '') => {
  el.innerHTML = `<section class="game-screen viaje">${`<div class="hud"><button class="ghost" id="vj-x" aria-label="Salir">✕</button><span lang="en">${cap.en}</span>${extra}</div>`}${html}</section>`;
  el.querySelector('#vj-x').onclick = () => { decir([]); salir(); };
};

// ---------- Un capítulo abierto desde el pasaporte ----------
export function capituloGame(el, cap, palabras, salir) {
  const p = load(), m = marcha(p, cap), suyas = cap.palabras.map(en => palabras.find(w => w.en === en)).filter(Boolean), vuelve = () => capituloGame(el, cap, palabras, salir);
  marco(el, cap, `${escena(cap)}<h2>${cap.es}</h2><p>${m.sello ? '' : 'Al acabar dirás: '}«Ya sé ${cap.puedo}».</p>
    <div class="vj-ops"><button id="vj-cuento">${icon('book')}<span><b>${m.cuento ? 'Escuchar otra vez el cuento' : 'Escuchar el cuento'}</b></span></button><button id="vj-habla" ${m.cuento ? '' : 'disabled'}>${icon('microphone')}<span><b>Hablar en el diálogo</b>${m.cuento ? '' : '<small>Antes, escucha el cuento</small>'}</span></button></div>
    <h3>Sus palabras</h3><p class="hint">Toca cada una para escucharla.</p><div class="nuevas">${suyas.map((w, i) => `<button data-w="${i}">${dib(w.art)}<span><b lang="en">${w.en}</b><small>${w.es}</small></span>${icon('speaker')}</button>`).join('')}</div>`, salir);
  el.querySelector('#vj-cuento').onclick = () => cuentoGame(el, cap, { fin: vuelve, salir: vuelve, sigue: 'Volver al capítulo' });
  el.querySelector('#vj-habla').onclick = () => hablaGame(el, cap, { fin: vuelve, salir: vuelve, conSello: m.listo });
  el.querySelectorAll('[data-w]').forEach(b => { b.onclick = () => { const w = suyas[+b.dataset.w]; decir([[w.en, 'en-GB'], w.es, [w.example, 'en-GB']]); }; });
  window.scrollTo({ top: 0 });
}

const oyeTexto = s => s.replace(/"/g, '');
// Un globo del diálogo: quién habla, la frase en inglés (se toca para oírla) y, debajo, en español
const globo = ({ quien, en, es }, i, conEs) => `<li class="globo ${quien === 'S' ? 'mio' : ''}"><span class="vj-cara">${cara(quien)}</span><div><small>${quien === 'S' ? 'Tú' : GENTE[quien][0]}</small><button data-di="${i}" lang="en">${en}</button><p class="es" ${conEs ? '' : 'hidden'}>${es}</p></div></li>`;
const activaGlobos = (el, cap) => el.querySelectorAll('[data-di]').forEach(b => { b.onclick = () => { speak(oyeTexto(cap.dialogo[+b.dataset.di].en), 'en-GB'); const e = b.nextElementSibling; e.hidden = false; }; });

// ---------- 1. El cuento: el diálogo globo a globo y dos preguntas ----------
// fin: qué viene después; sigue: el texto de ese botón
export function cuentoGame(el, cap, { fin, salir, sigue = 'Ahora, sus palabras' }) {
  const curso = cursoActual(), es = lectura(curso); let i = 0, k = 0;
  function linea() {
    const l = cap.dialogo[i], ultimo = i === cap.dialogo.length - 1;
    if (!i) marco(el, cap, `${escena(cap)}<p class="hint">Escucha el cuento. Toca una frase para ${es ? 'oírla otra vez' : 'oírla y verla en español'}.</p><ol class="globos"></ol><div class="vj-pie"><button id="vj-sig" class="play-big">Siguiente ▶</button></div>`, salir, `<span>${nombreCap(cap)}</span>`);
    el.querySelector('.globos').insertAdjacentHTML('beforeend', globo(l, i, es));
    activaGlobos(el, cap); if (i) el.querySelector('.vj-pie').scrollIntoView({ block: 'end', behavior: 'smooth' }); else window.scrollTo({ top: 0 });
    if (!isMuted()) decir([[oyeTexto(l.en), 'en-GB']]);
    const b = el.querySelector('#vj-sig'); if (ultimo) b.textContent = '¿Lo has entendido? ▶';
    b.onclick = () => { if (ultimo) return pregunta(); i++; linea(); };
  }
  function pregunta() {
    const q = cap.preguntas[k], en = !lectura(cap.curso), o = mezcla(q.options);
    marco(el, cap, `${escena(cap)}<h2 ${en ? 'lang="en"' : ''}>${q.prompt}</h2><div class="answers largas">${o.map(x => `<button class="answer" ${en ? 'lang="en"' : ''}>${x}</button>`).join('')}</div><div id="feedback" class="fb" role="status" aria-live="polite"></div>`, salir, `<span>${k + 1} de ${cap.preguntas.length}</span>`);
    window.scrollTo({ top: 0 });
    if (en ? !isMuted() : false) decir([[q.prompt, 'en-GB']]); else avisa([q.prompt], JUSTO);
    const fb = el.querySelector('#feedback'), donde = cap.dialogo.find(l => q.why.includes('«') && l.en.toLowerCase().includes(q.why.match(/«([^»]+)»/)[1].replace(/[.!?]$/, '').toLowerCase()));
    el.querySelectorAll('.answer').forEach((b, j) => { b.onclick = () => {
      if (o[j] !== q.correct) { // primer fallo: se vuelve a oír la frase donde está la respuesta
        b.disabled = true; b.classList.add('fuera'); sfx('casi');
        fb.className = 'fb pista'; fb.innerHTML = `${icon('bulb')} <span><b>Casi.</b> ${donde ? `Escucha otra vez: <em lang="en">${donde.en}</em>` : q.why}</span>`;
        if (donde && !isMuted()) decir([[oyeTexto(donde.en), 'en-GB']]); return;
      }
      el.querySelectorAll('.answer').forEach(x => { x.disabled = true; }); b.classList.add('ok'); sfx('good');
      fb.className = 'fb good'; fb.innerHTML = `<b>¡Eso es!</b> ${q.why}<button class="seguir">Continuar</button>`;
      const s = fb.querySelector('.seguir'); s.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' });
      s.onclick = () => { k++; k < cap.preguntas.length ? pregunta() : final(); };
    }; });
  }
  function final() {
    const p = load(), da = apuntaCuento(p, cap.id); p.played.story = (p.played.story || 0) + 1; marcarDia(p); anota(p, 'cuento'); save(p);
    marco(el, cap, `${escena(cap)}<h2>¡Has entendido un cuento en inglés!</h2>${da ? `<p class="final-premio"><span>${icon('star', 'art-icon', 'estrellas')} +${da}</span></p>` : ''}<button id="vj-fin" class="play-big">${sigue} ▶</button>`, salir);
    el.querySelector('#vj-fin').onclick = fin; window.scrollTo({ top: 0 }); sfx('win');
    avisa(['¡Has entendido un cuento en inglés!'], JUSTO);
  }
  linea();
}

// ---------- 3. Ahora hablas tú: el mismo diálogo, con las frases del niño por decir ----------
// conSello: al terminar se gana el sello (si no, es práctica)
export function hablaGame(el, cap, { fin, salir, conSello = true }) {
  const curso = cursoActual(), es = lectura(curso), mias = cap.dialogo.filter(l => l.quien === 'S');
  let i = 0;
  marco(el, cap, `<h2>Ahora hablas tú</h2><p class="hint">Elige lo que dirías y dilo en voz alta.</p><ol class="globos"></ol><div class="vj-turno" role="group" aria-label="Tu turno"></div>`, salir, `<span>${nombreCap(cap)}</span>`);
  window.scrollTo({ top: 0 });
  const lista = el.querySelector('.globos'), turno = el.querySelector('.vj-turno'), pon = l => { lista.insertAdjacentHTML('beforeend', globo(l, i, es)); activaGlobos(el, cap); };
  const baja = () => { if (i) turno.scrollIntoView({ block: 'end', behavior: 'smooth' }); };
  function sigue() {
    if (i >= cap.dialogo.length) return final();
    const l = cap.dialogo[i];
    if (l.quien !== 'S') {
      pon(l); turno.innerHTML = '<button class="play-big vj-va">Siguiente ▶</button>'; turno.firstChild.onclick = () => { i++; sigue(); };
      const otro = cap.dialogo[i + 1]; if (otro && otro.quien === 'S') { i++; if (!isMuted()) decir([[oyeTexto(l.en), 'en-GB']]); return elige(); } // si después habla él, su turno sale ya
      if (!isMuted()) decir([[oyeTexto(l.en), 'en-GB']]); return baja();
    }
    elige();
  }
  function elige() {
    const l = cap.dialogo[i], o = mezcla([l, ...mezcla(mias.filter(x => x !== l)).slice(0, es ? 1 : 2)]);
    turno.innerHTML = `<p class="vj-di">Tú dices: <b>${l.es}</b></p><div class="answers largas">${o.map(x => `<button class="answer" lang="en">${x.en}</button>`).join('')}</div>${modoMicro() === 'reconoce' ? `<div class="row"><button class="vj-voz">${icon('microphone')} Contestar hablando</button></div><p class="pr-msg" role="status" aria-live="polite"></p>` : ''}`;
    // Con el micrófono puede contestar sin tocar: vale si se le entiende su frase
    const v = turno.querySelector('.vj-voz'), msg = turno.querySelector('.pr-msg');
    let oyendo = false;
    if (v) v.onclick = async () => {
      if (oyendo) return paraMicro(); oyendo = true; const normal = v.innerHTML; msg.textContent = 'Un momento…'; v.classList.add('oyendo'); v.innerHTML = `${icon('microphone')} Ya está`;
      try {
        const { l: oido } = await escucha(t => { msg.textContent = t; }, () => msg.isConnected); if (!msg.isConnected) return;
        const r = compara(l.en, oido);
        if (r.parte >= VALE) { sfx('good'); pon(l); return dilo(l, r); }
        msg.textContent = oido.length ? 'No te he entendido bien. Prueba otra vez o elige una.' : 'No te he oído. Acércate un poco y prueba otra vez.';
      } catch { if (msg.isConnected) { msg.textContent = 'Ahora no puedo escucharte. Elige una respuesta.'; if (modoMicro() !== 'reconoce') v.remove(); } }
      finally { oyendo = false; v.classList.remove('oyendo'); v.innerHTML = normal; }
    };
    turno.querySelectorAll('.answer').forEach((b, j) => { b.onclick = () => {
      if (o[j] !== l) { b.disabled = true; b.classList.add('fuera'); sfx('casi'); if (!isMuted()) decir([[oyeTexto(o[j].en), 'en-GB']]); return; } // oye lo que ha elegido y prueba otra
      sfx('good'); pon(l); dilo(l);
    }; });
    baja();
  }
  // r: lo que ya ha dicho, si ha contestado hablando
  function dilo(l, r = null) {
    turno.innerHTML = `<p class="vj-di"><b>¡Eso es!</b>${r ? '' : ' Ahora dilo en voz alta.'}</p><div class="vj-pr"></div><div class="row"><button id="vj-ya" class="seguir">${r ? 'Seguir' : `Lo he dicho ${icon('check')}`}</button></div>`;
    turno.querySelector('#vj-ya').onclick = () => { i++; sigue(); };
    pronuncia(turno.querySelector('.vj-pr'), l.en, { inicial: r, al: () => { turno.querySelector('#vj-ya').textContent = 'Seguir'; } });
    if (!r && !isMuted()) decir([[oyeTexto(l.en), 'en-GB']]);
    baja();
  }
  function final() {
    const p = load(), antes = !!(estadoViaje(p)[cap.id] || {}).s, da = conSello ? ponSello(p, cap.id) : 0; marcarDia(p); anota(p, 'hablar'); save(p);
    const nuevo = conSello && !antes, falta = !nuevo && !antes, t = nuevo ? '¡Sello nuevo!' : '¡Muy bien hablado!';
    marco(el, cap, `<h2>${t}</h2><div class="sello-xl${nuevo || antes ? ' ganado' : ''}">${dib(cap.dibujos[0])}</div><p class="resumen">${falta ? 'Para ganar el sello, practica todas sus palabras en la misión.' : `Ya sé ${cap.puedo}, en inglés.`}</p>${da ? `<p class="final-premio"><span>${icon('star', 'art-icon', 'estrellas')} +${da}</span></p>` : ''}<button id="vj-fin" class="play-big">Continuar ▶</button>`, fin);
    el.querySelector('#vj-fin').onclick = fin; window.scrollTo({ top: 0 }); sfx('win');
    avisa([t, !falta && `Ya sé ${cap.puedo}, en inglés.`], JUSTO);
  }
  sigue();
}

// ---------- Familia: su inglés, lo primero ----------
export function inglesFamiliaHtml(p, nombre, curso) {
  const cap = capituloActual(p, curso), l = sellos(p), m = cap && marcha(p, cap), suyas = capitulosDe(curso).flatMap(c => c.palabras), bien = suyas.filter(w => p.mastery[w] && p.mastery[w].ok > 0).length, ultimo = l[l.length - 1], para = m && m.cuento ? cap : ultimo;
  return `<section class="semana-fam ing-fam" aria-labelledby="ing-t"><h3 id="ing-t">${icon('ingles')} El inglés de ${nombre}</h3><p class="hint">Es el área principal: cada día empieza por aquí.</p>
    <div class="fam-grid"><div><b>${sellos(p, curso).length}/${capitulosDe(curso).length}</b><small>capítulos de ${curso}.º</small></div><div><b>${bien}/${suyas.length}</b><small>palabras de ${curso}.º acertadas</small></div></div>
    ${cap ? `<p>Va por el capítulo <b lang="en">${cap.en}</b> (${cap.es}${cap.curso > +curso ? `, de ${cap.curso}.º` : ''}). Al acabarlo dirá: «Ya sé ${cap.puedo}».</p>` : '<p>Ha terminado todos los capítulos de su viaje.</p>'}
    ${l.length ? `<p><b>Lo que ya puede decir de su inglés:</b></p><ul>${l.slice(-3).reverse().map(c => `<li>«Ya sé ${c.puedo}»</li>`).join('')}</ul>${l.length > 3 ? `<p class="hint">Y ${l.length - 3} más.</p>` : ''}` : ''}
    <p class="hint">${para ? `En casa: haced juntos el diálogo de «${para.es}». Está en Aprender, Inglés. Tú lees a ${GENTE[para.dialogo.find(x => x.quien !== 'S').quien][0]} y ${nombre} contesta.` : `En casa: escuchad juntos el primer cuento. Está en Aprender, Inglés.`}</p></section>`;
}
export { CAPITULOS };
