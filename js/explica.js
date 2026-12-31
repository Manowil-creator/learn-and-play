// Explicar antes de preguntar (v4.13): un cuento con viñetas o, si el tema no tiene, la idea contada por el héroe y un ejemplo paso a paso.
// Se usa dentro de la lección (la primera vez que sale un tema) y en una ventana aparte, para volver a verlo cuando se quiera.
import { load, save } from './progress.js';
import { icon } from './art.js';
import { decir, calla, paraVoz } from './speech.js';
import { avisa, nivelVoz, JUSTO } from './voz.js';
import { isMuted } from './audio.js';
import { pide, reacciona } from './final.js';
import { materialDe } from './material.js';
import { figura } from './temario/figuras.js';
import { shuffle, may } from './temario/util.js';
import { guia, nombreGuia } from './guias/index.js';
import { cuento, cuentoVisto, anotaCuento, enLimpio } from './cuentos/index.js';
import { learnState } from './subjects.js';
import { botonAplaza } from './aplaza-panel.js';

const marca = s => s.replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
// Las pantallas de una explicación. conCuento: empieza por el cuento, si lo hay; conEjemplo: acaba con el ejemplo paso a paso (sin cuento, siempre)
export function pantallas(m, id, { conCuento = true, conEjemplo = false } = {}) {
  const c = conCuento && cuento(m, id), g = guia(m, id);
  return [...(c ? c.v.map(v => ({ tipo: 'v', v })) : []), { tipo: 'idea' }, ...(!c || conEjemplo ? g.ej.pasos.map((_, i) => ({ tipo: 'ej', n: i + 1 })) : [])];
}
// Lo que se dice en cada pantalla. Con todo, el ejemplo se lee desde el principio; sin él, solo el paso nuevo
export function vozDe(m, id, x, todo = false) {
  const g = guia(m, id);
  if (x.tipo === 'v') return [paraVoz(x.v.t), x.v.en && [enLimpio(x.v.en), 'en-GB'], x.v.haz && paraVoz(x.v.haz.p)].filter(Boolean);
  if (x.tipo === 'idea') return [paraVoz(g.idea)];
  const pasos = g.ej.pasos.slice(todo ? 0 : x.n - 1, x.n).map(paraVoz), fin = x.n === g.ej.pasos.length;
  return [...(x.n === 1 || todo ? ['Ejemplo.', !g.ej.es && paraVoz(g.ej.p)] : []), ...pasos, ...(fin ? g.ej.es ? [[g.ej.r, 'en-GB'], paraVoz(g.ej.es)] : [paraVoz(g.ej.r)] : [])].filter(Boolean);
}
const ejHtml = (m, id, g, n) => {
  const { ej } = g, dib = ej.fig ? figura(ej.fig) : materialDe(m, { prompt: ej.p, options: [ej.r], correct: ej.r }, id).html, fin = n === ej.pasos.length;
  return `<div class="ejemplo ex-ej"><small>Ejemplo, paso a paso</small><h3>${ej.p}</h3><div class="ex-lados">${dib ? `<div class="ex-fig">${dib}</div>` : ''}<div><ol class="pasos">${ej.pasos.slice(0, n).map((x, i) => `<li${i === n - 1 ? ' class="ahora"' : ''}>${x}</li>`).join('')}</ol>${fin ? `<p class="sol">${icon('check')} <b>${ej.r}</b>${ej.es ? ` <span>${ej.es}</span>` : ''}</p>` : ''}</div></div></div>`;
};

// Pinta la explicación en caja. desde: por qué pantalla va; alPaso(i): al llegar a cada una; aplaza: si dice que aún no lo ha dado; fin: al acabar; b: el texto del último botón
export function explica(caja, m, id, { conCuento = true, conEjemplo = false, desde = 0, alPaso = () => {}, fin, b = 'Ahora tú', aplaza = null } = {}) {
  const g = guia(m, id), l = pantallas(m, id, { conCuento, conEjemplo }), c = conCuento && cuento(m, id), hechas = new Set(), ultima = l.length - 1;
  const historia = l.filter(x => x.tipo === 'v').length;
  let i = Math.max(0, Math.min(ultima, Number.isInteger(desde) ? desde : 0));
  const visto = () => { const p = load(), S = learnState(p); if (cuentoVisto(S, m, id)) return; anotaCuento(S, m, id); p.learn = S; save(p); };
  const va = n => { calla(); i = n; pinta(); };
  function pinta() {
    const x = l[i], v = x.v, h = v && v.haz, falta = h && !hechas.has(i), opts = h ? shuffle([h.ok, ...h.no]) : [];
    if (c && i >= historia) visto();
    alPaso(i);
    const titulo = x.tipo === 'v' ? `${icon('book')} <b>${c.n}</b>` : `${icon('bulb')} ${c && x.tipo === 'idea' ? 'El truco: ' : ''}<b>${c && x.tipo === 'idea' ? nombreGuia(m, id) : may(nombreGuia(m, id))}</b>`;
    const cuerpo = x.tipo === 'v' ? `<div class="ex-vin"><div class="ex-dib">${(h && !falta && h.e2 || v.e)()}</div><div class="ex-txt"><p>${v.t}</p>${v.en ? `<p class="ex-en" lang="en">${marca(v.en)}</p>` : ''}${h ? `<p class="ex-preg"><b>${h.p}</b></p><div class="ex-ops">${falta ? opts.map((o, k) => `<button class="answer" data-o="${k}">${o}</button>`).join('') : `<button class="answer ok" disabled>${h.ok}</button>`}</div><p class="fb${falta ? '' : ' good'}" role="status" aria-live="polite">${falta ? '' : h.si}</p>` : ''}</div></div>`
      : x.tipo === 'idea' ? `<div class="ex-idea">${pide(`<p>${g.idea.replace(/ -(?=[a-z])/g, ' \u2011')}</p>`)}</div>` : ejHtml(m, id, g, x.n);
    caja.innerHTML = `<div class="explica"><div class="ex-cab"><p class="nuevo">${titulo}</p>${x.tipo === 'v' ? '<button class="ghost ex-salta">Saltar</button>' : ''}</div>
      <div class="ex-puntos" role="img" aria-label="Paso ${i + 1} de ${l.length}">${l.map((_, k) => `<i${k <= i ? ' class="si"' : ''}></i>`).join('')}</div>${cuerpo}
      <div class="ex-pie"><button class="ghost ex-atras" aria-label="Atrás"${i ? '' : ' disabled'}>◀</button><button class="say ex-oir" aria-label="Escuchar">${icon('speaker')}</button><button class="play-big ex-sig"${falta ? ' disabled' : ''}>${i === ultima ? b : v && v.b || 'Siguiente'}</button></div>${aplaza ? botonAplaza : ''}</div>`;
    const $ = s => caja.querySelector(s), sig = $('.ex-sig');
    sig.onclick = () => { if (i === ultima) { calla(); fin(); } else va(i + 1); };
    if (aplaza) $('#aplaza').onclick = aplaza;
    $('.ex-atras').onclick = () => va(i - 1);
    $('.ex-oir').onclick = () => decir([...vozDe(m, id, x, true), h && hechas.has(i) && paraVoz(h.si)].filter(Boolean));
    if ($('.ex-salta')) $('.ex-salta').onclick = () => va(historia); // siempre se pasa por el truco
    caja.querySelectorAll('[data-o]').forEach(bt => { bt.onclick = () => {
      const fb = $('.fb');
      if (opts[+bt.dataset.o] !== h.ok) { bt.disabled = true; bt.classList.add('fuera'); fb.className = 'fb pista'; fb.innerHTML = `${icon('bulb')} <span>${h.pista}</span>`; reacciona(caja, 'casi'); avisa([paraVoz(h.pista)], JUSTO); fb.scrollIntoView({ block: 'nearest' }); return; }
      hechas.add(i); reacciona(caja, 'bien'); calla(); avisa([paraVoz(h.si)], JUSTO);
      caja.querySelectorAll('[data-o]').forEach(o => { o.disabled = true; if (o === bt) o.classList.add('ok'); else o.remove(); });
      if (h.e2) $('.ex-dib').innerHTML = h.e2();
      fb.className = 'fb good'; fb.textContent = h.si; sig.disabled = false; sig.focus({ preventScroll: true }); $('.ex-pie').scrollIntoView({ block: 'nearest' });
    }; });
    const capa = caja.closest('.ex-capa'); (capa || window).scrollTo({ top: 0 });
    if (x.tipo === 'ej' && x.n > 1) ($('.sol') || $('.ahora')).scrollIntoView({ block: 'nearest' });
    if (!falta) sig.focus({ preventScroll: true });
    // Con «Lo justo» se cuenta entero. Con menos voz, solo suena lo que está en inglés, que es lo que hay que escuchar
    if (nivelVoz() >= JUSTO) avisa(vozDe(m, id, x), JUSTO); else if (v && v.en && !isMuted()) decir([[enLimpio(v.en), 'en-GB']]);
  }
  pinta();
}

// Volver a verla: encima de lo que haya, sin tocarlo. soloCuento: sin el ejemplo del final
export function abreExplica(m, id, { soloCuento = false } = {}) {
  const antes = document.activeElement, capa = document.createElement('div');
  capa.className = 'ex-capa'; capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-modal', 'true'); capa.setAttribute('aria-label', nombreGuia(m, id));
  capa.innerHTML = '<section class="ex-hoja"><button class="ghost ex-cierra" aria-label="Cerrar">✕</button><div class="ex-caja"></div></section>';
  const cierra = () => { calla(); capa.remove(); document.removeEventListener('keydown', tecla, true); if (antes && antes.isConnected) antes.focus({ preventScroll: true }); };
  const tecla = e => {
    if (e.key === 'Escape') { e.preventDefault(); return cierra(); }
    if (e.key !== 'Tab') return;
    const f = [...capa.querySelectorAll('button:not([disabled])')], a = document.activeElement; // el foco no sale de la ventana
    if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (a === f[f.length - 1] || !capa.contains(a))) { e.preventDefault(); f[0].focus(); }
  };
  document.body.append(capa); document.addEventListener('keydown', tecla, true);
  capa.querySelector('.ex-cierra').onclick = cierra;
  explica(capa.querySelector('.ex-caja'), m, id, { conEjemplo: !soloCuento, fin: cierra, b: 'Listo' });
}
