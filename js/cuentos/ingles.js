// Cuentos de Inglés: lo que cambia en cada frase, contado con personajes. en: la frase en inglés de la viñeta, que lee Emma; lo que va entre * se marca.
import { v, haz, E, Q, A, H, L, F, C, txt, an, caja, camino, flecha, reloj } from './escena.js';

const zas = (x = 4, s = 90, a) => Q('marciano', x, s, a), lola = (x = 264, s = 90, a) => Q('bubbles', x, s, a);

export const CUENTOS_INGLES = [
  { n: 'La letra puente', temas: ['aAn'], v: [
    v('Loro Repite aprende inglés. Para decir «un perro» usa una palabra muy corta: «a».', () => E('bosque', Q('loro', 4, 92), A('dog-face', 200, 80, 80)), { en: '*a* dog' }),
    v('Ahora quiere decir «un huevo». Pero «a» y «egg» chocan. ¡Se le traba el pico!', () => E('bosque', Q('loro', 4, 92, 'sad'), A('egg', 210, 80, 76), F(230, 50, ['a', 'egg'], { gap: 2 }))),
    v('Entonces llega la n y hace de puente entre las dos. ¡Ahora suena bien!', () => E('bosque', Q('loro', 4, 92), A('egg', 210, 80, 76), F(230, 50, ['a', 'n', 'egg'], { gap: 4, hl: [1], d: .2 })), { en: 'an *egg*' }),
    v('La n solo viene cuando la palabra empieza con sonido de vocal.', () => E('bosque', Q('loro', 4, 92), A('red-apple', 200, 84, 76), F(230, 50, ['___', 'apple'])), haz('¿Cómo se dice «una manzana»?', 'an apple', ['a apple'], '«Apple» empieza con sonido de vocal.', '¡Sí! La n hace de puente.')),
    v('¿Y con «cat», que es gato?', () => E('bosque', Q('loro', 4, 92), A('cat-face', 200, 84, 76), F(230, 50, ['___', 'cat'])), haz('Elige', 'a cat', ['an cat'], '«Cat» empieza por c: no choca.', '¡Muy bien! Aquí no hace falta puente.')),
  ] },
  { n: 'Zas aprende a decir quién es', temas: ['toBe'], v: [
    v('Zas el Marciano aterriza en el valle. Quiere decir «yo soy Zas».', () => E('espacio', zas(), A('rocket', 250, 60, 90))),
    v('En inglés, ser y estar se dicen igual. Para hablar de ti, usa «am».', () => E('bosque', zas(), F(235, 70, ['I', 'am', 'Zas'], { hl: [1], d: .2 })), { en: 'I *am* Zas.' }),
    v('Aparece Lola. Es una sola: ella, «she». Con él, ella o una cosa, usa «is».', () => E('bosque', zas(), lola(), F(180, 50, ['She', 'is', 'Lola'], { hl: [1], d: .2 })), { en: 'She *is* Lola.' }),
    v('Con «you», y también cuando hay varios, usa «are».', () => E('bosque', zas(), lola(), F(180, 50, ['We', 'are', 'friends'], { hl: [1], d: .2 })), { en: 'We *are* friends.' }),
    v('Llega un perro muy contento. Es uno solo.', () => E('bosque', zas(), A('dog-face', 200, 84, 80), F(230, 50, ['The dog', '___', 'happy'], { z: 22 })), haz('¿Qué palabra falta?', 'is', ['am', 'are'], 'El perro es uno: es como decir «it».', '¡Eso es! The dog is happy.')),
    v('Tres llaves para tres puertas. ¡Ya las tienes!', () => E('casa', [['I', 'am'], ['he she it', 'is'], ['you we they', 'are']].map(([a, b], i) => an(i * .3, caja(20 + i * 112, 30, 100, 126, C.amar) + txt(70 + i * 112, 66, a, a.length > 4 ? 16 : 24) + L(70 + i * 112, 112, b, { z: 26 }))))),
  ] },
  { n: 'La maleta de Zas', temas: ['haveGot'], v: [
    v('Zas hace la maleta y cuenta lo que tiene. «Tengo» se dice «I have got».', () => E('casa', zas(), A('backpack', 150, 70, 90), A('rocket', 260, 70, 70)), { en: 'I *have got* a rocket.' }),
    v('Lola también tiene cosas. Es ella, «she», y entonces «have» se convierte en «has».', () => E('casa', lola(4), A('womans-hat', 170, 70, 80), F(260, 50, ['have', 'has'], { hl: [1], z: 22, d: .2 })), { en: 'She *has got* a hat.' }),
    v('Zas mira al gato. Es uno solo.', () => E('casa', zas(), A('cat-face', 150, 80, 70), A('volleyball', 260, 96, 54), F(235, 45, ['The cat', '___', 'a ball'], { z: 20 })), haz('¿Qué falta?', 'has got', ['have got'], 'El gato es uno: es «it».', '¡Sí! The cat has got a ball.')),
    v('Ahora son dos gatos. Son varios: ellos, «they».', () => E('casa', zas(), A('cat-face', 130, 80, 66), A('cat-face', 200, 80, 66), A('volleyball', 290, 96, 50), F(235, 45, ['The cats', '___', 'a ball'], { z: 20 })), haz('¿Y ahora?', 'have got', ['has got'], '«Has» es solo para uno: he, she, it.', '¡Perfecto! The cats have got a ball.')),
  ] },
  { n: 'La s que se pega', temas: ['rutinas'], v: [
    v('Yo juego al fútbol todos los días. El verbo «play» está tranquilo.', () => E('bosque', H('captain', 4, 92), A('soccer-ball', 160, 108, 50), F(250, 60, ['I', 'play'], {})), { en: 'I *play* football.' }),
    v('Pero hay una s traviesa. Cuando hablamos de otra persona sola, salta y se pega al verbo.', () => E('bosque', lola(4), A('soccer-ball', 150, 108, 50), F(245, 60, ['She', 'play', 's'], { hl: [2], gap: 3, d: .3 })), { en: 'She *plays* football.' }),
    v('Le gustan «he», «she» e «it»: él, ella y una cosa o un animal.', () => E('bosque', F(180, 40, ['he', 'she', 'it'], { hl: [0, 1, 2], gap: 20 }), A('boy', 60, 80, 74), A('girl', 144, 80, 74), A('dog-face', 230, 80, 74))),
    v('Mi padre bebe leche cada mañana.', () => E('casa', A('man', 40, 70, 90), A('glass-of-milk', 150, 90, 60), F(265, 60, ['My dad', '___', 'milk'], { z: 18 })), haz('¿Cuál va?', 'drinks', ['drink'], 'Mi padre es uno: «he».', '¡Sí! La s se ha pegado: drinks.')),
    v('Mis amigos son varios: «they».', () => E('bosque', A('boy', 20, 80, 74), A('girl', 90, 80, 74), F(250, 60, ['They', '___', 'milk'], { z: 20 })), haz('¿Y ahora?', 'drink', ['drinks'], 'La s solo va con uno: he, she, it.', '¡Eso! Con varios, la s no se pega.')),
  ] },
  { n: 'La foto de Lola', temas: ['ahora', 'ahoraSiempre4'], v: [
    v('Lola tiene una cámara. Cada foto cuenta lo que está pasando ahora mismo.', () => E('bosque', lola(4), A('camera', 120, 90, 60), A('person-running', 240, 80, 80))),
    v('¡Clic! El niño está corriendo. Hacen falta dos piezas: «is» y un verbo con «-ing» al final.', () => E('bosque', caja(110, 20, 230, 140), A('person-running', 116, 56, 76), F(264, 90, ['is', 'run', 'ning'], { z: 18, hl: [0, 2], gap: 3, d: .2 })), { en: 'He *is* runn*ing*.' }),
    v('¡Clic! Las niñas están bailando. Son varias: «are».', () => E('bosque', caja(20, 20, 320, 140), A('woman-dancing', 100, 28, 78), A('woman-dancing', 180, 28, 78), F(180, 132, ['They', '___', 'dancing'], { z: 22 })), haz('¿Qué pieza falta?', 'are', ['is', 'am'], 'Son varias: «they».', '¡Sí! They are dancing.')),
    v('Pista para saberlo: si ves «now» o «Look!», es una foto de ahora.', () => E('bosque', caja(20, 20, 320, 140), A('bird', 50, 60, 80), F(230, 90, ['Look! The bird is ___'], { z: 18 })), haz('El pájaro está cantando.', 'singing', ['sing', 'sings'], 'En las fotos de ahora, el verbo acaba en -ing.', '¡Muy bien! Look! The bird is singing.')),
    v('Si es algo de todos los días, no es una foto: es costumbre. Entonces va sin «-ing».', () => E('bosque', lola(4), F(230, 60, ['every day', 'I sing'], { z: 22 }), F(230, 120, ['now', "I'm singing"], { z: 22, hl: [1] }))),
  ] },
  { n: 'El mapa del tesoro', temas: ['puedoHay', 'hay4'], v: [
    v('Captain Word encuentra una isla y dice todo lo que hay en ella.', () => E('mar', H('captain', 4, 92), A('desert-island', 200, 60, 110))),
    v('Hay una llave. Con una sola cosa: «there is».', () => E('mar', H('captain', 4, 92), A('key', 220, 90, 70)), { en: '*There is* a key.' }),
    v('Hay tres cangrejos. Con varios: «there are».', () => E('mar', H('captain', 4, 92), A('crab', 130, 100, 56), A('crab', 200, 100, 56), A('crab', 270, 100, 56)), { en: '*There are* three crabs.' }),
    v('Mira esta playa.', () => E('mar', H('captain', 4, 92), A('sailboat', 150, 70, 76), A('sailboat', 250, 70, 76)), haz('___ two boats.', 'There are', ['There is'], 'Cuenta los barcos.', '¡Sí! Son dos: there are.')),
    v('¡Y el tesoro! ¿Cuántos hay?', () => E('mar', H('captain', 4, 92), A('trophy', 210, 70, 90)), haz('___ a trophy.', 'There is', ['There are'], '«A» quiere decir uno.', '¡Tesoro encontrado! There is a trophy.')),
  ] },
  { n: 'El botón del pasado', temas: ['reglasPasado'], v: [
    v('Piloto Zum tiene una máquina del tiempo. Lleva un botón que pone «-ed».', () => E('espacio', Q('zum', 4, 92), caja(170, 50, 120, 90, C.morado), L(230, 95, '-ed', { f: C.rojo, c: C.blanco, z: 30 }))),
    v('Hoy juegan. Eso es ahora.', () => E('bosque', Q('zum', 4, 92), A('soccer-ball', 160, 108, 50), F(260, 60, ['play'], { z: 32 })), { en: 'We *play* today.' }),
    v('¡Clic! Con el botón, el verbo viaja a ayer.', () => E('noche', Q('zum', 4, 92), A('soccer-ball', 150, 108, 50), F(250, 60, ['play', 'ed'], { hl: [1], gap: 3, z: 32, d: .2 })), { en: 'We *played* yesterday.' }),
    v('Ayer saltaron. «Saltar» es «jump».', () => E('noche', Q('zum', 4, 92), A('person-running', 150, 84, 70), F(262, 60, ['jump', '?'], { hl: [1], gap: 3 })), haz('¿Cómo queda en pasado?', 'jumped', ['jumps', 'jumping'], 'Pulsa el botón: -ed.', '¡Eso es! They jumped yesterday.')),
    v('Busca las palabras del pasado: «yesterday» es ayer y «last week», la semana pasada. Si las ves, pulsa el botón.', () => E('noche', Q('zum', 4, 92), F(230, 60, ['yesterday'], { hl: [0] }), F(230, 116, ['last week'], { hl: [0] }))),
  ] },
  { n: 'Los verbos camaleón', temas: ['irregulares'], v: [
    v('Casi todos los verbos llevan «-ed» para viajar al pasado. Pero hay unos que no quieren.', () => E('bosque', Q('camaleon', 4, 92), F(235, 70, ['go', '-ed'], { gap: 14 }), camino('M200 40l80 60M280 40l-80 60', C.rojo, 5))),
    v('Son como Camaleón Camilo: cambian enteros. «Go» se convierte en «went».', () => E('bosque', Q('camaleon', 4, 92), F(180, 70, ['go'], {}), flecha(212, 70, 246, 70), F(294, 70, ['went'], { hl: [0], d: .3 })), { en: 'Yesterday we *went* to the park.' }),
    v('«Eat», comer, se convierte en «ate». «See», ver, se convierte en «saw».', () => E('bosque', Q('camaleon', 4, 92), F(180, 50, ['eat']), flecha(214, 50, 248, 50), F(290, 50, ['ate'], { hl: [0], d: .2 }), F(180, 112, ['see']), flecha(214, 112, 248, 112), F(290, 112, ['saw'], { hl: [0], d: .5 }))),
    v('Anoche comimos pizza.', () => E('noche', Q('camaleon', 4, 92), A('pizza', 160, 90, 64), F(280, 70, ['We ___ pizza'], { z: 20 })), haz('¿Qué falta?', 'ate', ['eat', 'eated'], 'El verbo «eat» cambia entero.', '¡Sí! We ate pizza last night.')),
    v('No hay truco: se aprenden usándolos, de pocos en pocos. Cuando dudes, acuérdate del camaleón.', () => E('bosque', Q('camaleon', 110, 130))),
  ] },
  { n: 'La maleta hecha', temas: ['planesI6'], v: [
    v('Capitana Orca tiene la maleta hecha y los billetes comprados. Eso es un plan.', () => E('mar', Q('orca', 4, 92), A('backpack', 150, 80, 76), A('airplane', 250, 40, 80))),
    v('Para un plan que ya tenías pensado usa «going to».', () => E('mar', Q('orca', 4, 92), F(235, 80, ["I'm", 'going to', 'travel'], { z: 20, hl: [1], d: .2 })), { en: "I'm *going to* travel tomorrow." }),
    v('De repente suena la puerta. ¡Toc, toc! Nadie lo tenía pensado. «¡Yo abro!»', () => E('casa', Q('orca', 4, 92), A('door', 230, 60, 100), L(160, 40, 'Knock, knock!', { z: 20 }))),
    v('Si lo decides en ese momento, usa «will». También para prometer algo.', () => E('casa', Q('orca', 4, 92), A('door', 270, 70, 90), F(180, 50, ["I'll", 'open'], { hl: [0], d: .2 })), { en: "*I'll* open the door." }),
    v('Mira el cielo: nubes muy negras. Se ve venir.', () => E('mar', A('cloud-with-lightning-and-rain', 120, 20, 120)), haz('¿Cómo lo dices?', "It's going to rain", ["It rains yesterday"], 'Hablas de lo que va a pasar.', "¡Eso! Lo que se ve venir también va con «going to».")),
    v('Tu amigo no puede con una caja y te ofreces a ayudar.', () => E('casa', A('boy', 40, 70, 90), caja(140, 90, 80, 70, C.amar)), haz('¿Qué le dices?', "I'll help you", ["I helped you"], 'Lo decides ahora mismo.', "¡Muy bien! I'll help you. Lo decides en ese momento.")),
  ] },
  { n: 'El concurso del más grande', temas: ['comparar'], v: [
    v('Dos animales se miden. Memo la Elefanta es más grande que un ratón.', () => E('bosque', Q('elefanta', 20, 130), A('mouse-face', 240, 118, 46))),
    v('Los adjetivos cortos se estiran con «-er». Después va «than», que es «que».', () => E('bosque', Q('elefanta', 4, 92), F(235, 60, ['big', 'ger', 'than'], { hl: [1], gap: 4, z: 24, d: .2 })), { en: 'An elephant is *bigger than* a mouse.' }),
    v('Los adjetivos largos no se pueden estirar más. Se les pone «more» delante.', () => E('bosque', Q('elefanta', 4, 92), A('tulip', 150, 100, 56), F(240, 56, ['more', 'beautiful'], { hl: [0], z: 22, d: .2 })), { en: 'This flower is *more beautiful than* that one.' }),
    v('La jirafa es más alta que el perro. «Alto» es «tall», una palabra corta.', () => E('bosque', A('giraffe', 30, 40, 130), A('dog-face', 200, 100, 60)), haz('A giraffe is ___ than a dog.', 'taller', ['more tall', 'tall'], 'Las cortas se estiran.', '¡Sí! Taller than a dog.')),
    v('Dos rebeldes cambian enteros: «good» es «better» y «bad» es «worse».', () => E('bosque', Q('camaleon', 4, 92), F(180, 56, ['good']), flecha(222, 56, 248, 56), F(302, 56, ['better'], { hl: [0], z: 22 }), F(180, 116, ['bad']), flecha(222, 116, 248, 116), F(302, 116, ['worse'], { hl: [0], z: 22 }))),
  ] },
  { n: 'La máquina de hacer muchos', temas: ['plurales'], v: [
    v('Gluón tiene una máquina. Metes un gato y salen dos. A la palabra se le pega una s.', () => E('casa', Q('gluon', 4, 88), A('cat-face', 110, 90, 50), flecha(170, 114, 200, 114), A('cat-face', 215, 90, 50), A('cat-face', 270, 90, 50), F(245, 45, ['cat', 's'], { hl: [1], gap: 3, d: .3 })), { en: 'one cat, two cat*s*' }),
    v('Con «box» se atasca: «boxs» no hay quien lo diga. Entonces mete una e y sale «boxes».', () => E('casa', Q('gluon', 4, 88, 'sad'), caja(140, 96, 50, 50, C.amar), caja(210, 96, 50, 50, C.amar), F(235, 45, ['box', 'es'], { hl: [1], gap: 3, d: .3 })), { en: 'one box, two box*es*' }),
    v('Eso pasa cuando la palabra acaba en s, x, ch o sh.', () => E('casa', Q('gluon', 4, 88), A('bus', 130, 84, 70), A('bus', 215, 84, 70), F(240, 45, ['bus', '?'], { hl: [1], gap: 3 })), haz('Un autobús, dos…', 'buses', ['buss', 'bus'], '«Bus» acaba en s.', '¡Sí! Two buses.')),
    v('Y unas pocas palabras salen cambiadas del todo: «man» es un hombre y «men», varios.', () => E('casa', A('man', 40, 80, 76), flecha(130, 114, 164, 114), A('man', 180, 80, 76), A('man', 250, 80, 76), F(100, 45, ['man']), F(240, 45, ['men'], { hl: [0] })), { en: 'one man, two *men*' }),
  ] },
];
