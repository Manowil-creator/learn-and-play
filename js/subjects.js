import { addStars, load, save, fsSaveKey } from './progress.js';

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => [...a].sort(() => Math.random() - 0.5);

function reward(score, subject) {
  const p = load();
  p.stars += score;
  p.playMinutes = (p.playMinutes || 0) + Math.min(10, score);
  p.played[subject] = (p.played[subject] || 0) + 1;
  save(p);
  try { const fs = JSON.parse(localStorage.getItem(fsSaveKey()) || 'null'); if (fs) { fs.coins = (fs.coins || 0) + score * 2; localStorage.setItem(fsSaveKey(), JSON.stringify(fs)); } } catch {}
  return p;
}

function quiz(el, back, title, icon, questions, subject) {
  let i = 0, score = 0;
  function render() {
    if (i >= questions.length) {
      const p = reward(score, subject);
      el.innerHTML = `<section class="game-screen celebration"><div class="burst">${icon}</div><h2>¡${title} completado!</h2><p class="big-score">${score} de ${questions.length} aciertos</p><p>⭐ +${score} · 🪙 +${score * 2} créditos · ⏱️ +${Math.min(10, score)} min de Friends Stars</p><button id="back">Volver</button></section>`;
      el.querySelector('#back').onclick = back; return;
    }
    const q = questions[i];
    el.innerHTML = `<section class="game-screen"><div class="hud"><span>${icon} ${title}</span><span>${i + 1}/${questions.length} · ⭐ ${score}</span></div><h2>${q.prompt}</h2>${q.hint ? `<p class="hint">${q.hint}</p>` : ''}<div class="answers">${shuffle(q.options).map(o => `<button class="answer" data-v="${o}">${o}</button>`).join('')}</div><p id="feedback" aria-live="polite"></p></section>`;
    el.querySelectorAll('.answer').forEach(a => a.onclick = () => {
      const ok = a.dataset.v === String(q.correct);
      if (ok) score++;
      el.querySelector('#feedback').textContent = ok ? '¡Correcto! ' + (q.why || '') : `Casi… La respuesta es ${q.correct}. ${q.why || ''}`;
      el.querySelectorAll('.answer').forEach(x => x.disabled = true);
      setTimeout(() => { i++; render(); }, 1600);
    });
  }
  render();
}

export function mathsGame(el, back, age = '9-10') {
  const max = age === '7-8' ? 20 : age === '11-12' ? 200 : 100;
  const questions = Array.from({ length: 10 }, () => {
    const type = rnd(0, age === '7-8' ? 1 : 3);
    if (type === 0) { const a = rnd(2, max), b = rnd(2, max); return { prompt: `${a} + ${b} = ?`, correct: a + b, options: [a + b, a + b + rnd(1, 9), Math.max(0, a + b - rnd(1, 9)), a + b + 10], why: `Suma primero las unidades y luego las decenas.` }; }
    if (type === 1) { const a = rnd(5, max), b = rnd(1, a); return { prompt: `${a} − ${b} = ?`, correct: a - b, options: [a - b, a - b + rnd(1, 8), Math.max(0, a - b - rnd(1, 8)), a - b + 10], why: 'Piensa qué número sumado a ' + b + ' da ' + a + '.' }; }
    if (type === 2) { const a = rnd(2, 12), b = rnd(2, 12); return { prompt: `${a} × ${b} = ?`, correct: a * b, options: [a * b, a * b + a, Math.max(0, a * b - b), a * (b + 1)], why: `${b} grupos de ${a}.` }; }
    const b = rnd(2, 12), c = rnd(2, 12); return { prompt: `${b * c} ÷ ${b} = ?`, correct: c, options: [c, c + 1, Math.max(1, c - 1), c + 2], why: `Porque ${b} × ${c} = ${b * c}.` };
  });
  const problems = [
    { prompt: '🍎 Ana tiene 12 manzanas y regala 5. ¿Cuántas le quedan?', correct: 7, options: [7, 17, 6, 8], why: '12 − 5 = 7.' },
    { prompt: '✏️ Hay 4 cajas con 6 lápices cada una. ¿Cuántos lápices hay?', correct: 24, options: [24, 10, 18, 30], why: '4 × 6 = 24.' },
    { prompt: '🍬 Repartimos 20 caramelos entre 5 niños a partes iguales. ¿Cuántos toca a cada uno?', correct: 4, options: [4, 5, 15, 25], why: '20 ÷ 5 = 4.' },
  ];
  quiz(el, back, 'Matemáticas', '🔢', [...questions.slice(0, 7), ...problems], 'maths');
}

const LENGUA = [
  { prompt: '¿Cuál está bien escrita?', correct: 'había', options: ['había', 'avía', 'habia', 'havía'], why: 'Había lleva h y tilde.' },
  { prompt: 'El plural de «pez» es…', correct: 'peces', options: ['pezes', 'peces', 'pezs', 'peceses'], why: 'La z cambia a c delante de e.' },
  { prompt: '¿Qué palabra es un verbo?', correct: 'correr', options: ['mesa', 'correr', 'azul', 'rápido'], why: 'Correr es una acción.' },
  { prompt: 'Sinónimo de «contento»:', correct: 'feliz', options: ['triste', 'feliz', 'cansado', 'enfadado'], why: 'Contento y feliz significan parecido.' },
  { prompt: 'Antónimo de «grande»:', correct: 'pequeño', options: ['enorme', 'pequeño', 'alto', 'ancho'], why: 'Pequeño es lo contrario de grande.' },
  { prompt: '¿Cuál lleva tilde?', correct: 'árbol', options: ['arbol', 'árbol', 'arból', 'árból'], why: 'Árbol es llana terminada en l.' },
  { prompt: 'En «La niña lee un cuento», ¿quién lee?', correct: 'La niña', options: ['El cuento', 'La niña', 'Nadie', 'La mesa'], why: 'La niña es el sujeto.' },
  { prompt: '¿Qué signo va al final de una pregunta?', correct: '?', options: ['.', '?', '!', ','], why: 'Las preguntas terminan en ?' },
  { prompt: '¿Cuál está bien escrita?', correct: 'bicicleta', options: ['bicicleta', 'vizicleta', 'bicikleta', 'visicleta'], why: 'Bicicleta se escribe con b y c.' },
  { prompt: 'El femenino de «actor» es…', correct: 'actriz', options: ['actora', 'actriz', 'actor a', 'actriz a'], why: 'Actor → actriz.' },
  { prompt: '¿Qué palabra es un adjetivo?', correct: 'bonito', options: ['casa', 'bonito', 'saltar', 'ayer'], why: 'Bonito describe cómo es algo.' },
  { prompt: '«María y yo ______ al parque.»', correct: 'vamos', options: ['voy', 'vamos', 'va', 'van'], why: 'María y yo = nosotros: vamos.' },
  { prompt: 'Sinónimo de «mirar»:', correct: 'observar', options: ['escuchar', 'observar', 'tocar', 'oler'], why: 'Mirar y observar son parecidos.' },
];

export function lenguaGame(el, back) {
  quiz(el, back, 'Lengua castellana', '📚', shuffle(LENGUA).slice(0, 10), 'lengua');
}

const MEDIO = [
  { prompt: '¿Qué necesitan las plantas para crecer?', correct: 'Luz, agua y aire', options: ['Luz, agua y aire', 'Solo oscuridad', 'Plástico', 'Ruido'], why: 'Las plantas hacen la fotosíntesis.' },
  { prompt: '¿Qué órgano bombea la sangre?', correct: 'El corazón', options: ['El pulmón', 'El corazón', 'El estómago', 'El hueso'], why: 'El corazón mueve la sangre por el cuerpo.' },
  { prompt: 'El agua al calentarse mucho se convierte en…', correct: 'Vapor', options: ['Hielo', 'Vapor', 'Arena', 'Cristal'], why: 'Es la evaporación.' },
  { prompt: '¿Qué planeta es el nuestro?', correct: 'La Tierra', options: ['Marte', 'La Tierra', 'Júpiter', 'Venus'], why: 'Vivimos en la Tierra.' },
  { prompt: 'Los animales que nacen de huevos son…', correct: 'Ovíparos', options: ['Vivíparos', 'Ovíparos', 'Mamíferos', 'Herbívoros'], why: 'Como las aves y muchos peces.' },
  { prompt: '¿Qué sentido usamos para oler?', correct: 'El olfato', options: ['La vista', 'El oído', 'El olfato', 'El gusto'], why: 'Olemos con la nariz.' },
  { prompt: 'La Luna gira alrededor de…', correct: 'La Tierra', options: ['El Sol directamente', 'La Tierra', 'Marte', 'Las estrellas'], why: 'La Luna es el satélite de la Tierra.' },
  { prompt: '¿Qué material se puede reciclar en el contenedor amarillo?', correct: 'Plástico', options: ['Vidrio', 'Papel', 'Plástico', 'Restos de comida'], why: 'El amarillo es para envases de plástico.' },
  { prompt: '¿Qué gas respiramos del aire?', correct: 'Oxígeno', options: ['Oxígeno', 'Humo', 'Vapor de gasolina', 'Arena'], why: 'Respiramos oxígeno.' },
  { prompt: 'Las estaciones del año son…', correct: 'Primavera, verano, otoño e invierno', options: ['Dos', 'Primavera, verano, otoño e invierno', 'Solo verano e invierno', 'Doce'], why: 'Son cuatro estaciones.' },
  { prompt: '¿Qué animal es un mamífero?', correct: 'El delfín', options: ['El tiburón', 'El delfín', 'La rana', 'La gallina'], why: 'El delfín mama y respira aire.' },
  { prompt: 'El Sol sale por el…', correct: 'Este', options: ['Oeste', 'Norte', 'Este', 'Sur'], why: 'El Sol sale por el este y se pone por el oeste.' },
  { prompt: '¿Qué parte de la planta hace la fotosíntesis?', correct: 'Las hojas', options: ['La raíz', 'Las hojas', 'La flor', 'El tallo seco'], why: 'Las hojas captan la luz.' },
];

export function medioGame(el, back) {
  quiz(el, back, 'Conocimiento del medio', '🌍', shuffle(MEDIO).slice(0, 10), 'medio');
}
