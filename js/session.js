import { speak } from './speech.js';
import { completeSession } from './progress.js';

const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const TYPES = ['listen', 'translate', 'picture', 'sentence', 'truefalse'];

export function sessionGame(el, themes, back, age = '9-10') {
  const all = themes.flatMap(t => t.words.map(w => ({ ...w, themeTitle: t.title_es })));
  const total = age === '7-8' ? 8 : age === '11-12' ? 12 : 10;
  const exercises = shuffle(all).slice(0, total).map((word, i) => ({ word, type: TYPES[i % TYPES.length] }));
  const objective = age === '7-8' ? 'Consigue 6 aciertos y gana tu medalla' : age === '11-12' ? 'Supera 10 aciertos sin perder tus 3 corazones' : 'Consigue 8 aciertos y completa la misión';
  let index = 0, score = 0, hearts = 3, answered = false;

  function shell(content) {
    const pct = Math.round(index / total * 100);
    el.innerHTML = `<section class="session-screen">
      <div class="session-top"><button class="ghost" id="exit">✕</button><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><span>${'❤️'.repeat(hearts)}${'🤍'.repeat(3 - hearts)}</span><strong>⭐ ${score}</strong></div>
      <p class="objective">🎯 Objetivo: ${objective}</p>${content}</section>`;
    el.querySelector('#exit').onclick = back;
  }
  function options(word, key) {
    const count = age === '7-8' ? 3 : 4;
    return shuffle([word, ...shuffle(all.filter(w => w.en !== word.en)).slice(0, count - 1)]);
  }
  function answer(ok, correctText) {
    if (answered) return; answered = true;
    const msg = el.querySelector('#feedback');
    if (ok) { score++; msg.className = 'feedback good'; msg.textContent = '¡Correcto! ⭐ +1'; }
    else { hearts--; msg.className = 'feedback bad'; msg.textContent = `Casi… La respuesta es ${correctText}.`; }
    el.querySelectorAll('.answer').forEach(b => b.disabled = true);
    setTimeout(() => { index++; hearts <= 0 ? finish() : render(); }, 1300);
  }
  function choiceExercise(word, prompt, renderOption, correctValue) {
    shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>${prompt}</h2><div class="answers">${options(word).map(o => `<button class="answer" data-value="${o.en}">${renderOption(o)}</button>`).join('')}</div><p id="feedback" aria-live="polite"></p>`);
    el.querySelectorAll('.answer').forEach(b => b.onclick = () => answer(b.dataset.value === correctValue, correctValue));
  }
  function render() {
    answered = false;
    if (index >= total) return finish();
    const { word, type } = exercises[index];
    if (type === 'listen') {
      choiceExercise(word, '🎧 Escucha y elige la palabra', o => `<span class="answer-emoji">${o.emoji}</span>${o.en}`, word.en);
      const btn = document.createElement('button'); btn.className = 'hear'; btn.textContent = '🔊 Escuchar otra vez'; btn.onclick = () => speak(word.en);
      el.querySelector('h2').after(btn); speak(word.en);
    } else if (type === 'translate') {
      choiceExercise(word, `¿Cómo se dice «${word.es}» en inglés?`, o => o.en, word.en);
    } else if (type === 'picture') {
      choiceExercise(word, `Toca el dibujo de <em>${word.en}</em>`, o => `<span class="answer-emoji big">${o.emoji}</span>${age === '7-8' ? o.es : ''}`, word.en);
      speak(word.en);
    } else if (type === 'truefalse') {
      const shown = Math.random() < 0.5 ? word : shuffle(all.filter(w => w.en !== word.en))[0];
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>¿Es verdad?</h2><div class="truth-card"><span>${shown.emoji}</span><strong>${word.en}</strong><p>significa «${shown.es}»</p></div><div class="answers two"><button class="answer" data-ok="${shown.en === word.en}">✅ Sí</button><button class="answer" data-ok="${shown.en !== word.en}">❌ No</button></div><p id="feedback" aria-live="polite"></p>`);
      el.querySelectorAll('.answer').forEach(b => b.onclick = () => answer(b.dataset.ok === 'true', `${word.en} = ${word.es}`));
    } else {
      const target = word.example.replace('.', '').split(' ');
      let picked = [];
      shell(`<p class="exercise-kind">${word.themeTitle}</p><h2>Ordena la frase</h2><p class="hint">${word.emoji} ${word.es}: ${word.en}</p><p id="built" class="built"></p><div class="answers words">${shuffle(target).map(w => `<button class="answer word-chip">${w}</button>`).join('')}</div><p id="feedback" aria-live="polite"></p>`);
      el.querySelectorAll('.word-chip').forEach(ch => ch.onclick = () => {
        if (answered) return; picked.push(ch.textContent); ch.disabled = true;
        el.querySelector('#built').textContent = picked.join(' ');
        if (picked.length === target.length) { const ok = picked.join(' ') === target.join(' '); if (ok) speak(word.example); answer(ok, word.example); }
      });
    }
  }
  function finish() {
    const { progress, earned, coins } = completeSession(score, total);
    const medal = score === total ? '🏆' : score >= total * 0.7 ? '🥇' : score >= total * 0.4 ? '🥈' : '🌱';
    el.innerHTML = `<section class="session-screen celebration"><div class="burst">${medal}</div><h2>¡Misión completada!</h2><p class="big-score">${score} de ${total} aciertos</p><p>Has ganado ⭐ ${score} estrellas · Racha 🔥 ${progress.streak} día${progress.streak === 1 ? '' : 's'} · Sesiones 🚀 ${progress.sessions}${coins ? ` · 🪙 +${coins} monedas para Friends Stars` : ''}</p>${earned.length ? `<div class="new-badges"><h3>¡Premios nuevos!</h3>${earned.map(b => `<span>${b}</span>`).join('')}</div>` : ''}<div class="row"><button id="again">Otra misión</button><button id="back">Volver al mapa</button></div></section>`;
    el.querySelector('#back').onclick = back;
    el.querySelector('#again').onclick = () => sessionGame(el, themes, back, age);
  }
  render();
}
