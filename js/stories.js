import { speak } from './speech.js';
import { addStars } from './progress.js';
import { icon } from './art.js';

export const STORIES = [
  { id: 'fox', icon: 'fox', title: 'The Happy Fox', level: '7-8 años',
    pages: ['The fox is happy.', 'The fox can run.', 'The fox sees a red apple.', 'Yummy! The fox eats the apple.'],
    question: 'What does the fox eat?', options: [{ art: 'apple', text: 'An apple' }, { art: 'banana', text: 'A banana' }, { art: 'pizza', text: 'A pizza' }], correct: 0 },
  { id: 'hero', icon: 'hero', title: 'Captain Word Helps', level: '9-10 años',
    pages: ['Captain Word can fly.', 'She sees a small cat in a tree.', 'Do not worry, little cat!', 'Captain Word saves the cat. The family is happy.'],
    question: 'Who does Captain Word save?', options: [{ art: 'dog', text: 'A dog' }, { art: 'cat', text: 'A cat' }, { art: 'bird', text: 'A bird' }], correct: 1 },
  { id: 'school', icon: 'school', title: 'A New Friend at School', level: '11-12 años',
    pages: ['Today is my first day at a new school.', 'I have a blue bag and a red pencil.', 'A kind girl says, Hello! Do you want to play?', 'We read a book together. Now I have a new friend.'],
    question: 'What do they do together?', options: [{ art: 'book', text: 'Read a book' }, { art: 'soccer', text: 'Play football' }, { art: 'palette', text: 'Paint a picture' }], correct: 0 },
  { id: 'life-processes', icon: 'seedling', title: 'The Three Life Processes', level: '2.º · Science',
    pages: ['Living things need nutrition. We eat and drink for energy.', 'We use our senses to interact with the world.', 'I see with my eyes and hear with my ears.', 'A mother bird lays eggs. A flower makes seeds. This is reproduction.'],
    question: 'Which life process gives us energy?', options: [{ art: 'plate', text: 'Nutrition' }, { art: 'handshake', text: 'Interaction' }, { art: 'chick', text: 'Reproduction' }], correct: 0 },
  { id: 'rainy-day', icon: 'rain', title: 'A Rainy Day', level: '7-8 años',
    pages: ['It is rainy today. Leo cannot play in the garden.', 'He puts on his coat and boots.', 'Splash! He jumps in a puddle.', 'Then the sun comes out and he sees a rainbow.'],
    question: 'What does Leo see at the end?', options: [{ art: 'rainbow', text: 'A rainbow' }, { art: 'snow', text: 'Snow' }, { art: 'storm', text: 'A storm' }], correct: 0 },
  { id: 'doctor-visit', icon: 'doctor', title: 'At the Doctor', level: '9-10 años',
    pages: ['Ana has a sore throat and a fever.', 'The doctor listens to her heart.', 'Drink water and rest, says the doctor.', 'Two days later, Ana feels much better.'],
    question: 'What does the doctor tell Ana?', options: [{ art: 'run', text: 'Run fast' }, { art: 'droplet', text: 'Drink water and rest' }, { art: 'icecream', text: 'Eat ice cream' }], correct: 1 },
  { id: 'train-trip', icon: 'train', title: 'The Train Trip', level: '11-12 años',
    pages: ['The family arrives at the station early.', 'Their train crosses a long bridge over the river.', 'From the window they count fields, villages and mountains.', 'At the end of the journey, grandma is waiting with a smile.'],
    question: 'Who is waiting at the end?', options: [{ art: 'teacher', text: 'The teacher' }, { art: 'grandma', text: 'Grandma' }, { art: 'police', text: 'A police officer' }], correct: 1 },
  { id: 'farm-day', icon: 'cow', title: 'A Day on the Farm', level: '7-8 años',
    pages: ['The cow says moo in the morning.', 'Leo collects eggs from the hens.', 'The horse runs in the field.', 'At night, all the animals sleep in the barn.'],
    question: 'Where do the animals sleep?', options: [{ art: 'home', text: 'In the barn' }, { art: 'home', text: 'In the house' }, { art: 'tree', text: 'In a tree' }], correct: 0 },
  { id: 'moon-trip', icon: 'moon', title: 'Trip to the Moon', level: '9-10 años',
    pages: ['Astro Cat puts on her helmet.', 'The rocket counts down: three, two, one… lift off!', 'In space, everything floats.', 'From the Moon, Earth looks blue and beautiful.'],
    question: 'How does Earth look from the Moon?', options: [{ art: 'red', text: 'Red' }, { art: 'blue', text: 'Blue and beautiful' }, { art: 'green', text: 'Green only' }], correct: 1 },
  { id: 'christmas-star', icon: 'christmas', title: 'The Christmas Star', level: '7-8 años',
    pages: ['The family decorates the Christmas tree.', 'Dad puts the star at the top.', 'Santa leaves presents under the tree.', 'In the morning, everyone smiles. Merry Christmas!'],
    question: 'What is at the top of the tree?', options: [{ art: 'star', text: 'A star' }, { art: 'bell', text: 'A bell' }, { art: 'gift', text: 'A present' }], correct: 0 },
  { id: 'sea-turtle', icon: 'turtle', title: 'The Sea Turtle', level: '9-10 años',
    pages: ['A baby turtle hatches on the sand.', 'She walks slowly to the sea.', 'Waves help her swim away.', 'Years later, she returns to the same beach.'],
    question: 'Where does the turtle hatch?', options: [{ art: 'wave', text: 'In the sea' }, { art: 'beach', text: 'On the sand' }, { art: 'tree', text: 'In a tree' }], correct: 1 },
  { id: 'music-band', icon: 'guitar', title: 'Our Music Band', level: '11-12 años',
    pages: ['Four friends start a band at school.', 'Ana plays guitar, Leo plays drums.', 'They practise every Friday after class.', 'At the concert, the whole school claps the rhythm.'],
    question: 'When do they practise?', options: [{ art: 'calendar', text: 'Every Monday' }, { art: 'party', text: 'Every Friday' }, { art: 'moon', text: 'Every night' }], correct: 1 },
];

export const PHONICS = [
  { sound: 'sh', example: 'fish', art: 'fish', words: ['fish', 'ship', 'shoe'] },
  { sound: 'ch', example: 'cheese', art: 'cheese', words: ['cheese', 'chair', 'chicken'] },
  { sound: 'ee', example: 'tree', art: 'tree', words: ['tree', 'bee', 'green'] },
  { sound: 'oo', example: 'book', art: 'closedBook', words: ['book', 'look', 'good'] },
  { sound: 'ai', example: 'rain', art: 'rain', words: ['rain', 'train', 'paint'] },
  { sound: 'ar', example: 'star', art: 'star', words: ['star', 'car', 'garden'] },
];

// Cuentos para la zona de Inglés: primero los de su edad y el resto tras «Ver más»
const ES_EDAD = { 1: '7-8', 2: '7-8', 3: '9-10', 4: '9-10', 5: '11-12', 6: '11-12' };
export function cuentosDe(curso) {
  const suyo = s => s.level.startsWith(ES_EDAD[curso]) || s.level.startsWith(`${curso}.º`);
  return [STORIES.filter(suyo), STORIES.filter(s => !suyo(s))];
}
export const cuentoHtml = s => `<button class="tema" data-story="${s.id}">${icon(s.icon)}<b lang="en">${s.title}</b><small>${s.level}</small></button>`;

// Un cuento, página a página, y al final una pregunta
export function storyGame(el, back, id) {
  const story = STORIES.find(s => s.id === id) || STORIES[0];
  let page = 0;
  function render() {
    if (page >= story.pages.length) {
      el.innerHTML = `<section class="game-screen"><h2>${icon(story.icon)} ${story.title}</h2><p class="mission">${story.question}</p><div class="answers">${story.options.map((o, i) => `<button class="answer" data-i="${i}">${icon(o.art)} ${o.text}</button>`).join('')}</div><p id="feedback"></p></section>`;
      speak(story.question, 'en-GB');
      el.querySelectorAll('.answer').forEach(a => a.onclick = () => {
        const ok = +a.dataset.i === story.correct;
        if (ok) addStars(3, 'story');
        el.querySelector('#feedback').innerHTML = ok ? `¡Eso es! ${icon('star')} +3 <button id="back">Volver</button>` : 'Casi. Vuelve a leer la historia. <button id="again">Leer otra vez</button>';
        const backBtn = el.querySelector('#back'); if (backBtn) backBtn.onclick = back;
        const again = el.querySelector('#again'); if (again) again.onclick = () => { page = 0; render(); };
      });
      return;
    }
    const sentence = story.pages[page];
    el.innerHTML = `<section class="game-screen sky"><div class="hud"><button class="ghost" id="salir" aria-label="Salir">✕</button><span>${icon(story.icon)} ${story.title}</span><span>Página ${page + 1}/${story.pages.length}</span></div><p class="story-page">${sentence.split(' ').map(w => `<button class="story-word">${w}</button>`).join(' ')}</p><div class="row"><button id="hear">${icon('speaker')} Escuchar frase</button><button id="next">${page === story.pages.length - 1 ? 'Pregunta final' : 'Siguiente ➜'}</button></div></section>`;
    el.querySelector('#salir').onclick = back;
    el.querySelector('#hear').onclick = () => speak(sentence, 'en-GB');
    el.querySelectorAll('.story-word').forEach(w => w.onclick = () => speak(w.textContent.replace(/[^a-zA-Z']/g, ''), 'en-GB'));
    el.querySelector('#next').onclick = () => { page++; render(); };
    speak(sentence, 'en-GB');
  }
  render();
}

export function phonicsGame(el, back) {
  let round = 0, score = 0, fuera = false;
  const items = [...PHONICS].sort(() => Math.random() - 0.5);
  function render() {
    if (fuera) return;
    if (round >= items.length) {
      addStars(score, 'phonics');
      el.innerHTML = `<section class="game-screen celebration"><div class="burst">${icon('letters')}</div><h2>¡Sonidos completados!</h2><p class="big-score">${score} de ${items.length}</p><button id="back">Volver</button></section>`;
      el.querySelector('#back').onclick = back; return;
    }
    const item = items[round];
    const options = [item, ...PHONICS.filter(p => p !== item).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    el.innerHTML = `<section class="game-screen"><div class="hud"><button class="ghost" id="salir" aria-label="Salir">✕</button><span>${icon('letters')} Sonidos</span><span>${round + 1}/${items.length} · ${icon('star')} ${score}</span></div><h2>¿Qué sonido oyes en ${icon(item.art)} <em>${item.example}</em>?</h2><div class="row"><button id="hear">${icon('speaker')} Escuchar</button></div><div class="answers">${options.map(o => `<button class="answer" data-sound="${o.sound}">${o.sound}</button>`).join('')}</div><p id="feedback"></p></section>`;
    el.querySelector('#salir').onclick = () => { fuera = true; back(); };
    el.querySelector('#hear').onclick = () => speak(item.example);
    speak(item.example);
    el.querySelectorAll('.answer').forEach(a => a.onclick = () => {
      const ok = a.dataset.sound === item.sound;
      if (ok) score++;
      el.querySelector('#feedback').textContent = ok ? `¡Eso es! ${item.words.join(', ')} tienen el sonido ${item.sound}.` : `Casi. Es el sonido ${item.sound}: ${item.words.join(', ')}.`;
      el.querySelectorAll('.answer').forEach(x => x.disabled = true);
      setTimeout(() => { round++; render(); }, 1700);
    });
  }
  render();
}
