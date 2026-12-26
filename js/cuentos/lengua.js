// Cuentos de Lengua: DJ Grillo pone el ritmo (sílabas y acentos) y Búho Memorión, las letras.
import { v, haz, E, Q, A, L, F, C, txt, an, caja, camino, flecha, veces } from './escena.js';

const grillo = (x = 4, s = 92, a) => Q('simon', x, s, a), buho = (x = 4, s = 92, a) => Q('memory', x, s, a);
const golpes = (x, y, l, k = -1) => l.map((s, i) => F(x + i * 72, y, [s], { hl: i === k ? [0] : [], z: i === k ? 36 : 24 })).join('');

export const CUENTOS_LENGUA = [
  { n: 'Las palabras que bailan', temas: ['silabas'], v: [
    v('DJ Grillo pone música y las palabras bailan. En cada golpe, una palmada.', () => E('noche', grillo(), A('musical-notes', 130, 40, 60), A('clapping-hands', 230, 70, 80))),
    v('Dice «gato» despacio: ga, to. Ha dado 2 palmadas.', () => E('noche', grillo(), A('cat-face', 130, 80, 64), F(265, 90, ['ga', 'to'], { d: .3 }))),
    v('Cada golpe es una sílaba. Ahora tú, con palmadas: pe-lo-ta.', () => E('noche', grillo(), A('volleyball', 120, 90, 54), F(260, 90, ['pe', 'lo', 'ta'], { d: .4, z: 24 })), haz('¿Cuántas palmadas has dado?', '3', ['2', '6'], 'Dilo otra vez, despacio: pe, lo, ta.', '¡3 sílabas! No cuentes las letras: cuenta los golpes.')),
    v('Las hay muy cortas. Di «sol».', () => E('bosque', grillo(), A('sun', 200, 40, 100)), haz('¿Cuántas sílabas tiene?', '1', ['2', '3'], '¿Puedes partirla en dos golpes?', '¡Una sola! Sol se dice de un golpe.')),
  ] },
  { n: 'La frase que salió sin abrigo', temas: ['mayusculas', 'puntos'], v: [
    v('Una frase quiere salir a la calle: «mi gato duerme». Búho Memorión la para en la puerta.', () => E('casa', buho(4, 92, 'mad'), L(225, 90, 'mi gato duerme'))),
    v('«¡Espera! Te falta el sombrero.» Al empezar, la primera letra se pone grande: es la mayúscula.', () => E('casa', buho(), L(225, 100, 'Mi gato duerme'), A('womans-hat', 140, 44, 44, .3))),
    v('«Y los zapatos.» Al acabar, un punto. Así sabemos que la frase ha terminado.', () => E('casa', buho(), L(225, 100, 'Mi gato duerme.'), camino('M306 128l0 26M300 146l6 10 6-10', C.rojo, 4))),
    v('Otra frase espera su turno.', () => E('casa', buho(), L(225, 90, 'el sol brilla', {})), haz('¿Cuál puede salir a la calle?', 'El sol brilla.', ['el sol brilla.', 'El sol brilla'], 'Busca el sombrero y los zapatos.', '¡Esa! Mayúscula al empezar y punto al acabar.')),
    v('Los nombres propios llevan sombrero siempre, aunque vayan en medio: Ana, Murcia, España.', () => E('casa', A('girl', 20, 70, 90), F(220, 80, ['Mi', 'amiga', 'Ana'], { hl: [2], z: 24 }))),
  ] },
  { n: 'Tres caras para una frase', temas: ['signos1', 'tiposFrase'], v: [
    v('La misma frase se puede decir con tres caras. Primero, tranquila: solo cuenta algo.', () => E('casa', A('smiling-face-with-smiling-eyes', 20, 60, 90), L(235, 100, 'Hay tarta.', { z: 28 }))),
    v('Ahora no lo sabe y quiere saberlo. Pregunta, y se pone dos signos con forma de gancho.', () => E('casa', A('eyes', 20, 60, 90), L(235, 100, '¿Hay tarta?', { z: 28 }))),
    v('¡Y ahora se lleva una sorpresa enorme! Se pone dos signos como palos.', () => E('casa', A('astonished-face', 20, 60, 90), L(235, 100, '¡Hay tarta!', { z: 28 }))),
    v('En español los signos van de dos en dos: uno abre y otro cierra.', () => E('casa', buho(), L(230, 90, '¿Quieres jugar___', { z: 24 })), haz('¿Cuál falta al final?', '?', ['!', '.'], 'Está preguntando.', '¡Eso! ¿Quieres jugar?')),
  ] },
  { n: 'La fábrica de muchos', temas: ['plurales'], v: [
    v('En la fábrica de plurales entra una cosa y salen muchas. Si la palabra acaba en vocal, basta con una s.', () => E('casa', A('house', 20, 80, 70), flecha(100, 114, 130, 114), A('house', 145, 80, 70), A('house', 215, 80, 70), F(240, 45, ['casa', 's'], { hl: [1], gap: 3, d: .3 }))),
    v('«Tren» acaba en consonante. «Trens» no suena bien. Hace falta «es».', () => E('casa', A('train', 20, 80, 70), flecha(100, 114, 130, 114), A('train', 145, 80, 70), A('train', 215, 80, 70), F(240, 45, ['tren', 'es'], { hl: [1], gap: 3, d: .3 }))),
    v('Prueba con «flor».', () => E('casa', A('tulip', 80, 80, 70), A('tulip', 160, 80, 70), A('tulip', 240, 80, 70)), haz('Una flor, muchas…', 'flores', ['flors', 'flor'], 'Acaba en r, que es una consonante.', '¡Flores! Muy bien.')),
    v('Y la z es muy vergonzosa: cuando ve una e, se disfraza de c. Pez, peces.', () => E('mar', A('fish', 30, 90, 60), F(80, 50, ['pez']), flecha(118, 50, 150, 50), F(228, 50, ['pe', 'c', 'es'], { hl: [1], gap: 3, d: .3 }), A('fish', 220, 90, 60), A('fish', 285, 90, 60)), haz('Una luz, muchas…', 'luces', ['luzes', 'luzs'], 'La z se disfraza delante de la e.', '¡Luces! La z se ha puesto el disfraz.')),
  ] },
  { n: 'La h fantasma', temas: ['h'], v: [
    v('En el castillo de las letras vive un fantasma: la h. Está ahí, pero nadie la oye.', () => E('noche', buho(), txt(240, 130, 'h', 120, '#ffffff'))),
    v('Di «hola» en voz alta. ¿Has oído la h? No suena nada: suena igual que «ola».', () => E('noche', buho(), A('raised-hand', 140, 90, 50), F(245, 60, ['h', 'ola'], { hl: [0], gap: 3, d: .2 }))),
    v('Como no se oye, hay que saber dónde se esconde. Le encanta ponerse delante de «ue»: hueso, huevo, huella.', () => E('noche', buho(), F(235, 50, ['hue', 'so'], { hl: [0], gap: 3, z: 24, d: .1 }), F(235, 96, ['hue', 'vo'], { hl: [0], gap: 3, z: 24, d: .3 }), F(235, 142, ['hue', 'lla'], { hl: [0], gap: 3, z: 24, d: .5 }))),
    v('Encuentra al fantasma.', () => E('noche', A('egg', 40, 60, 90), L(240, 90, '___evo', { z: 32 })), haz('¿Cómo se escribe?', 'huevo', ['uevo'], 'Empieza por el sonido «ue».', '¡Huevo! Ahí estaba la h.')),
    v('Y las familias la comparten: si «hoja» lleva h, «hojita» también.', () => E('bosque', A('leaf-fluttering-in-wind', 20, 70, 80), F(225, 60, ['h', 'oja'], { hl: [0], gap: 3 }), F(225, 120, ['h', 'ojita'], { hl: [0], gap: 3, d: .3 }))),
  ] },
  { n: 'Tres oficios en una frase', temas: ['clases'], v: [
    v('En la frase «El gato negro duerme» trabajan tres palabras importantes. Cada una tiene su oficio.', () => E('casa', A('cat-face', 20, 80, 80), F(228, 90, ['gato', 'negro', 'duerme'], { z: 19 }))),
    v('«Gato» pone nombre. Es el sustantivo: dice qué o quién es.', () => E('casa', A('cat-face', 20, 80, 80), F(228, 90, ['gato', 'negro', 'duerme'], { z: 19, hl: [0] }))),
    v('«Negro» es el pintor. Es el adjetivo: dice cómo es.', () => E('casa', A('artist-palette', 24, 84, 70), F(228, 90, ['gato', 'negro', 'duerme'], { z: 19, hl: [1] }))),
    v('«Duerme» es quien hace que pase algo. Es el verbo: dice qué hace.', () => E('casa', A('sleepy-face', 24, 84, 70), F(228, 90, ['gato', 'negro', 'duerme'], { z: 19, hl: [2] }))),
    v('Otra frase: «La niña alegre canta».', () => E('casa', A('girl', 20, 80, 80), F(228, 90, ['niña', 'alegre', 'canta'], { z: 20 })), haz('¿Cuál es el adjetivo?', 'alegre', ['niña', 'canta'], 'Pregunta: ¿cómo es la niña?', '¡Alegre! El adjetivo contesta a «¿cómo es?».')),
    v('La misma frase, otra pregunta.', () => E('casa', A('singer', 20, 80, 80), F(228, 90, ['niña', 'alegre', 'canta'], { z: 20 })), haz('¿Cuál es el verbo?', 'canta', ['niña', 'alegre'], 'Pregunta: ¿qué hace la niña?', '¡Canta! El verbo contesta a «¿qué hace?».')),
  ] },
  { n: 'El golpe más fuerte', temas: ['tonica'], v: [
    v('DJ Grillo toca el tambor con las palabras. En cada palabra hay un golpe más fuerte que los demás.', () => E('noche', grillo(), A('drum', 210, 70, 90))),
    v('Escucha: za-PA-to. El golpe fuerte está en «pa». Esa es la sílaba tónica.', () => E('noche', grillo(), golpes(140, 90, ['za', 'pa', 'to'], 1))),
    v('Si dudas, dilo mal a propósito: ZA-pato, zapa-TO. ¡Qué raro suena! Solo una forma suena bien.', () => E('noche', grillo(), golpes(140, 60, ['za', 'pa', 'to'], 0), golpes(140, 124, ['za', 'pa', 'to'], 2))),
    v('Ahora con «ratón». Di RA-tón y ra-TÓN.', () => E('noche', A('mouse-face', 24, 76, 80), F(230, 90, ['ra', 'tón'], { z: 30 })), haz('¿Qué sílaba suena más fuerte?', 'tón', ['ra'], '¿Cuál de las dos formas suena bien?', '¡Tón! Muy buen oído.')),
    v('La sílaba fuerte no siempre lleva tilde. En «zapato» no la hay, pero «pa» suena fuerte igual.', () => E('noche', grillo(), F(230, 60, ['ra', 'tón'], { hl: [1] }), F(230, 120, ['za', 'pa', 'to'], { hl: [1] }))),
  ] },
  { n: 'La máquina del tiempo de los verbos', temas: ['tiempos'], v: [
    v('Piloto Zum monta un verbo en su nave: «cantar». ¡A viajar!', () => E('espacio', Q('zum', 4, 92), A('rocket', 150, 60, 80), L(292, 90, 'cantar'))),
    v('Primera parada: ayer. Ya ha pasado. Ayer canté.', () => E('noche', Q('zum', 4, 92), F(235, 90, ['ayer', 'canté'], { hl: [1] }))),
    v('Segunda parada: hoy. Está pasando. Hoy canto.', () => E('bosque', Q('zum', 4, 92), F(235, 90, ['hoy', 'canto'], { hl: [1] }))),
    v('Última parada: mañana. Aún no ha pasado. Mañana cantaré.', () => E('mar', Q('zum', 4, 92), F(235, 90, ['mañana', 'cantaré'], { hl: [1], z: 22 }))),
    v('Sube otro pasajero: «saltaré».', () => E('espacio', Q('zum', 4, 92), F(235, 60, ['ayer', 'hoy', 'mañana'], { z: 20 }), L(235, 120, '… saltaré', { f: C.amar })), haz('¿Con qué palabra suena bien?', 'mañana', ['ayer', 'hoy'], 'Prueba las tres en voz alta.', '¡Mañana saltaré! Es futuro. Este truco sirve con todos los verbos.')),
  ] },
  { n: 'Tres asientos en el tren', temas: ['acento', 'acento4'], v: [
    v('El tren de las palabras tiene los asientos contados desde el final: último, penúltimo y antepenúltimo.', () => E('bosque', [['antepenúltimo', C.verde], ['penúltimo', C.azul], ['último', C.nar]].map(([t, c], i) => caja(16 + i * 112, 60, 104, 70, c) + txt(68 + i * 112, 100, t, 14) + `<circle cx="${42 + i * 112}" cy="138" r="10" fill="#fff" stroke="#1d1440" stroke-width="3"/><circle cx="${94 + i * 112}" cy="138" r="10" fill="#fff" stroke="#1d1440" stroke-width="3"/>`))),
    v('Según dónde se siente la sílaba fuerte, la palabra tiene un nombre. En el último asiento, es aguda: ca-MIÓN.', () => E('bosque', grillo(), F(235, 80, ['ca', 'mión'], { hl: [1] }), L(235, 130, 'aguda', { z: 20, f: C.nar }))),
    v('En el penúltimo, es llana: ven-TA-na.', () => E('bosque', grillo(), F(235, 80, ['ven', 'ta', 'na'], { hl: [1] }), L(235, 130, 'llana', { z: 20, f: C.azul }))),
    v('En el antepenúltimo, es esdrújula: MÚ-si-ca.', () => E('bosque', grillo(), F(235, 80, ['mú', 'si', 'ca'], { hl: [0] }), L(235, 130, 'esdrújula', { z: 20, f: C.verde }))),
    v('Sienta a esta: pá-ja-ro.', () => E('bosque', A('bird', 24, 76, 80), F(235, 90, ['pá', 'ja', 'ro'], {})), haz('¿Cómo es?', 'Esdrújula', ['Llana', 'Aguda'], 'Suena PÁ. Cuenta los asientos desde el final.', '¡Esdrújula! La fuerte va en el antepenúltimo asiento.')),
  ] },
  { n: 'La revisora de tildes', temas: ['tildes'], v: [
    v('En el tren de las palabras hay una revisora: Lola. Ella decide quién lleva tilde.', () => E('bosque', Q('bubbles', 4, 92), F(240, 90, ['a', 'e', 'i', 'o', 'u'], { hl: [0, 1, 2, 3, 4], z: 24 }))),
    v('Lo primero que mira es la última letra. ¿Es una vocal, una n o una s?', () => E('bosque', Q('bubbles', 4, 92), F(235, 60, ['vocal', 'n', 's'], { hl: [0, 1, 2] }))),
    v('Las agudas llevan tilde si acaban en vocal, n o s. «Camión» acaba en n.', () => E('bosque', A('delivery-truck', 20, 80, 80), F(235, 80, ['ca', 'mió', 'n'], { hl: [2], gap: 4 })), haz('¿Lleva tilde?', 'Sí', ['No'], 'Es aguda y acaba en n.', '¡Sí! Camión. En cambio «reloj» acaba en j: no lleva.')),
    v('Las llanas son al revés: llevan tilde si NO acaban en vocal, n o s. «Árbol» acaba en l: lleva. «Mesa» acaba en a: no lleva.', () => E('bosque', F(110, 80, ['ár', 'bol'], { hl: [0] }), F(260, 80, ['me', 'sa'], { hl: [0] }), A('deciduous-tree', 80, 106, 56), A('own:table', 232, 106, 56))),
    v('Y las esdrújulas, siempre. Música, pájaro, plátano. Ni siquiera hay que mirar cómo acaban.', () => E('bosque', Q('bubbles', 4, 92), A('banana', 110, 100, 56), F(245, 80, ['plá', 'ta', 'no'], { hl: [0] }))),
    v('Haz tú de revisora: «lapiz». Suena LÁ-piz: es llana y acaba en z.', () => E('bosque', A('pencil', 24, 76, 80), F(235, 90, ['la', 'piz'], { hl: [0] })), haz('¿Lleva tilde?', 'Sí: lápiz', ['No: lapiz'], 'Las llanas llevan tilde si no acaban en vocal, n o s.', '¡Lápiz, con tilde! La z no es vocal, ni n, ni s.')),
  ] },
  { n: 'La locomotora y el vagón', temas: ['sujeto'], v: [
    v('Una oración es un tren. Delante va la locomotora: de quién hablamos. Detrás, el vagón: lo que decimos de él.', () => E('bosque', A('locomotive', 30, 80, 90), caja(140, 90, 180, 60, C.azul))),
    v('«Mi hermana juega al tenis.» Pregunta: ¿quién juega? Mi hermana. Es el sujeto.', () => E('bosque', F(180, 70, ['Mi hermana', 'juega al tenis'], { z: 20, hl: [0] }), A('girl', 40, 96, 64), A('tennis', 240, 100, 56))),
    v('Todo lo demás, con el verbo, es el predicado: juega al tenis.', () => E('bosque', F(180, 70, ['Mi hermana', 'juega al tenis'], { z: 20, hl: [1] }), A('girl', 40, 96, 64), A('tennis', 240, 100, 56))),
    v('«Los niños de quinto pintaron un mural.»', () => E('casa', A('boy', 30, 90, 66), A('girl', 100, 90, 66), A('artist-palette', 240, 90, 64), L(180, 50, 'Los niños de quinto pintaron un mural', { z: 16 })), haz('¿Cuál es el sujeto?', 'Los niños de quinto', ['Los niños', 'un mural'], '¿Quiénes pintaron? Dilo entero.', '¡Los niños de quinto! El sujeto va entero, no solo una palabra.')),
    v('A veces la locomotora va detrás: «Ayer vino mi abuela».', () => E('casa', A('old-woman', 24, 74, 86), L(235, 80, 'Ayer vino mi abuela', { z: 20 })), haz('¿Cuál es el sujeto?', 'mi abuela', ['Ayer', 'vino'], 'Pregunta: ¿quién vino?', '¡Mi abuela! No importa el sitio: pregunta siempre «¿quién?» al verbo.')),
  ] },
];
