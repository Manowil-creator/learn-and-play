// Ciencias Sociales de 1.º a 6.º: 12 niveles, dos por curso. Hasta la v3.24 iba con Naturaleza en «Conocimiento del medio».
import { rnd, pick, shuffle, pares, may, mc, banco } from './util.js';
import { SOCIALES1, SOCIALES2 } from './primero.js';
import { SOCIALES5, SOCIALES6 } from './tercero.js';
import { SOCIALES7, SOCIALES7B, SOCIALES8, SOCIALES8B } from './cuarto.js';
import { SOCIALES9, SOCIALES9B, SOCIALES10, SOCIALES10B } from './quinto.js';
import { SOCIALES11, SOCIALES11B, SOCIALES12, SOCIALES12B } from './sexto.js';
import { conMas } from './sociales-mas.js';
import { MIN, SOCIALES3, SOCIALES4, SOCIALES4B } from './segundo.js';

// Se pregunta por la sede del gobierno, que es lo que dice la ley en todas: Castilla y León no tiene capital oficial
const CAP = pares('Andalucía,Sevilla;Aragón,Zaragoza;Asturias,Oviedo;Cantabria,Santander;Castilla y León,Valladolid;Castilla-La Mancha,Toledo;Cataluña,Barcelona;Extremadura,Mérida;Galicia,Santiago de Compostela;La Rioja,Logroño;Navarra,Pamplona;País Vasco,Vitoria-Gasteiz;Islas Baleares,Palma;Comunidad Valenciana,Valencia;Región de Murcia,Murcia');
const DE = x => /^(Comunidad|Región)/.test(x) ? 'la ' + x : /^Islas/.test(x) ? 'las ' + x : x, del = x => x.startsWith('País') ? 'del País Vasco' : 'de ' + DE(x);
const comunidad = () => {
  if (Math.random() < .08) return mc('El gobierno de Canarias se turna entre dos ciudades. ¿Cuáles son?', 'Las Palmas y Santa Cruz de Tenerife', ['Las Palmas y Arrecife', 'La Laguna y Santa Cruz de Tenerife', 'Arrecife y Puerto del Rosario'], 'Canarias comparte la capital entre las dos ciudades.');
  const [x, y] = pick(CAP), why = `El gobierno ${del(x)} está en ${y}.${x === 'Región de Murcia' ? ' Su parlamento, la Asamblea Regional, está en Cartagena.' : ''}`;
  return Math.random() < .5 || /Valencia|Murcia/.test(x) ? mc(`¿En qué ciudad está el gobierno ${del(x)}?`, y, x === 'Región de Murcia' ? ['Cartagena', 'Lorca', 'Albacete'] : x === 'Comunidad Valenciana' ? ['Alicante', 'Castellón', 'Elche'] : CAP.map(z => z[1]), why) : mc(`¿De qué comunidad autónoma es el gobierno que está en ${y}?`, x, CAP.map(z => z[0]), why);
};
const EDAD = pares('las hachas de piedra pulida,Prehistoria;los cazadores de mamuts,Prehistoria;las figuras llamadas venus,Prehistoria;las primeras vasijas de barro,Prehistoria;la vida en cuevas,Prehistoria;los primeros animales domésticos,Prehistoria;el poblado de La Bastida en Totana,Prehistoria;las primeras espadas de bronce,Prehistoria;los collares de conchas y dientes,Prehistoria;las agujas de hueso,Prehistoria;los grupos nómadas que seguían a los animales,Prehistoria;las lanzas con punta de sílex,Prehistoria;el arte rupestre de Moratalla,Prehistoria;las primeras semillas sembradas,Prehistoria;la escritura de los sumerios,Edad Antigua;los faraones,Edad Antigua;los Juegos Olímpicos de los griegos,Edad Antigua;Cleopatra,Edad Antigua;Aníbal y sus elefantes,Edad Antigua;las calzadas romanas,Edad Antigua;los barcos fenicios de Mazarrón,Edad Antigua;la fundación de Carthago Nova,Edad Antigua;el Coliseo de Roma,Edad Antigua;las termas,Edad Antigua;el Partenón de Atenas,Edad Antigua;las legiones romanas,Edad Antigua;los jeroglíficos,Edad Antigua;la democracia de Atenas,Edad Antigua;el emperador Augusto,Edad Antigua;los poblados íberos con muralla,Edad Antigua;los caballeros con armadura y torneos,Edad Media;Alfonso X el Sabio,Edad Media;la Alhambra de Granada,Edad Media;la llegada de los musulmanes a la península,Edad Media;la catedral de Burgos,Edad Media;los señores feudales,Edad Media;Carlos I y Felipe II,Edad Moderna;Miguel de Cervantes,Edad Moderna;la Armada Invencible,Edad Moderna;Francisco Salzillo,Edad Moderna;Leonardo da Vinci,Edad Moderna;la conquista de México por Hernán Cortés,Edad Moderna;las pinturas de Altamira,Prehistoria;el descubrimiento del fuego,Prehistoria;los dólmenes,Prehistoria;las herramientas de piedra tallada,Prehistoria;las primeras aldeas de agricultores,Prehistoria;el acueducto de Segovia,Edad Antigua;los gladiadores,Edad Antigua;las pirámides de Egipto,Edad Antigua;el teatro romano de Cartagena,Edad Antigua;la Dama de Elche,Edad Antigua;los castillos con foso,Edad Media;la Mezquita de Córdoba,Edad Media;el Cid,Edad Media;los monjes que copiaban libros a mano,Edad Media;la llegada de Colón a América,Edad Moderna;la primera vuelta al mundo,Edad Moderna;Velázquez,Edad Moderna;la máquina de vapor en las fábricas y el tren,Edad Contemporánea;el teléfono móvil,Edad Contemporánea;la llegada a la Luna,Edad Contemporánea');
const ED = ['Prehistoria', 'Edad Antigua', 'Edad Media', 'Edad Moderna', 'Edad Contemporánea'];
const edad = (...es) => () => { const [c, e] = pick(es.length ? EDAD.filter(x => es.includes(x[1])) : EDAD); return mc(`¿De qué época es esto: ${c}?`, e, ED, `Es de la ${e}. El orden es: ${ED.join(', ')}.`); };


const FAMILIA = banco(`
La hermana de tu madre es tu… | Tía | Prima | Abuela | Sobrina | Y sus hijos son tus primos.
El padre de tu padre es tu… | Abuelo | Tío | Primo | Hermano | Es el papá de tu papá.
Los hijos de tus tíos son tus… | Primos | Hermanos | Abuelos | Sobrinos | Primos y primas.
La madre de tu madre es tu… | Abuela | Tía | Prima | Hermana | Es la mamá de tu mamá.
¿Cómo son las familias? | Muy distintas unas de otras | Todas iguales | Siempre de cuatro | Siempre muy grandes | Hay familias grandes, pequeñas, con uno o con varios adultos. Lo importante es cuidarse.
¿Quién ayuda en casa? | Todos, cada uno en lo que puede | Solo mamá | Solo los abuelos | Nadie | Poner la mesa o recoger los juguetes también es ayudar.
¿Qué dices cuando te dan algo? | Gracias | Adiós | Nada | Más | Dar las gracias es de buena educación.
¿Qué dices si pisas a alguien sin querer? | Perdón | Hola | Gracias | Hasta luego | Pedir perdón ayuda a arreglarlo.
Dos niños quieren el mismo columpio. ¿Qué hacen? | Turnarse | Empujarse | Romperlo | Gritar | Primero uno y luego el otro.
Llega a clase una niña nueva. ¿Qué haces? | Invitarla a jugar | No hablarle | Reírme | Esconder sus cosas | A todos nos gusta que nos reciban bien.
En clase, ¿qué haces si quieres hablar? | Levantar la mano y esperar | Gritar | Subirme a la mesa | Tapar la boca a otro | Así se oye a todos.`);
const TIEMPO1 = banco(`
¿En qué estación hace más calor? | Verano | Invierno | Otoño | Primavera | En verano los días son largos y calurosos.
¿En qué estación caen las hojas de muchos árboles? | Otoño | Verano | Primavera | Invierno | En otoño se ponen amarillas y se caen.
¿En qué estación hace más frío? | Invierno | Verano | Primavera | Otoño | En invierno puede nevar.
¿En qué estación salen muchas flores? | Primavera | Invierno | Otoño | Verano | En primavera llueve y hace buen tiempo.
¿Qué día va después del martes? | Miércoles | Lunes | Jueves | Domingo | Lunes, martes, miércoles, jueves…
¿Qué día va antes del domingo? | Sábado | Lunes | Viernes | Martes | Viernes, sábado, domingo.
¿Cuál es el primer mes del año? | Enero | Diciembre | Marzo | Junio | El año empieza el 1 de enero.
¿Cuál es el último mes del año? | Diciembre | Enero | Noviembre | Agosto | El año termina el 31 de diciembre.
¿Qué mes va después de abril? | Mayo | Marzo | Junio | Julio | Abril, mayo, junio.
¿Qué vemos en el cielo de noche? | La Luna y las estrellas | El Sol | El arcoíris | Las flores | De noche no vemos el Sol.
¿Qué te pones si hace mucho frío? | Un abrigo y un gorro | Un bañador | Unas sandalias | Una camiseta sin mangas | La ropa de abrigo guarda el calor.`);
const VIAL = banco(`
¿Cuándo pueden cruzar los peatones? | Con el muñeco verde | Con el muñeco rojo | Cuando no haya policía | Si van corriendo | El muñeco verde da paso. Aun así, hay que mirar.
¿Por dónde se cruza la calle? | Por el paso de peatones | Entre dos coches | Por una curva | Por la autopista | Las rayas blancas avisan a los coches.
¿Por dónde caminamos en la ciudad? | Por la acera | Por la carretera | Por la vía del tren | Por el carril bici | La acera es para los peatones.
¿Cómo viajas seguro en el coche? | En mi silla y bien abrochado | Solo con el cinturón, sin silla | En brazos de un adulto | De pie entre los asientos | La silla es obligatoria hasta que mides 135 centímetros. Después, el cinturón siempre.
¿Qué número marcas en una emergencia? | El 112 | El 100 | El 000 | El 12 | El 112 funciona en toda la Unión Europea.
Se te cae la pelota a la calle. ¿Qué haces? | Parar y avisar a un adulto | Correr detrás | Cruzar sin mirar | Tirar otra | Un coche puede no verte a tiempo.
¿Qué miras antes de cruzar? | A los dos lados | Al cielo | Al suelo | El móvil | Los coches pueden venir por los dos lados.
Un semáforo tiene luz roja para los coches. ¿Qué hacen? | Parar | Correr más | Pitar | Girar | Rojo es parar y verde es pasar.
¿Dónde esperas el autobús? | En la acera | En la calzada | Entre los coches | En la vía | Y se sube cuando está parado.
Te pierdes en el mercado. ¿Qué haces? | Pedir ayuda a alguien que trabaja allí | Salir a la calle solo | Esconderme | Irme con cualquiera | Ayuda mucho saber tu nombre completo y el teléfono de tu familia.
Vas a pasear de noche por el arcén. ¿Qué conviene llevar? | Algo que brille | Ropa negra | Gafas de sol | Un paraguas cerrado | Los chalecos reflectantes hacen que te vean de lejos.`);
const BARRIO = banco(`
¿Dónde compras el pan? | En la panadería | En la farmacia | En la zapatería | En la biblioteca | Allí lo hornean o lo venden.
¿Dónde te prestan libros? | En la biblioteca | En la farmacia | En el mercado | En el cine | Se devuelven para que los lea otra persona.
¿Dónde vas si estás malo? | Al centro de salud | Al parque | Al ayuntamiento | Al museo | Allí te ve el médico o la médica.
¿Dónde compras las medicinas? | En la farmacia | En la frutería | En la papelería | En la panadería | Tiene una cruz verde en la puerta.
¿De quién son los bancos y los árboles del parque? | De todos | De nadie | Del primero que llega | De los niños | Por eso los cuidamos entre todos.
¿Qué haces con el papel de la merienda en el parque? | Lo tiro a la papelera | Lo tiro al suelo | Lo entierro | Lo dejo en el banco | Así el parque está limpio para todos.
¿Qué es un vecino? | Alguien que vive cerca | Un animal | Un tío lejano | Una calle | Puede vivir en tu edificio o en tu calle.
Un vecino va en silla de ruedas. ¿Qué le ayuda a entrar? | Una rampa | Un escalón alto | Una puerta estrecha | Una alfombra gorda | Las calles tienen que servir para todas las personas.
¿Qué casa está hecha de muchos pisos? | Un edificio | Una cabaña | Una tienda de campaña | Un iglú | Viven varias familias, unas encima de otras.
¿Dónde hay más huertas y menos tráfico? | En el campo | En el centro de la ciudad | En el aeropuerto | En la autopista | En la ciudad hay más edificios, tiendas y coches.
¿Dónde se compra fruta, carne y pescado en muchos puestos juntos? | En el mercado | En la biblioteca | En la estación | En el colegio | Cada puesto vende una cosa.
¿Qué pone en una dirección? | La calle, el número y la ciudad | El color de la casa | El tiempo que hace | La edad | Sirve para que lleguen las cartas y las visitas.`);
const OFICIOS = banco(`
¿Quién apaga los incendios? | Los bomberos | Los médicos | Los panaderos | Los maestros | Van en un camión con agua y escaleras.
¿Quién cura a los animales? | El veterinario | El cartero | El cocinero | El bombero | Es el médico de los animales.
¿Quién lleva las cartas y los paquetes? | La cartera | La dentista | La pintora | La jardinera | Los reparte casa por casa.
¿Quién arregla un grifo que gotea? | El fontanero | El panadero | El peluquero | El pescador | Trabaja con tuberías.
¿Quién construye las casas? | Los albañiles | Los músicos | Los médicos | Los carteros | Ponen ladrillos, suelos y paredes.
¿Quién sale al mar en barco para traer pescado? | La pescadora | La carpintera | La costurera | La piloto | Después el pescado se vende en la lonja y en el mercado.
¿Quién hace muebles de madera? | La carpintera | La panadera | La veterinaria | La taxista | Corta, lija y une las piezas.
¿Puede ser piloto una mujer? ¿Y enfermero un hombre? | Sí, los dos | Solo el piloto | Solo el enfermero | Ninguno | Cualquier persona puede aprender cualquier oficio.
¿Qué transporte lleva a mucha gente por la ciudad? | El autobús | La moto | El patinete | El tractor | Si muchos van juntos, hay menos coches y menos humo.
¿Qué transporte va por el aire? | El avión | El barco | El tren | El camión | Con él se llega pronto muy lejos.
¿Qué transporte lleva mercancías por el mar? | El barco | El tranvía | El autobús | La bici | En el puerto de Cartagena se cargan y descargan muchos.
¿Qué vehículo lleva al hospital a una persona enferma? | La ambulancia | La grúa | El taxi | El camión de la basura | Lleva sirena para que le dejen paso.`);
const ANTES = banco(`
¿Cómo se lavaba la ropa antes de las lavadoras? | A mano, en el lavadero | En el lavavajillas | No se lavaba nunca | En la tienda de informática | Muchos pueblos tenían un lavadero para todos.
¿Con qué se alumbraban antes de la luz eléctrica? | Con velas y candiles | Con linternas de pilas | Con el móvil | Con la tele | El candil quemaba aceite.
¿Qué objeto es más antiguo? | El carro de caballos | El coche | El avión | El ordenador | Durante siglos se viajó en carro.
¿Qué objeto es más moderno? | La tableta | La vela | El botijo | El carro | Tus abuelos no la tenían de pequeños.
¿Quién te puede contar cómo era tu barrio hace 50 años? | Una persona mayor | Un bebé | Un compañero de clase | Nadie | Los recuerdos de los mayores también son historia.
¿Qué usarías para ver cómo vestían tus bisabuelos? | Una foto antigua | Un termómetro | Una calculadora | Un mapa del tiempo | Las fotos nos enseñan el pasado.
Ordena tu vida: ¿qué pasó primero? | Nací | Aprendí a andar | Fui al colegio | Aprendí a leer | Lo primero de todo es nacer.
Ayer fue lunes. ¿Qué día es hoy? | Martes | Domingo | Lunes | Miércoles | Después del lunes va el martes.
¿Qué hacían muchos niños para jugar antes de las consolas? | Peonzas, canicas y comba | Videojuegos | Ver series en el móvil | Nada, no jugaban | Son juegos que todavía divierten.
¿Cómo se hablaba con alguien que vivía lejos antes del teléfono? | Por carta | Por videollamada | Por correo electrónico | Con un audio | Una carta podía tardar muchos días.
¿Para qué servía un botijo? | Para tener agua fresca | Para guardar pan | Para cocinar | Para tocar música | El barro deja salir un poco de agua y así se enfría.
¿Qué significa que algo pasó hace un siglo? | Hace cien años | Hace diez años | Hace un año | Hace mil años | Un siglo son cien años.`);
const RECI = banco(`
¿En qué contenedor va una botella de plástico? | Amarillo | Azul | Verde | Marrón | Al amarillo van envases de plástico, latas y briks.
¿En qué contenedor va un periódico? | Azul | Amarillo | Verde | Marrón | Al azul van el papel y el cartón.
¿En qué contenedor va un tarro de vidrio? | Verde | Azul | Amarillo | Marrón | Al verde van botellas y tarros de vidrio. Las copas y los vasos de cristal no: van a un punto limpio.
¿En qué contenedor va una piel de plátano? | Marrón | Azul | Amarillo | Verde | Al marrón van los restos de comida.
¿En qué contenedor va una lata? | Amarillo | Azul | Verde | Marrón | Las latas son envases de metal.
¿Dónde se llevan las pilas gastadas? | A un punto especial de recogida | Al contenedor azul | Al río | A la basura normal | Contaminan mucho y no se pueden mezclar.
¿Cómo ahorras agua? | Cerrando el grifo al cepillarte | Bañándote dos veces | Dejando el grifo abierto | Regando cuando llueve | Un grifo abierto gasta muchos litros.
¿Qué transporte contamina menos? | La bicicleta | El coche | El avión | La moto | La bici no gasta combustible.
¿Qué transporte va por raíles? | El tren | El autobús | El barco | El avión | Los raíles son las vías.
¿Quién cultiva los alimentos? | El agricultor | El piloto | El dentista | El electricista | Trabaja en el campo.
¿De dónde viene la harina? | Del trigo | De la leche | De la naranja | Del pescado | Se muelen los granos de trigo.
¿De qué se hace el queso? | De leche | De harina | De huevo | De miel | La leche se cuaja y se deja reposar.`);
const TIERRA = banco(`
¿Cuánto tarda la Tierra en girar sobre sí misma? | Un día | Un año | Un mes | Una semana | Ese giro hace el día y la noche.
¿Cuánto tarda la Tierra en dar la vuelta al Sol? | Un año | Un día | Un mes | Una hora | Ese viaje, con la Tierra inclinada, trae las estaciones.
¿Qué es el Sol? | Una estrella | Un planeta | Un satélite | Un cometa | Es la estrella más cercana a la Tierra.
¿Qué es la Luna? | Un satélite | Una estrella | Un planeta | Un cometa | Gira alrededor de la Tierra.
¿Por dónde sale el Sol? | Por el este | Por el oeste | Por el norte | Por el sur | Y se pone por el oeste.
Si miras al norte, ¿qué queda detrás de ti? | El sur | El este | El oeste | El norte | Norte y sur son opuestos.
¿Qué instrumento señala el norte? | La brújula | El reloj | La regla | El termómetro | Su aguja es un imán.
¿Qué es una isla? | Tierra rodeada de agua | Agua rodeada de tierra | Una montaña | Un río | Como Mallorca o Tenerife.
¿Qué es un lago? | Agua rodeada de tierra | Tierra rodeada de agua | Un río corto | Una playa | El agua está quieta y suele ser dulce.
¿Cómo se llama el punto más alto de una montaña? | La cima | La ladera | El pie | El valle | También se llama cumbre.
¿Cómo se llama la zona baja entre montañas? | El valle | La cima | El cabo | La isla | A menudo pasa un río por él.
¿Dónde empieza un río? | En el nacimiento | En la desembocadura | En el mar | En el afluente | Y acaba en la desembocadura.
¿Cómo se llama un río que va a parar a otro río? | Afluente | Lago | Cauce | Orilla | Por ejemplo, el Jarama es afluente del Tajo.`);
// Plano de cuatro por cuatro: columnas de la A a la D, filas del 1 al 4 y el norte arriba
const SITIOS = ['el colegio', 'el parque', 'el museo', 'la farmacia'], casilla = n => 'ABCD'[n % 4] + (Math.floor(n / 4) + 1);
const PLANOS_F = banco(`
¿Qué es un plano? | Un dibujo de un lugar visto desde arriba | Una foto de una persona | Una lista de calles | Un cuento | Como si lo mirara un pájaro.
¿Cómo se dibuja una mesa redonda en el plano de tu clase? | Con un círculo | Con cuatro patas | Con una línea ondulada | No se dibuja | Desde arriba solo se ve el tablero.
En casi todos los mapas, ¿qué hay arriba? | El norte | El sur | El este | El oeste | Por eso el sur está abajo.
Miras al norte. ¿Qué queda a tu derecha? | El este | El oeste | El sur | El norte | Y el oeste, a tu izquierda.
¿Para qué sirve un itinerario? | Para saber por dónde ir | Para saber la hora | Para pesar | Para dibujar caras | Es el camino que vas a seguir, con sus pasos.`);
function plano() {
  if (Math.random() < .2) return PLANOS_F();
  const p = shuffle([...Array(16).keys()]).slice(0, 4), fig = { fig: ['plano', ...p] }, i = rnd(0, 3), t = rnd(0, 2), n = p[i];
  if (t === 0) return mc(`¿En qué casilla está ${SITIOS[i]}?`, casilla(n), [...p.filter(x => x !== n), (n + 1) % 16, (n + 4) % 16].map(casilla), `Primero la letra de arriba y luego el número del lado: ${casilla(n)}.`, fig);
  if (t === 1) return mc(`¿Qué hay en la casilla ${casilla(n)}?`, may(SITIOS[i]), SITIOS.map(may), `Baja por la columna ${casilla(n)[0]} hasta la fila ${casilla(n)[1]}.`, fig);
  const norte = Math.random() < .5, pasos = rnd(1, 3), dirs = [['norte', -4, x => x - 4 * pasos >= 0], ['sur', 4, x => x + 4 * pasos < 16], ['este', 1, x => x % 4 + pasos < 4], ['oeste', -1, x => x % 4 - pasos >= 0]].filter(d => d[2](n));
  if (!dirs.length || norte) { const alto = [...p].sort((a, b) => Math.floor(a / 4) - Math.floor(b / 4)); if (Math.floor(alto[0] / 4) !== Math.floor(alto[1] / 4)) { const k = p.indexOf(alto[0]); return mc('¿Qué está más al norte?', may(SITIOS[k]), SITIOS.map(may), 'El norte está arriba, donde apunta la flecha.', fig); } }
  if (!dirs.length) return PLANOS_F();
  const [d, k] = pick(dirs), fin = n + k * pasos;
  return mc(`Sales ${SITIOS[i].replace(/^el /, 'del ').replace(/^la /, 'de la ')} y avanzas ${pasos} ${pasos === 1 ? 'casilla' : 'casillas'} hacia el ${d}. ¿A qué casilla llegas?`, casilla(fin), [n, n - k * pasos, n + (Math.abs(k) === 4 ? 1 : 4), n + (Math.abs(k) === 4 ? -1 : -4), n + k].filter(x => x >= 0 && x < 16 && x !== fin).map(casilla), `Estás en ${casilla(n)}. El ${d} está ${{ norte: 'arriba', sur: 'abajo', este: 'a la derecha', oeste: 'a la izquierda' }[d]}: llegas a ${casilla(fin)}.`, fig);
}
const TIEMPO5 = banco(`
El agua sube al cielo con el calor. ¿Cómo se llama ese paso? | Evaporación | Condensación | Precipitación | Congelación | El agua líquida pasa a vapor.
El vapor forma nubes al enfriarse. ¿Cómo se llama ese paso? | Condensación | Evaporación | Fusión | Precipitación | El vapor vuelve a ser gotitas de agua.
La lluvia, la nieve y el granizo son… | Precipitaciones | Vientos | Estaciones | Climas | Es agua que cae de las nubes.
¿Qué instrumento mide la temperatura? | El termómetro | La veleta | El pluviómetro | La brújula | La mide en grados.
¿Qué instrumento dice de dónde viene el viento? | La veleta | El termómetro | La balanza | El reloj | Gira con el viento.
¿Qué instrumento mide la lluvia que ha caído? | El pluviómetro | La veleta | El termómetro | La brújula | «Pluvio» viene de lluvia.
«Hoy llueve en Murcia.» ¿De qué habla la frase? | Del tiempo de hoy | Del clima | De una estación | De un paisaje | El tiempo cambia de un día a otro. El clima es cómo suele ser durante muchos años.
¿Qué profesional estudia el tiempo que hará? | La meteoróloga | La astrónoma | La arquitecta | La alcaldesa | Usa satélites, radares y muchos datos.
En el mapa del tiempo hay una nube con rayos. ¿Qué habrá? | Tormenta | Sol | Niebla | Nieve | Cada símbolo se explica en la leyenda.
Cae muchísima lluvia en poco rato. ¿Qué es lo más seguro? | Alejarse de ramblas y ríos | Cruzar la rambla a pie | Bañarse en el río | Aparcar en la rambla | Una rambla seca puede llenarse en minutos.
¿Qué es una rambla? | Un cauce casi siempre seco | Un río muy ancho | Un lago | Una playa | Solo lleva agua cuando llueve mucho. En el sureste hay muchas.
¿Por qué hay que ahorrar agua en Murcia? | Porque llueve poco | Porque no hay grifos | Porque el mar está lejos | Porque sobra | Es una de las zonas más secas de Europa.`);
const PUEBLO = banco(`
¿Quién dirige el ayuntamiento? | El alcalde o la alcaldesa | El rey | El médico | El director del colegio | Lo eligen los concejales que votan los vecinos.
¿Quién ayuda al alcalde en el ayuntamiento? | Los concejales | Los ministros | Los jueces | Los senadores | Cada concejal se ocupa de un tema.
La agricultura y la pesca son del sector… | Primario | Secundario | Terciario | Cuaternario | El primario saca productos de la naturaleza.
Una fábrica de coches es del sector… | Secundario | Primario | Terciario | Agrícola | El secundario transforma materiales en productos.
Una maestra trabaja en el sector… | Terciario | Primario | Secundario | Minero | El terciario da servicios.
Un pescador trabaja en el sector… | Primario | Secundario | Terciario | Industrial | Obtiene alimentos de la naturaleza.
¿Cómo se llama criar animales para obtener alimentos? | Ganadería | Agricultura | Pesca | Minería | Vacas, ovejas, cerdos, gallinas…
¿Qué servicio organiza el ayuntamiento? | La recogida de la basura | Los trenes de todo el país | El ejército | Las leyes de Europa | También los parques, las fiestas y las bibliotecas municipales.
¿Cómo se llama la reunión en la que se decide en el ayuntamiento? | El pleno | El recreo | El juicio | El mercado | Es pública: cualquier vecino puede ir a escuchar.
Quieres que arreglen el parque de tu barrio. ¿Qué puedes hacer? | Pedirlo al ayuntamiento | Pedirlo al rey | Romper lo que queda | No se puede hacer nada | Participar es proponer, votar y cuidar lo que es de todos.
¿Cada cuántos años se eligen los concejales? | Cada 4 | Cada año | Cada 10 | Cada 20 | Votan los vecinos mayores de edad.`);
const RELIEVE = banco(`
¿Cuál es el río más largo de la península ibérica? | El Tajo | El Ebro | El Duero | El Guadalquivir | Pasa por Toledo y acaba en Lisboa.
¿Qué río pasa por Zaragoza? | El Ebro | El Tajo | El Duero | El Miño | Es el más caudaloso de España.
¿Qué río pasa por Sevilla? | El Guadalquivir | El Ebro | El Segura | El Júcar | Acaba en el Atlántico.
¿Qué río pasa por Toledo? | El Tajo | El Ebro | El Miño | El Turia | Rodea casi toda la ciudad antigua.
¿En qué mar desemboca el Ebro? | En el Mediterráneo | En el Atlántico | En el Cantábrico | En el Caribe | Forma un delta en Tarragona.
¿Cuál es la montaña más alta de España? | El Teide | El Mulhacén | El Aneto | Peñalara | Mide 3715 metros y está en Tenerife.
¿Cuál es la montaña más alta de la península? | El Mulhacén | El Teide | El Aneto | Almanzor | Está en Sierra Nevada, Granada.
¿Qué montañas separan España de Francia? | Los Pirineos | Los Alpes | Sierra Morena | La Cordillera Cantábrica | Su pico más alto es el Aneto.
¿Cuántas comunidades autónomas tiene España? | 17 | 15 | 19 | 50 | Y dos ciudades autónomas: Ceuta y Melilla.
¿Cuántas provincias tiene España? | 50 | 17 | 52 | 40 | Hay 50 provincias repartidas en 17 comunidades.
¿Qué océano baña las Islas Canarias? | El Atlántico | El Índico | El Pacífico | El Ártico | Están frente a la costa de África.
¿Qué mar baña las Islas Baleares? | El Mediterráneo | El Cantábrico | El Caribe | El Báltico | Mallorca, Menorca, Ibiza y Formentera.
¿Qué río pasa por la ciudad de Murcia? | El Segura | El Ebro | El Tajo | El Guadalquivir | Riega la huerta y acaba en el Mediterráneo, en Guardamar.
¿Con qué país limita España al oeste? | Con Portugal | Con Francia | Con Italia | Con Marruecos | Comparten la península ibérica.`);
const REGION = banco(`
¿Cuántos municipios tiene la Región de Murcia? | 45 | 8 | 17 | 200 | Algunos son Murcia, Cartagena, Lorca, Yecla o Águilas.
¿Qué día es el Día de la Región de Murcia? | El 9 de junio | El 12 de octubre | El 6 de diciembre | El 1 de enero | Recuerda el Estatuto de Autonomía, de 1982.
¿Qué hay en la bandera de la Región de Murcia? | Castillos y coronas | Barcos y anclas | Limones y hojas | Leones y torres | Tiene cuatro castillos y siete coronas sobre fondo rojo.
¿Dónde se reúne la Asamblea Regional, el parlamento de Murcia? | En Cartagena | En Lorca | En Madrid | En Yecla | El gobierno está en la ciudad de Murcia, y la Asamblea, en Cartagena.
¿Qué río riega la huerta de Murcia? | El Segura | El Tajo | El Ebro | El Miño | Nace en la sierra de Segura, en Jaén.
¿Qué separa el Mar Menor del Mediterráneo? | La Manga | El río Segura | Sierra Espuña | Un puerto | Es una franja de arena de unos 22 kilómetros.
¿Dónde está el pico más alto de la Región de Murcia? | En el macizo de Revolcadores | En La Manga | En la huerta | En Cabo de Palos | Pasa de los 2000 metros y está en Moratalla, al noroeste.
¿Qué parque regional es famoso por sus pinares? | Sierra Espuña | Doñana | El Teide | Los Picos de Europa | Casi no quedaban árboles y se replantó hace más de cien años.
¿Quién hacía figuras y pasos de Semana Santa en Murcia en el siglo XVIII? | Francisco Salzillo | Pablo Picasso | Isaac Peral | Antoni Gaudí | Fue un escultor nacido en Murcia. Su museo está en la ciudad.
¿Quién inventó un submarino eléctrico en 1888? | Isaac Peral | Francisco Salzillo | Miguel de Cervantes | Cristóbal Colón | Nació en Cartagena, y el submarino se puede ver en un museo de la ciudad.
¿Qué escritora de Cartagena fue la primera mujer con sillón en la Real Academia Española? | Carmen Conde | Gloria Fuertes | Rosalía de Castro | Clara Campoamor | Ingresó en 1979. También fue maestra.
¿Con qué hoja se hacen los paparajotes? | Con hoja de limonero | Con lechuga | Con hoja de parra | Con col | Se rebozan y se fríen, pero la hoja no se come.
¿Qué fiesta de Murcia recuerda la vida de la huerta? | El Bando de la Huerta | Las Fallas | Los Sanfermines | La Tomatina | Es en primavera, después de Semana Santa.
¿Quiénes resuelven los problemas de riego en la huerta de Murcia? | El Consejo de Hombres Buenos | El Consejo de Ministros | Los bomberos | La policía | Juzga desde hace siglos, hablando. Es Patrimonio de la Humanidad desde 2009.
¿Con qué comunidad limita Murcia al este? | Con la Comunidad Valenciana | Con Andalucía | Con Aragón | Con Extremadura | Por allí se llega a Alicante.
¿Qué plato se hacía en la costa del Mar Menor con arroz y pescado? | El caldero | El cocido madrileño | La fabada | El gazpacho andaluz | Lo cocinaban los pescadores en un caldero, y de ahí viene su nombre.`);
const HIST_A = banco(`
¿Con qué empieza la Historia y termina la Prehistoria? | Con la escritura | Con el fuego | Con la rueda | Con el hierro | Desde entonces hay textos que cuentan lo que pasó.
¿En qué vivían primero las personas de la Prehistoria? | En cuevas y chozas | En castillos | En pisos | En villas romanas | Cazaban y se iban moviendo.
¿Qué cambió en el Neolítico? | Empezaron la agricultura y la ganadería | Se inventó la imprenta | Llegaron los trenes | Se hicieron castillos | Dejaron de moverse y nacieron las aldeas.
¿Dónde están las pinturas de Altamira? | En Cantabria | En Sevilla | En Mallorca | En Madrid | Son bisontes pintados hace miles de años.
¿Qué lengua trajeron los romanos a Hispania? | El latín | El griego | El árabe | El inglés | De ella viene el castellano.
¿Para qué servía un acueducto? | Para llevar agua | Para ver luchas | Para rezar | Para guardar trigo | El de Segovia tiene unos 2000 años.
¿Cómo llamaban los romanos a la península ibérica? | Hispania | Al-Ándalus | Castilla | Galia | De ahí viene «España».
¿Qué ciudad de la Región de Murcia se llamó Carthago Nova? | Cartagena | Lorca | Murcia | Caravaca | Los romanos construyeron allí un gran teatro que se puede visitar.
¿Por qué se quedaron a vivir en un sitio en el Neolítico? | Para cuidar los cultivos y los animales | Porque no sabían andar | Para ver el mar | Porque había castillos | Con la agricultura ya no hacía falta moverse para buscar comida.
¿Cómo sabemos cómo vivían en la Prehistoria, si no escribían? | Por los restos que encontramos | Por sus libros | Por sus cartas | Por las fotos | Herramientas, huesos y pinturas son fuentes históricas.`);
const DINERO = banco(`
Tienes 10 euros y quieres ahorrar para un juego de 30. ¿Qué haces? | Guardar un poco cada semana | Gastarlos hoy | Pedir prestado siempre | Tirarlos | Ahorrar es guardar ahora para usarlo después.
¿Qué es una necesidad y no un capricho? | La comida | Un juguete más | Unas chuches | Una funda para el móvil | Necesitamos comida, agua, casa, ropa y salud.
¿Para qué sirve un anuncio? | Para que quieras comprar | Para enseñarte a leer | Para ayudar en casa | Para dar la hora | Por eso cuenta lo bueno y casi nunca lo malo.
Dos yogures iguales: uno cuesta 2 euros y otro 1. ¿Qué miras antes de elegir? | La cantidad y la calidad | El color de la tapa | El dibujo | La música del anuncio | Comparar ayuda a gastar mejor.
¿Qué es un presupuesto? | Un plan de lo que entra y lo que se gasta | Un regalo | Una moneda antigua | Un billete | Ayuda a no gastar más de lo que se tiene.
¿Con qué se pagan los colegios y los hospitales públicos? | Con los impuestos | Con las propinas | Con sorteos | Con nada, son gratis para todos | Todos ponemos una parte, y así los puede usar cualquiera.
Se te rompe la mochila por una costura. ¿Qué gasta menos? | Coserla | Comprar otra | Comprar dos | Tirarla | Reparar ahorra dinero y basura.
Quieres comprar algo en una aplicación. ¿Qué haces antes? | Preguntar a mi familia | Pulsar rápido | Poner la tarjeta de mamá | Nada | Comprar en internet también gasta dinero de verdad.
¿Qué te dan al comprar, por si hay que devolverlo? | El tique | La bolsa | Un caramelo | La percha | El tique demuestra dónde, cuándo y por cuánto lo compraste.
¿Qué es comprar productos de cercanía? | Comprar lo que se produce cerca | Comprar lo más caro | Comprar de noche | Comprar por internet | Viajan menos kilómetros y ayudan a quien trabaja en la zona.
Una persona trabaja y cada mes recibe dinero. ¿Cómo se llama? | Salario | Impuesto | Deuda | Regalo | También se dice sueldo.
Pides 5 euros prestados. ¿Qué tienes ahora? | Una deuda de 5 euros | Un ahorro de 5 euros | Un salario | Un impuesto | Lo prestado hay que devolverlo.`);
const SOLAR = banco(`
¿Qué es el Sistema Solar? | El Sol y lo que gira a su alrededor | La Tierra y la Luna | Todas las estrellas | Solo los planetas | Planetas, satélites, asteroides y cometas.
¿Cuál es el planeta más grande? | Júpiter | La Tierra | Marte | Mercurio | Dentro cabrían más de mil Tierras.
Si la Tierra fuera una canica, ¿cómo sería el Sol? | Una bola de más de un metro | Otra canica igual | Una pelota de tenis | Una naranja | El Sol es unas 109 veces más ancho que la Tierra.
El Sol y la Luna parecen iguales de grandes en el cielo. ¿Por qué? | La Luna está mucho más cerca | Miden lo mismo | El Sol se encoge | La Luna crece | Lo que está cerca parece más grande.
¿Por qué hace tanto frío en Neptuno? | Está muy lejos del Sol | Está cubierto de árboles | Es muy pequeño | No gira | Le llega muy poca luz y calor.
¿Cuál tarda más en dar la vuelta al Sol? | Neptuno | La Tierra | Marte | Mercurio | Cuanto más lejos del Sol, más largo es el camino y más despacio va.
¿Qué planeta tiene suelo de roca, como la Tierra? | Marte | Júpiter | Saturno | Neptuno | Los otros tres son gigantes de gas o de hielo.
Observas la Luna un mes. ¿Por qué cambia de forma? | Vemos más o menos parte iluminada | Se rompe y se arregla | La tapan las nubes | Cambia de tamaño | Son las fases de la Luna.
¿Cuánto tarda en repetirse la luna llena? | Casi un mes | Un día | Una semana | Un año | Unos 29 días y medio.
¿Qué pasa en un eclipse de Sol? | La Luna tapa el Sol | El Sol se apaga | La Tierra tapa el Sol | Una nube tapa el Sol | La Luna se pone entre el Sol y la Tierra. No se mira nunca sin protección.
¿Por qué hay verano e invierno? | La Tierra gira inclinada | La Tierra se acerca al Sol en verano | El Sol calienta menos en invierno | La Luna da frío | Según la época, el Sol nos da más de frente o más de lado.
¿Cuánto tarda en llegarnos la luz del Sol? | Unos 8 minutos | Un segundo | Un día | Un año | La luz va rapidísimo, pero el Sol está a 150 millones de kilómetros.
¿Con qué se ven mejor los anillos de Saturno? | Con un telescopio | Con un microscopio | Con una lupa | A simple vista | El telescopio sirve para mirar lo que está muy lejos.`);
const HIST_M = banco(`
¿En qué año llegaron los musulmanes a la península? | En el 711 | En el 1492 | En el 1812 | En el 100 | Llamaron Al-Ándalus a su territorio.
¿Qué construyeron los musulmanes en Granada? | La Alhambra | El acueducto | El Escorial | La Sagrada Familia | Es un palacio y una fortaleza.
¿Quién trabajaba la tierra del señor en la Edad Media? | Los campesinos | Los caballeros | Los obispos | Los reyes | Le daban parte de la cosecha.
¿Qué camino recorrían muchos peregrinos en la Edad Media? | El de Santiago | El de la Seda | El Transcantábrico | El Camino del Cid | Termina en Santiago de Compostela.
¿Para qué se construían los castillos? | Para defenderse | Para guardar barcos | Para dar clase | Para ver teatro | Tenían murallas, torres y a veces foso.
¿Quiénes copiaban los libros a mano en la Edad Media? | Los monjes y monjas | Los campesinos | Los soldados | Los comerciantes | Aún no había imprenta en Europa.
¿Qué tres religiones convivieron en ciudades como Toledo? | Cristiana, judía y musulmana | Cristiana, budista e hindú | Judía, griega y romana | Musulmana, egipcia y romana | Compartieron conocimientos de ciencia, medicina y arte.
¿Qué cultivos y técnicas mejoraron los musulmanes en la huerta de Murcia? | El riego con acequias | El cultivo del maíz | Los tractores | Los invernaderos de plástico | Muchas acequias siguen llevando agua del Segura.
¿Qué reino terminó en 1492 con la llegada de los Reyes Católicos? | El reino nazarí de Granada | El Imperio romano | El reino de Portugal | El reino de Francia | Fue el último territorio de Al-Ándalus.`);
const FUENTES = banco(`
¿Qué es una fuente histórica? | Algo que nos informa del pasado | Un manantial | Un libro de cuentos | Una estatua nueva | Puede ser un objeto, un edificio, un texto o un recuerdo.
¿Cuál es una fuente escrita? | Una carta de un rey | Una vasija | Un hueso | Una muralla | Las fuentes escritas se leen.
¿Cuál es una fuente oral? | El relato de tu abuela | Una moneda | Un castillo | Un mapa | Oral quiere decir que se cuenta de palabra.
Encuentras una moneda romana en el campo. ¿Qué haces? | No llevármela y avisar | Venderla | Pintarla | Tirarla | Si se saca de su sitio, se pierde información. El patrimonio es de todos.
Dos crónicas cuentan la misma batalla de forma distinta. ¿Qué hace un historiador? | Comparar las dos y buscar más datos | Creer la más larga | Romper una | Inventar otra | Cada autor tenía su punto de vista.
¿Cómo se llama quien excava para estudiar el pasado? | Arqueóloga | Astrónoma | Geóloga | Bióloga | Trabaja con cuidado y apunta dónde estaba cada cosa.
¿Por qué hay pocos nombres de mujeres en los libros antiguos? | Porque casi no se escribía sobre ellas | Porque no trabajaban | Porque no existían | Porque no sabían nada | Cultivaban, tejían, curaban y a veces gobernaban, pero se contó poco.
¿Qué hacían muchas monjas en los monasterios medievales? | Copiar libros y cuidar enfermos | Conducir trenes | Navegar a América | Trabajar en fábricas | Los monasterios guardaban muchos libros.
¿Cuándo hay noticia escrita del pueblo gitano en la península por primera vez? | En 1425 | En el año 100 | En 1978 | En 711 | Un documento del rey Alfonso V les dejaba viajar por sus tierras.
¿De dónde partió hace siglos el pueblo gitano? | Del norte de la India | De Egipto | De América | De Noruega | Durante mucho tiempo se creyó que venían de Egipto, y no era así.
¿Qué nos dice que en el siglo XVIII se encerrara a miles de personas por ser gitanas? | Que sufrieron una gran injusticia | Que eran pocas | Que querían irse | Que no vivían aquí | Fue en 1749. Conocerlo ayuda a que no se repita.
¿Dónde se conservan los documentos antiguos? | En un archivo | En una farmacia | En un mercado | En una piscina | Se guardan sin luz fuerte ni humedad.
Los colores de un castillo pueden haberse perdido. ¿Cómo se investiga? | Buscando restos de pintura | Preguntando a un caballero | Pintándolo de nuevo | No se puede saber nada | Los restos pequeños también son pistas.`);
const CONST5 = banco(`
¿Cuál es la ley más importante de España? | La Constitución | El Código de Circulación | El Estatuto del colegio | El Quijote | Se aprobó en 1978.
¿En qué año se aprobó la Constitución española actual? | 1978 | 1812 | 1939 | 2002 | Cada 6 de diciembre se celebra.
¿Quién hace las leyes en España? | Las Cortes: Congreso y Senado | Los jueces | El rey | Los alcaldes | Es el poder legislativo.
¿Quién juzga si se cumplen las leyes? | Los jueces | Los ministros | Los diputados | Los concejales | Es el poder judicial.
¿A qué edad se puede votar en España? | A los 18 | A los 16 | A los 21 | A los 14 | Es la mayoría de edad.
¿Qué clima tiene inviernos suaves y veranos secos y calurosos? | El mediterráneo | El oceánico | El de montaña | El polar | Es el de casi toda la costa este y sur.
¿Qué clima tiene lluvias todo el año y temperaturas suaves? | El oceánico | El mediterráneo | El desértico | El de montaña | Es el del norte de España.
¿Cómo es el clima del sureste, en Murcia y Almería? | Muy seco, casi semidesértico | Lluvioso todo el año | Frío y con nieve | Suave y muy húmedo | Se llama semiárido: es la zona de España donde menos llueve.
¿Cuál es el océano más grande? | El Pacífico | El Atlántico | El Índico | El Ártico | Ocupa casi un tercio del planeta.
¿Cuál es el continente más grande? | Asia | África | América | Europa | Allí vive más de la mitad de la población mundial.
¿Qué línea divide la Tierra en norte y sur? | El ecuador | El meridiano de Greenwich | El trópico | El eje | Es una línea imaginaria.
¿Cuál es la moneda de España? | El euro | La peseta | El dólar | La libra | La peseta se usó hasta 2002.
¿Cuál es el río más largo de Europa? | El Volga | El Danubio | El Tajo | El Rin | Está en Rusia y acaba en el mar Caspio.`);
// Situarse y orientarse en el mapa, en vez de listas de capitales
const MAPA = banco(`
Viajas de Madrid a Lisboa. ¿Hacia dónde vas? | Hacia el oeste | Hacia el este | Hacia el norte | Hacia el sur | Portugal está al oeste de España, y Lisboa es su capital.
Viajas de Madrid a Londres. ¿Hacia dónde vas? | Hacia el norte | Hacia el sur | Hacia el oeste | Hacia el este | Londres es la capital del Reino Unido, al norte de España.
Viajas en barco de Barcelona a Roma. ¿Qué mar cruzas? | El Mediterráneo | El Cantábrico | El mar del Norte | El mar Negro | Roma es la capital de Italia.
Cruzas los Pirineos hacia el norte. ¿A qué país llegas? | A Francia | A Portugal | A Marruecos | A Italia | Su capital es París.
Cruzas el estrecho de Gibraltar hacia el sur. ¿A qué continente llegas? | A África | A Asia | A América | A Oceanía | Llegas a Marruecos, a solo 14 kilómetros.
¿Qué países tocan con España en la península ibérica o los Pirineos? | Portugal, Francia y Andorra | Italia, Francia y Suiza | Portugal, Irlanda y Bélgica | Francia, Alemania y Andorra | En África, Ceuta y Melilla limitan con Marruecos.
Vuelas de España a México. ¿Qué océano cruzas? | El Atlántico | El Pacífico | El Índico | El Ártico | México está en América del Norte.
¿Qué océano hay entre Asia y América? | El Pacífico | El Atlántico | El Índico | El Antártico | Es el más grande del mundo.
¿En qué continente están Kenia, Egipto y Senegal? | En África | En Asia | En América | En Europa | África está al sur de Europa.
¿En qué continente están Japón, India y China? | En Asia | En África | En América | En Oceanía | Asia está al este de Europa.
¿En qué continente están Brasil, Perú y Canadá? | En América | En África | En Asia | En Europa | América está al oeste, al otro lado del Atlántico.
¿En qué continente están Australia y Nueva Zelanda? | En Oceanía | En Asia | En América | En África | Allí es verano cuando aquí es invierno.
En un mapa, 1 cm son 100 km. Dos ciudades están a 5 cm. ¿A cuántos kilómetros están? | 500 | 5 | 50 | 105 | 5 × 100 = 500 kilómetros en línea recta.
¿Para qué sirve la leyenda de un mapa? | Para saber qué significa cada símbolo | Para contar una historia antigua | Para saber quién lo dibujó | Para medir distancias | Las distancias se miden con la escala.
Sales de la Región de Murcia hacia el oeste. ¿A qué comunidad llegas? | A Andalucía | A Cataluña | A Galicia | A Aragón | Granada y Almería están al oeste de Murcia.
Sales de la Región de Murcia hacia el norte. ¿A qué comunidad llegas? | A Castilla-La Mancha | A Andalucía | A Extremadura | A Cataluña | Al norte está la provincia de Albacete.
¿Qué mar baña la costa de la Región de Murcia? | El Mediterráneo | El Cantábrico | El Atlántico | El mar del Norte | Es la costa sureste de España.
Quieres ver nieve en agosto. ¿Hacia dónde viajas? | Al sur de Argentina | Al sur de Italia | A Cuba | A Marruecos | En el hemisferio sur es invierno cuando aquí es verano.`);
const HIST6 = banco(`
¿En qué año llegó Colón a América? | 1492 | 1808 | 711 | 1978 | Partió de Palos de la Frontera, en Huelva.
¿Quiénes apoyaron el viaje de Colón? | Los Reyes Católicos | Los romanos | Napoleón | Felipe VI | Isabel de Castilla y Fernando de Aragón.
¿Qué expedición dio la primera vuelta al mundo? | La de Magallanes y Elcano | La de Colón | La de Marco Polo | La de Hernán Cortés | Terminó en 1522.
¿Quién pintó «Las meninas»? | Velázquez | Goya | Picasso | Dalí | Está en el Museo del Prado.
¿Quién pintó el «Guernica»? | Picasso | Velázquez | Goya | Sorolla | Denuncia un bombardeo de 1937.
¿Qué inventó Gutenberg en Europa? | La imprenta de tipos móviles | El teléfono | La brújula | El tren | Permitió hacer muchos libros.
¿Contra quién luchó España en la Guerra de la Independencia? | Contra Napoleón | Contra Roma | Contra Portugal | Contra Colón | Empezó en 1808.
¿Cómo se llamó a la Constitución de Cádiz de 1812? | La Pepa | La Lola | La Magna | La Real | Se aprobó el día de San José.
¿Qué máquina impulsó la Revolución Industrial? | La de vapor | El ordenador | El molino de viento | La imprenta | Movía fábricas y trenes.
¿Entre qué años fue la Guerra Civil española? | 1936 y 1939 | 1914 y 1918 | 1808 y 1814 | 1975 y 1978 | Después hubo una dictadura hasta 1975.
¿Quién consiguió en 1931 el voto de las mujeres en España, con su defensa en las Cortes? | Clara Campoamor | Isabel la Católica | Rosalía de Castro | Agustina de Aragón | Votaron en unas elecciones generales por primera vez en 1933.
¿En qué año entró España en la actual Unión Europea? | 1986 | 1978 | 2002 | 1939 | Entró a la vez que Portugal.
¿En qué ciudad está la sede principal de la Comisión Europea? | Bruselas | Madrid | Roma | Viena | Está en Bélgica.
¿Quién ganó dos premios Nobel por investigar la radiactividad y sus elementos? | Marie Curie | Isaac Newton | Ada Lovelace | Santiago Ramón y Cajal | Uno de Física y otro de Química.`);
const ECONOMIA = banco(`
¿Qué fruta produce la Región de Murcia más que ninguna otra zona de España? | El limón | El plátano | La cereza | La piña | Más de la mitad del campo de limoneros de España está en la Región.
¿Qué arroz murciano tiene denominación de origen? | El de Calasparra | El de Lorca | El de Yecla | El de Águilas | Crece junto al río Segura, con agua que corre.
¿Qué se produce con denominación de origen en Jumilla, Yecla y Bullas? | Vino | Arroz | Queso azul | Azafrán | Son las tres denominaciones de vino de la Región.
Una fábrica de conservas mete alcachofas en botes. ¿De qué sector es? | Secundario | Primario | Terciario | Ninguno | Transforma lo que da el campo.
Un hotel de La Manga es del sector… | Terciario | Primario | Secundario | Minero | El turismo es un servicio.
Una agricultora de Torre Pacheco que cultiva melones trabaja en el sector… | Primario | Secundario | Terciario | Industrial | Obtiene productos de la tierra.
¿Qué se sacaba de las minas de La Unión? | Plomo y plata | Petróleo | Diamantes | Sal de mesa | Hoy se recuerda con un festival de cante flamenco.
¿Por qué es importante el puerto de Cartagena? | Por él entran y salen muchas mercancías | Es el único de España | Solo sirve para pescar | Está en un río | Mueve sobre todo petróleo, gas y lo que se saca de ellos.
Un tomate viaja del campo a tu mesa. ¿Cuál es el orden? | Agricultor, transporte, tienda | Tienda, agricultor, transporte | Transporte, tienda, agricultor | Tienda, transporte, agricultor | Cada paso da trabajo y suma algo al precio.
¿Qué es exportar? | Vender a otros países | Comprar a otros países | Guardar en un almacén | Regalar | Las frutas y verduras de Murcia se exportan a muchos países de Europa.
¿Qué es una empresa? | Una organización que ofrece bienes o servicios | Una calle | Una ley | Un impuesto | Puede tener una sola persona o miles.
Los regantes usan goteo en vez de inundar el campo. ¿Qué consiguen? | Gastar menos agua | Que llueva más | Que crezca la sal | Gastar más agua | El agua cae gota a gota junto a la raíz.
¿Qué pide un cultivo que respeta el Mar Menor? | Usar menos abono y no dejar que llegue al agua | Regar de día con mucha agua | Tirar los restos a la rambla | Usar más abono | Lo que se echa en el campo puede acabar en la laguna.`);
const EUROPA = banco(`
¿Cuántos países forman la Unión Europea? | 27 | 12 | 50 | 17 | Eran 28 hasta que salió el Reino Unido, en 2020.
¿Qué día es el Día de Europa? | El 9 de mayo | El 1 de enero | El 12 de octubre | El 25 de abril | Recuerda una propuesta de 1950 para que los países trabajaran juntos.
¿Cómo es la bandera de la Unión Europea? | Azul con doce estrellas | Roja con siete coronas | Verde con un círculo | Blanca con una cruz | Las doce estrellas en círculo no son el número de países: significan unión.
¿Cuál es el lema de la Unión Europea? | Unida en la diversidad | Todos iguales | Plus ultra | Siempre adelante | Países y lenguas distintos que trabajan juntos.
¿Qué país NO está en la Unión Europea? | Suiza | Portugal | Francia | Italia | Suiza está en el centro de Europa, pero no es miembro.
¿Para qué nació lo que hoy es la Unión Europea? | Para evitar más guerras entre vecinos | Para hacer un solo idioma | Para jugar al fútbol | Para tener un rey | Empezó después de la Segunda Guerra Mundial.
¿Quién elige a los diputados del Parlamento Europeo? | La ciudadanía, votando | El rey | Los jueces | Los embajadores | Se vota cada cinco años.
Eres española y quieres estudiar en Italia. ¿Qué te permite la Unión Europea? | Vivir y estudiar allí | Solo ir un día | Nada | Ir si pagas una multa | Quien tiene la nacionalidad de un país de la Unión puede vivir en los demás.
¿Qué ventaja tiene compartir el euro? | No hay que cambiar dinero al viajar | Todo es gratis | Los precios son iguales | No hay impuestos | Lo usan muchos países de la Unión, aunque no todos.
¿Qué número de emergencias vale en toda la Unión Europea? | El 112 | El 911 | El 091 | El 000 | Es gratis desde cualquier teléfono.
¿Cuántas lenguas oficiales tiene la Unión Europea? | 24 | 1 | 5 | 100 | El español es una de ellas.
¿Qué organización reúne a casi todos los países del mundo? | Las Naciones Unidas | La Unión Europea | El Ayuntamiento | El Senado | Trabaja por la paz y los derechos humanos.`);
const CAMBIO = banco(`
¿Qué gas calienta el planeta cuando hay demasiado? | El dióxido de carbono | El oxígeno | El nitrógeno | El helio | Sale al quemar carbón, petróleo y gas.
¿Qué ayuda a frenar el cambio climático? | Usar energías renovables | Quemar más carbón | Talar bosques | Usar más el coche | Así se emiten menos gases.
¿Qué está pasando con la temperatura media de la Tierra? | Está subiendo | Está bajando mucho | No ha cambiado nunca | Cambia de un día a otro | Se sabe por mediciones de más de cien años en todo el mundo.
¿Qué le pasa al nivel del mar cuando se derrite el hielo de tierra firme? | Sube | Baja | Desaparece | Se vuelve dulce | El agua de los glaciares acaba en el mar.
¿Qué efecto se espera del cambio climático en el sureste de España? | Más sequías y olas de calor | Más nieve | Más selvas | Ríos más grandes | Es una de las zonas de Europa con más riesgo.
¿Por qué ayudan los árboles? | Toman dióxido de carbono del aire | Dan petróleo | Calientan el aire | Gastan oxígeno y nada más | Por eso se protegen los bosques y se plantan más.
Un día de enero hace mucho frío. ¿Significa que no hay cambio climático? | No, un día es tiempo y no clima | Sí, seguro | Sí, si nieva | Sí, si es lunes | El clima se mide con muchos años, no con un día.
¿Qué viaje de 3 kilómetros emite menos gases? | En bici | En coche | En moto | En taxi | La bici solo usa tu energía.
¿Qué gasta menos agua y energía? | Comer lo que hay antes de que se estropee | Tirar comida | Comprar de más | Dejar la nevera abierta | Producir comida gasta agua, tierra y energía.
¿Quién puede actuar contra el cambio climático? | Los gobiernos, las empresas y las personas | Solo los niños | Nadie | Solo los científicos | Lo más grande depende de decisiones entre muchos países.
¿Qué es la huella ecológica? | Lo que gastamos y dejamos en el planeta | La marca de un zapato | La pisada de un oso | Un sello de correos | Cuanto más consumimos, mayor es.
¿Qué es el desarrollo sostenible? | Vivir bien sin gastar lo que necesitarán otros después | Construir sin parar | No usar nada | Volver a las cuevas | Piensa también en quienes vendrán.`);

// Cada tema: [nombre, preguntas, su guía en js/guias/]
const SOCIALES_BASE = [
  { nombre: 'Mi familia, el cole, el cielo y la calle', temas: [['la familia y la clase', FAMILIA, 'familia', MIN], ['las estaciones y el calendario', TIEMPO1, 'estaciones', MIN], ['seguros por la calle', VIAL, 'vial', MIN], ...SOCIALES1] },
  { nombre: 'Mi barrio, oficios, transportes y paisajes', temas: [['el barrio', BARRIO, 'barrio', MIN], ['seguros por la calle', VIAL, 'vial', MIN], ['las estaciones y el calendario', TIEMPO1, 'estaciones', MIN], ...SOCIALES2] },
  { nombre: 'Convivir, el cielo, oficios y antes y ahora', temas: [['oficios y transportes', OFICIOS, 'oficios', MIN], ['antes y ahora', ANTES, 'antes', MIN], ...SOCIALES3, ['el barrio', BARRIO, 'barrio', MIN]] },
  { nombre: 'Paisajes, mi pueblo y reciclar', temas: [['reciclaje y productos', RECI, 'reciclaje', MIN], ...SOCIALES4, ['oficios y transportes', OFICIOS, 'oficios', MIN], ['antes y ahora', ANTES, 'antes', MIN], ...SOCIALES4B] },
  { nombre: 'La Tierra, el relieve, el agua y los planos', temas: [['la Tierra y el paisaje', TIERRA, 'tierra', MIN], ['planos y caminos', plano, 'planos', MIN], ['el tiempo y el agua', TIEMPO5, 'tiempo', MIN], ...SOCIALES5] },
  { nombre: 'El municipio, los trabajos y vivir juntos', temas: [['el municipio y los trabajos', PUEBLO, 'municipio', MIN], ['planos y caminos', plano, 'planos', MIN], ['la Tierra y el paisaje', TIERRA, 'tierra', MIN], ['el tiempo y el agua', TIEMPO5, 'tiempo', MIN], ...SOCIALES6] },
  { nombre: 'España, los climas, la población y los trabajos', temas: [['comunidades autónomas', comunidad, 'comunidades', MIN], ['la Región de Murcia', REGION, 'region', MIN], ['ríos y montañas', RELIEVE, 'relieve', MIN], ...SOCIALES7, ...SOCIALES7B] },
  { nombre: 'Prehistoria, Roma y cuidar el planeta', temas: [['Prehistoria y Edad Antigua', HIST_A, 'antigua', MIN], ['las edades de la historia', edad('Prehistoria', 'Edad Antigua'), 'edades', MIN], ['el dinero y las compras', DINERO, 'dinero', MIN], ['la Región de Murcia', REGION, 'region', MIN], ...SOCIALES8, ...SOCIALES8B] },
  { nombre: 'El espacio, el relieve, los climas y la Edad Media', temas: [['el Sistema Solar', SOLAR, 'solar', MIN], ['la Edad Media', HIST_M, 'media', MIN], ['cómo se conoce el pasado', FUENTES, 'fuentes', MIN], ...SOCIALES9, ...SOCIALES9B] },
  { nombre: 'Democracia, población, economía y convivencia', temas: [['leyes, climas y geografía', CONST5, 'gobierno', MIN], ['orientarse en el mapa', MAPA, 'mapa', MIN], ['las edades de la historia', edad('Edad Antigua', 'Edad Media', 'Edad Moderna'), 'edades', MIN], ...SOCIALES10, ...SOCIALES10B] },
  { nombre: 'De la Edad Moderna a la democracia', temas: [['historia moderna', HIST6, 'moderna', MIN], ['la economía de la Región', ECONOMIA, 'economia', MIN], ['las edades de la historia', edad(), 'edades', MIN], ...SOCIALES11, ...SOCIALES11B] },
  { nombre: 'Europa, el planeta, la economía y convivir', temas: [['la Unión Europea', EUROPA, 'europa', MIN], ['el cambio climático', CAMBIO, 'cambio', MIN], ['historia moderna', HIST6, 'moderna', MIN], ['orientarse en el mapa', MAPA, 'mapa', MIN], ...SOCIALES12, ...SOCIALES12B] },
];
export const SOCIALES = SOCIALES_BASE.map(n => ({ ...n, temas: n.temas.map(([t, f, id, ...x]) => [t, conMas(f, id), id, ...x]) }));
