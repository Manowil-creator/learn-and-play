// Los niveles del robot Tuerca: seis mundos de ocho. Mapas y programas se escriben como explica robot.js.
// t: título; p: qué hay que hacer (se lee en voz alta); h: pista; m: mapas (el mismo programa tiene que servir en todos); b: órdenes que se pueden usar;
// max: cuántas caben; sol: una solución corta; ini: programa con el que empieza. tests/robot.test.mjs comprueba que todos se pueden resolver y que el tope obliga a usar la idea nueva.
// El progreso se guarda con el id (letra del mundo y número): si se cambia un nivel de sitio, conservar su id.
const FLECHAS = ['N', 'S', 'E', 'O'], GIROS = ['A', 'I', 'D'];
const mundo = (id, n, idea, desde, ic, obst, suelo, niveles) => ({ id, n, idea, desde, ic, obst, suelo, niveles: niveles.map((x, i) => ({ ...x, id: id + (i + 1), m: [x.m].flat() })) });

export const MUNDOS = [
  mundo('p', 'Primeros pasos', 'Pon las órdenes en fila', 1, 'seedling', 'tree', ['#c9f2b0', '#b5e79a'], [
    { t: 'Hasta la bandera', p: 'Lleva a Tuerca hasta la bandera. Toca la flecha dos veces y dale a «¡Ya!».', h: 'La bandera está a la derecha, a dos pasos.', m: '>.F', b: FLECHAS, max: 6, sol: 'E E' },
    { t: 'Dobla la esquina', p: 'Ahora la bandera está más abajo.', h: 'Primero, a la derecha. Luego, abajo.', m: '>../..F', b: FLECHAS, max: 6, sol: 'E E S' },
    { t: 'Un árbol en medio', p: 'Hay un árbol. Da un rodeo para llegar a la bandera.', h: 'Baja, pasa por debajo del árbol y vuelve a subir.', m: '>#F/...', b: FLECHAS, max: 8, sol: 'S E E N' },
    { t: 'La primera pila', p: 'Tuerca necesita pilas. Pasa por encima de la pila y ve a la bandera.', h: 'Ve primero hacia la pila, por arriba.', m: '>.*/..F', b: FLECHAS, max: 8, sol: 'E E S' },
    { t: 'Sube y baja', p: 'Coge la pila de arriba y baja a la bandera.', h: 'Sube, ve hasta la pila y baja por el otro lado.', m: '..*./>##./...F', b: FLECHAS, max: 10, sol: 'N E E E S S' },
    { t: 'El desvío', p: 'La bandera está cerca, pero falta la pila. Busca el camino.', h: 'Ve a la derecha y sube antes de volver a la izquierda.', m: 'F.#./.*../##../>...', b: FLECHAS, max: 12, sol: 'E E N N O O N' },
    { t: 'Dos pilas', p: 'Hay dos pilas. Piensa cuál coges primero.', h: 'Sube a por la de arriba, vuelve a bajar y coge la otra.', m: '*..F/.##./>..*', b: FLECHAS, max: 14, sol: 'N N S S E E E N N' },
    { t: 'El gran paseo', p: 'Coge las dos pilas y llega a la bandera. Es largo: ve por partes.', h: 'Primero la pila de abajo. Luego, sube por la izquierda a por la otra.', m: 'F#.*/...#/.#../*..^', b: FLECHAS, max: 18, sol: 'O O O N N E E N E O S O O N' },
  ]),
  mundo('e', 'Caza errores', 'Encuentra el fallo y arréglalo', 1, 'target', 'pine', ['#ffe3b8', '#ffd59a'], [
    { t: 'Una flecha rara', p: 'Este programa ya está hecho, pero falla. Toca la orden que está mal, bórrala y pon la buena.', h: 'Mira la segunda orden. ¿Hacia dónde tiene que ir?', m: '>../..F', b: FLECHAS, max: 6, ini: 'E S S', sol: 'E E S' },
    { t: 'Falta algo', p: 'Dale a «¡Ya!» y mira dónde se para Tuerca. ¿Qué falta?', h: 'Se queda a un paso de la bandera.', m: '>.#/#../#.F', b: FLECHAS, max: 6, ini: 'E S E', sol: 'E S E S' },
    { t: 'Sobra una', p: 'Tuerca se pasa de largo y choca. Quita lo que sobra.', h: 'Cuenta los pasos que hay hasta la bandera.', m: '>..F', b: FLECHAS, max: 6, ini: 'E E E E', sol: 'E E E' },
    { t: 'Al revés', p: 'Están todas las órdenes, pero en mal orden.', h: 'Lo primero que hay que hacer es bajar.', m: '>#./..F', b: FLECHAS, max: 6, ini: 'E S E', sol: 'S E E' },
    { t: 'La pila olvidada', p: 'Tuerca llega a la bandera, pero se deja la pila. Cambia el camino.', h: 'Ve primero a la derecha y baja después.', m: '>.*/.../..F', b: FLECHAS, max: 8, ini: 'S S E E', sol: 'E E S S' },
    { t: 'Paso a paso', p: 'Usa el botón «Paso» para ver las órdenes de una en una y pillar el fallo.', h: 'La tercera orden manda a Tuerca hacia abajo, y ahí hay algo.', m: '.#.F/..*./>#..', b: FLECHAS, max: 8, ini: 'N E S E N', sol: 'N E E E N' },
    { t: 'Dos cambiadas', p: 'Hay dos órdenes en el sitio de la otra.', h: 'Mira la cuarta y la quinta.', m: '#..*/>.#./#..F', b: FLECHAS, max: 9, ini: 'E N E S E S', sol: 'E N E E S S' },
    { t: 'Doble avería', p: 'Aquí hay dos fallos: falta una orden y sobra otra.', h: 'Después de coger la pila tiene que bajar dos veces.', m: '*.#F/.#../>..#', b: FLECHAS, max: 12, ini: 'N N S E E N N E N', sol: 'N N S S E E N E N' },
  ]),
  mundo('r', 'Repite', 'Di una vez lo que se repite', 2, 'repeat', 'snowman', ['#dff3ff', '#c7e8fb'], [
    { t: 'Seis pasos', p: 'Solo caben tres órdenes. Usa «Repite», mete dentro una flecha y sube el número.', h: 'Repite 6 veces: derecha.', m: '>.....F', b: [...FLECHAS, 'rep'], max: 3, sol: '6(E)' },
    { t: 'Dos tramos', p: 'Primero un lado y luego el otro. Usa dos «Repite».', h: 'Para salir del primer «Repite», toca el hueco de fuera.', m: '>.../###./###./###F', b: [...FLECHAS, 'rep'], max: 4, sol: '3(E) 3(S)' },
    { t: 'La escalera', p: 'Dentro de «Repite» caben varias órdenes. ¿Qué se repite en una escalera?', h: 'Derecha y abajo, tres veces.', m: '>.##/#..#/##../###F', b: [...FLECHAS, 'rep'], max: 4, sol: '3(E S)' },
    { t: 'Escalones largos', p: 'Sube la escalera. Cada escalón mide dos pasos.', h: 'Cada escalón es: derecha, derecha, arriba.', m: '######F/####.../##...##/>..####', b: [...FLECHAS, 'rep'], max: 5, sol: '3(E E N)' },
    { t: 'Ida y vuelta', p: 'Coge la pila y vuelve por abajo.', h: 'Son tres tramos rectos. Cuenta los pasos de cada uno.', m: '>....*/#####./F.....', b: [...FLECHAS, 'rep'], max: 6, sol: '5(E) 2(S) 5(O)' },
    { t: 'Sube a por pilas', p: 'Hay una pila encima de cada hueco. ¿Qué haces igual todas las veces?', h: 'Sube, baja y avanza dos pasos. Y otra vez igual.', m: '*#*#*##/>.....F', b: [...FLECHAS, 'rep'], max: 6, sol: '3(N S E E)' },
    { t: 'Uno dentro de otro', p: 'Un «Repite» puede ir dentro de otro «Repite».', h: 'Repite 2 veces: tres a la derecha y dos abajo.', m: '>..*###/###.###/###...*/######./######F', b: [...FLECHAS, 'rep'], max: 6, sol: '2(3(E) 2(S))' },
    { t: 'La serpiente', p: 'Recorre todo el campo como una serpiente y no dejes ninguna pila.', h: 'Ve a un lado, baja, ve al otro lado y baja. Eso se hace dos veces.', m: '>...*/*..../....*/*..../F....', b: [...FLECHAS, 'rep'], max: 8, sol: '2(4(E) S 4(O) S)' },
  ]),
  mundo('g', 'Giros y saltos', 'Ponte en el lugar de Tuerca', 3, 'compass', 'rock', ['#ffe9d6', '#ffdcbf'], [
    { t: 'Media esquina', p: 'Ahora Tuerca avanza hacia donde mira. Para cambiar de lado, tiene que girar.', h: 'Avanza dos veces, gira a la izquierda y avanza.', m: '##F/>..', b: GIROS, max: 6, sol: 'A A I A' },
    { t: 'Dos giros', p: 'Sube, gira y sigue hasta la bandera.', h: 'Si Tuerca mira hacia arriba, su derecha es la tuya.', m: '..F/.#./^#.', b: GIROS, max: 7, sol: 'A A D A A' },
    { t: 'Media vuelta', p: 'La pila está detrás de Tuerca. ¿Cómo se da la vuelta?', h: 'Dos giros seguidos hacia el mismo lado dan media vuelta.', m: '*>F', b: GIROS, max: 9, sol: 'D D A D D A A' },
    { t: '¡A saltar!', p: 'Con «Salta», Tuerca pasa por encima de una roca y cae al otro lado.', h: 'Salta la roca y da un paso más.', m: '>#.F', b: [...GIROS, 'J'], max: 4, sol: 'J A' },
    { t: 'La vuelta al lago', p: 'Coge las dos pilas de las esquinas. ¿Qué se repite?', h: 'En cada lado: dos pasos y un giro.', m: '>.*/.#./F.*', b: [...GIROS, 'rep'], max: 5, sol: '3(2(A) D)' },
    { t: 'Tres saltos', p: 'Un salto detrás de otro. No te olvides del último paso.', h: 'Repite 3 veces «Salta» y luego avanza.', m: '>#*#*#*F', b: [...GIROS, 'J', 'rep'], max: 3, sol: '3(J) A' },
    { t: 'Escalera con giros', p: 'Sube la escalera. Al acabar cada escalón, Tuerca tiene que mirar otra vez hacia delante.', h: 'Avanza, gira a la izquierda, avanza y gira a la derecha.', m: '###F/##../#..#/>.##', b: [...GIROS, 'rep'], max: 6, sol: '3(A I A D)' },
    { t: 'El cañón', p: 'Avanza, gira, salta y vuelve a girar. Busca lo que se repite.', h: 'Son dos trozos iguales. Escribe uno y repítelo.', m: '>.*.###/#######/###.*../#######/######F', b: [...GIROS, 'J', 'rep'], max: 7, sol: '2(3(A) D J I)' },
  ]),
  mundo('d', 'Tuerca decide', 'Si pasa esto, haz aquello', 4, 'question', 'rock', ['#e5dbff', '#d6c8fb'], [
    { t: 'Vale para los dos', p: 'Hay dos mapas y un solo programa. «Hasta la bandera» repite sin que cuentes los pasos.', h: 'Hasta la bandera: avanza.', m: ['>..F', '>.....F'], b: [...GIROS, 'U'], max: 3, sol: 'U(A)' },
    { t: 'Si hay una roca', p: 'Las rocas cambian de sitio en cada mapa. Que Tuerca mire y decida: ¿salta o avanza?', h: 'Si hay algo delante, salta. Si no, avanza.', m: ['>.#.F', '>#..F'], b: [...GIROS, 'J', 'U', '?r'], max: 5, sol: 'U(?r(J|A))' },
    { t: 'La baldosa azul', p: 'En la baldosa azul hay que girar a la izquierda.', h: 'Avanza y, después, si pisas azul, gira a la izquierda.', m: ['##F/>.a', '#F#/#.#/>a#'], b: [...GIROS, 'U', '?a'], max: 5, sol: 'U(A ?a(I|))' },
    { t: 'Azul y naranja', p: 'Azul, a la izquierda. Naranja, a la derecha.', h: 'Hacen falta dos preguntas, una detrás de otra, después de avanzar.', m: ['##n.F/##.##/>.a##', '>.n##/##.##/##a.F'], b: [...GIROS, 'U', '?a', '?n'], max: 7, sol: 'U(A ?a(I|) ?n(D|))' },
    { t: 'El caracol', p: 'Sigue el pasillo. Cuando Tuerca no pueda seguir, que gire a la derecha.', h: 'Si hay algo delante, gira a la derecha. Si no, avanza.', m: ['>.../###./F...', '>..../####./..F#./.###./.....'], b: [...GIROS, 'U', '?r'], max: 5, sol: 'U(?r(D|A))' },
    { t: 'Gira y salta', p: 'Aquí hay baldosas azules para girar a la derecha y rocas para saltar.', h: 'Primero mira si pisas azul. Después, mira si hay algo delante.', m: ['>#.a/###./###F', '>.a/##./###/##F'], b: [...GIROS, 'J', 'U', '?r', '?a'], max: 7, sol: 'U(?a(D|) ?r(J|A))' },
    { t: 'Una pregunta dentro de otra', p: 'Si no puede seguir, Tuerca mira la baldosa: en la azul gira a la izquierda; en las demás, a la derecha.', h: 'Mete la pregunta de la baldosa dentro del «sí» de la pregunta del obstáculo.', m: ['>..##/##.##/##a.F', '##..F/##.##/>.a##'], b: [...GIROS, 'U', '?r', '?a'], max: 7, sol: 'U(?r(?a(I|D)|A))' },
    { t: 'Tres mapas', p: 'Un programa para tres mapas: baldosas azules a la izquierda, naranjas a la derecha y rocas que saltar.', h: 'Primero las dos baldosas. Al final, salta o avanza.', m: ['##n#F/##.##/>#a##', '>.n##/#####/##a.F', '>.#.F'], b: [...GIROS, 'J', 'U', '?r', '?a', '?n'], max: 9, sol: 'U(?a(I|) ?n(D|) ?r(J|A))' },
  ]),
  mundo('f', 'Mis órdenes', 'Inventa una orden nueva', 5, 'bulb', 'rock', ['#c5f6fa', '#aeeaf0'], [
    { t: 'Tu primera orden', p: '«Mi orden» ya sabe saltar y avanzar. Úsala dos veces.', h: 'Mi orden, gira a la derecha y mi orden otra vez.', m: '>#..###/#######/###.###/###F###', b: [...GIROS, 'J', 'M'], max: 5, ini: '{J A} ', sol: '{J A} M D M' },
    { t: 'Enséñale tú', p: 'Ahora la escribes tú. Mira qué trozo sale tres veces.', h: 'Mi orden es: salta y avanza. Entre una y otra, Tuerca gira.', m: '>#..###/#######/###.###/###.#.F', b: [...GIROS, 'J', 'M'], max: 7, sol: '{J A} M D M I M' },
    { t: 'Un fallo, tres averías', p: 'El programa está bien, pero «Mi orden» tiene un fallo. Arréglalo una vez y se arregla en todas partes.', h: 'Hay una roca justo delante. ¿Qué va primero, avanzar o saltar?', m: '>#..###/#######/###*###/###.#.F', b: [...GIROS, 'J', 'M'], max: 7, ini: '{A J} M D M I M', sol: '{J A} M D M I M' },
    { t: 'Asómate a por la pila', p: 'Enseña a Tuerca a subir a por la pila, volver a bajar y quedarse mirando como al principio.', h: 'Mi orden: izquierda, avanza, media vuelta, avanza, izquierda.', m: '#*#*#/>...F', b: [...GIROS, 'M'], max: 13, sol: '{I A D D A I} A M A A M A' },
    { t: 'El camino largo', p: 'El mismo trozo sale cuatro veces. Escríbelo una.', h: 'Mi orden es la de antes: salta y avanza. Solo cambian los giros.', m: '>#..###/#######/###*###/###.#.*/#######/######./######F', b: [...GIROS, 'J', 'M'], max: 9, sol: '{J A} M D M I M D M' },
    { t: 'Dos vueltas', p: 'Da una vuelta entera en cada plaza para coger las pilas.', h: 'Mi orden es la vuelta: repite 4 veces avanza y gira a la derecha.', m: '>....F/**#**#', b: [...GIROS, 'rep', 'M'], max: 10, sol: '{4(A D)} M 3(A) M 2(A)' },
    { t: 'Una orden lista', p: '«Mi orden» también puede decidir. Tiene que servir en los dos mapas.', h: 'Mi orden: si hay algo delante, salta; si no, avanza. Tres veces, giro y dos veces.', m: ['>.#..#/####.#/######/####F#', '>#..#./######/#####./#####F'], b: [...GIROS, 'J', 'rep', '?r', 'M'], max: 9, sol: '{?r(J|A)} 3(M) D 2(M)' },
    { t: 'La gran misión', p: 'Junta todo: las baldosas azules avisan de que hay una pila arriba.', h: 'Hasta la bandera: avanza y, si pisas azul, haz tu orden de coger la pila.', m: ['#*##*#/>a..aF', '##**#/>.aaF'], b: [...GIROS, 'U', '?a', 'M'], max: 11, sol: '{I A D D A I} U(A ?a(M|))' },
  ]),
];
export const NIVELES = MUNDOS.flatMap(m => m.niveles.map(n => ({ ...n, mundo: m })));
