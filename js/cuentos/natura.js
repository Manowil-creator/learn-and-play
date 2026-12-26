// Cuentos de Ciencias de la Naturaleza
import { v, haz, E, Q, A, L, F, C, txt, an, caja, camino, flecha, veces } from './escena.js';

const gotas = (l, d) => l.map(([x, y], i) => A('droplet', x, y, 22, d === undefined ? undefined : d + i * .1));
const flor = (x, partes = '') => camino(`M${x} 160V84`, '#1a7536', 7) + camino(`M${x} 126q28-22 40 0q-22 14-40 0M${x} 140q-28-22-40 0q22 14 40 0`, '#1d1440', 3, C.verde) + camino(`M${x} 160v26M${x} 164l-20 20M${x} 164l20 20M${x} 172l-10 20M${x} 172l10 20`, '#7a4b00', 4) + A('sunflower', x - 30, 30, 60) + partes;
const linterna = on => caja(60, 60, 60, 80, C.gris) + txt(90, 108, 'pila', 20) + camino(on ? 'M120 74H300V100M300 120V130H120' : 'M120 74H190M230 56L196 74M236 74H300V100M300 120V130H120', '#1d1440', 5) + A('light-bulb', 272, 80, 56) + (on ? camino('M262 66l-12-12M300 62V44M338 66l12-12', C.amar, 6) : '');

export const CUENTOS_NATURA = [
  { n: 'El viaje de Gota', temas: ['agua'], v: [
    v('Gota vive en un cubito de hielo. Está muy quieta y muy dura. El hielo es agua sólida.', () => E('casa', A('ice', 120, 60, 110), gotas([[164, 104]]))),
    v('Sale el sol y hace calor. El cubito se derrite…', () => E('mar', A('ice', 90, 100, 70), A('sun', 220, 20, 90)), haz('¿En qué se convierte el hielo?', 'En agua líquida', ['En piedra', 'En más hielo'], '¿Qué pasa si dejas un cubito en un vaso?', '¡En agua! Gota ya puede correr y saltar.', () => E('mar', A('water-wave', 90, 90, 80), A('sun', 220, 20, 90), gotas([[190, 100], [214, 120], [170, 130]], .1)))),
    v('Hace todavía más calor. Gota se vuelve tan ligera que sube y no se ve: ahora es vapor, un gas.', () => E('mar', A('sun', 270, 16, 70), camino('M120 150q-14-16 0-32t0-32t0-32M170 150q-14-16 0-32t0-32t0-32M220 150q-14-16 0-32t0-32t0-32', C.blanco, 6))),
    v('Arriba hace frío. Gota se junta con otras y forman una nube. ¡Y vuelve a caer!', () => E('bosque', A('cloud-with-rain', 110, 14, 130), gotas([[130, 130], [170, 140], [210, 128]], .2))),
    v('Sólida, líquida o gas: siempre es la misma agua. La cambian el calor y el frío.', () => E('casa', A('ice', 20, 60, 80), flecha(110, 100, 138, 100), A('droplet', 145, 60, 80), flecha(230, 100, 258, 100), camino('M285 140q-12-16 0-30t0-30M320 140q-12-16 0-30t0-30', C.azul, 6)), haz('Metes agua en el congelador. ¿Qué pasa?', 'Se hace hielo', ['Se hace vapor'], 'El congelador da mucho frío.', '¡Hielo! Gota vuelve a estar quieta.')),
  ] },
  { n: 'La casa de la flor', temas: ['plantas', 'plantas1'], v: [
    v('Una planta es como una casa con trabajadores. Vamos a conocerlos.', () => E('bosque', Q('sort', 4, 88), flor(230))),
    v('Abajo, en la tierra, está la raíz. Bebe el agua y sujeta la planta para que no se caiga.', () => E('bosque', flor(180), gotas([[120, 172], [220, 172], [130, 150]], .2), flecha(280, 150, 212, 178, C.rojo), L(302, 134, 'raíz', { z: 20 }))),
    v('El tallo es el ascensor: lleva el agua hacia arriba.', () => E('bosque', flor(180), flecha(204, 158, 204, 92, C.azul), L(280, 124, 'tallo', { z: 20 }))),
    v('Las hojas son la cocina. Con agua, aire y luz del sol preparan el alimento.', () => E('bosque', flor(180), L(290, 124, 'hojas', { z: 20 }), A('cook', 30, 90, 70)), haz('¿Qué necesitan para cocinar?', 'Luz del sol', ['Caramelos', 'Oscuridad'], 'Lo da algo muy grande que está en el cielo.', '¡La luz del sol! Por eso las plantas la buscan.')),
    v('Y de la flor salen el fruto y las semillas, de donde nacerán otras plantas.', () => E('bosque', flor(100), flecha(150, 90, 185, 90), A('red-apple', 195, 60, 60), flecha(262, 90, 290, 90), A('seedling', 296, 70, 50)), haz('Si la planta tiene sed, ¿dónde echas el agua?', 'En la tierra', ['En la flor'], '¿Qué parte bebe?', '¡En la tierra! La raíz es quien bebe.')),
  ] },
  { n: 'La merienda del bosque', temas: ['cadenas3', 'redes4'], v: [
    v('Todo empieza con una planta. Es la única que se fabrica su comida, con la luz del sol.', () => E('bosque', A('sun', 20, 10, 60), A('seedling', 40, 90, 70), L(200, 80, 'La planta fabrica', { z: 20 }))),
    v('Llega un conejo y se come la planta.', () => E('bosque', A('seedling', 20, 90, 64), flecha(94, 124, 130, 124), A('rabbit-face', 145, 88, 72))),
    v('Y un zorro se come al conejo. Cada uno le da energía al siguiente. Es una cadena.', () => E('bosque', A('seedling', 10, 90, 64), flecha(80, 124, 112, 124), A('rabbit-face', 124, 88, 72), flecha(204, 124, 236, 124), A('fox', 248, 86, 76)), haz('La flecha quiere decir…', 'da de comer a', ['se come a'], 'La planta le da su energía al conejo.', '¡Eso! La flecha va del que es comido al que come.')),
    v('Un año no llueve y desaparecen las plantas.', () => E('mar', A('rock', 20, 100, 60), A('rabbit-face', 124, 88, 72), A('fox', 248, 86, 76)), haz('¿Qué les pasa a los conejos y a los zorros?', 'Los dos se quedan sin comida', ['Nada, comen aire', 'Solo sufren los conejos'], 'Si faltan conejos, ¿qué come el zorro?', '¡Los dos! En un ecosistema, todos dependen de todos.')),
  ] },
  { n: 'El viaje de un bocadillo', temas: ['digestion5'], v: [
    v('Este es Pan, un trozo de bocadillo. Está a punto de hacer un viaje increíble por dentro de Leo.', () => E('casa', A('boy', 30, 60, 100), A('baguette-bread', 190, 70, 90))),
    v('Primera parada: la boca. Los dientes lo trituran y la saliva lo moja. Ahora es una bolita blanda.', () => E('casa', A('mouth', 60, 60, 90), A('tooth', 170, 70, 60), A('droplet', 250, 80, 46))),
    v('Baja por un tobogán, el esófago, y cae en el estómago. Allí los jugos lo mezclan y lo hacen papilla.', () => E('casa', camino('M120 6V60', '#d92b45', 16), camino('M112 60Q80 70 90 120T190 150Q230 130 200 90T120 60Z', '#1d1440', 4, '#ffafcc'), veces(6, i => `<circle cx="${120 + i * 14}" cy="${110 + i % 2 * 14}" r="6" fill="#a5562a"/>`), L(290, 100, 'estómago', { z: 18 }))),
    v('Ahora viene lo importante: el intestino delgado. Es un tubo larguísimo y enrollado.', () => E('casa', camino('M60 20H300Q330 40 300 60H70Q40 80 70 100H300Q330 120 300 140H60', '#ffafcc', 20), camino('M60 20H300Q330 40 300 60H70Q40 80 70 100H300Q330 120 300 140H60', '#d92b45', 2)), haz('¿Qué pasa ahí?', 'Lo bueno de la comida pasa a la sangre', ['Se mastica otra vez'], 'La comida tiene que llegar a todo el cuerpo. ¿Quién la reparte?', '¡Eso! Los nutrientes pasan a la sangre, que los lleva a todas partes.')),
    v('Lo que no sirve sigue hasta el intestino grueso. Allí se aprovecha el agua, y lo demás sale. Fin del viaje.', () => E('casa', F(180, 50, ['boca', 'esófago', 'estómago'], { z: 17 }), F(180, 100, ['intestino delgado'], { z: 17, hl: [0] }), F(180, 150, ['intestino grueso'], { z: 17 }))),
  ] },
  { n: 'El camino de la luz', temas: ['circuitos5', 'electricidad'], v: [
    v('Robot Tuerca quiere encender una bombilla. La pila tiene la energía, pero necesita un camino.', () => E('aula', Q('tuerca', 2, 84), caja(130, 80, 60, 60, C.gris), txt(160, 118, 'pila', 20), A('light-bulb', 260, 70, 70))),
    v('Pone cables. La corriente sale de la pila, corre por el cable… ¡y se encuentra el puente levantado!', () => E('aula', linterna(false)), haz('¿Se enciende la bombilla?', 'No, el camino está cortado', ['Sí'], 'Sigue el cable con el dedo. ¿Llegas?', '¡No! La corriente no puede saltar. Ese puente es el interruptor.')),
    v('Tuerca baja el puente.', () => E('aula', linterna(false)), { b: 'Bajar el puente' }),
    v('¡Luz! El camino da la vuelta entera y vuelve a la pila. Eso es un circuito cerrado.', () => E('aula', linterna(true))),
    v('Se rompe un cable y Tuerca busca algo para arreglarlo.', () => E('aula', Q('tuerca', 4, 92), A('key', 150, 80, 60), A('pencil', 250, 80, 60)), haz('¿Qué deja pasar la corriente?', 'Una llave de metal', ['Un lápiz de madera'], 'Los cables, por dentro, son de cobre.', '¡El metal! Es conductor. En casa, nunca toques un enchufe: esa corriente es peligrosísima.')),
  ] },
];
