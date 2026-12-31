import { speak, decir, paraVoz } from './speech.js';
import { completeSession, recordAnswer, recordPractice, load, save, resumen, textoPlan, PREMIO_PLAN, cursoActual } from './progress.js';
import { conVoz, avisa, nivelVoz, JUSTO, TODO } from './voz.js';
import { icon, wordArt } from './art.js';
import { elegirPalabras, cursoPalabra } from './temario/ingles.js';
import { figura } from './temario/figuras.js';
import { sinDar } from './aplaza.js';
import { learnState, startLevel, subeNivel, preguntaVista, porEnsenar, anotaGuias, anotaVistas, anotaRepaso, huella, clave, entrada, enunciado, enunciadoVoz, paraDecir, largas } from './subjects.js';
import { anotaRespuesta } from './dominio.js';
import { guia, nombreGuia, medioDe, pistaDe, conMarca, sobra, pasosHtml } from './guias/index.js';
import { cuentoVisto } from './cuentos/index.js';
import { explica } from './explica.js';
import { isMuted } from './audio.js';
import { pide, reacciona, pantallaFinal } from './final.js';
import { materialDe, conDibujo } from './material.js';
import { botonPausa, pantallaPausa, guardaPausa, pausa, quitaPausa } from './pausa.js';
import { capituloActual, palabrasDelViaje, marcha, charlaDe, capitulo } from './viaje.js';
import { GENTE } from './temario/viajes.js';
import { pronuncia, compara, modoMicro, VALE } from './pronuncia.js';
import { hablaGame } from './viaje-juego.js';
import { tiposDePalabras, ajustaTipo, late } from './sesion.js';
import { reloj, esperado, letrasDe, proporcion, anotaRitmo, PRISA } from './ritmo.js';

const shuffle = a => [...a].sort(() => Math.random() - 0.5);
// Tipos de ejercicio con palabras: en 1.º sin escribir ni ordenar frases, y en 2.º todavía sin escribir
const TYPES = { 1: ['listen', 'picture', 'truefalse', 'translate', 'speaking'], 2: ['listen', 'picture', 'translate', 'sentence', 'truefalse', 'speaking'], 3: ['listen', 'translate', 'picture', 'sentence', 'truefalse', 'spelling', 'speaking'] };
const FRASES = [0, 2, 2, 3, 3, 4, 5]; // frases, diálogos y gramática por misión en cada curso

// Los ejercicios de una misión nueva
function preparaMision(all, n, curso, total) {
  const L = learnState(load()), nivel = L.lvl.ingles || startLevel('ingles', curso), tipos = TYPES[Math.min(3, n)];
  // Las palabras nuevas son las del capítulo de ahora, en el orden del viaje
  const p = load(), cap = capituloActual(p, curso), charla = charlaDe(p, curso), elegidas = elegirPalabras(all, p.mastery || {}, n, total - FRASES[n] - (charla ? 1 : 0), Date.now(), palabrasDelViaje(p, curso));
  // El tipo de ejercicio va con lo que sabe de cada palabra: las nuevas, con dibujos; las que domina, a escribirlas o en una frase
  const deCada = tiposDePalabras(elegidas.map(w => (p.mastery || {})[w.en]?.level), tipos), palabras = elegidas.map((word, i) => ({ word, type: deCada[i] }));
  // Las frases son de lo que ya se ha explicado y, si queda algo nuevo en su nivel, un tema: antes se enseña su ejemplo
  const frases = [], sabe = L.guias.ingles || [], porVer = porEnsenar(L, 'ingles', nivel), nueva = cap && porVer.includes(cap.guia) ? cap.guia : porVer[0], conNueva = nueva ? [...sabe, nueva] : sabe;
  for (let i = 0; i < FRASES[n]; i++) { const medio = !i && nueva && medioDe('ingles', nueva, nombreGuia('ingles', nueva)); if (medio) { frases.push({ type: 'frase', q: medio, ensena: nueva }); continue; } const vistas = [...(L.vis.ingles || []), ...frases.map(x => huella(x.q))]; frases.push({ type: 'frase', q: preguntaVista('ingles', nivel, conNueva, vistas, frases.length ? frases[i - 1].q.tema : '', false, sinDar(L, 'ingles')) }); }
  // Una frase cada dos o tres palabras, para que la misión vaya variando
  const exercises = [], cada = Math.ceil(palabras.length / frases.length);
  palabras.forEach((x, i) => { exercises.push(x); if (i % cada === cada - 1 && frases.length) exercises.push(frases.shift()); });
  exercises.push(...frases);
  if (charla) exercises.splice(Math.ceil(exercises.length * .6), 0, { type: 'charla', charla }); // una pregunta de un cuento que ya ha oído, para contestarla
  return exercises;
}

export function sessionGame(el, themes, back, curso = '4', volver = 'Volver a Hoy', otra = null) { // otra: cómo se empieza otra misión (app.js: con su cuento, si toca)
  const n = +curso || 4, age = n <= 2 ? '7-8' : n <= 4 ? '9-10' : '11-12';
  const all = themes.flatMap(t => t.words.map(w => ({ ...w, themeTitle: t.title_es })));
  const delCurso = all.filter(w => cursoPalabra(w.en) <= n); // las opciones falsas tampoco adelantan curso
  const total = age === '7-8' ? 8 : age === '11-12' ? 12 : 10;
  // Si se dejó a medias, sigue por donde iba
  const guardada = pausa('mision'), e = guardada && guardada.e, exercises = e ? e.exercises : preparaMision(all, n, curso, total);
  const deFrases = exercises.filter(x => x.q && !x.q.guiada && !x.repite).map(x => x.q);
  // Palabras que nunca ha visto: se presentan de tres en tres, justo antes de preguntarlas
  const nuevas = e ? e.nuevas : exercises.filter(x => x.word && !(load().mastery || {})[x.word.en]).map(x => x.word.en), presentadas = new Set(e ? e.presentadas : []); // en inglés; los temas de frases, con § delante
  const objective = `${{ '7-8': 6, '9-10': 8, '11-12': 10 }[age]} aciertos`;
  const dialogo = ([id, i]) => { const cap = capitulo(id), l = cap.dialogo; return { cap, el: l[i], yo: l[i + 1], otras: l.filter(x => x.quien === 'S' && x.en !== l[i + 1].en) }; }, sinComillas = s => s.replace(/"/g, '');
  const voz = conVoz(), todo = nivelVoz() >= TODO, presentados = new Set(); // con voz, la primera vez que sale cada tipo de ejercicio se dice qué hay que hacer
  let index = e ? e.index : 0, score = e ? e.score : 0, answered = false, ayuda = false;
  let mide = null, prisas = 0, racha = e ? e.racha || 0 : 0, conPista = !!(e && e.pista), retomada = !!e; // mide: da el ritmo del primer intento; conPista y retomada: la pregunta que se dejó a medias
  const guarda = () => guardaPausa('mision', Math.min(index + (answered ? 1 : 0), total), total, { exercises, index: index + (answered ? 1 : 0), score, nuevas, presentadas: [...presentadas], racha, pista: ayuda && !answered });
  const may = s => s[0].toUpperCase() + s.slice(1), en = s => `<em lang="en">${s}</em>`;

  function shell(content) {
    const pct = Math.round(Math.min(index, total) / total * 100);
    el.innerHTML = `<section class="session-screen">
      <div class="session-top">${botonPausa}<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><strong>${icon('star')} ${score}</strong></div>
      <p class="objective">${icon('target')} Objetivo: ${objective}</p>${exercises[index].repite ? `<p class="hint">${icon('repeat')} Vamos a repetir esta, ¡tú puedes!</p>` : ''}${content.replace(/<h2>.*?<\/h2>/s, h => pide(h))}</section>`; // la pregunta la hace el héroe
    el.querySelector('#pausa').onclick = () => pantallaPausa(el, { icono: icon('ingles'), hechas: Math.min(index + (answered ? 1 : 0), total), total, seguir: () => sessionGame(el, themes, back, curso, volver, otra), salir: back });
    window.scrollTo({ top: 0 });
  }
  function options(word, key) {
    const count = age === '7-8' ? 3 : 4;
    return shuffle([word, ...shuffle(delCurso.filter((w, i, a) => w.en !== word.en && w.es !== word.es && a.findIndex(x => x.en === w.en) === i)).slice(0, count - 1)]);
  }
  const igual = (a, b) => a.trim().toLowerCase() === b.toLowerCase(); // Monday, Christmas… valen con o sin mayúscula
  // Con voz: un botón que lee el enunciado y, si toca, lo dice solo. parte: lo que hay que hacer; resto: lo que cambia en cada pregunta
  function enunciar(type, parte, resto = [], siempre = false) {
    if (!voz) return resto.length && !siempre && !isMuted() ? decir(resto) : undefined;
    let b = el.querySelector('.hear');
    if (!b) { b = document.createElement('button'); b.className = 'hear'; b.innerHTML = icon('speaker') + ' Escuchar'; el.querySelector('h2').after(b); }
    b.onclick = () => decir([parte, ...resto]);
    // Qué hay que hacer, solo la primera vez. Las preguntas que se pueden leer, solo si la voz lee todo
    if (!isMuted()) { if (todo || (nivelVoz() >= JUSTO && !presentados.has(type))) decir([parte, ...resto]); else if (!siempre) decir(resto); }
    presentados.add(type);
  }
  // Qué se dice al responder. Al fallar: qué era y qué significa, sin prisa y con la correcta marcada en pantalla
  function mensaje(ok, { word, type, q, charla }) {
    if (charla) { const { el: l, yo } = dialogo(charla); return `<b>${ok ? '¡Eso es!' : 'Casi.'}</b> ${GENTE[l.quien][0]}: ${en(l.en)} Tú: ${en(yo.en)}<div class="charla-di"></div>`; }
    if (q) return ok ? `<b>¡Eso es!</b> ${q.why}` : `<b>Casi.</b> La respuesta es <b>${String(q.correct).replace(/\.$/, '')}</b>. ${q.why}`;
    if (ok) return `<b>¡Eso es!</b> ${en(word.example)}`;
    if (type === 'spelling') return `<b>Casi.</b> Se escribe ${en(word.en)}.`;
    if (type === 'sentence') return `<b>Casi.</b> La frase es: ${en(word.example)}`;
    return `<b>Casi.</b> ${en(may(word.en))} es ${word.es}.`;
  }
  function leeMensaje(ok, { word, type, q, charla }) {
    const ingles = s => [s, 'en-GB'];
    if (charla) return isMuted() ? undefined : decir([todo && (ok ? '¡Eso es!' : 'Casi.'), ingles(sinComillas(dialogo(charla).yo.en))]);
    if (q) { if (q.alFinal && q.decir && !isMuted()) decir([todo && (ok ? '¡Eso es!' : 'Casi.'), ingles(q.decir)]); else avisa([ok ? '¡Eso es!' : 'Casi.']); }
    else if (isMuted()) return;
    else if (ok) decir([todo && '¡Eso es!', ingles(word.example)]);
    else if (type === 'sentence') decir([todo && 'Casi. La frase es:', ingles(word.example)]);
    else decir([todo && 'Casi.', ingles(word.en), todo && type !== 'spelling' && `es ${word.es}.`]);
  }
  // Primer fallo: una pista y otro intento. Devuelve falso si no hay pista que dar (dos opciones, decir en voz alta)
  function daPista(boton) {
    const { word, type, q, charla } = exercises[index], botones = [...el.querySelectorAll('.answer[data-ok]')];
    let texto, quita = false, marca = false;
    if (charla) { if (botones.length < 3) return false; texto = `Te ha dicho: ${en(dialogo(charla).el.en)}`; }
    else if (q) { if (q.options.length < 3) return false; ({ texto, quita, marca } = pistaDe('ingles', q)); }
    else if (type === 'spelling') texto = `Lleva estas letras: ${[...word.en.toLowerCase().replace(/ /g, '')].sort().join(', ')}.`;
    else if (type === 'sentence') texto = `Empieza por ${en(word.example.split(' ')[0])}.`;
    else if (botones.length < 3) return false;
    else if (type === 'listen') { texto = 'Te quito una. Escúchala otra vez.'; quita = true; }
    else if (type === 'picture') texto = `En español empieza por «${word.es[0]}».`;
    else texto = `Empieza por «${word.en[0]}» y tiene ${word.en.replace(/ /g, '').length} letras.`;
    const corre = midete(false); ayuda = true; guarda();
    const dejar = botones.filter(b => b !== boton && b.dataset.ok !== 'true'), fuera = quita && dejar.length > 1 ? shuffle(dejar)[0] : null;
    [boton, fuera].forEach(b => { if (b) { b.disabled = true; b.classList.add('fuera'); } });
    if (marca) el.querySelector('.lee').innerHTML = conMarca(q);
    const msg = el.querySelector('#feedback'); msg.className = 'fb pista'; msg.innerHTML = `${icon('bulb')} <span><b>Casi.${corre ? ' Léela entera, sin prisa.' : ''} Una pista:</b> ${texto}</span>`; if (boton !== null) reacciona(el, 'casi'); msg.scrollIntoView({ block: 'nearest' });
    if (type === 'listen' || type === 'picture') { if (!isMuted()) decir([nivelVoz() >= JUSTO && 'Casi. Una pista.', nivelVoz() >= JUSTO && +cursoActual() <= 2 && paraVoz(texto), [word.en, 'en-GB']]); } else avisa(['Casi. Una pista.', +cursoActual() <= 2 && paraVoz(texto)], JUSTO);
    return true;
  }
  // Primer intento: a qué ritmo ha respondido. Dice si ha fallado sin tiempo de leer, dos veces seguidas
  function midete(ok, sirve = true) {
    const { q, repite } = exercises[index], r = mide && !repite && sirve ? mide() : null; mide = null;
    if (r !== null && !(q && q.guiada)) { const p = load(); anotaRitmo(p, 'ingles', r, ok, q && q.guia); save(p); }
    prisas = !ok && r !== null && r < PRISA ? prisas + 1 : 0;
    return prisas >= 2;
  }
  // comprobado: falso cuando el niño dice que lo ha dicho y nada lo ha escuchado
  function answer(ok, boton, comprobado = true) {
    if (answered || (!ok && !ayuda && daPista(boton))) return;
    if (!ayuda) midete(ok, comprobado);
    answered = true;
    const ej = exercises[index], { word, q, repite } = ej, ala = ok && !ayuda; // ala: a la primera, sin pista
    if (word && !comprobado) recordPractice(word.en);
    else if (word && (ala || !ok)) recordAnswer(word.en, ok); // con pista, ni sube ni baja: volverá a salir
    if (q && !q.guiada && !repite) { const p = load(), S = learnState(p); anotaRespuesta(S.dom, 'ingles', q, ala, huella(q)); if (ala) { S.miss.ingles = (S.miss.ingles || []).filter(x => x !== entrada(q)); anotaRepaso(S, 'ingles', [], new Set([clave(q)])); } else { S.miss.ingles = [...new Set([...(S.miss.ingles || []), entrada(q)])].slice(-20); anotaRepaso(S, 'ingles', [q]); } p.learn = S; save(p); }
    racha = ala ? Math.max(1, racha + 1) : Math.min(-1, racha - 1);
    if (ala) { if (!repite) score++; }
    else if (!ok) {
      if (exercises.length < total + 4) exercises.push(ej.charla ? { type: 'charla', charla: ej.charla, repite: true } : q ? { type: 'frase', q, repite: true } : { word, type: 'translate', repite: true });
      if (boton) boton.classList.add('bad');
    }
    el.querySelectorAll('.answer').forEach(b => { b.disabled = true; if (b.dataset.ok === 'true') b.classList.add('ok'); });
    el.querySelectorAll('#spell,#check-spell,#said,#mic').forEach(x => { x.disabled = true; });
    const msg = el.querySelector('#feedback');
    msg.className = 'fb ' + (ok ? 'good' : 'bad');
    msg.innerHTML = `${mensaje(ok, ej)}<button class="seguir">Continuar</button>`;
    if (ej.charla && modoMicro()) pronuncia(msg.querySelector('.charla-di'), dialogo(ej.charla).yo.en, { escuchar: false });
    reacciona(el, ok ? 'bien' : 'casi'); leeMensaje(ok, ej); guarda();
    const b = msg.querySelector('.seguir'); b.onclick = () => { index++; if (index >= exercises.length) return finish(); const s = exercises[index]; if (s.word && !s.repite) s.type = ajustaTipo(s.type, racha, TYPES[Math.min(3, n)]); render(); };
    b.focus({ preventScroll: true }); msg.scrollIntoView({ block: 'nearest' }); // cada niño lee a su ritmo
  }
  const FB = '<div id="feedback" class="fb" role="status" aria-live="polite"></div>';
  const activa = () => el.querySelectorAll('.answer[data-ok]').forEach(b => { b.onclick = () => answer(b.dataset.ok === 'true', b); });
  function choiceExercise(word, prompt, renderOption) {
    shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>${prompt}</h2><div class="answers">${options(word).map(o => `<button class="answer" data-ok="${o.en === word.en}">${renderOption(o)}</button>`).join('')}</div>${FB}`);
    activa();
  }
  function palabrasNuevas() {
    const l = exercises.slice(index).map(x => x.word).filter((w, i, a) => w && nuevas.includes(w.en) && !presentadas.has(w.en) && a.findIndex(x => x && x.en === w.en) === i).slice(0, 3);
    const titulo = l.length > 1 ? 'Palabras nuevas' : 'Palabra nueva';
    shell(`<h2>${titulo}</h2><p class="hint">Toca cada una para escucharla.</p><div class="nuevas">${l.map((w, i) => `<button data-w="${i}">${wordArt(w)}<span><b lang="en">${w.en}</b><small>${w.es}</small></span>${icon('speaker')}</button>`).join('')}</div><button class="seguir">Ahora tú</button>`);
    el.querySelectorAll('[data-w]').forEach(b => { b.onclick = () => { const w = l[+b.dataset.w]; decir([[w.en, 'en-GB'], w.es, [w.example, 'en-GB']]); }; });
    el.querySelector('.seguir').onclick = () => { l.forEach(w => presentadas.add(w.en)); render(); };
    if (!isMuted()) decir([nivelVoz() >= JUSTO && titulo + '.', ...l.flatMap(w => [[w.en, 'en-GB'], nivelVoz() >= JUSTO && w.es])]);
  }
  function temaNuevo(id) {
    shell('<div class="lesson leccion-nueva"></div>');
    explica(el.querySelector('.leccion-nueva'), 'ingles', id, { conCuento: !cuentoVisto(learnState(load()), 'ingles', id), fin: () => { const p = load(), S = learnState(p); anotaGuias(S, 'ingles', [id]); p.learn = S; save(p); presentadas.add('§' + id); render(); } });
  }
  function render() {
    answered = false; ayuda = false;
    if (index >= exercises.length) return finish();
    guarda();
    const { word, type, q, ensena } = exercises[index];
    if (ensena && !presentadas.has('§' + ensena)) return temaNuevo(ensena);
    if (word && nuevas.includes(word.en) && !presentadas.has(word.en)) return palabrasNuevas();
    pinta(exercises[index]);
    // El ritmo no se mide si ya había visto la pregunta antes de la pausa
    const van = reloj(), letras = letrasDe([...el.querySelectorAll('h2,.lee,.truth-card,.answer')].map(x => x.textContent)), modo = type === 'spelling' ? 'escribir' : type === 'sentence' ? 'piezas' : 'elegir';
    const largo = type === 'spelling' ? word.en.length : type === 'sentence' ? word.example.split(' ').length : 0, oye = q ? (q.oir ? letrasDe(q.decir) : 0) : type === 'listen' ? word.en.length : type === 'charla' ? 30 : 0;
    mide = retomada || type === 'speaking' ? null : () => proporcion(van(), esperado({ materia: 'ingles', letras, figura: !!(q && q.fig), modo, n: largo, oye }, n));
    retomada = false;
    if (conPista) { conPista = false; daPista(null); }
  }
  function pinta({ word, type, q, charla }) {
    if (type === 'charla') { // se oye lo que le dicen, sin verlo escrito, y elige qué contestar
      const { cap, el: l, yo, otras } = dialogo(charla), opts = shuffle([yo, ...shuffle(otras).slice(0, n <= 2 ? 1 : 2)]), oye = () => decir([[sinComillas(l.en), 'en-GB']]);
      shell(`<p class="exercise-kind">Conversación: <span lang="en">${cap.en}</span></p><h2>${icon('headphone')} Escucha a ${GENTE[l.quien][0]} y contesta.</h2><button class="hear">${icon('speaker')} Escuchar</button><p class="vj-di">Tú quieres decir: <b>${yo.es}</b></p><div class="answers largas">${opts.map(o => `<button class="answer" lang="en" data-ok="${o === yo}">${o.en}</button>`).join('')}</div>${FB}`);
      el.querySelector('.hear').onclick = oye; if (!isMuted()) oye();
      activa(); return;
    }
    if (type === 'frase') {
      const opts = shuffle(q.options), mat = materialDe('ingles', q), dib = Object.fromEntries((mat.opciones || []).map((s, i) => [q.options[i], s]));
      shell(`<p class="exercise-kind">${q.tema}</p>${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<h2>${enunciado(q)}</h2>${figura(q.fig)}${mat.html}${q.pasos ? pasosHtml(q.pasos) : ''}${q.decir && !q.alFinal ? `<button class="hear">${icon('speaker')} Escuchar</button>` : ''}<div class="answers${largas(opts)}${mat.opciones ? ' con-dib' : ''}">${opts.map(o => `<button class="answer" data-ok="${o === q.correct}">${conDibujo(dib[o], o)}</button>`).join('')}</div>${FB}`);
      const oir = el.querySelector('.hear'); if (oir) oir.onclick = () => speak(paraDecir(q));
      if (q.oir && !isMuted()) speak(q.decir);
      if (voz && !oir) { const b = document.createElement('button'); b.className = 'hear'; b.innerHTML = icon('speaker') + ' Escuchar'; b.onclick = () => decir([q.lee && [q.lee, 'en-GB'], enunciadoVoz(q), ...(q.pasos || []).map(paraVoz)]); el.querySelector('h2').after(b); }
      activa();
      return;
    }
    if (type === 'listen') {
      choiceExercise(word, icon('headphone') + ' Escucha y elige la palabra', o => `<span class="answer-emoji">${wordArt(o)}</span>${o.en}`);
      const btn = document.createElement('button'); btn.className = 'hear'; btn.innerHTML = icon('speaker') + ' Escuchar otra vez'; btn.onclick = () => speak(word.en);
      el.querySelector('h2').after(btn); enunciar(type, 'Escucha y elige la palabra.', [[word.en, 'en-GB']]);
    } else if (type === 'translate') {
      choiceExercise(word, `¿Cómo se dice «${word.es}» en inglés?`, o => o.en);
      enunciar(type, `¿Cómo se dice ${word.es} en inglés?`, [], true);
    } else if (type === 'picture') {
      choiceExercise(word, `Toca el dibujo de <em>${word.en}</em>`, o => `<span class="answer-emoji big">${wordArt(o)}</span>${age === '7-8' ? o.es : ''}`);
      enunciar(type, 'Toca el dibujo de:', [[word.en, 'en-GB']]);
    } else if (type === 'truefalse') {
      const shown = Math.random() < 0.5 ? word : shuffle(delCurso.filter(w => w.en !== word.en && w.es !== word.es))[0];
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>¿Es verdad?</h2><div class="truth-card"><span>${wordArt(shown)}</span><strong>${word.en}</strong><p>significa «${shown.es}»</p></div><div class="answers two"><button class="answer" data-ok="${shown.en === word.en}">${icon('check')} Sí</button><button class="answer" data-ok="${shown.en !== word.en}">${icon('cross')} No</button></div>${FB}`);
      activa();
      enunciar(type, '¿Es verdad?', voz ? [[word.en, 'en-GB'], `significa ${shown.es}`] : [], true);
    } else if (type === 'spelling') {
      const hint = word.en[0] + ' _'.repeat(Math.max(0, word.en.length - 1));
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>Escribe en inglés: ${wordArt(word)} ${word.es}</h2><p class="hint">Pista: ${hint}</p><div class="row"><input id="spell" class="spell-input" autocomplete="off" autocapitalize="none" placeholder="Escribe aquí"><button id="check-spell">Comprobar</button><button id="hear-spell" aria-label="Escuchar la palabra">${icon('speaker')}</button></div>${FB}`);
      el.querySelector('#hear-spell').onclick = () => speak(word.en);
      const check = () => { const x = el.querySelector('#spell'), ok = igual(x.value, word.en); if (!x.value.trim()) return; answer(ok); if (answered) x.classList.add(ok ? 'ok' : 'bad'); else x.select(); };
      el.querySelector('#check-spell').onclick = check;
      el.querySelector('#spell').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
      el.querySelector('#spell').focus();
    } else if (type === 'speaking') {
      const micro = modoMicro(); let dicha = false; // dicha: el micrófono ha entendido la palabra
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>${icon('microphone')} Di en voz alta: ${wordArt(word)} ${word.en}</h2>${micro ? '<div class="di-frase"></div>' : `<p class="hint">${word.example}</p>`}<div class="row">${micro ? '' : `<button id="hear-say">${icon('speaker')} Escuchar</button>`}<button id="said">Lo he dicho ${icon('check')}</button></div><div id="feedback" role="status" aria-live="polite">${micro ? '' : 'Escucha, repite en voz alta y toca «Lo he dicho».'}</div>`);
      el.querySelector('#said').onclick = () => answer(true, null, dicha);
      if (micro) pronuncia(el.querySelector('.di-frase'), word.example, { al: r => { if (r.parte >= VALE && compara(word.en, [r.oido]).parte === 1) dicha = true; const b = el.querySelector('#said'); if (b) b.textContent = 'Seguir'; } });
      else el.querySelector('#hear-say').onclick = () => speak(word.example);
      enunciar(type, 'Escucha y repite en voz alta.', [[word.example, 'en-GB']]);
    } else {
      const target = word.example.replace('.', '').split(' ');
      let picked = [];
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>Ordena la frase</h2><p class="hint">${wordArt(word)} ${word.es}: ${word.en}</p><p id="built" class="built"></p><div class="answers words">${shuffle(target).map(w => `<button class="answer word-chip">${w}</button>`).join('')}</div>${FB}`);
      el.querySelectorAll('.word-chip').forEach(ch => ch.onclick = () => {
        if (answered) return; picked.push(ch.textContent); ch.disabled = true;
        el.querySelector('#built').textContent = picked.join(' ');
        if (picked.length === target.length) { const ok = picked.join(' ') === target.join(' '); answer(ok); if (answered) el.querySelector('#built').classList.add(ok ? 'ok' : 'bad'); else { picked = []; el.querySelector('#built').textContent = ''; el.querySelectorAll('.word-chip').forEach(x => { x.disabled = false; }); } }
      });
      if (voz) enunciar(type, 'Ordena la frase.', [[word.en, 'en-GB'], word.es]);
    }
  }
  function finish() {
    late(); quitaPausa('mision');
    const p = load(), S = learnState(p); anotaVistas(S, 'ingles', deFrases); const sube = subeNivel(S, 'ingles', curso); p.learn = S; save(p);
    const { progress, minutes, plan } = completeSession(score, total), cap = capituloActual(load(), curso), m = cap && marcha(load(), cap);
    // Con todas las palabras del capítulo acertadas, le toca hablar y ganar el sello. Lo de la misión ya está guardado
    if (m && m.listo) return hablaGame(el, cap, { fin: () => final({ progress, minutes, plan, sube }), salir: back });
    final({ progress, minutes, plan, sube });
  }
  function final({ progress, minutes, plan, sube }) {
    const dificil = score < total * 0.4, titulo = sube ? '¡Subes de nivel en Inglés!' : '¡Misión terminada!', frase = dificil ? 'Esta misión era difícil. ¿La hacemos otra vez?' : resumen(total, score);
    pantallaFinal(el, { m: 'mision', curso, titulo, frase, estrellas: score, minutos: score ? minutes : 0, plan, volver, back, clase: 'session-screen', otra: { b: 'Otra misión', antes: dificil, ir: otra || (() => sessionGame(el, themes, back, curso, volver)) },
      mas: `${dificil ? `<p>${resumen(total, score)}</p>` : ''}<p>${icon('target')} ${textoPlan(progress)}${plan ? ` +${PREMIO_PLAN} ${icon('star')}` : ''}</p>` });
    avisa([titulo, frase], JUSTO);
  }
  render();
}
