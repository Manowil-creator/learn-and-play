// Cuentos de Ciencias Sociales
import { v, haz, E, Q, A, L, F, C, txt, an, caja, camino, flecha, linea, veces } from './escena.js';

const tierra = (cx, sol = 'izq') => A('globe-showing-europe-africa', cx - 55, 40, 110) + `<path d="${sol === 'izq' ? `M${cx} 42A53 53 0 0 1 ${cx} 148Z` : `M${cx} 42A53 53 0 0 0 ${cx} 148Z`}" fill="#1d1440" opacity=".55"/>`;

export const CUENTOS_SOCIALES = [
  { n: '¿Quién apaga el Sol?', temas: ['cielo', 'cielo1', 'tierra'], v: [
    v('Todas las noches, Gata Cósmica se pregunta lo mismo: ¿quién apaga el Sol?', () => E('noche', Q('gata', 4, 92), A('crescent-moon', 240, 30, 80))),
    v('Sube a su nave para verlo. ¡Sorpresa! El Sol está encendido.', () => E('espacio', A('sun', 10, 40, 110), tierra(250), A('rocket', 150, 110, 46))),
    v('El Sol ilumina solo la mitad de la Tierra que tiene delante.', () => E('espacio', A('sun', 10, 40, 110), tierra(250), txt(212, 180, 'día', 20, '#fff'), txt(286, 180, 'noche', 20, '#fff')), haz('¿Qué pasa en la mitad oscura?', 'Es de noche', ['Es de día'], 'Allí no llega la luz.', '¡Es de noche! Y en la otra mitad, a la vez, es de día.')),
    v('La Tierra no para: da vueltas como una peonza. Tarda 24 horas en dar una entera: un día.', () => E('espacio', A('sun', 10, 40, 110), tierra(250), camino('M190 30Q250 -8 312 30M300 16l12 14-18 4', C.amar, 5))),
    v('Así que nadie apaga el Sol.', () => E('espacio', Q('gata', 4, 92), tierra(240)), haz('¿Por qué se hace de noche?', 'Porque la Tierra gira', ['Porque el Sol se apaga'], '¿Quién daba vueltas como una peonza?', '¡Porque gira! Mientras tú duermes, el Sol ilumina a otros niños.')),
  ] },
  { n: 'El baúl de los años', temas: ['siglos3'], v: [
    v('Memo la Elefanta nunca olvida. Guarda los años en cajas para no perderlos.', () => E('casa', Q('elefanta', 4, 96), caja(160, 70, 150, 80, C.amar), txt(235, 118, 'años', 26))),
    v('Mete 10 años en una caja: es una década. Tú aún no has llenado muchas.', () => E('casa', Q('elefanta', 4, 96), caja(150, 80, 180, 60, C.amar), veces(10, i => `<circle cx="${168 + i * 16}" cy="110" r="6" fill="#d92b45" stroke="#1d1440" stroke-width="2"/>`), L(240, 50, '10 años', { z: 20 }))),
    v('Con 10 décadas llena un baúl entero: es un siglo.', () => E('casa', Q('elefanta', 4, 96), caja(150, 60, 180, 90, C.morado), veces(10, i => caja(160 + i % 5 * 33, 72 + Math.floor(i / 5) * 36, 28, 28, C.amar, 4))), haz('¿Cuántos años son un siglo?', '100', ['10', '1000'], '10 cajas con 10 años cada una.', '¡100 años! Más o menos, lo que vivirían tu bisabuela y sus recuerdos.')),
    v('Y si no estabas allí, ¿cómo sabes lo que pasó? Con pistas: fotos, cartas, objetos y lo que cuentan los mayores. Se llaman fuentes.', () => E('casa', A('camera', 30, 70, 66), A('scroll', 112, 70, 66), A('key', 194, 70, 66), A('old-woman', 272, 64, 76))),
  ] },
  { n: 'La cuerda de la historia', temas: ['edades', 'linea4'], v: [
    v('Memo la Elefanta tiende una cuerda muy larga. En ella cuelga la historia, desde lo más antiguo hasta hoy.', () => E('bosque', Q('elefanta', 4, 90), linea(110, 345, 80, [['antes', .1, 16], ['hoy', .95, 16]]))),
    v('Primero, la Prehistoria: la gente aún no sabía escribir. Vivía en cuevas y pintaba animales.', () => E('noche', A('fire', 40, 90, 70), A('deer', 150, 76, 84), A('mountain', 256, 70, 90))),
    v('Alguien inventa la escritura y empieza la Edad Antigua: Egipto, Grecia y Roma.', () => E('mar', A('scroll', 40, 80, 70), A('classical-building', 160, 40, 120))),
    v('Después llega la Edad Media, con castillos y caballeros.', () => E('bosque', caja(120, 60, 120, 98, C.gris, 0), veces(4, i => caja(120 + i * 32, 44, 22, 18, C.gris, 0)), caja(166, 108, 28, 50, C.cas, 0), A('horse-face', 270, 96, 60), A('shield', 40, 90, 60)), haz('¿Qué va antes en la cuerda?', 'Los romanos', ['Los castillos con caballeros'], 'Roma es de la Edad Antigua.', '¡Los romanos! Los castillos vinieron después.')),
    v('Los barcos cruzan el océano y llegan a América: Edad Moderna. Y desde las fábricas y las revoluciones hasta hoy, Edad Contemporánea. ¡La tuya!', () => E('mar', A('sailboat', 40, 60, 90), A('locomotive', 160, 80, 74), A('mobile-phone', 270, 80, 66))),
    v('Tira de la cuerda.', () => E('bosque', linea(20, 340, 70, [['Prehist.', .08, 13], ['Antigua', .3, 13], ['?', .52, 20], ['Moderna', .74, 13], ['Contemp.', .93, 13]])), haz('¿Qué edad falta en medio?', 'Edad Media', ['Edad del Futuro'], 'Su nombre lo dice: está en el medio.', '¡Edad Media! Ya tienes la historia ordenada.')),
  ] },
  { n: 'El camino de una barra de pan', temas: ['municipio', 'sectores4', 'productos3'], v: [
    v('Lola compra una barra de pan. ¿Cuánta gente ha trabajado para que llegue hasta ella?', () => E('casa', Q('bubbles', 4, 92), A('baguette-bread', 190, 60, 90))),
    v('Una agricultora siembra trigo y lo recoge. Saca algo de la naturaleza: es el sector primario.', () => E('bosque', A('farmer', 30, 70, 92), A('tractor', 180, 60, 100))),
    v('Un panadero convierte el trigo hecho harina en pan. Transforma una cosa en otra: es el sector secundario.', () => E('casa', A('cook', 30, 66, 92), flecha(140, 110, 190, 110), A('baguette-bread', 210, 70, 80))),
    v('Un repartidor lo lleva y una tendera lo vende. No fabrican nada: dan un servicio. Es el sector terciario.', () => E('bosque', A('delivery-truck', 30, 70, 90), A('convenience-store', 190, 50, 110))),
    v('¿Y una pescadora?', () => E('mar', A('sailboat', 40, 50, 100), A('fish', 200, 110, 60), A('fish', 270, 124, 50)), haz('¿En qué sector trabaja?', 'En el primario', ['En el secundario', 'En el terciario'], 'Saca los peces del mar.', '¡Primario! Saca algo de la naturaleza.')),
    v('¿Y una maestra?', () => E('aula', A('teacher', 60, 60, 100), A('books', 220, 90, 60)), haz('¿En qué sector trabaja?', 'En el terciario', ['En el primario', 'En el secundario'], 'No saca ni fabrica nada: ayuda a los demás.', '¡Terciario! Da un servicio.')),
  ] },
];
