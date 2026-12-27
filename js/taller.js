// Taller «Escribir y hablar» (Lengua e Inglés). Voluntario: da estrellas y cuenta como día de práctica, pero no hace falta para subir de nivel ni para el plan.
// Lo que se escribe se queda en el dispositivo. El micrófono solo aparece si un adulto lo ha activado en Familia, y nunca es obligatorio.
import { modoMicro, escucha, graba, suena, paraMicro } from './microfono.js';
import { load, save, localDay, marcarDia, anota } from './progress.js';
import { TALLER } from './temario/taller.js';
import { icon } from './art.js';
import { decir, speak, hayVoz } from './speech.js';
import { ponVoz, avisa } from './voz.js';

const MAX = 600, PREMIO = 2;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NOMBRE = { lengua: 'Lengua', ingles: 'Inglés' }, idiomaDe = m => m === 'ingles' ? 'en-GB' : 'es-ES';
const base = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g, '').normalize('NFC').replace(/[’`]/g, "'");
const palabras = s => base(s).match(/[\p{L}\p{N}']+/gu) || [];

// Todas las tareas de un curso, con su nombre para guardarlas: «l3e1» es la segunda de escribir de Lengua de 3.º
export const tareas = (materia, curso) => { const c = TALLER[materia][+curso - 1]; return [...c.escribir.map((x, i) => ({ ...x, id: `${materia[0]}${curso}e${i}` })), ...c.hablar.map((x, i) => ({ ...x, id: `${materia[0]}${curso}h${i}` }))]; };
const ID = /^[li][1-6][eh]\d$/, DIA = /^\d{4}-\d{2}-\d{2}$/, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
// Lo guardado: el último texto de cada tarea y el último día que se hizo (se valida: puede venir de un archivo importado)
export function estadoTaller(p) {
  const o = obj(p.taller), r = { textos: {}, hechos: {} };
  for (const [k, v] of Object.entries(obj(o.textos))) if (ID.test(k) && typeof v === 'string') r.textos[k] = v.slice(0, MAX);
  for (const [k, v] of Object.entries(obj(o.hechos))) if (ID.test(k) && typeof v === 'string' && DIA.test(v)) r.hechos[k] = v;
  return r;
}

const esta = (texto, w) => /^[^\p{L}]+$/u.test(w) ? texto.includes(w) : ` ${palabras(texto).join(' ')} `.includes(` ${palabras(w).join(' ')} `);
// Qué cumple un texto. No mira la ortografía: solo lo que se puede comprobar sin equivocarse
export function revisa(t, texto) {
  const s = texto.trim(), n = palabras(s).length, letra = (s.match(/\p{L}/u) || [''])[0];
  return [
    { ok: letra !== '' && letra === letra.toUpperCase(), t: 'Empieza con mayúscula' },
    { ok: /[.!?…)]["»]?$/.test(s), t: 'Acaba con punto, o con ! o ?' },
    { ok: n >= t.min, t: `Tiene ${t.min} palabras o más (llevas ${n})` },
    ...t.usa.map(u => { const l = u.split('/'); return { ok: l.some(w => esta(s, w)), t: `Usa ${l.map(w => `«${w}»`).join(' o ')}` }; }),
  ];
}
// Compara un dictado palabra a palabra: cada una de las del modelo, con ok si está igual en su sitio (se alinean las dos frases)
export function corrige(frase, texto) {
  const a = frase.trim().split(/\s+/), b = texto.trim().normalize('NFC').replace(/[’`]/g, "'").split(/\s+/).filter(Boolean), T = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const l = []; let i = 0, j = 0;
  while (i < a.length) { if (j < b.length && a[i] === b[j]) { l.push({ w: a[i], ok: true }); i++; j++; } else if (j < b.length && T[i][j + 1] >= T[i + 1][j]) j++; else l.push({ w: a[i++], ok: false }); }
  return { palabras: l, sobran: Math.max(0, b.length - a.length), bien: l.every(x => x.ok) && a.length === b.length };
}
// Cuánto se parece lo que ha oído el micrófono a lo que había que leer, de 0 a 1
export const parecido = (frase, oido) => { const a = palabras(frase), b = new Set(palabras(oido)); return a.filter(w => b.has(w)).length / a.length; };

// Apunta una tarea terminada. Da estrellas una vez al día por tarea. Devuelve las que ha dado
export function apuntaTaller(id, texto) {
  const p = load(), e = estadoTaller(p), hoy = localDay(), da = e.hechos[id] === hoy ? 0 : PREMIO;
  if (texto !== undefined) e.textos[id] = texto.slice(0, MAX);
  e.hechos[id] = hoy; p.taller = e; p.stars += da; p.played.taller = (p.played.taller || 0) + (da ? 1 : 0);
  marcarDia(p); anota(p, 'taller'); save(p);
  return da;
}
export const guardaTexto = (id, texto) => { const p = load(), e = estadoTaller(p); e.textos[id] = texto.slice(0, MAX); p.taller = e; save(p); };

export function tallerGame(el, back, materia, curso) {
  const lista = tareas(materia, curso), idioma = idiomaDe(materia), en = materia === 'ingles' ? ' lang="en"' : '';
  const marco = (h, volver) => { el.innerHTML = `<section class="game-screen taller"><div class="mat-cab"><button id="tl-x" class="ghost">◀ Volver</button><h2>${icon('pencil')} ${NOMBRE[materia]}</h2></div>${h}</section>`; el.querySelector('#tl-x').onclick = () => { decir([]); volver(); }; window.scrollTo({ top: 0 }); };
  function menu() {
    const e = estadoTaller(load());
    const fila = t => `<button class="paso-b ${e.hechos[t.id] ? 'hecho' : ''}" data-t="${t.id}"><i>${e.hechos[t.id] ? icon('check', 'art-icon', 'Hecho') : icon(t.tipo === 'texto' ? 'pencil' : t.tipo === 'dictado' ? 'speaker' : 'microphone')}</i><span><b${t.tipo === 'dictado' ? '' : en}>${t.titulo}</b><small>${t.tipo === 'dictado' ? 'Escucha y escribe' : t.tipo === 'texto' ? t.pide : t.tipo === 'lee' ? 'Lee en voz alta' : 'Cuéntalo en voz alta'}</small></span></button>`;
    marco(`<p class="hint">Elige lo que quieras. No hace falta para subir de nivel. Cada tarea da ${PREMIO} ${icon('star')} al día.</p>
      <h3>Escribir</h3><div class="tareas">${lista.filter(t => t.id[2] === 'e').map(fila).join('')}</div><h3>Hablar</h3><div class="tareas">${lista.filter(t => t.id[2] === 'h').map(fila).join('')}</div>`, back);
    el.querySelectorAll('[data-t]').forEach(b => { b.onclick = () => { const t = lista.find(x => x.id === b.dataset.t); ({ dictado, texto: escribe }[t.tipo] || habla)(t); }; });
    ponVoz(el.querySelector('.taller'));
  }
  const hecho = (t, texto) => { const da = apuntaTaller(t.id, texto); return `<p class="resumen">${icon('star')} ${da ? `+${da} estrellas` : 'Hoy ya tenías las estrellas de esta tarea'}</p><button id="tl-otra">Elegir otra</button>`; };
  const alMenu = () => { const b = el.querySelector('#tl-otra'); if (b) { b.onclick = () => { decir([]); menu(); }; b.focus({ preventScroll: true }); } };

  function dictado(t) {
    const voz = hayVoz(); let vista = !voz;
    marco(`<h3>Dictado</h3><p>${voz ? 'Escucha la frase las veces que quieras y escríbela.' : 'Este navegador no tiene voz: pide a alguien que te lea la frase.'}</p><div class="row">${voz ? `<button id="tl-oye">${icon('speaker')} Escuchar</button><button id="tl-lento">${icon('speaker')} Palabra a palabra</button>` : ''}</div>
      ${voz ? '' : `<details><summary>Ver la frase (para quien dicta)</summary><p${en}>${esc(t.frase)}</p></details>`}
      <textarea id="tl-txt" rows="2" maxlength="200" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"${en} aria-label="Escribe el dictado"></textarea><button id="tl-ok">Comprobar</button><div id="tl-fb" class="fb" role="status" aria-live="polite"></div>`, menu);
    const $ = s => el.querySelector(s), fb = $('#tl-fb'); let intentos = 0;
    if (voz) { $('#tl-oye').onclick = () => speak(t.frase, idioma); $('#tl-lento').onclick = () => decir(t.frase.split(' ').map(w => [w, idioma])); }
    $('#tl-ok').onclick = () => {
      const v = $('#tl-txt').value; if (!v.trim()) return;
      const r = corrige(t.frase, v); intentos++; vista = vista || intentos > 1;
      fb.className = 'fb ' + (r.bien ? 'good' : 'pista');
      if (r.bien) { $('#tl-ok').remove(); $('#tl-txt').readOnly = true; fb.innerHTML = `<b>¡Perfecto!</b> <span${en}>${esc(t.frase)}</span>${hecho(t)}`; alMenu(); }
      else {
        const mal = r.palabras.filter(x => !x.ok).length;
        fb.innerHTML = `<div><p><b>Casi.</b> ${mal ? `Mira ${mal === 1 ? 'esta palabra' : 'estas palabras'}, y también las mayúsculas, las tildes y el punto.` : 'Te sobra alguna palabra.'}</p><p class="correccion"${en}>${r.palabras.map(x => x.ok ? `<span>${esc(x.w)}</span>` : `<mark>${vista ? esc(x.w) : '·'.repeat(Math.max(2, x.w.length))}</mark>`).join(' ')}</p>${vista ? '<p>Corrígela y vuelve a comprobar.</p>' : ''}</div>`;
      }
      fb.scrollIntoView({ block: 'nearest' });
    };
  }

  function escribe(t) {
    const antes = estadoTaller(load()).textos[t.id] || '';
    marco(`<h3${en}>${t.titulo}</h3><p>${t.pide}</p>${t.ayuda.length ? `<p class="hint">Puedes empezar así:</p><div class="principios">${t.ayuda.map(a => `<button class="pieza" data-a="${esc(a)}"${en}>${esc(a)}…</button>`).join('')}</div>` : ''}
      <textarea id="tl-txt" rows="7" maxlength="${MAX}"${en} aria-label="Tu texto" placeholder="${materia === 'ingles' ? 'Write here' : 'Escribe aquí'}">${esc(antes)}</textarea><ul class="lista-ok" id="tl-lista"></ul><button id="tl-ok">He terminado</button><div id="tl-fb" class="fb" role="status" aria-live="polite"></div>`, () => { guardaTexto(t.id, el.querySelector('#tl-txt').value); menu(); });
    const $ = s => el.querySelector(s), txt = $('#tl-txt'), fb = $('#tl-fb'), pinta = () => { $('#tl-lista').innerHTML = revisa(t, txt.value).map(x => `<li class="${x.ok ? 'si' : ''}">${x.ok ? icon('check') : '<i></i>'} ${x.t}</li>`).join(''); };
    let reloj = 0;
    txt.oninput = () => { pinta(); clearTimeout(reloj); reloj = setTimeout(() => { if (txt.isConnected) guardaTexto(t.id, txt.value); }, 800); };
    el.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => { txt.value = (txt.value.trim() ? txt.value.trimEnd() + ' ' : '') + b.dataset.a + ' '; txt.focus(); txt.oninput(); }; });
    pinta();
    $('#tl-ok').onclick = () => {
      clearTimeout(reloj);
      const faltan = revisa(t, txt.value).filter(x => !x.ok);
      if (faltan.length) { guardaTexto(t.id, txt.value); fb.className = 'fb pista'; fb.innerHTML = `${icon('bulb')} <span><b>Vas bien.</b> Te falta: ${faltan.map(x => x.t[0].toLowerCase() + x.t.slice(1)).join('; ')}.</span>`; }
      else {
        fb.className = 'fb good';
        fb.innerHTML = `<b>¡Texto terminado!</b><p>Léelo ahora en voz alta: ¿se entiende todo?, ¿falta alguna tilde o mayúscula? La app no corrige la ortografía. Enséñaselo a alguien de casa.</p><details><summary>Ver un ejemplo</summary><p${en}>${esc(t.modelo)}</p></details>${hecho(t, txt.value)}`;
        alMenu();
      }
      fb.scrollIntoView({ block: 'nearest' });
    };
  }

  function habla(t) {
    const lee = t.tipo === 'lee', modo = lee ? modoMicro() : '', micro = !!modo, modelo = lee ? t.frase : t.modelo;
    marco(`<h3${en}>${t.titulo}</h3>${lee ? `<p>Léelo en voz alta, despacio y claro.</p><p class="lee"${en}>${esc(t.frase)}</p>` : `<p>Cuéntalo en voz alta. Si hay alguien contigo, mejor.</p><ol class="puntos">${t.puntos.map(x => `<li>${esc(x)}.</li>`).join('')}</ol><details><summary>Ver un ejemplo</summary><p${en}>${esc(modelo)}</p></details>`}
      <div class="row"><button id="tl-oye">${icon('speaker')} Escuchar${lee ? '' : ' el ejemplo'}</button>${micro ? `<button id="tl-mic">${icon('microphone')} Probar con el micrófono</button>` : ''}<button id="tl-ok">${icon('check')} Ya lo he dicho</button></div><div id="tl-fb" class="fb" role="status" aria-live="polite"></div>`, menu);
    const $ = s => el.querySelector(s), fb = $('#tl-fb');
    $('#tl-oye').onclick = () => speak(modelo, idioma);
    // En inglés se entiende lo que dice; en español se graba para que se oiga
    let ocupado = false;
    if (micro) $('#tl-mic').onclick = async () => {
      if (ocupado) return paraMicro(); ocupado = true; const di = h => { if (fb.isConnected) { fb.className = 'fb pista'; fb.innerHTML = h; } }; di('Un momento…');
      try {
        if (modo === 'reconoce' && idioma === 'en-GB') { const { l } = await escucha(di, () => fb.isConnected); di(!l.length ? 'No te he oído. Acércate un poco y prueba otra vez.' : parecido(t.frase, l[0]) >= .7 ? '<b>¡Se ha entendido muy bien!</b>' : 'He entendido una parte. Prueba más despacio o toca «Ya lo he dicho».'); }
        else { const a = await graba(() => di('Grabando… Lee la frase. Toca otra vez el micrófono al acabar.'), () => fb.isConnected); if (!a) di('No te he oído. Acércate un poco y prueba otra vez.'); else { di('<b>Grabado.</b> Escúchate: ¿se entiende bien? <button id="tl-mia" class="ghost">Oírme</button>'); const b = $('#tl-mia'); if (b) b.onclick = () => suena(a); } }
      } catch { di('Ahora no he podido oírte. No pasa nada: toca «Ya lo he dicho».'); } finally { ocupado = false; }
    };
    $('#tl-ok').onclick = () => { $('#tl-ok').remove(); fb.className = 'fb good'; fb.innerHTML = `<b>¡Bien hecho!</b> Hablar en voz alta también se practica.${hecho(t)}`; alMenu(); fb.scrollIntoView({ block: 'nearest' }); };
  }
  menu();
  avisa(['Escribir y hablar. Elige lo que quieras.']);
}
