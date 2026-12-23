import { speak } from './speech.js';
import { completeSession, recordAnswer, load, save } from './progress.js';
import { icon, wordArt } from './art.js';
import { elegirPalabras, cursoPalabra } from './temario/ingles.js';
import { figura } from './temario/figuras.js';
import { learnState, startLevel, preguntaNueva, anotaVistas, anotaRepaso, huella, clave, entrada, enunciado, paraDecir, largas } from './subjects.js';
import { isMuted } from './audio.js';

const shuffle = a => [...a].sort(() => Math.random() - 0.5);
// Tipos de ejercicio con palabras: en 1.º sin escribir ni ordenar frases, y en 2.º todavía sin escribir
const TYPES = { 1: ['listen', 'picture', 'truefalse', 'translate', 'speaking'], 2: ['listen', 'picture', 'translate', 'sentence', 'truefalse', 'speaking'], 3: ['listen', 'translate', 'picture', 'sentence', 'truefalse', 'spelling', 'speaking'] };
const FRASES = [0, 2, 2, 3, 3, 4, 5]; // frases, diálogos y gramática por misión en cada curso

export function sessionGame(el, themes, back, curso = '4') {
  const n = +curso || 4, age = n <= 2 ? '7-8' : n <= 4 ? '9-10' : '11-12';
  const all = themes.flatMap(t => t.words.map(w => ({ ...w, themeTitle: t.title_es })));
  const delCurso = all.filter(w => cursoPalabra(w.en) <= n); // las opciones falsas tampoco adelantan curso
  const total = age === '7-8' ? 8 : age === '11-12' ? 12 : 10;
  const L = learnState(load()), nivel = L.lvl.ingles || startLevel('ingles', curso), tipos = TYPES[Math.min(3, n)];
  const palabras = elegirPalabras(all, load().mastery || {}, n, total - FRASES[n]).map((word, i) => ({ word, type: tipos[i % tipos.length] }));
  const frases = [];
  for (let i = 0; i < FRASES[n]; i++) { const vistas = [...(L.vis.ingles || []), ...frases.map(x => huella(x.q))]; frases.push({ type: 'frase', q: preguntaNueva('ingles', nivel, vistas, frases.length ? frases[i - 1].q.tema : '') }); }
  // Una frase cada dos o tres palabras, para que la misión vaya variando
  const exercises = [], cada = Math.ceil(palabras.length / frases.length);
  palabras.forEach((x, i) => { exercises.push(x); if (i % cada === cada - 1 && frases.length) exercises.push(frases.shift()); });
  exercises.push(...frases);
  const deFrases = exercises.filter(x => x.q).map(x => x.q);
  const objective = age === '7-8' ? 'Consigue 6 aciertos y gana tu medalla' : age === '11-12' ? 'Supera 10 aciertos sin perder tus 3 corazones' : 'Consigue 8 aciertos y completa la misión';
  const micro = localStorage.getItem('lp-micro') === '1' && !!(window.SpeechRecognition || window.webkitSpeechRecognition); // solo si un adulto lo activa en Familia
  let index = 0, score = 0, hearts = 3, answered = false;

  function shell(content) {
    const pct = Math.round(Math.min(index, total) / total * 100);
    el.innerHTML = `<section class="session-screen">
      <div class="session-top"><button class="ghost" id="exit">✕</button><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><span aria-label="${hearts} corazones">${icon('heart').repeat(hearts)}${icon('heartWhite').repeat(3 - hearts)}</span><strong>${icon('star')} ${score}</strong></div>
      <p class="objective">${icon('target')} Objetivo: ${objective}</p>${content}</section>`;
    el.querySelector('#exit').onclick = back;
  }
  function options(word, key) {
    const count = age === '7-8' ? 3 : 4;
    return shuffle([word, ...shuffle(delCurso.filter((w, i, a) => w.en !== word.en && w.es !== word.es && a.findIndex(x => x.en === w.en) === i)).slice(0, count - 1)]);
  }
  const igual = (a, b) => a.trim().toLowerCase() === b.toLowerCase(); // Monday, Christmas… valen con o sin mayúscula
  function answer(ok, correctText, word, q) {
    if (answered) return; answered = true;
    const repite = exercises[index].repite;
    const msg = el.querySelector('#feedback');
    if (word) recordAnswer(word.en, ok);
    if (q && !repite) { const p = load(), S = learnState(p); if (ok) { S.miss.ingles = (S.miss.ingles || []).filter(x => x !== entrada(q)); anotaRepaso(S, 'ingles', [], new Set([clave(q)])); } else { S.miss.ingles = [...new Set([...(S.miss.ingles || []), entrada(q)])].slice(-20); anotaRepaso(S, 'ingles', [q]); } p.learn = S; save(p); }
    if (ok) { let premio = '+1 estrella'; if (!repite) score++; else if (hearts < 3) { hearts++; premio = 'Recuperas un corazón'; } else premio = '¡Ya te la sabes!'; msg.className = 'feedback good'; msg.textContent = `¡Correcto! ${premio}` + (word ? ' · ' + word.example : q ? ' · ' + q.why : ''); if (word) speak(word.example); }
    else { hearts = Math.max(0, hearts - 1); const vuelve = (word || q) && exercises.length < total + 4; if (vuelve) exercises.push(q ? { type: 'frase', q, repite: true } : { word, type: 'translate', repite: true }); msg.className = 'feedback bad'; msg.textContent = `Casi… La respuesta es ${correctText.replace(/\.$/, "")}.` + (q ? ' ' + q.why : '') + (vuelve ? ' Volverá a salir: si la aciertas, recuperas un corazón.' : ''); }
    el.querySelectorAll('.answer').forEach(b => b.disabled = true);
    if (q && q.alFinal && q.decir && !isMuted()) speak(q.decir);
    const sigue = () => { index++; index >= exercises.length ? finish() : render(); };
    if (!q) return void setTimeout(sigue, 1600);
    const b = document.createElement('button'); b.className = 'seguir'; b.textContent = 'Continuar'; b.onclick = sigue; msg.after(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); // las explicaciones se leen sin prisa
  }
  function choiceExercise(word, prompt, renderOption, correctValue) {
    shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>${prompt}</h2><div class="answers">${options(word).map(o => `<button class="answer" data-value="${o.en}">${renderOption(o)}</button>`).join('')}</div><p id="feedback" aria-live="polite"></p>`);
    el.querySelectorAll('.answer').forEach(b => b.onclick = () => answer(b.dataset.value === correctValue, correctValue, word));
  }
  function render() {
    answered = false;
    if (index >= exercises.length) return finish();
    const { word, type, q } = exercises[index];
    if (type === 'frase') {
      const opts = shuffle(q.options);
      shell(`<p class="exercise-kind">${q.tema}</p>${q.lee ? `<p class="lee">${q.lee}</p>` : ''}<h2>${enunciado(q)}</h2>${figura(q.fig)}${q.decir && !q.alFinal ? `<button class="hear">${icon('speaker')} Escuchar</button>` : ''}<div class="answers${largas(opts)}">${opts.map((o, i) => `<button class="answer" data-i="${i}">${o}</button>`).join('')}</div><p id="feedback" aria-live="polite"></p>`);
      const oir = el.querySelector('.hear'); if (oir) oir.onclick = () => speak(paraDecir(q));
      if (q.oir && !isMuted()) speak(q.decir);
      el.querySelectorAll('.answer').forEach(b => b.onclick = () => { if (answered) return; const ok = opts[+b.dataset.i] === q.correct; b.classList.add(ok ? 'ok' : 'bad'); answer(ok, q.correct, null, q); });
      return;
    }
    if (type === 'listen') {
      choiceExercise(word, icon('headphone') + ' Escucha y elige la palabra', o => `<span class="answer-emoji">${wordArt(o)}</span>${o.en}`, word.en);
      const btn = document.createElement('button'); btn.className = 'hear'; btn.innerHTML = icon('speaker') + ' Escuchar otra vez'; btn.onclick = () => speak(word.en);
      el.querySelector('h2').after(btn); speak(word.en);
    } else if (type === 'translate') {
      choiceExercise(word, `¿Cómo se dice «${word.es}» en inglés?`, o => o.en, word.en);
    } else if (type === 'picture') {
      choiceExercise(word, `Toca el dibujo de <em>${word.en}</em>`, o => `<span class="answer-emoji big">${wordArt(o)}</span>${age === '7-8' ? o.es : ''}`, word.en);
      speak(word.en);
    } else if (type === 'truefalse') {
      const shown = Math.random() < 0.5 ? word : shuffle(delCurso.filter(w => w.en !== word.en && w.es !== word.es))[0];
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>¿Es verdad?</h2><div class="truth-card"><span>${wordArt(shown)}</span><strong>${word.en}</strong><p>significa «${shown.es}»</p></div><div class="answers two"><button class="answer" data-ok="${shown.en === word.en}">${icon('check')} Sí</button><button class="answer" data-ok="${shown.en !== word.en}">${icon('cross')} No</button></div><p id="feedback" aria-live="polite"></p>`);
      el.querySelectorAll('.answer').forEach(b => b.onclick = () => answer(b.dataset.ok === 'true', `${word.en} = ${word.es}`, word));
    } else if (type === 'spelling') {
      const hint = word.en[0] + ' _'.repeat(Math.max(0, word.en.length - 1));
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>Escribe en inglés: ${wordArt(word)} ${word.es}</h2><p class="hint">Pista: ${hint}</p><div class="row"><input id="spell" class="spell-input" autocomplete="off" autocapitalize="none" placeholder="Escribe aquí"><button id="check-spell">Comprobar</button><button id="hear-spell" aria-label="Escuchar la palabra">${icon('speaker')}</button></div><p id="feedback" aria-live="polite"></p>`);
      el.querySelector('#hear-spell').onclick = () => speak(word.en);
      const check = () => answer(igual(el.querySelector('#spell').value, word.en), word.en, word);
      el.querySelector('#check-spell').onclick = check;
      el.querySelector('#spell').onkeydown = e => { if (e.key === 'Enter') check(); };
      el.querySelector('#spell').focus();
    } else if (type === 'speaking') {
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>${icon('microphone')} Di en voz alta: ${wordArt(word)} ${word.en}</h2><p class="hint">${word.example}</p><div class="row"><button id="hear-say">${icon('speaker')} Escuchar</button>${micro ? `<button id="mic">${icon('microphone')} Hablar</button>` : ''}<button id="said">Lo he dicho ${icon('check')}</button></div><p id="feedback" aria-live="polite">${micro ? 'Escucha, repite y toca «Hablar».' : 'Escucha, repite en voz alta y toca «Lo he dicho».'}</p>`);
      el.querySelector('#hear-say').onclick = () => speak(word.example);
      el.querySelector('#said').onclick = () => answer(true, word.en, word);
      if (micro) el.querySelector('#mic').onclick = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { el.querySelector('#feedback').textContent = 'Este navegador no escucha la voz: repite en voz alta y toca «Lo he dicho».'; return; }
        const rec = new SR(); rec.lang = 'en-GB'; rec.interimResults = false;
        el.querySelector('#feedback').textContent = 'Te escucho… di la palabra.';
        rec.onresult = e => { const said = e.results[0][0].transcript.toLowerCase(); answer(said.includes(word.en.toLowerCase()), word.en, word); };
        rec.onerror = () => { el.querySelector('#feedback').textContent = 'No te he oído bien: repite en voz alta y toca «Lo he dicho».'; };
        rec.start();
      };
      speak(word.example);
    } else {
      const target = word.example.replace('.', '').split(' ');
      let picked = [];
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>Ordena la frase</h2><p class="hint">${wordArt(word)} ${word.es}: ${word.en}</p><p id="built" class="built"></p><div class="answers words">${shuffle(target).map(w => `<button class="answer word-chip">${w}</button>`).join('')}</div><p id="feedback" aria-live="polite"></p>`);
      el.querySelectorAll('.word-chip').forEach(ch => ch.onclick = () => {
        if (answered) return; picked.push(ch.textContent); ch.disabled = true;
        el.querySelector('#built').textContent = picked.join(' ');
        if (picked.length === target.length) { const ok = picked.join(' ') === target.join(' '); if (ok) speak(word.example); answer(ok, word.example, word); }
      });
    }
  }
  function finish() {
    const p = load(), S = learnState(p); anotaVistas(S, 'ingles', deFrases); p.learn = S; save(p);
    const { progress, earned, coins, minutes } = completeSession(score, total);
    const sinVidas = hearts === 0, medal = icon(sinVidas ? 'seedling' : score === total ? 'trophy' : score >= total * 0.7 ? 'gold' : score >= total * 0.4 ? 'silver' : 'seedling','art-icon','Medalla');
    el.innerHTML = `<section class="session-screen celebration"><div class="burst">${medal}</div><h2>¡Misión completada!</h2><p class="big-score">${score} de ${total} a la primera</p>${sinVidas ? '<p>Te has quedado sin corazones: esta vez no hay medalla. ¡Repite la misión y consíguela!</p>' : ''}<p>Has ganado ${icon('star')} ${score} estrellas · Racha ${icon('fire')} ${progress.streak} día${progress.streak === 1 ? '' : 's'} · Sesiones ${icon('rocket')} ${progress.sessions}${coins ? ` · ${icon('coin')} +${coins} créditos y ${icon('stopwatch')} +${minutes} min de Friends Stars` : ''}</p>${earned.length ? `<div class="new-badges"><h3>¡Premios nuevos!</h3>${earned.map(b => `<span>${icon('medal')} ${b}</span>`).join('')}</div>` : ''}<div class="row"><button id="again">Otra misión</button><button id="back">Volver al mapa</button></div></section>`;
    el.querySelector('#back').onclick = back;
    el.querySelector('#again').onclick = () => sessionGame(el, themes, back, curso);
  }
  render();
}
