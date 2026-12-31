// Preguntas entre partidas (inglés, mates o lengua). Con el plan de hoy hecho no sale ninguna en todo el día.
// Si no, dos preguntas cada cinco partidas, con la invitación a acabar el plan. Nunca bloquea: lo fallado se explica y se repite.
import { cobra } from './practica.js';
import { load, save, anota, recordAnswer, sumarCreditos, cursoActual, localDay, planHoy, textoPlan, sumaAciertos } from './progress.js';
import { learnState, startLevel, anotaRepaso, anotaVistas, preguntaNueva, preguntaVista, porEnsenar, subeNivel, clave, huella, entrada, enunciado, paraDecir, sinPunto } from './subjects.js';
import { anotaRespuesta } from './dominio.js';
import { sinDar } from './aplaza.js';
import { pistaDe, conMarca, sobra, guiasDeNivel } from './guias/index.js';
import { figura } from './temario/figuras.js';
import { cursoPalabra } from './temario/ingles.js';
import { icon, wordArt } from './art.js';
import { speak, paraVoz } from './speech.js';
import { conVoz, avisa, nivelVoz, JUSTO, TODO } from './voz.js';
import { sfx, isMuted } from './audio.js';

export const PREGUNTAS = 2, CADA = 5; // preguntas de cada vez, y cada cuántas partidas
export const MATERIAS = {
  ingles: { nombre: 'Inglés', icono: 'ingles' },
  maths: { nombre: 'Matemáticas', icono: 'mates' },
  lengua: { nombre: 'Lengua', icono: 'lengua' },
};
const FACILES = ['animals', 'food', 'family', 'school', 'colors', 'body', 'house', 'farm'];
const TEMAS = [...FACILES, 'weather', 'transport', 'actions', 'city', 'clothes', 'feelings', 'jobs', 'nature', 'sea', 'space', 'sports', 'time', 'music'];

const AMBIGUAS = new Set(['big', 'small']); // su dibujo (elefante, hormiga) no se distingue del animal

const pick = a => a[Math.floor(Math.random() * a.length)];
export function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

// Estado guardado en el progreso del perfil (se valida: puede venir de un archivo importado)
export function estado(p) {
  const e = p.entre && typeof p.entre === 'object' ? p.entre : {};
  const cola = Array.isArray(e.cola) ? e.cola.filter(m => Object.hasOwn(MATERIAS, m)).slice(0, 3) : [];
  const n = e.dia === localDay() && Number.isFinite(e.n) && e.n > 0 ? Math.floor(e.n) : 0; // partidas de hoy desde las últimas preguntas
  return { n, dia: localDay(), cola, ultima: typeof e.ultima === 'string' ? e.ultima : '' };
}
export const hayEjercicio = () => { const p = load(); return estado(p).n >= CADA && !planHoy(p).hecho; };
export function dejarEjercicio() { const p = load(), e = estado(p); p.entre = { ...e, n: e.n + 1 }; save(p); } // una partida más

// Materia al azar, pero salen las tres antes de repetir y nunca dos veces seguidas la misma
export function siguienteMateria(e) {
  if (e.cola.length) return e;
  let cola = shuffle(Object.keys(MATERIAS));
  if (cola[0] === e.ultima) cola = [...cola.slice(1), cola[0]];
  return { ...e, cola };
}

export function preguntaIngles(words, curso, evitar = []) {
  const suyas = words.filter(w => cursoPalabra(w.en) <= curso), libres = (suyas.length >= PREGUNTAS ? suyas : words).filter(w => !evitar.includes(w.en));
  const w = pick(libres.length ? libres : words), otras = shuffle(words.filter(x => x.en !== w.en && x.es !== w.es)).slice(0, 3);
  const base = { word: w, decir: w.en, idioma: 'en-GB', why: `<b>${w.en}</b> significa <b>${w.es}</b>.` };
  const dibujo = x => `<span class="answer-emoji">${wordArt(x)}</span>`;
  const enHuecos = w.example && w.example.replace(new RegExp(`\\b${w.en}\\b`, 'i'), '_____');
  const tipos = [
    () => ({ ...base, prompt: `¿Qué dibujo es «${w.en}»?`, correct: w.es, options: [w, ...otras].map(x => ({ v: x.es, html: dibujo(x), label: x.es })), escuchar: true }),
    () => ({ ...base, prompt: `${wordArt(w)} ¿Cómo se dice «${w.es}» en inglés?`, correct: w.en, options: [w, ...otras].map(x => ({ v: x.en, html: x.en })) }),
  ];
  if (curso >= 3) tipos.push(() => ({ ...base, prompt: `¿Qué significa «${w.en}»?`, correct: w.es, options: [w, ...otras].map(x => ({ v: x.es, html: x.es })), escuchar: true }));
  if (curso >= 4 && enHuecos && enHuecos !== w.example) tipos.push(() => ({ ...base, prompt: `Completa: ${enHuecos}`, hint: `${wordArt(w)} ${w.es}`, correct: w.en, options: [w, ...otras].map(x => ({ v: x.en, html: x.en })) }));
  return pick(tipos)();
}

// En inglés se mezclan palabras y frases: en los cursos altos, más frases
// Las preguntas del temario son de lo que ya se ha explicado en las lecciones; si de este nivel aún no hay nada, de cualquiera
function preguntasDe(materia, curso, nivel, words, vistas, guias, no) {
  const out = [], sabe = porEnsenar({ guias: { [materia]: guias } }, materia, nivel).length < guiasDeNivel(materia, nivel).length;
  for (let i = 0; out.length < PREGUNTAS && i < 60; i++) {
    let q;
    if (materia === 'ingles' && out.length !== 1 && !(curso >= 4 && out.length === 2)) q = preguntaIngles(words, curso, out.filter(x => x.word).map(x => x.word.en));
    else {
      const ya = [...vistas, ...out.filter(x => !x.word).map(x => x.huella)], antes = out.length ? out[out.length - 1].tema : '', g = sabe ? preguntaVista(materia, nivel, guias, ya, antes, false, no) : preguntaNueva(materia, nivel, ya, antes, false, no);
      q = { ...g, correct: String(g.correct), options: g.options.map(o => ({ v: String(o), html: String(o) })), decir: paraDecir(g), idioma: g.idioma || 'es-ES', huella: huella(g) };
    }
    if (!out.some(x => x.prompt === q.prompt)) out.push(q);
  }
  return out;
}

async function palabras(curso) {
  const res = await fetch(`data/${pick(curso <= 2 ? FACILES : TEMAS)}.json`);
  return (await res.json()).words.filter(w => !AMBIGUAS.has(w.en));
}

// Guarda el premio (igual que en las lecciones: 1 acierto a la primera = 1 estrella y 2 créditos; de tiempo, lo que ha tardado)
// respuestas: { q, ala } de las preguntas del temario, para el dominio de cada tema (ala: a la primera y sin pista)
export function guardarEjercicio(materia, nivel, aciertos, fallos, falladas = [], vistas = [], respuestas = []) {
  const p = load(), e = siguienteMateria(estado(p));
  p.stars += aciertos; sumaAciertos(p, aciertos);
  p.playMinutes = (p.playMinutes || 0) + Math.min(aciertos, cobra());
  p.played[materia] = (p.played[materia] || 0) + 1;
  anota(p, 'entre');
  p.entre = { ...e, n: 0, cola: e.cola.filter(m => m !== materia), ultima: materia };
  const L = learnState(p);
  // Lo acertado cuenta para aprender su tema. Si con eso se completa el nivel se sube, pero sin salir del propio curso; bajar, solo en las lecciones
  L.lvl[materia] = Math.max(1, Math.min(12, nivel));
  respuestas.forEach(({ q, ala }) => anotaRespuesta(L.dom, materia, q, ala, huella(q)));
  subeNivel(L, materia, cursoActual(), +cursoActual() * 2);
  anotaVistas(L, materia, vistas);
  L.miss[materia] = [...new Set([...(L.miss[materia] || []), ...fallos.filter(Boolean)])].slice(-20);
  anotaRepaso(L, materia, falladas, new Set(respuestas.filter(r => r.ala).map(r => clave(r.q)))); // volverán a salir otro día
  p.learn = L;
  save(p);
  sumarCreditos(aciertos * 2);
}

// Muestra el ejercicio encima del juego. seguir(): ya puede jugar. salir(): vuelve al menú y las preguntas quedan pendientes. alPlan(): lleva al plan de hoy.
export async function ejercicio(box, seguir, salir, alPlan) {
  if (box.querySelector('.entre')) return;
  const d = document.createElement('div');
  d.className = 'entre'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Dos preguntas para seguir jugando');
  d.onkeydown = e => e.stopPropagation(); // que las teclas no lleguen al juego
  box.appendChild(d);
  const curso = +cursoActual(), p = load(), e = siguienteMateria(estado(p));
  p.entre = e; save(p); // si sale y vuelve, le espera la misma materia
  let materia = e.cola[0], words = null;
  if (materia === 'ingles') { try { words = await palabras(curso); } catch { materia = 'maths'; } } // sin conexión ni caché: mates
  if (!d.isConnected) return;
  const M = MATERIAS[materia], nivel = learnState(p).lvl[materia] || startLevel(materia, String(curso));
  const cola = preguntasDe(materia, curso, nivel, words, learnState(p).vis[materia] || [], learnState(p).guias[materia] || [], sinDar(learnState(p), materia)), total = cola.length, vistas = cola.filter(q => !q.word);
  let hechas = 0, aciertos = 0; const fallos = [], falladas = [], respuestas = [];
  const cab = () => `<div class="entre-cab"><button class="entre-x" aria-label="Salir del juego">✕</button><strong>${icon(M.icono)} ${M.nombre}</strong><span class="entre-pasos" role="img" aria-label="${hechas} de ${total}">${Array.from({ length: total }, (_, i) => `<i class="${i < hechas ? 'si' : ''}"></i>`).join('')}</span></div>`;
  const pinta = html => { d.innerHTML = `<div class="entre-caja">${cab()}${html}</div>`; d.scrollTop = 0; d.querySelector('.entre-x').onclick = salir; };

  function pregunta() {
    const q = cola.shift();
    if (!q) return fin();
    const opts = shuffle(q.options); let desde = performance.now(), ayuda = false;
    pinta(`${q.repite ? `<p class="entre-nota">${icon('repeat')} Vamos a repetir esta, ¡tú puedes!</p>` : hechas || fallos.length ? '' : '<p class="entre-nota">¡Dos preguntas y sigues jugando!</p>'}
      ${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<h3>${enunciado(q)}</h3>${figura(q.fig)}${q.hint ? `<p class="entre-nota">${q.hint}</p>` : ''}${q.escuchar || q.oir || (q.lee && q.idioma === 'en-GB') || (materia !== 'ingles' && conVoz()) ? `<button class="entre-oir">${icon('speaker')} Escuchar</button>` : ''}
      <div class="entre-ops">${opts.map((o, i) => `<button class="answer" data-i="${i}"${o.label ? ` aria-label="Dibujo ${i + 1}"` : ''}>${o.html}</button>`).join('')}</div><div class="fb" role="status" aria-live="polite"></div>`);
    const oir = d.querySelector('.entre-oir');
    if (oir) { oir.onclick = () => speak(q.decir, q.idioma); if ((q.escuchar || q.oir || (nivelVoz() >= TODO && materia !== 'ingles')) && !isMuted()) speak(q.decir, q.idioma); }
    const botones = [...d.querySelectorAll('.answer')];
    botones.forEach((b, i) => b.onclick = () => {
      if (performance.now() - desde < 350) return; // evita que un doble toque responda sin querer
      const ok = opts[i].v === q.correct;
      if (!ok && !ayuda && opts.length > 2) { // primer fallo: una pista y otro intento
        ayuda = true; desde = performance.now(); sfx('bad');
        const crudas = opts.map(o => o.v), p = q.word ? { texto: q.escuchar ? 'Te quito una. Escúchala otra vez.' : `La palabra empieza por «${q.word.en[0]}».`, quita: !!q.escuchar } : pistaDe(materia, { ...q, options: crudas }), fuera = p.quita ? sobra(crudas, q.correct, opts[i].v) : null;
        botones.forEach((x, j) => { if (j === i || opts[j].v === fuera) { x.disabled = true; x.classList.add('fuera'); } });
        if (p.marca) d.querySelector('.lee').innerHTML = conMarca(q);
        const fb = d.querySelector('.fb'); fb.className = 'fb pista'; fb.innerHTML = `${icon('bulb')} <span><b>Casi. Una pista:</b> ${p.texto}</span>`; fb.scrollIntoView({ block: 'nearest' });
        if (!isMuted()) { if (q.word && q.escuchar) speak(q.word.en); else avisa(['Casi. Una pista.', curso <= 2 && paraVoz(p.texto)], JUSTO); }
        return;
      }
      const ala = ok && !ayuda; // a la primera, sin pista
      botones.forEach((x, j) => { x.disabled = true; if (opts[j].v === q.correct) x.classList.add('ok'); });
      if (!ok) b.classList.add('bad');
      sfx(ok ? 'good' : 'bad');
      if (q.word && !q.repite && (ala || !ok)) recordAnswer(q.word.en, ok); // con pista, ni sube ni baja
      if (!isMuted()) { if (q.word) speak(q.word.en); else if (q.alFinal && q.decir) speak(q.decir, q.idioma); else if (materia !== 'ingles') avisa([ok ? '¡Eso es!' : 'Casi.', curso <= 1 && materia !== 'maths' && paraVoz(q.why || '')], TODO); }
      if (!q.repite && !q.word) respuestas.push({ q: { ...q, options: q.options.map(o => o.v) }, ala });
      if (ala && !q.repite) aciertos++;
      if (!ala && !q.repite) { if (q.word) fallos.push(''); else { const original = { ...q, options: q.options.map(o => o.v) }; fallos.push(entrada(q)); falladas.push(original); } }
      if (ok || q.repite >= 2) hechas++; else cola.push({ ...q, repite: (q.repite || 0) + 1 });
      const fb = d.querySelector('.fb'), bien = opts.find(o => o.v === q.correct);
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<span><b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${ok || bien.label ? '' : `La respuesta es <b>${sinPunto(q.correct)}</b>. `}${q.why || ''}</span><button>Continuar</button>`;
      d.querySelector('.entre-pasos').outerHTML = cab().match(/<span class="entre-pasos"[\s\S]*<\/span>/)[0];
      const sig = fb.querySelector('button'); sig.onclick = pregunta; sig.focus({ preventScroll: true }); sig.scrollIntoView({ block: 'nearest' });
    });
  }
  function fin() {
    guardarEjercicio(materia, nivel, aciertos, fallos, falladas, vistas, respuestas);
    sfx('win');
    pinta(`<div class="entre-fin">${icon(aciertos === total ? 'trophy' : 'star')}<h3>${aciertos === total ? '¡Perfecto!' : aciertos ? '¡Muy bien!' : '¡Buen esfuerzo!'}</h3><p>${aciertos} de ${total} a la primera${aciertos ? ` · ${icon('star')} +${aciertos}` : ''}</p><button class="entre-go">▶ Seguir jugando</button>${planHoy(load()).hecho ? '' : `<p class="entre-invita">${textoPlan(load())} Después, a jugar sin preguntas.</p>${alPlan ? '<button class="entre-plan">Ir al plan de hoy</button>' : ''}`}</div>`);
    const plan = d.querySelector('.entre-plan'); if (plan) plan.onclick = alPlan;
    const go = d.querySelector('.entre-go'); go.onclick = () => { d.remove(); seguir(); }; go.focus({ preventScroll: true });
  }
  pregunta();
}
