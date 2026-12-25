// Guías de los temas de 1.º añadidos en la v3.36 (js/temario/primero.js). El formato se explica en js/guias/mates.js.
import { rnd, pick, mc, num, banco } from '../temario/util.js';

const ns = q => (String(q.prompt).match(/\d+/g) || []).map(Number);
const n = (prompt, c, falsas, why, pista, extra = {}) => num(prompt, c, falsas, why, { pista, ...extra });
const o = (prompt, c, falsas, why, pista, extra = {}) => mc(prompt, c, falsas, why, { pista, ...extra });
const g = (idea, p, pasos, r, pista, mas = {}) => ({ idea, ej: { p, pasos, r }, pista, quita: true, ...mas });

export const MATES_1 = {
  masMenos: {
    idea: 'Para saber quién tiene más, pon las cosas en filas. Gana la fila más larga.',
    ej: { p: '¿Quién tiene más canicas?', fig: ['pictograma', 'Eva', 5, 'Leo', 3], pasos: ['Eva tiene 5. Leo tiene 3.', 'La fila de Eva es más larga.'], r: 'Eva' },
    medio: { p: '¿Quién tiene menos canicas?', fig: ['pictograma', 'Sara', 2, 'Omar', 6], pasos: ['Mira las dos filas.', 'La fila más corta es la de…'], ok: 'Sara', no: ['Omar', 'Los dos igual'] },
    pista: 'Mira qué fila es más larga y cuál es más corta. Lee bien: ¿más o menos?',
    reto: () => { const a = rnd(4, 8), b = rnd(1, a - 1); return n(`Eva tiene ${a} canicas y Leo, ${b}. ¿Cuántas más tiene Eva?`, a - b, [a, a + b, a - b + 1], `De ${b} a ${a} van ${a - b}.`, 'Cuenta las que le sobran a la fila larga.', { fig: ['pictograma', 'Eva', a, 'Leo', b] }); },
  },
  amigos10: {
    idea: 'Hay parejas de números que juntas hacen 10: 9 y 1, 8 y 2, 7 y 3, 6 y 4, 5 y 5.',
    ej: { p: '¿Cuánto le falta a 7 para llegar a 10?', pasos: ['Levanta 7 dedos.', 'Quedan 3 dedos sin levantar.'], r: '7 + 3 = 10' },
    medio: { p: '¿Qué número falta? 8 + ___ = 10', pasos: ['Levanta 8 dedos.', 'Los que quedan sin levantar son…'], ok: '2', no: ['8', '3', '1'] },
    pista: q => `Empieza en ${ns(q)[0]} y cuenta con los dedos hasta ${ns(q)[1]}.`,
    reto: () => { const a = rnd(2, 5), b = rnd(1, 4); return n(`¿Qué número falta? ${a} + ${b} + ___ = 10`, 10 - a - b, [a + b, 10 - a, 11 - a - b], `${a} + ${b} = ${a + b}. De ${a + b} a 10 van ${10 - a - b}.`, `Primero junta ${a} y ${b}.`); },
  },
  posicion: {
    idea: 'Encima y debajo es arriba y abajo. La mano con la que escribes te ayuda a recordar cuál es tu derecha o tu izquierda.',
    ej: { p: '¿Dónde está la flor?', fig: ['rejilla', 7, 2, 8, 12], pasos: ['Busca el robot.', 'La flor está al lado, hacia la derecha.'], r: 'A la derecha del robot' },
    medio: { p: '¿Qué hay debajo del robot?', fig: ['rejilla', 7, 6, 2, 12], pasos: ['Pon el dedo en el robot.', 'Baja una casilla. Hay…'], ok: 'Sol', no: ['Casa', 'Flor'] },
    pista: 'Pon el dedo en el robot y muévelo una casilla hacia ese lado.',
    reto: () => { const [a, b] = pick([['arriba', 'abajo'], ['a la derecha', 'a la izquierda']]), k = rnd(1, 3); return o(`Das ${k} ${k === 1 ? 'paso' : 'pasos'} hacia un lado: ${a}. ¿Cómo vuelves?`, `${k} ${k === 1 ? 'paso' : 'pasos'} ${b}`, [`${k} ${k === 1 ? 'paso' : 'pasos'} ${a}`, `${k + 1} pasos ${b}`], 'Para volver se hace lo contrario.', '¿Qué es lo contrario?'); },
  },
  series1: {
    idea: 'Hay dibujos que se repiten como una canción. Dilos en voz alta y sabrás cuál viene.',
    ej: { p: '¿Qué viene ahora?', fig: ['patron', 'cuadrado', 'círculo', 'cuadrado', 'círculo'], pasos: ['Di: cuadrado, círculo, cuadrado, círculo.', 'Ahora empieza otra vez.'], r: 'Cuadrado' },
    medio: { p: '¿Qué viene ahora?', fig: ['patron', 'triángulo', 'círculo', 'triángulo'], pasos: ['Di: triángulo, círculo, triángulo.', 'Después del triángulo va el…'], ok: 'Círculo', no: ['Triángulo', 'Cuadrado'] },
    pista: 'Di las figuras en voz alta, una a una. ¿Cuál toca?',
    reto: () => { const [a, b] = pick([['círculo', 'cuadrado'], ['triángulo', 'cuadrado']]), t = [a, a, b]; return o('¿Qué viene ahora?', b, [a, 'triángulo', 'círculo'], `Se repite: ${t.join(', ')}.`, '¿Cuántas iguales van seguidas?', { fig: ['patron', a, a, b, a, a] }); },
  },
  cuerpos1: {
    idea: 'Hay formas que ruedan, como la esfera, y formas con caras planas, como el cubo.',
    ej: { p: '¿Qué forma tiene un dado?', fig: ['forma', 'cubo'], pasos: ['Todas sus caras son cuadradas.', 'No rueda bien: tiene esquinas.'], r: 'Es un cubo' },
    medio: { p: '¿Cómo se llama esta forma?', fig: ['forma', 'esfera'], pasos: ['Es redonda por todas partes.', 'Es como un balón: una…'], ok: 'Esfera', no: ['Cubo', 'Cono', 'Cilindro'] },
    pista: 'Mira la forma: ¿es redonda, tiene esquinas o acaba en punta?',
    reto: banco(`
¿Con qué forma harías una torre más alta? | Con cubos | Con esferas | Con conos | Los cubos se apoyan bien unos sobre otros.
¿Qué forma rueda hacia cualquier lado? | La esfera | El cubo | El cono | Es redonda por todas partes.
Pones un dado sobre un papel y lo rodeas con el lápiz. ¿Qué sale? | Un cuadrado | Un círculo | Un triángulo | Las caras del cubo son cuadrados.`),
  },
  ordinales1: {
    idea: 'Los puestos de una fila se dicen así: primero, segundo, tercero, cuarto, quinto…',
    ej: { p: 'Van Eva, Leo y Sara. ¿Quién va la segunda persona?', pasos: ['Primera: Eva.', 'Detrás va Leo.'], r: 'Leo' },
    medio: { p: '¿Cómo se lee 3.º?', pasos: ['Cuenta: primero, segundo…', 'Y ahora toca el…'], ok: 'Tercero', no: ['Segundo', 'Cuarto', 'Primero'] },
    pista: 'Cuenta con el dedo desde el principio: primero, segundo, tercero…',
    reto: () => { const k = rnd(3, 6); return n(`Eres el número ${k} de la fila. ¿Cuántos niños hay delante de ti?`, k - 1, [k, k + 1, 1], `Delante están del 1 al ${k - 1}.`, 'Dibuja la fila con rayitas.'); },
  },
  hasta99: {
    idea: 'Una decena son 10. En el 34 hay 3 decenas y 4 unidades sueltas.',
    ej: { p: '¿Qué número es «cincuenta y dos»?', pasos: ['Cincuenta son 5 decenas.', 'Y 2 unidades más.'], r: 'El 52' },
    medio: { p: '¿Qué número es? 4 decenas y 6 unidades', pasos: ['4 decenas son 40.', '40 y 6 son…'], ok: '46', no: ['64', '10', '45'] },
    pista: q => /diez en diez/.test(q.prompt) ? 'Cambia solo el primer número: uno más.' : 'Primero las decenas y después las unidades. No les des la vuelta.',
    reto: () => { const d = rnd(2, 8); return n(`Tienes ${d} bolsas de 10 canicas y 10 canicas sueltas. ¿Cuántas tienes?`, d * 10 + 10, [d * 10, d + 10, d * 10 + 1], `Las 10 sueltas hacen otra bolsa: ${d * 10 + 10}.`, 'Las 10 sueltas son otra decena.'); },
  },
  sumar99: {
    idea: 'Suma las unidades con las unidades y las decenas con las decenas.',
    ej: { p: '23 + 14', pasos: ['Unidades: 3 + 4 = 7.', 'Decenas: 2 + 1 = 3.'], r: '23 + 14 = 37' },
    medio: { p: '36 − 12 = ?', pasos: ['Unidades: 6 − 2 = 4.', 'Decenas: 3 − 1 = 2. Quedan…'], ok: '24', no: ['48', '14', '25'] },
    pista: 'Haz primero las unidades y después las decenas.',
    facil: () => { const a = rnd(1, 7) * 10, b = rnd(1, 9); return n(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b + 1], `${a} y ${b} son ${a + b}.`, `Pon el ${b} en el sitio del cero.`); },
    reto: () => { const a = rnd(1, 4) * 10 + rnd(1, 4), b = rnd(1, 4) * 10; return n(`¿Qué número falta? ${a} + ___ = ${a + b}`, b, [a + b, b + 10, b - 10], `Las decenas suben ${b / 10}: ${b}.`, 'Las unidades no cambian. ¿Cuánto han subido las decenas?'); },
  },
  igual1: {
    idea: 'El signo = es como un balancín quieto: a los dos lados hay lo mismo.',
    ej: { p: '¿Es verdad? 2 + 3 = 5', pasos: ['En un lado, 2 y 3 son 5.', 'En el otro también hay 5.'], r: 'Sí' },
    medio: { p: '¿Qué número falta? 6 = 4 + ___', pasos: ['En un lado hay 6.', 'De 4 a 6 van…'], ok: '2', no: ['6', '4', '10'] },
    pista: q => /verdad/.test(q.prompt) ? 'Cuenta con los dedos lo que suman los dos primeros.' : 'Empieza en el número pequeño y cuenta hasta el grande.',
    reto: () => { const a = rnd(2, 5), b = rnd(2, 5), c = rnd(1, a + b - 1); return n(`¿Qué número falta? ${a} + ${b} = ${c} + ___`, a + b - c, [a + b, a + b - c + 1, a + b + c], `${a} + ${b} = ${a + b}. De ${c} a ${a + b} van ${a + b - c}.`, `Primero suma ${a} y ${b}.`); },
  },
  comparaMide: {
    idea: 'Se puede medir lo largo, lo que pesa, lo que cabe y lo que dura. También con palmos, pasos o vasos.',
    ej: { p: '¿Qué es más largo, un tren o un coche?', pasos: ['Imagínalos uno al lado del otro.', 'El tren llega más lejos.'], r: 'El tren' },
    medio: { p: 'La puerta mide 10 palmos y la mesa, 6. ¿Qué es más largo?', pasos: ['Los palmos son iguales.', '10 son más que 6, así que es más larga la…'], ok: 'Puerta', no: ['Mesa', 'Miden igual'] },
    pista: 'Imagina las cosas una al lado de la otra, o en tus manos.',
    reto: banco(`
Con 3 cubos llenas una pecera. Con 6 cubos llenas otra. ¿Cuál es más grande? | La de 6 cubos | La de 3 cubos | Son iguales | En ella cabe más agua.
Mides la mesa con lápices y con clips. ¿De qué necesitas más? | De clips | De lápices | De los dos igual | Los clips son más cortos: hacen falta más.
Eva es más alta que Leo. Leo es más alto que Omar. ¿Quién es la persona más baja? | Omar | Eva | Leo | Eva, Leo y Omar, de mayor a menor.`),
  },
  votos: {
    idea: 'Para saber qué gusta más, se vota y se cuentan los votos. Cada círculo es un voto.',
    ej: { p: '¿Qué tiene más votos?', fig: ['pictograma', 'Perro', 5, 'Gato', 3, 'Pez', 1], pasos: ['Mira la fila más larga.', 'Es la del perro: 5.'], r: 'Perro' },
    medio: { p: '¿Cuántos votos tiene Uva?', fig: ['pictograma', 'Pera', 2, 'Uva', 4, 'Kiwi', 6], pasos: ['Busca la fila de Uva.', 'Cuenta sus círculos: 1, 2, 3, …'], ok: '4', no: ['3', '6', '2'] },
    pista: 'Busca la fila y cuenta los círculos con el dedo.',
    reto: () => { const a = rnd(2, 5), b = rnd(1, 4); return n('¿Cuántos niños han votado en total?', a + b, [a, b, a + b + 1].filter(x => x !== a + b), `${a} + ${b} = ${a + b}.`, 'Cuenta los círculos de las dos filas.', { fig: ['pictograma', 'Rojo', a, 'Azul', b] }); },
  },
  pasos1: {
    idea: 'Para hacer algo bien, se dan los pasos en orden. Los robots también siguen órdenes, una detrás de otra.',
    ej: { p: 'Para lavarte los dientes, ¿qué va primero?', pasos: ['Imagina que lo haces.', 'Sin pasta en el cepillo no empiezas.'], r: 'Poner la pasta' },
    medio: { p: 'Orden: «Repite 2 veces: un salto». ¿Cuántos saltos das?', pasos: ['Un salto.', 'Otra vez: otro salto. En total…'], ok: '2', no: ['1', '3', '4'] },
    pista: 'Hazlo de verdad o imagínalo. ¿Qué haces antes y qué haces después?',
    reto: banco(`
Orden: «Repite 2 veces: palmada, salto». ¿Qué haces? | Palmada, salto, palmada, salto | Palmada, palmada, salto | Palmada, salto | Se repite todo, dos veces.
Orden: «Si tienes 6 años, siéntate. Si no, salta». Tienes 7. ¿Qué haces? | Salto | Me siento | Nada | No tienes 6 años: toca saltar.
El robot avanza 3 y retrocede 1. ¿Dónde está? | 2 pasos delante | 3 pasos delante | 4 pasos delante | Avanza 3 y vuelve 1.`),
  },
  dobles1: {
    idea: 'El doble es dos veces lo mismo. La mitad es repartir en dos partes iguales.',
    ej: { p: 'El doble de 4', pasos: ['Pon 4 dedos en cada mano.', 'Cuenta todos: 8.'], r: '4 + 4 = 8' },
    medio: { p: 'Repartes 6 uvas entre 2 niños. ¿Cuántas van para cada uno?', pasos: ['Una para ti, una para mí…', 'Al acabar, cada uno tiene…'], ok: '3', no: ['6', '2', '4'] },
    pista: q => /Repartes/.test(q.prompt) ? 'Ve dando una a cada uno hasta que se acaben.' : 'Es dos veces el mismo número. Usa las dos manos.',
    reto: () => { const a = rnd(3, 9); return n(`${a} + ${a + 1} = ?`, a * 2 + 1, [a * 2, a * 2 + 2, a + 1], `El doble de ${a} es ${a * 2}, y uno más, ${a * 2 + 1}.`, `Piensa en ${a} y ${a}. Después añade uno.`); },
  },
  falta1: {
    idea: 'A veces sabes el principio y el final, y falta lo del medio. Cuenta desde uno hasta el otro.',
    ej: { p: 'Tenía 5 canicas. Ahora tengo 8. ¿Cuántas me han dado?', pasos: ['Empieza en 5.', 'Cuenta hasta 8: 6, 7, 8. Son 3.'], r: '3 canicas' },
    medio: { p: 'Tenía 9 globos y me quedan 7. ¿Cuántos se han ido?', pasos: ['Empieza en 7.', 'Cuenta hasta 9: 8, 9. Son…'], ok: '2', no: ['7', '3', '16'] },
    pista: q => /\+/.test(q.prompt) ? 'Junta primero los dos primeros números. Después añade el otro.' : 'Empieza en el número pequeño y cuenta hasta el grande.',
    reto: () => { const a = rnd(3, 6), b = rnd(1, 3); return n(`Eva tiene ${a} años y su hermano, ${b} más. ¿Cuántos años tiene su hermano?`, a + b, [a, b, a - b], `${a} + ${b} = ${a + b}.`, '¿Quién es mayor? ¿Hay que sumar o quitar?'); },
  },
};

export const LENGUA_1 = {
  vocales: g('Las vocales son a, e, i, o, u. Al decir una palabra despacio, se oyen muy bien.', 'p_n (se come)', ['Di «paaan».', 'La boca se abre mucho: es la a.'], 'pan', 'Di la palabra muy despacio y mira cómo pones la boca.'),
  pbd: g('Estas letras se parecen. La p tiene el palo hacia abajo. La b y la d, hacia arriba: la b mira a la derecha y la d, a la izquierda.', '_ado (juguete con puntos)', ['Di «ddddado».', 'La lengua toca los dientes: es la d.'], 'dado', 'Di la palabra en voz alta. ¿Cómo empieza ese sonido?'),
  formar: g('Las palabras se hacen juntando sílabas, como piezas.', 'Ordena: to - ga', ['Prueba: toga. No es lo que buscas.', 'Dale la vuelta: ga - to.'], 'gato', 'Di las sílabas en voz alta. Prueba a cambiarlas de sitio.', { quita: true }),
  escuchar1: g('Para entender, escucha hasta el final e imagina lo que pasa. Puedes oírlo otra vez.', '«Eva pinta un pez azul.» ¿Qué pinta?', ['Cierra los ojos e imagínalo.', 'Eva pinta un pez.'], 'Un pez', 'Óyelo otra vez. Cierra los ojos e imagínalo.', { quita: false }),
  cortesia: g('Hola, por favor, gracias, perdón y adiós son palabras que ayudan. Y para escuchar, mira a quien habla.', 'Te dan un dibujo', ['Es algo bonito para ti.', 'Le contestas con una palabra amable.'], 'Gracias', '¿Qué te gustaría que te dijeran o te hicieran a ti?'),
  digrafos: g('Dos letras pueden hacer un solo sonido: ch, como en chico, y ll, como en lluvia. La ñ es la n con sombrero.', 'ca_e (por donde van los coches)', ['Di «calle» despacio.', 'En medio suena como en «lluvia».'], 'calle', 'Di la palabra despacio. ¿Suena como en chico, como en lluvia o como en niño?'),
  unoVarios: g('Si hay uno, decimos «gato». Si hay varios, añadimos una s: «gatos». Si acaba en consonante, es: «flores».', 'Dos sol___', ['Hay varios.', 'Acaba en l: se añade -es.'], 'Dos soles', 'Mira la primera palabra. ¿Es uno o son varios?'),
  accion1: g('Hay palabras que nombran, como perro o mesa. Y palabras que dicen lo que se hace, como correr o comer.', '«El gato come.»', ['¿Quién? El gato.', '¿Qué hace? Come.'], 'Come es lo que hace', 'Pregunta: ¿quién es? o ¿qué hace?'),
  signos1: g('Si preguntas, pones ¿ ? Si gritas o te sorprendes, ¡ ! Si solo cuentas algo, un punto.', '«¿Quieres pan?»', ['Espera una respuesta.', 'Lleva un signo al principio y otro al final.'], 'Es una pregunta', 'Dilo en voz alta. ¿Preguntas, te sorprendes o cuentas algo?'),
  orden1: g('Las cosas pasan en orden: primero una, después otra y al final la última.', '¿Qué va primero: comer o poner la mesa?', ['Imagina la hora de la comida.', 'Sin platos no puedes comer.'], 'Poner la mesa', 'Imagínalo como en una película. ¿Qué ves antes?'),
  textos1: g('Escribimos para muchas cosas: la lista ayuda a recordar, el cartel avisa y el cuento cuenta una historia.', '«SILENCIO»', ['Son letras grandes y pocas palabras.', 'Avisa a todos de algo.'], 'Es un cartel', 'Piensa para qué sirve: ¿para avisar, para recordar o para contar una historia?'),
  cuentos1: g('Un cuento tiene un título, unos personajes y algo que les pasa.', '«El patito feo»', ['El título está en la portada.', 'El personaje es un patito.'], 'El patito es el personaje', 'Piensa en un cuento que te guste. ¿Qué ves en él?'),
  adivinanzas: g('Una adivinanza da pistas. Junta todas las pistas: la respuesta tiene que cumplirlas todas.', 'Tengo cuatro patas y hago «guau»', ['Cuatro patas: puede ser una mesa.', 'Pero «guau» solo lo hace uno.'], 'El perro', 'Lee las pistas una a una. ¿Cuál las cumple todas?'),
  compuestas: g('Algunas palabras están hechas con dos: sacapuntas es saca y puntas.', '«Lavamanos»', ['Busca dos palabras dentro.', 'Lava y manos.'], 'lava + manos', 'Di la palabra despacio. ¿Oyes dos palabras dentro?'),
};

export const NATURA_1 = {
  siento1: g('Podemos estar contentos, tristes, enfadados o con miedo. Todo eso es normal, y contarlo ayuda.', 'Mañana es tu cumpleaños', ['Piensas en ello y sonríes.', 'Tienes muchas ganas.'], 'Estás contento', 'Imagina que te pasa a ti. ¿Qué cara pones?'),
  plantas1: g('Una planta tiene raíz, tallo, hojas y, muchas veces, flores y frutos. Necesita agua, luz y aire.', '¿Por qué parte bebe la planta?', ['El agua está en la tierra.', 'Allí está la raíz.'], 'Por la raíz', 'Dibuja una planta en tu cabeza, de abajo arriba.'),
  comida1: g('La comida viene de los animales o de las plantas. Fruta y verdura, todos los días. Los dulces, pocas veces.', '¿De dónde viene el queso?', ['Se hace con leche.', 'La leche la da un animal.'], 'De un animal', 'Piensa en una granja y en una huerta. ¿Dónde lo ves?'),
  mirar1: g('Para saber cómo son las cosas, mira, toca, prueba y dibuja lo que ves.', '¿Se hunde una piedra?', ['Primero digo lo que creo.', 'La meto en agua y lo miro.'], 'Lo compruebo', 'Piensa qué harías tú para averiguarlo.'),
  animales1: g('Mira cómo es un animal: si tiene pelo, plumas o escamas, cuántas patas tiene y cómo se mueve.', '¿Cómo es un pato?', ['Tiene plumas y dos patas.', 'Vuela y también nada.'], 'Es un ave', 'Imagina el animal muy cerca. ¿Cómo es su cuerpo?'),
  materiales1: g('Las cosas están hechas de materiales: madera, papel, tela, metal, plástico o vidrio.', '¿De qué es una camiseta?', ['Es blanda y se dobla.', 'Se puede coser.'], 'De tela', 'Imagina que lo tocas. ¿Está duro, blando, frío, suave?'),
  luz1: g('El Sol y las lámparas dan luz. Cuando tapas la luz, sale una sombra. Cuando algo tiembla, suena.', 'Haces un conejo con las manos en la pared', ['La lámpara da luz.', 'Tus manos la tapan.'], 'Es una sombra', 'Imagina que estás allí. ¿Qué ves y qué oyes?'),
  cuidar1: g('Los animales y las plantas están vivos. Los cuidamos y no les hacemos daño.', 'Ves un nido en un árbol', ['Dentro puede haber huevos.', 'Si lo tocas, los asustas.'], 'Lo miro de lejos', '¿Qué es mejor para ese animal o esa planta?'),
  aparatos1: g('Los aparatos nos ayudan. Los que se enchufan pueden ser peligrosos: los usa un adulto o los usas con él.', '¿Para qué sirve un horno?', ['Da mucho calor.', 'Dentro se hace el pan.'], 'Para cocinar', 'Piensa qué es más seguro y qué te diría un adulto de casa.'),
  mezcla1: g('Al mezclar cosas sale algo nuevo. A veces ves las partes y a veces no. Con calor, el hielo se derrite.', 'Mezclas agua y barro', ['El agua cambia de color.', 'Al rato, el barro baja al fondo.'], 'Se han mezclado', 'Imagina que lo haces en la cocina. ¿Qué ves?'),
  nacer1: g('Unos animales nacen de un huevo y otros, de la barriga de su madre. Las plantas nacen de semillas.', '¿Cómo nace un gatito?', ['Su madre lo lleva dentro.', 'Después le da leche.'], 'De la barriga de la gata', 'Piensa cómo es cuando es muy pequeño.'),
};

export const SOCIALES_1 = {
  escuela1: g('En el cole aprendemos y jugamos juntos. Las normas ayudan a que todos estén bien.', 'Todos quieren la pintura roja', ['Solo hay una.', 'Primero uno y después otro.'], 'La compartís', '¿Qué es mejor para todos los de la clase?'),
  antes1: g('Ayer ya pasó. Hoy es ahora. Mañana aún no ha llegado.', 'Hoy es jueves. ¿Qué día es mañana?', ['Di los días en orden.', 'Después del jueves va el viernes.'], 'Viernes', [[/día/, 'Di los días en orden: lunes, martes, miércoles…'], ['', 'Piensa si ya ha pasado o si todavía no.']]),
  cielo1: g('De día vemos el Sol. De noche está oscuro y vemos la Luna y las estrellas. Vivimos en la Tierra, que es redonda.', '¿Cuándo salen las estrellas?', ['De día el Sol brilla mucho.', 'Cuando se va, se ven.'], 'De noche', 'Imagina que miras por la ventana. ¿Qué ves?'),
  iguales1: g('Cada persona es distinta: en el pelo, la piel, la familia o lo que le gusta. Todas tienen los mismos derechos.', 'Un niño quiere aprender ballet', ['Le gusta bailar.', 'Bailar es para quien quiera.'], 'Claro que puede', '¿Es justo para todos? ¿Cómo te sentirías tú?'),
  oficios1: g('Cada persona hace un trabajo que ayuda a las demás. Mujeres y hombres pueden hacer todos los trabajos.', '¿Quién construye casas?', ['Usa ladrillos y cemento.', 'Lleva casco.'], 'La albañil o el albañil', 'Imagina a esa persona trabajando. ¿Qué tiene en las manos?'),
  transportes1: g('Unos transportes van por tierra, otros por agua y otros por aire.', '¿Por dónde va un helicóptero?', ['Tiene unas aspas que giran.', 'Sube muy alto.'], 'Por el aire', 'Imagínalo moviéndose. ¿Dónde está: en tierra, en el agua o en el aire?'),
  reciclar1: g('Azul, papel. Amarillo, plástico, latas y briks. Verde, vidrio. Y cuidamos el agua y la luz.', '¿Dónde tiras una lata?', ['No es papel ni vidrio.', 'Es un envase.'], 'En el amarillo', [[/tiras/, 'Piensa de qué está hecho.'], ['', '¿Con qué se gasta menos?']]),
  paisajes1: g('Hay sitios de la naturaleza, como el mar o la montaña, y sitios hechos por las personas, como las ciudades.', '¿Qué es un puente?', ['Sirve para cruzar.', 'Lo han construido personas.'], 'Está hecho por personas', 'Imagina una foto de ese sitio. ¿Qué hay?'),
  fiestas1: g('En las fiestas nos juntamos, comemos cosas ricas y hacemos algo especial. En cada sitio hay fiestas distintas.', '¿Qué hacemos el 31 de diciembre?', ['Es la última noche del año.', 'Muchas personas comen 12 uvas.'], 'Celebramos la Nochevieja', 'Piensa en las fiestas de tu cole y de tu casa.'),
  murcia1: g('Tu casa está en una calle, la calle en un pueblo o ciudad, y el pueblo en la Región de Murcia, que está en España.', '¿Está Cartagena en la Región de Murcia?', ['Tiene puerto y playa cerca.', 'Está en nuestra Región.'], 'Sí', 'Tacha primero lo que está muy lejos de aquí.'),
};
