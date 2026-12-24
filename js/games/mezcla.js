// Un tema de palabras: un solo botón que encadena sus cinco juegos en versión corta. Entre juego y juego se espera a «Continuar».
import { listenGame } from './listen.js';
import { memoryGame } from './memory.js';
import { sentenceGame } from './sentence.js';
import { balloonsGame, catcherGame } from './arcade.js';
import { icon } from '../art.js';
import { avisa } from '../voz.js';

const JUEGOS = [
  { id: 'listen', ic: 'headphone', n: 'Escucha', t: 'Escucha y elige la palabra.', juego: listenGame, cuantas: 4 },
  { id: 'memory', ic: 'brain', n: 'Memoria', t: 'Une cada dibujo con su palabra.', juego: memoryGame, cuantas: 4 },
  { id: 'balloons', ic: 'balloon', n: 'Globos', t: 'Explota el globo correcto.', juego: balloonsGame, cuantas: 4 },
  { id: 'sentence', ic: 'pencil', n: 'Frases', t: 'Pon las palabras en orden.', juego: sentenceGame, cuantas: 2 },
  { id: 'catcher', ic: 'joystick', n: 'Atrapa', t: 'Toca solo la palabra correcta.', juego: catcherGame, cuantas: 20 }, // segundos
];
// En 1.º todavía no se ordenan frases, igual que en la misión
export const juegosDe = curso => JUEGOS.filter(j => j.id !== 'sentence' || +curso > 1);

export function temaGame(app, tema, back, age, curso) {
  const lista = juegosDe(curso); let estrellas = 0;
  const arriba = () => window.scrollTo({ top: 0 });
  function marco(i, html) {
    app.innerHTML = `<section class="mezcla"><div class="session-top"><button class="ghost" id="mz-x" aria-label="Salir">✕</button><div class="progress-track"><div class="progress-fill" style="width:${Math.round(100 * i / lista.length)}%"></div></div><strong>${icon('star')} ${estrellas}</strong></div>${html}</section>`;
    app.querySelector('#mz-x').onclick = back; arriba();
  }
  function presenta(i) {
    const j = lista[i], frase = i ? '¡Muy bien! Ahora, otro juego.' : `Vas a practicar ${tema.words.length} palabras.`;
    marco(i, `<div class="mz-carta"><p class="eyebrow dark">${tema.title_es} · ${i + 1} de ${lista.length}</p><div class="burst">${icon(j.ic)}</div><h2>${j.n}</h2><p>${j.t}</p><button id="mz-ok" class="play-big">${i ? 'Continuar' : '▶ Empezar'}</button></div>`);
    app.querySelector('#mz-ok').onclick = () => juega(i);
    avisa([frase, `${j.n}. ${j.t}`]);
  }
  function juega(i) {
    marco(i, '<div class="mz-juego"></div>');
    const caja = app.querySelector('.mz-juego');
    // Si se sale a mitad, los avisos con retraso de ese juego ya no cuentan
    lista[i].juego(caja, tema, back, age, { cuantas: lista[i].cuantas, fin(n) { if (!caja.isConnected) return; estrellas += n; i + 1 < lista.length ? presenta(i + 1) : final(); } });
  }
  function final() {
    marco(lista.length, `<div class="mz-carta"><div class="burst">${icon('party')}</div><h2>¡Tema terminado!</h2><p class="resumen">Hoy has practicado palabras de «${tema.title_es}».</p><p>${icon('star')} +${estrellas}</p><div class="row"><button id="mz-otra">Otra vez</button><button id="mz-fin">Volver a Palabras</button></div></div>`);
    app.querySelector('#mz-otra').onclick = () => temaGame(app, tema, back, age, curso);
    app.querySelector('#mz-fin').onclick = back;
    avisa([`¡Tema terminado! Hoy has practicado palabras de ${tema.title_es}.`]);
  }
  presenta(0);
}
