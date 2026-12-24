// Conocimiento del medio de 1.º a 6.º: 12 niveles, dos por curso.
import { rnd, pick, pares, may, mc, banco } from './util.js';

const CLASE = { mamífero: 'tiene pelo y da leche a sus crías', ave: 'tiene plumas y pico y pone huevos', reptil: 'tiene la piel con escamas', anfibio: 'de pequeño vive en el agua y de mayor también en tierra', pez: 'vive en el agua y respira por branquias', insecto: 'tiene seis patas' };
const ANI = pares('perro,mamífero;águila,ave;serpiente,reptil;rana,anfibio;atún,pez;abeja,insecto;delfín,mamífero;pingüino,ave;cocodrilo,reptil;salamandra,anfibio;tiburón,pez;mariposa,insecto;murciélago,mamífero;tortuga,reptil;sapo,anfibio;avestruz,ave;hormiga,insecto;ballena,mamífero;gallina,ave;lagartija,reptil;sardina,pez;mosca,insecto;caballo,mamífero;búho,ave;tritón,anfibio;escarabajo,insecto;foca,mamífero;trucha,pez');
const animal = () => { const [x, c] = pick(ANI); return mc(`¿Qué tipo de animal es: ${x}?`, may(c), Object.keys(CLASE).map(may), `${may(x)} es ${c}: ${/^(ballena|delfín)$/.test(x) ? 'respira con pulmones y da leche a sus crías' : CLASE[c]}.`); };
const COME = pares('león,carnívoro;vaca,herbívoro;oso pardo,omnívoro;conejo,herbívoro;lobo,carnívoro;cerdo,omnívoro;jirafa,herbívoro;águila,carnívoro;tiburón blanco,carnívoro;oveja,herbívoro;ser humano,omnívoro;caballo,herbívoro');
const comida = () => { const [a, c] = pick(COME); return mc(`Por lo que come, el animal «${a}» es…`, may(c), ['Carnívoro', 'Herbívoro', 'Omnívoro', 'Vegetal'], `${{ carnívoro: 'Come otros animales', herbívoro: 'Come plantas', omnívoro: 'Come plantas y animales' }[c]}: es ${c}.`); };
const CUE = pares('el corazón,bombea la sangre;los pulmones,permiten respirar;el estómago,digiere los alimentos;el cerebro,controla el cuerpo y piensa;los huesos,sostienen el cuerpo;los riñones,limpian la sangre;los ojos,permiten ver;los oídos,permiten oír;la piel,protege el cuerpo y siente el tacto;los músculos,mueven el cuerpo');
const cuerpo = () => { const [o, f] = pick(CUE); return Math.random() < .5 ? mc(`¿Qué hace${/^los/.test(o) ? 'n' : ''} ${o}?`, may(f), CUE.map(x => may(x[1])), `${may(o)} ${f}.`) : mc(`¿Qué parte del cuerpo hace esto: ${f.replace('sostienen', 'sostener').replace('bombea', 'bombear').replace('permiten', 'permitir').replace('digiere', 'digerir').replace('controla el cuerpo y piensa', 'controlar el cuerpo y pensar').replace('limpian', 'limpiar').replace('protege el cuerpo y siente', 'proteger el cuerpo y sentir').replace('mueven', 'mover')}?`, may(o), CUE.map(x => may(x[0])), `${may(o)} ${f}.`); };
const PLA = pares('La raíz,absorbe el agua del suelo;El tallo,sostiene la planta y lleva el agua a las hojas;Las hojas,fabrican el alimento con la luz;La flor,sirve para que la planta tenga semillas;El fruto,protege las semillas');
const planta = () => { const [n, f] = pick(PLA); return mc(`¿Qué parte de la planta hace esto? «${may(f)}».`, n, [...PLA.map(x => x[0]), 'La maceta'], `${n} ${f}.`); };
// Se pregunta por la sede del gobierno, que es lo que dice la ley en todas: Castilla y León no tiene capital oficial
const CAP = pares('Andalucía,Sevilla;Aragón,Zaragoza;Asturias,Oviedo;Cantabria,Santander;Castilla y León,Valladolid;Castilla-La Mancha,Toledo;Cataluña,Barcelona;Extremadura,Mérida;Galicia,Santiago de Compostela;La Rioja,Logroño;Navarra,Pamplona;País Vasco,Vitoria-Gasteiz;Islas Baleares,Palma;Comunidad Valenciana,Valencia;Región de Murcia,Murcia');
const DE = x => /^(Comunidad|Región)/.test(x) ? 'la ' + x : /^Islas/.test(x) ? 'las ' + x : x, del = x => x.startsWith('País') ? 'del País Vasco' : 'de ' + DE(x);
const comunidad = () => {
  if (Math.random() < .08) return mc('El gobierno de Canarias se turna entre dos ciudades. ¿Cuáles son?', 'Las Palmas y Santa Cruz de Tenerife', ['Las Palmas y Arrecife', 'La Laguna y Santa Cruz de Tenerife', 'Arrecife y Puerto del Rosario'], 'Canarias comparte la capital entre las dos ciudades.');
  const [x, y] = pick(CAP), why = `El gobierno ${del(x)} está en ${y}.${x === 'Región de Murcia' ? ' Su parlamento, la Asamblea Regional, está en Cartagena.' : ''}`;
  return Math.random() < .5 || /Valencia|Murcia/.test(x) ? mc(`¿En qué ciudad está el gobierno ${del(x)}?`, y, x === 'Región de Murcia' ? ['Cartagena', 'Lorca', 'Albacete'] : x === 'Comunidad Valenciana' ? ['Alicante', 'Castellón', 'Elche'] : CAP.map(z => z[1]), why) : mc(`¿De qué comunidad autónoma es el gobierno que está en ${y}?`, x, CAP.map(z => z[0]), why);
};
const EDAD = pares('las pinturas de Altamira,Prehistoria;el descubrimiento del fuego,Prehistoria;los dólmenes,Prehistoria;las herramientas de piedra tallada,Prehistoria;las primeras aldeas de agricultores,Prehistoria;el acueducto de Segovia,Edad Antigua;los gladiadores,Edad Antigua;las pirámides de Egipto,Edad Antigua;el teatro romano de Cartagena,Edad Antigua;la Dama de Elche,Edad Antigua;los castillos con foso,Edad Media;la Mezquita de Córdoba,Edad Media;el Cid,Edad Media;los monjes que copiaban libros a mano,Edad Media;la llegada de Colón a América,Edad Moderna;la primera vuelta al mundo,Edad Moderna;Velázquez,Edad Moderna;la máquina de vapor en las fábricas y el tren,Edad Contemporánea;el teléfono móvil,Edad Contemporánea;la llegada a la Luna,Edad Contemporánea');
const ED = ['Prehistoria', 'Edad Antigua', 'Edad Media', 'Edad Moderna', 'Edad Contemporánea'];
const edad = (...es) => () => { const [c, e] = pick(es.length ? EDAD.filter(x => es.includes(x[1])) : EDAD); return mc(`¿De qué época es esto: ${c}?`, e, ED, `Es de la ${e}. El orden es: ${ED.join(', ')}.`); };

const SENT = banco(`
¿Con qué sentido olemos una flor? | El olfato | La vista | El oído | El gusto | Olemos con la nariz.
¿Con qué sentido escuchamos música? | El oído | El tacto | La vista | El olfato | Oímos con los oídos.
¿Con qué sentido notamos si algo está frío? | El tacto | El oído | El gusto | La vista | La piel siente el frío y el calor.
¿Con qué sentido sabemos si algo es dulce? | El gusto | El oído | La vista | El tacto | Notamos los sabores con la lengua.
¿Con qué sentido vemos los colores? | La vista | El tacto | El oído | El gusto | Vemos con los ojos.
¿Qué une la mano con el brazo? | La muñeca | El codo | La rodilla | El tobillo | La muñeca está entre la mano y el brazo.
¿Por dónde doblamos la pierna? | Por la rodilla | Por el codo | Por el cuello | Por el hombro | La rodilla está en medio de la pierna.
¿Por dónde doblamos el brazo? | Por el codo | Por la rodilla | Por el tobillo | Por la cintura | El codo está en medio del brazo.
¿Qué hay que hacer antes de comer? | Lavarse las manos | Correr | Dormir | Ponerse el abrigo | Así quitamos los microbios.
¿Cuándo hay que lavarse los dientes? | Después de comer | Una vez al mes | Nunca | Solo en verano | Así evitamos las caries.`);
const VIVOS = banco(`
¿Cuál es un ser vivo? | Un árbol | Una piedra | Una mesa | Un coche | El árbol nace, crece y se alimenta.
¿Cuál NO es un ser vivo? | Una roca | Un gato | Una flor | Un pez | Las rocas no nacen ni se alimentan.
¿Qué animal vive en una granja? | La gallina | El león | El tiburón | El pingüino | Las gallinas viven con las personas.
¿Qué animal es salvaje? | El lobo | La vaca | La oveja | La gallina | El lobo vive libre en la naturaleza.
¿Qué animal nos da lana? | La oveja | La gallina | El cerdo | El pez | La lana sale del pelo de la oveja.
¿Qué animal hace la miel? | La abeja | La mosca | La vaca | El pato | Las abejas la hacen con el néctar de las flores.
¿Qué animal puede volar? | La paloma | El perro | La trucha | La tortuga | Las palomas tienen alas y plumas.
¿Qué necesita una planta para vivir? | Agua y luz | Leche | Carne | Zapatos | Sin agua ni luz, la planta se seca.
¿Dónde vive el pulpo? | En el mar | En el bosque | En la granja | En el desierto | El pulpo respira dentro del agua.
¿Cómo se llama la cría de la vaca? | Ternero | Potro | Cachorro | Pollito | El ternero toma leche de su madre.
¿Cómo se llama la cría de la gallina? | Pollito | Cordero | Potro | Ternero | Sale de un huevo.
¿Cómo se llama la cría del caballo? | Potro | Cordero | Ternero | Lobezno | Su madre es la yegua.`);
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
const VIDA = banco(`
¿Cuándo pueden cruzar los peatones? | Con el muñeco verde | Con el muñeco rojo | Cuando no haya policía | Si van corriendo | El muñeco verde da paso. Aun así, hay que mirar.
¿Por dónde se cruza la calle? | Por el paso de peatones | Entre dos coches | Por una curva | Por la autopista | Las rayas blancas avisan a los coches.
¿Por dónde caminamos en la ciudad? | Por la acera | Por la carretera | Por la vía del tren | Por el carril bici | La acera es para los peatones.
¿Cómo viajas seguro en el coche? | En mi silla y bien abrochado | Solo con el cinturón, sin silla | En brazos de un adulto | De pie entre los asientos | La silla es obligatoria hasta que mides 135 centímetros. Después, el cinturón siempre.
¿Qué es mejor comer cada día? | Fruta | Caramelos | Patatas fritas | Helado | La fruta tiene vitaminas.
¿Qué es mejor beber cuando tienes sed? | Agua | Refresco | Batido | Zumo con azúcar | El agua es la mejor bebida.
¿Quién apaga los incendios? | Los bomberos | Los médicos | Los panaderos | Los maestros | Van en un camión con agua y escaleras.
¿Quién cura a los animales? | El veterinario | El cartero | El cocinero | El bombero | Es el médico de los animales.
¿Qué número marcas en una emergencia? | El 112 | El 100 | El 000 | El 12 | El 112 funciona en toda la Unión Europea.
La hermana de tu madre es tu… | Tía | Prima | Abuela | Sobrina | Y sus hijos son tus primos.
El padre de tu padre es tu… | Abuelo | Tío | Primo | Hermano | Es el papá de tu papá.
Los hijos de tus tíos son tus… | Primos | Hermanos | Abuelos | Sobrinos | Primos y primas.`);
const AGUA = banco(`
¿En qué se convierte el agua al helarse? | En hielo | En vapor | En arena | En aire | Con frío, el agua líquida pasa a sólida.
¿En qué se convierte el agua al hervir? | En vapor | En hielo | En nieve | En sal | Con calor, el agua líquida pasa a gas.
¿Qué está en estado sólido? | El hielo | La lluvia | El vapor | El aire | Los sólidos tienen forma propia.
¿Qué está en estado líquido? | La leche | Una piedra | El humo | El hielo | Los líquidos toman la forma del vaso.
¿Qué objeto atrae un imán? | Un clavo de hierro | Un lápiz de madera | Un vaso de vidrio | Una goma de borrar | Los imanes atraen el hierro.
¿Qué material deja ver a través de la ventana? | El vidrio | La madera | El metal | El cartón | El vidrio es transparente.
¿De dónde sale el papel? | De los árboles | De las rocas | De las ovejas | Del petróleo | Se hace con la madera de los árboles.
¿Qué material es bueno para un chubasquero? | Plástico | Papel | Lana | Cartón | No deja pasar el agua.
¿Qué flota en el agua? | Un corcho | Una piedra | Una moneda | Una llave | El corcho pesa poco para su tamaño.`);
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
const CUIDA3 = banco(`
¿Qué tienen los animales vertebrados? | Columna vertebral | Concha | Seis patas | Antenas | Son los mamíferos, las aves, los reptiles, los anfibios y los peces.
¿Qué animal es invertebrado? | La araña | La rana | El pez | El gorrión | No tiene columna vertebral.
¿Cuántas patas tiene una araña? | Ocho | Seis | Cuatro | Diez | Por eso no es un insecto: los insectos tienen seis.
¿Cómo se llaman los animales que nacen de huevos? | Ovíparos | Vivíparos | Mamíferos | Herbívoros | Como las aves y muchos reptiles.
¿Cómo se llaman los animales que nacen del vientre de su madre? | Vivíparos | Ovíparos | Insectos | Reptiles | Como los perros o las personas.
¿Cómo respiran los peces? | Por branquias | Por pulmones | Por la piel | Por las hojas | Las branquias toman el oxígeno del agua.
¿En qué se convierte un renacuajo? | En una rana | En un pez | En una serpiente | En un cangrejo | Ese cambio se llama metamorfosis.
¿Qué era antes una mariposa? | Una oruga | Una araña | Un gusano de tierra | Una hormiga | Huevo, oruga, crisálida y mariposa.
¿Qué alimento tiene muchas proteínas? | El pescado | La lechuga | El azúcar | El agua | Las proteínas ayudan a crecer.
¿Qué alimentos dan energía para mucho rato? | Pan, pasta y arroz | Lechuga y pepino | Agua | Sal | Tienen hidratos de carbono.
¿Cuántas horas conviene dormir a tu edad? | Entre 9 y 11 | Entre 4 y 5 | 6 | 3 | Dormir ayuda a crecer y a aprender.`);
const PUEBLO = banco(`
¿Quién dirige el ayuntamiento? | El alcalde o la alcaldesa | El rey | El médico | El director del colegio | Lo eligen los concejales que votan los vecinos.
¿Quién ayuda al alcalde en el ayuntamiento? | Los concejales | Los ministros | Los jueces | Los senadores | Cada concejal se ocupa de un tema.
La agricultura y la pesca son del sector… | Primario | Secundario | Terciario | Cuaternario | El primario saca productos de la naturaleza.
Una fábrica de coches es del sector… | Secundario | Primario | Terciario | Agrícola | El secundario transforma materiales en productos.
Una maestra trabaja en el sector… | Terciario | Primario | Secundario | Minero | El terciario da servicios.
Un pescador trabaja en el sector… | Primario | Secundario | Terciario | Industrial | Obtiene alimentos de la naturaleza.
¿Cómo se llama criar animales para obtener alimentos? | Ganadería | Agricultura | Pesca | Minería | Vacas, ovejas, cerdos, gallinas…
El agua sube al cielo con el calor. ¿Cómo se llama ese paso? | Evaporación | Condensación | Precipitación | Congelación | El agua líquida pasa a vapor.
El vapor forma nubes al enfriarse. ¿Cómo se llama ese paso? | Condensación | Evaporación | Fusión | Precipitación | El vapor vuelve a ser gotitas de agua.
La lluvia, la nieve y el granizo son… | Precipitaciones | Vientos | Estaciones | Climas | Es agua que cae de las nubes.
¿Qué instrumento mide la temperatura? | El termómetro | La veleta | El pluviómetro | La brújula | La mide en grados.
¿Qué instrumento dice de dónde viene el viento? | La veleta | El termómetro | La balanza | El reloj | Gira con el viento.
¿Qué máquina simple es un tobogán? | Un plano inclinado | Una polea | Una rueda | Una palanca | Una superficie en cuesta.
¿Qué máquina simple es un balancín? | Una palanca | Una polea | Una rueda | Una cuña | Se apoya en un punto y sube un lado al bajar el otro.`);
const ECO = banco(`
¿Quién fabrica su propio alimento? | Las plantas | Los lobos | Las setas | Los conejos | Son seres productores: usan la luz del Sol.
En una cadena, ¿quién come primero la hierba? | El conejo | El zorro | El águila | El lobo | El herbívoro es el consumidor primario.
¿Qué hacen los hongos y las bacterias del suelo? | Descomponen restos | Cazan | Hacen la fotosíntesis | Ponen huevos | Devuelven los nutrientes a la tierra.
¿Qué gas toman las plantas para la fotosíntesis? | Dióxido de carbono | Oxígeno | Humo | Helio | Y sueltan oxígeno.
¿Qué gas sueltan las plantas al hacer la fotosíntesis? | Oxígeno | Dióxido de carbono | Nitrógeno | Helio | Es el gas que necesitamos al respirar.
¿Qué es un ecosistema? | Los seres vivos y el lugar donde viven | Solo los animales | Solo el agua | Un tipo de roca | Un bosque, una charca, un desierto…
Si desaparecen los lobos, ¿qué pasará con los ciervos? | Habrá más | Habrá menos | No cambia nada | Se harán carnívoros | Aumentan y pueden acabar con las plantas. En un ecosistema todo está unido.
¿Qué felino estuvo a punto de desaparecer en España? | El lince ibérico | El gato montés | El tigre | El leopardo | En 2002 quedaban menos de 100. Con cría y protección ya hay más de 2000, aunque aún es una especie vulnerable.
¿De qué vive el conejo en un ecosistema? | De las plantas | De otros animales | De la luz del Sol | De restos muertos | Por eso es un consumidor primario.
¿Qué pasa en un ecosistema si se secan las charcas? | Los anfibios se quedan sin sitio para criar | Las ranas ponen los huevos en los árboles | Nacen más peces | No cambia nada | Las ranas y los sapos ponen sus huevos en el agua.
¿Qué es el Mar Menor, en la Región de Murcia? | Una laguna de agua salada | Un río | Un lago de montaña | Un pantano | Una franja de arena, La Manga, lo separa casi del todo del Mediterráneo.
¿Qué daña a un ecosistema como el Mar Menor? | Los abonos que llegan al agua | La sal del agua | Los caballitos de mar | La luz del Sol | Los abonos hacen crecer demasiadas algas y el agua se queda sin oxígeno.`);
const APARATOS = banco(`
¿Qué aparato lleva la sangre por el cuerpo? | El circulatorio | El digestivo | El respiratorio | El locomotor | Corazón, venas y arterias.
¿Qué aparato saca lo útil de los alimentos? | El digestivo | El circulatorio | El respiratorio | El excretor | Boca, esófago, estómago e intestinos.
¿Dónde pasan los nutrientes a la sangre? | En el intestino delgado | En la boca | En los pulmones | En el estómago | El intestino delgado mide varios metros.
¿Qué aparato elimina las sustancias que sobran de la sangre? | El excretor | El digestivo | El reproductor | El locomotor | Los riñones forman la orina.
¿Qué une un hueso con otro? | Las articulaciones | Las venas | Los nervios | Los pulmones | Como la rodilla o el codo.
¿Qué hace el aire al llegar a los pulmones? | Deja oxígeno en la sangre | Se convierte en comida | Va al estómago | Se convierte en agua | La sangre reparte ese oxígeno por todo el cuerpo.
¿Por qué late más deprisa el corazón al correr? | Los músculos necesitan más oxígeno | El cuerpo tiene frío | El estómago está lleno | Los huesos pesan más | Más latidos llevan más sangre y más oxígeno.
¿Qué hacen juntos los huesos, los músculos y las articulaciones? | Mover el cuerpo | Digerir | Respirar | Limpiar la sangre | Forman el aparato locomotor.
¿Qué órgano recibe lo que ven los ojos y lo entiende? | El cerebro | El corazón | El hígado | El pulmón | Los nervios le llevan el mensaje.`);
const FUERZAS = banco(`
¿Qué mide el volumen de un objeto? | El espacio que ocupa | Lo que pesa | Su color | Su temperatura | La masa es otra cosa: la cantidad de materia.
¿Qué fuerza nos atrae hacia el suelo? | La gravedad | El magnetismo | El rozamiento | La electricidad | Por eso las cosas caen.
¿Qué fuerza frena una pelota que rueda por la hierba? | El rozamiento | La gravedad | El magnetismo | La luz | La hierba la va frenando.
¿Qué objeto es transparente? | Un cristal limpio | Una puerta | Un ladrillo | Un cartón | Deja pasar la luz y se ve a través.
¿Qué va más rápido? | La luz | El sonido | Un avión | Un coche | Por eso vemos el rayo antes de oír el trueno.
¿Por dónde NO viaja el sonido? | Por el vacío del espacio | Por el agua | Por el aire | Por una pared | El sonido necesita materia para moverse.
Una bici va a 20 km por hora. ¿Qué dice ese dato? | Su velocidad | Su peso | Su fuerza | Su tamaño | La distancia que recorre en un tiempo.
Empujas igual una caja llena y otra vacía. ¿Cuál se mueve más? | La vacía | La llena | Las dos igual | Ninguna | Cuanta más masa, más fuerza hace falta.
¿Qué le pasa a un muelle si lo estiras y lo sueltas? | Vuelve a su forma | Se queda estirado | Desaparece | Se derrite | Es un material elástico. La plastilina, en cambio, se queda deformada.
¿Dónde resbalas más, en el hielo o en el asfalto? | En el hielo | En el asfalto | Igual en los dos | En ninguno | En el hielo hay menos rozamiento.`);
const RENOV = banco(`
¿Qué energía es renovable? | La del viento | El petróleo | El carbón | El gas natural | El viento no se gasta.
¿Qué energía NO es renovable? | El carbón | La solar | La del viento | La del agua | El carbón tarda millones de años en formarse.
¿Qué usan los paneles solares? | La luz del Sol | El viento | El agua | El carbón | La convierten en electricidad.
¿Qué energía aprovecha un aerogenerador? | La eólica | La solar | La hidráulica | La nuclear | Eólica viene de Eolo, dios del viento.
¿Qué energía usa una presa? | La hidráulica | La eólica | La solar | La química | La fuerza del agua que cae.
¿Qué problema tiene quemar petróleo y carbón? | Suelta gases que calientan el planeta | Gasta el viento | Enfría el mar | Hace más oxígeno | Por eso se buscan energías limpias.
¿Cuándo produce menos un panel solar? | En un día muy nublado | En un día soleado | En verano a mediodía | Cuando hace viento | Necesita la luz del Sol.
En una bombilla, la electricidad se transforma en… | Luz y calor | Comida | Viento | Agua | La energía no desaparece: cambia de forma.
¿Qué energía guarda una pila? | Química | Eólica | Solar | Hidráulica | Dentro de la pila se convierte en electricidad.
¿Cómo se ahorra más energía en casa? | Apagando lo que no se usa | Abriendo la nevera | Dejando la tele encendida | Poniendo la calefacción con la ventana abierta | La energía más limpia es la que no se gasta.`);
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
const CEL = banco(`
¿Cuál es la parte más pequeña de un ser vivo que está viva? | La célula | El órgano | El tejido | El hueso | Todos los seres vivos están hechos de células.
Un conjunto de células iguales forma… | Un tejido | Un órgano | Un sistema | Un átomo | Células, tejidos, órganos, sistemas.
¿A qué reino pertenecen las setas? | Al de los hongos | Al de las plantas | Al de los animales | Al de las bacterias | No hacen la fotosíntesis.
¿Qué seres vivos tienen una sola célula? | Las bacterias | Los árboles | Los gatos | Los insectos | Son unicelulares y solo se ven al microscopio.
¿Con qué se ven las células? | Con un microscopio | Con un telescopio | Con unas gafas de sol | Con un espejo | El telescopio es para mirar lejos.
Agua con arena es una mezcla… | Heterogénea | Homogénea | Pura | Gaseosa | Se distinguen sus partes.
Agua con azúcar disuelta es una mezcla… | Homogénea | Heterogénea | Sólida | Pura | No se distinguen sus partes: es una disolución.
¿Cómo separas la arena del agua? | Filtrando | Con un imán | Congelando | Soplando | El filtro deja pasar el agua y no la arena.
¿Cómo sacas la sal del agua del mar? | Evaporando el agua | Con un imán | Filtrando | Agitando | El agua se va y la sal queda.
¿Cómo separas clavos de hierro y serrín? | Con un imán | Evaporando | Con agua caliente | Con una lupa | El imán atrae el hierro.
¿Qué gas forma la mayor parte del aire? | El nitrógeno | El oxígeno | El dióxido de carbono | El helio | Un 78 % es nitrógeno y un 21 % oxígeno.
¿Qué pasa en la polinización? | El polen llega de una flor a otra | Cae la hoja | Nace la raíz | Se seca el tallo | A menudo lo llevan las abejas.`);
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
const CUERPO6 = banco(`
¿Qué célula transmite los mensajes del cerebro? | La neurona | El glóbulo rojo | El óvulo | El glóbulo blanco | Las estudió Santiago Ramón y Cajal.
¿Qué transportan los glóbulos rojos? | Oxígeno | Comida | Orina | Aire frío | Lo llevan de los pulmones a todo el cuerpo.
¿Qué nos defiende de los microbios? | Los glóbulos blancos | Los glóbulos rojos | Los huesos | El pelo | Forman parte de las defensas del cuerpo.
¿Cómo se llaman los vasos que salen del corazón? | Arterias | Venas | Nervios | Bronquios | Las venas llevan la sangre de vuelta.
¿Para qué sirve una vacuna? | Para preparar las defensas | Para dormir | Para curar huesos | Para ver mejor | El cuerpo aprende a reconocer un microbio.
¿Dónde crece un bebé antes de nacer? | En el útero | En el estómago | En el pulmón | En el riñón | Pasa allí unos nueve meses.
¿Qué une el cerebro con el resto del cuerpo por la espalda? | La médula espinal | El esófago | La aorta | El fémur | Va protegida dentro de la columna.
¿Cuál es el hueso más largo del cuerpo? | El fémur | El húmero | La tibia | El cráneo | Está en el muslo.
¿Dónde se cambia el oxígeno por dióxido de carbono? | En los alvéolos | En el estómago | En el corazón | En la tráquea | Son bolsitas diminutas de los pulmones.
¿Cómo se llama la etapa en que el cuerpo pasa de niño a adulto? | Pubertad | Vejez | Infancia | Gestación | Cada persona la vive a su ritmo.`);
const FIS6 = banco(`
¿Qué hace falta para que se encienda una bombilla? | Un circuito cerrado con una pila | Un circuito abierto con una pila | Un circuito cerrado sin pila | Una pila suelta | Si se corta el camino, no pasa la corriente.
¿Qué material conduce bien la electricidad? | El cobre | El plástico | La madera | El vidrio | Por eso los cables son de cobre por dentro.
¿Qué material es aislante? | El plástico | El hierro | El cobre | El aluminio | Por eso los cables van forrados de plástico.
¿Qué hace un interruptor? | Abre o cierra el circuito | Da energía | Mide la luz | Calienta el cable | La energía la da la pila o el enchufe.
Dos imanes con el mismo polo enfrentado… | Se repelen | Se atraen | No hacen nada | Se rompen | Polos iguales se repelen y distintos se atraen.
Quemar papel es un cambio… | Químico | Físico | De estado | Reversible | Se forman sustancias nuevas: ceniza y gases.
Romper un vaso es un cambio… | Físico | Químico | De estado | Vivo | Sigue siendo vidrio.
Un clavo que se oxida sufre un cambio… | Químico | Físico | De forma | De estado | El hierro se convierte en óxido.
¿Cómo se llama el paso de sólido a líquido? | Fusión | Solidificación | Evaporación | Condensación | Como un helado al sol.
¿Cómo se llama el paso de líquido a sólido? | Solidificación | Fusión | Condensación | Evaporación | Como el agua en el congelador.
¿Por qué los cables llevan plástico por fuera? | Para que no nos dé la corriente | Para que pesen más | Para que vaya más rápido | Para que brillen | El plástico es aislante.`);
const PLANETA6 = banco(`
¿Cómo se llama la capa exterior y sólida de la Tierra? | Corteza | Manto | Núcleo | Atmósfera | Debajo están el manto y el núcleo.
¿Cómo se llama el centro de la Tierra? | Núcleo | Manto | Corteza | Magma | Está formado sobre todo por hierro.
¿Qué causa muchos terremotos? | El movimiento de las placas | El viento | La Luna llena | La lluvia | Las placas de la corteza se mueven muy despacio.
¿Qué sale de un volcán en erupción? | Lava, gases y cenizas | Agua de mar | Petróleo | Arena de playa | Dentro se llama magma y fuera, lava.
¿Qué capa de gases protege la Tierra? | La atmósfera | La corteza | La hidrosfera | El núcleo | Nos da aire y nos protege del Sol.
¿Qué filtra los rayos dañinos del Sol? | La capa de ozono | Las nubes negras | El manto | El viento | Está en la atmósfera.
¿Qué gas calienta el planeta cuando hay demasiado? | El dióxido de carbono | El oxígeno | El nitrógeno | El helio | Sale al quemar carbón, petróleo y gas.
¿Qué ayuda a frenar el cambio climático? | Usar energías renovables | Quemar más carbón | Talar bosques | Usar más el coche | Así se emiten menos gases.
¿Qué es la biodiversidad? | La variedad de seres vivos | El número de ríos | El clima de un lugar | Un tipo de roca | Cuanta más hay, más fuerte es el ecosistema.
¿Cómo se llama una roca que viene de lava enfriada? | Volcánica | Sedimentaria | Caliza | Arcilla | Como el basalto.
¿Qué son los fósiles? | Restos o huellas de seres vivos antiguos | Piedras preciosas | Piedras con forma rara | Rocas volcánicas | Nos cuentan cómo era la vida hace mucho.
¿En qué galaxia estamos? | En la Vía Láctea | En Andrómeda | En Orión | En Marte | Tiene miles de millones de estrellas.`);

// Cada tema: [nombre, preguntas, su guía en js/guias/]
export const MEDIO = [
  { nombre: 'Mi cuerpo y los seres vivos', temas: [['los sentidos y el cuerpo', SENT, 'sentidos'], ['los seres vivos', VIVOS, 'vivos'], ['las estaciones y el calendario', TIEMPO1, 'estaciones']] },
  { nombre: 'Vida diaria, familia y seguridad', temas: [['vida diaria', VIDA, 'diaria'], ['las estaciones y el calendario', TIEMPO1, 'estaciones'], ['los seres vivos', VIVOS, 'vivos']] },
  { nombre: 'Tipos de animales y plantas', temas: [['los animales', animal, 'animales'], ['qué comen los animales', comida, 'comida'], ['las plantas', planta, 'plantas'], ['vida diaria', VIDA, 'diaria']] },
  { nombre: 'Agua, materiales y reciclaje', temas: [['agua y materiales', AGUA, 'agua'], ['reciclaje y oficios', RECI, 'reciclaje'], ['los animales', animal, 'animales']] },
  { nombre: 'Cuerpo humano, la Tierra y el paisaje', temas: [['el cuerpo humano', cuerpo, 'cuerpo'], ['la Tierra y el paisaje', TIERRA, 'tierra'], ['los animales y la salud', CUIDA3, 'salud']] },
  { nombre: 'Municipio, trabajos y agua', temas: [['el municipio y los trabajos', PUEBLO, 'municipio'], ['la Tierra y el paisaje', TIERRA, 'tierra'], ['los animales y la salud', CUIDA3, 'salud'], ['las plantas', planta, 'plantas']] },
  { nombre: 'Comunidades, ríos y ecosistemas', temas: [['comunidades autónomas', comunidad, 'comunidades'], ['ecosistemas', ECO, 'ecosistemas'], ['ríos y montañas', RELIEVE, 'relieve']] },
  { nombre: 'Fuerzas, Prehistoria y Roma', temas: [['fuerzas, luz y sonido', FUERZAS, 'fuerzas'], ['Prehistoria y Edad Antigua', HIST_A, 'antigua'], ['las edades de la historia', edad('Prehistoria', 'Edad Antigua'), 'edades'], ['ríos y montañas', RELIEVE, 'relieve']] },
  { nombre: 'Sistema Solar, el cuerpo y Edad Media', temas: [['el Sistema Solar', SOLAR, 'solar'], ['los aparatos del cuerpo', APARATOS, 'aparatos'], ['la Edad Media', HIST_M, 'media'], ['células y mezclas', CEL, 'celulas']] },
  { nombre: 'Gobierno, climas y mapas', temas: [['leyes, climas y geografía', CONST5, 'gobierno'], ['orientarse en el mapa', MAPA, 'mapa'], ['las edades de la historia', edad('Edad Antigua', 'Edad Media', 'Edad Moderna'), 'edades'], ['células y mezclas', CEL, 'celulas']] },
  { nombre: 'Historia moderna y cuerpo', temas: [['historia moderna', HIST6, 'moderna'], ['el cuerpo por dentro', CUERPO6, 'cuerpo6'], ['las edades de la historia', edad(), 'edades']] },
  { nombre: 'Electricidad, energía y planeta', temas: [['electricidad y cambios', FIS6, 'electricidad'], ['la energía', RENOV, 'energia'], ['la Tierra por dentro y el clima', PLANETA6, 'planeta'], ['historia moderna', HIST6, 'moderna'], ['orientarse en el mapa', MAPA, 'mapa']] },
];
