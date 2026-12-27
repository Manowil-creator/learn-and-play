// Ciencias de la Naturaleza de 1.º a 6.º: 12 niveles, dos por curso. Hasta la v3.24 iba con Sociales en «Conocimiento del medio».
import { pick, pares, may, mc, banco } from './util.js';
import { conMas } from './natura-mas.js';
import { NATURA1, NATURA2 } from './primero.js';
import { NATURA5, NATURA6 } from './tercero.js';
import { NATURA7, NATURA7B, NATURA8, NATURA8B } from './cuarto.js';
import { NATURA9, NATURA9B, NATURA10, NATURA10B } from './quinto.js';
import { NATURA11, NATURA11B, NATURA12, NATURA12B } from './sexto.js';
import { MIN, DES, NATURA3, NATURA3B, NATURA4, NATURA4B } from './segundo.js';

const CLASE = { mamífero: 'tiene pelo y da leche a sus crías', ave: 'tiene plumas y pico y pone huevos', reptil: 'tiene la piel con escamas', anfibio: 'de pequeño vive en el agua y de mayor también en tierra', pez: 'vive en el agua y respira por branquias', insecto: 'tiene seis patas' };
const ANI = pares('perro,mamífero;águila,ave;serpiente,reptil;rana,anfibio;atún,pez;abeja,insecto;delfín,mamífero;pingüino,ave;cocodrilo,reptil;salamandra,anfibio;tiburón,pez;mariposa,insecto;murciélago,mamífero;tortuga,reptil;sapo,anfibio;avestruz,ave;hormiga,insecto;ballena,mamífero;gallina,ave;lagartija,reptil;sardina,pez;mosca,insecto;caballo,mamífero;búho,ave;tritón,anfibio;escarabajo,insecto;foca,mamífero;trucha,pez');
const animal = () => { const [x, c] = pick(ANI); return mc(`¿Qué tipo de animal es: ${x}?`, may(c), Object.keys(CLASE).map(may), `${may(x)} es ${c}: ${/^(ballena|delfín)$/.test(x) ? 'respira con pulmones y da leche a sus crías' : CLASE[c]}.`); };
const COME = pares('león,carnívoro;vaca,herbívoro;oso pardo,omnívoro;conejo,herbívoro;lobo,carnívoro;cerdo,omnívoro;jirafa,herbívoro;águila,carnívoro;tiburón blanco,carnívoro;oveja,herbívoro;ser humano,omnívoro;caballo,herbívoro');
const comida = () => { const [a, c] = pick(COME); return mc(`Por lo que come, el animal «${a}» es…`, may(c), ['Carnívoro', 'Herbívoro', 'Omnívoro', 'Vegetal'], `${{ carnívoro: 'Come otros animales', herbívoro: 'Come plantas', omnívoro: 'Come plantas y animales' }[c]}: es ${c}.`); };
const CUE = pares('el corazón,bombea la sangre;los pulmones,permiten respirar;el estómago,digiere los alimentos;el cerebro,controla el cuerpo y piensa;los huesos,sostienen el cuerpo;los riñones,limpian la sangre;los ojos,permiten ver;los oídos,permiten oír;la piel,protege el cuerpo y siente el tacto;los músculos,mueven el cuerpo');
const cuerpo = () => { const [o, f] = pick(CUE); return Math.random() < .5 ? mc(`¿Qué hace${/^los/.test(o) ? 'n' : ''} ${o}?`, may(f), CUE.map(x => may(x[1])), `${may(o)} ${f}.`) : mc(`¿Qué parte del cuerpo hace esto: ${f.replace('sostienen', 'sostener').replace('bombea', 'bombear').replace('permiten', 'permitir').replace('digiere', 'digerir').replace('controla el cuerpo y piensa', 'controlar el cuerpo y pensar').replace('limpian', 'limpiar').replace('protege el cuerpo y siente', 'proteger el cuerpo y sentir').replace('mueven', 'mover')}?`, may(o), CUE.map(x => may(x[0])), `${may(o)} ${f}.`); };
const PLA = pares('La raíz,absorbe el agua del suelo;El tallo,sostiene la planta y lleva el agua a las hojas;Las hojas,fabrican el alimento con la luz;La flor,sirve para que la planta tenga semillas;El fruto,protege las semillas');
const planta = () => { const [n, f] = pick(PLA); return mc(`¿Qué parte de la planta hace esto? «${may(f)}».`, n, [...PLA.map(x => x[0]), 'La maceta'], `${n} ${f}.`); };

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
const HIGIENE = banco(`
¿Qué es mejor comer cada día? | Fruta | Caramelos | Patatas fritas | Helado | La fruta tiene vitaminas.
¿Qué es mejor beber cuando tienes sed? | Agua | Refresco | Batido | Zumo con azúcar | El agua es la mejor bebida.
¿Qué haces al estornudar? | Taparme con el codo o un pañuelo | Taparme los ojos | Estornudar en la mano y dar la mano | Nada | Así no repartes los microbios.
Vuelves del parque con las manos sucias. ¿Con qué te las lavas? | Con agua y jabón | Solo con la toalla | Con zumo | Con la camiseta | El jabón se lleva la suciedad y los microbios.
¿Para qué te cepillas los dientes? | Para quitar los restos de comida | Para que crezcan | Para tener hambre | Para cambiarlos de sitio | Los restos de comida hacen caries.
¿Qué ayuda a dormir bien? | Un cuento tranquilo | Un videojuego hasta tarde | Un refresco de cola | Saltar en la cama | Las pantallas y los refrescos de cola nos espabilan.
Hace mucho sol. ¿Qué te pones? | Gorra y crema | Bufanda y guantes | Botas de agua | Nada | El sol fuerte quema la piel.
¿Qué hay que llevar en la bici? | Casco | Chanclas | Bufanda larga | Los ojos cerrados | El casco protege la cabeza si te caes.
¿Qué desayuno es más sano? | Leche, pan y fruta | Chuches y refresco | Solo un helado | Patatas de bolsa | Da energía para toda la mañana.
¿Qué es bueno para el cuerpo todos los días? | Correr y jugar | Estar siempre sentado | No dormir | Comer solo pasta | Moverse pone fuertes los huesos y los músculos.
¿Cuándo te cambias la ropa sudada? | Al terminar de hacer deporte | Una vez al mes | Nunca | Solo en verano | La ropa limpia y seca cuida la piel.
¿Qué haces si te duele algo? | Decírselo a un adulto | Callarme | Tomar una medicina yo solo | Esconderme | Las medicinas solo las da un adulto.`);
const CASAS = banco(`
¿Dónde vive el topo? | Bajo tierra | En un nido | En el mar | En una colmena | Hace túneles con las patas.
¿Dónde pone los huevos la cigüeña? | En un nido | En una cueva del mar | En una madriguera | En una colmena | Hace el nido en lo alto: torres, árboles o postes.
¿Dónde vive el conejo de campo? | En una madriguera | En un nido | En una colmena | En una charca | La madriguera es un agujero en la tierra.
¿Dónde viven las abejas? | En una colmena | En una madriguera | En el mar | En una telaraña | Allí guardan la miel.
¿Dónde vive la rana? | En la charca | En la arena seca | En la nieve | En una colmena | Pone los huevos en el agua.
¿Dónde vive el camello? | En el desierto | En el polo | En el fondo del mar | En la selva | Aguanta muchos días sin beber.
¿Dónde vive el oso polar? | En el hielo | En el desierto | En la granja | En la selva | Tiene pelo espeso y mucha grasa contra el frío.
¿Para qué teje la araña su tela? | Para cazar | Para abrigarse | Para jugar | Para nadar | Los insectos se quedan pegados.
¿Qué hace la golondrina cuando llega el frío? | Vuela a un sitio más cálido | Se hace un abrigo | Se mete en el mar | Cambia de color | A ese viaje se le llama migrar.
¿Qué hace el erizo en invierno? | Dormir muchas semanas | Volar lejos | Poner huevos | Perder las patas | A ese sueño largo se le llama hibernar.
¿Cómo se llama la cría de la oveja? | Cordero | Ternero | Potro | Pollito | El cordero mama de su madre.
¿Quién cuida de los polluelos en el nido? | Sus padres | Los conejos | Nadie, desde el primer día | Los peces | Les llevan comida hasta que saben volar.`);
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
const VERT = banco(`
¿Cuál de estos animales tiene huesos por dentro? | El gato | El caracol | La medusa | La lombriz | El gato es vertebrado: tiene columna y esqueleto.
¿Cuál de estos animales no tiene huesos? | El pulpo | El loro | La rana | El ratón | El pulpo es invertebrado: su cuerpo es blando.
¿Qué protege el cuerpo blando de la almeja? | Dos conchas | Plumas | Pelo | Espinas de pez | La almeja es un molusco, como el mejillón.
¿Qué cubre el cuerpo del cangrejo? | Un caparazón duro | Pelo | Plumas | Piel fina | El cangrejo es invertebrado: es duro por fuera y no tiene huesos.
¿Cuál es un insecto? | El saltamontes | La araña | La lombriz | El caracol | Tiene seis patas y dos antenas.
¿En cuántas partes se divide el cuerpo de un insecto? | Tres | Una | Diez | Siete | Cabeza, tórax y abdomen.
¿Qué grupo tiene más animales en el mundo? | Los invertebrados | Los mamíferos | Las aves | Los reptiles | Casi todos los animales son invertebrados, sobre todo insectos.
¿Qué hacen las lombrices en la huerta? | Airean la tierra | Se comen las raíces grandes | Cazan pájaros | Dan sombra | Sus túneles dejan pasar el aire y el agua.
Un animal tiene escamas, aletas y columna. ¿Qué es? | Un pez | Un insecto | Un ave | Un molusco | Tiene columna, así que es vertebrado, y las aletas son de pez.
Un animal tiene ocho patas y no tiene columna. ¿Qué es? | Una araña | Una hormiga | Un lagarto | Un cangrejo | Los insectos tienen seis patas y los lagartos, columna.
¿Para qué sirve el esqueleto? | Para sostener y proteger el cuerpo | Para digerir | Para oír | Para dar color a la piel | El cráneo, por ejemplo, protege el cerebro.
¿Dónde notas tu columna? | En el centro de la espalda | En la rodilla | En la barriga | En el codo | Está hecha de huesos pequeños: las vértebras.`);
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
const REINOS = banco(`
¿A qué reino pertenece el pino? | Al de las plantas | Al de los animales | Al de los hongos | Al de las bacterias | Fabrica su alimento y no se desplaza.
¿A qué reino pertenece la lombriz? | Al de los animales | Al de las plantas | Al de los hongos | Al de las bacterias | Se mueve y come otros seres vivos o sus restos.
¿A qué reino pertenece el champiñón? | Al de los hongos | Al de las plantas | Al de los animales | A ninguno, no está vivo | Parece una planta, pero no fabrica su alimento.
¿Qué planta no tiene flores? | El helecho | El almendro | El rosal | El limonero | Los helechos y los musgos no dan flores ni semillas.
¿Qué diferencia a las plantas de los animales? | Fabrican su alimento | Respiran | Crecen | Nacen y mueren | Todos los seres vivos nacen, crecen y mueren. Las plantas, además, fabrican su alimento.
¿Cuándo respiran las plantas? | De día y de noche | Solo de día | Solo de noche | Nunca | Respiran siempre, como los animales. La fotosíntesis, en cambio, necesita luz.
¿Qué hace crecer la masa del pan? | La levadura | La sal | El agua fría | El plato | La levadura es un hongo muy pequeño.
¿Qué hacen algunas bacterias con la leche? | La convierten en yogur | La convierten en agua | La hacen azul | La hacen hervir | No todas las bacterias son malas: muchas nos ayudan.
¿Qué árbol pierde las hojas en otoño? | El almendro | El pino | El olivo | La palmera | Es de hoja caduca. Los otros son de hoja perenne.
El tomate que comes es… | Un fruto | Una raíz | Un tallo | Una hoja | Dentro lleva las semillas.
La zanahoria que comes es… | Una raíz | Un fruto | Una flor | Una hoja | Crece bajo tierra y guarda alimento.
La lechuga que comes es… | Hojas | Una raíz | Un fruto | Semillas | Comemos sus hojas verdes.
Las lentejas que comes son… | Semillas | Hojas | Raíces | Flores | Si las pones en algodón mojado, nacen plantas.`);
const MAQUINAS = banco(`
¿Qué máquina simple es un tobogán? | Un plano inclinado | Una polea | Una rueda | Una palanca | Una superficie en cuesta.
¿Qué máquina simple es un balancín? | Una palanca | Una polea | Una rueda | Una cuña | Se apoya en un punto y sube un lado al bajar el otro.
¿Qué máquina ayuda a subir un cubo de un pozo? | La polea | La cuña | La rampa | La balanza | La cuerda pasa por una rueda y tiramos hacia abajo.
¿Para qué sirve una rampa? | Para subir algo con menos fuerza | Para pesar | Para medir el tiempo | Para cortar | El camino es más largo, pero cuesta menos.
¿Qué máquina simple es el filo de un hacha? | Una cuña | Una polea | Una rueda | Una palanca | La cuña separa el material en dos.
¿Qué pieza hace que una maleta se arrastre con poco esfuerzo? | Las ruedas | La cremallera | El color | La etiqueta | Las ruedas reducen el rozamiento.
¿Qué ruedas con dientes encajan unas con otras? | Los engranajes | Las poleas | Las cuñas | Los imanes | Al girar una, hace girar a la otra.
¿Cuál es una máquina compuesta? | La bicicleta | Una rampa | Una cuña | Una palanca | Tiene ruedas, palancas, engranajes y cadena.
Quieres abrir una lata de pintura. ¿Qué te sirve de palanca? | Una cuchara | Una cuerda | Una rueda | Una esponja | Se apoya en el borde y la tapa sube.
Acercas un imán a una mesa con objetos. ¿Qué se pega? | Un clip de hierro | Una goma | Un lápiz de madera | Un botón de plástico | Los imanes atraen el hierro y algunos otros metales.
¿Qué instrumento usa un imán para señalar el norte? | La brújula | La balanza | El termómetro | La lupa | La Tierra se comporta como un imán enorme.
Quieres saber si una máquina está bien hecha. ¿Qué haces? | Probarla y mejorarla | Pintarla | Guardarla | Hacerla más grande | Quien inventa prueba, ve qué falla y corrige.`);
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
¿Qué daña a un ecosistema como el Mar Menor? | Los abonos que llegan al agua | La sal del agua | Los caballitos de mar | La luz del Sol | Los abonos hacen crecer demasiadas algas y el agua se queda sin oxígeno.
¿Qué pasa si se suelta un animal de otro país en un río? | Puede comerse o echar a los de allí | Nada, seguro | El río se seca | Se vuelve planta | Se llaman especies invasoras, como el cangrejo azul en el Mar Menor.
¿Qué ley se aprobó en 2022 para proteger el Mar Menor? | La que le reconoce derechos propios | La que permite secarlo | La que lo vende | La que cambia su nombre | Cualquier persona puede defender la laguna ante un juez.`);
const CALOR = banco(`
Tocas una barandilla de metal en invierno y la notas fría. ¿Por qué? | El calor pasa de tu mano al metal | El metal fabrica frío | Tu mano está helada | El metal está mojado | El calor va siempre de lo más caliente a lo más frío.
¿Por qué las ollas tienen el mango de madera o plástico? | Porque conducen mal el calor | Porque pesan más | Porque brillan | Porque atraen el metal | Son aislantes del calor: así no te quemas.
¿Qué hace un abrigo? | Evita que se escape tu calor | Fabrica calor | Enfría el aire | Da energía | El calor lo produce tu cuerpo.
Dejas chocolate al sol. ¿Qué cambio ocurre? | Fusión | Solidificación | Condensación | Evaporación | Pasa de sólido a líquido.
El espejo del baño se empaña tras la ducha. ¿Qué ha pasado? | El vapor se ha convertido en gotas | El espejo suda | El agua ha hervido | El cristal se ha derretido | Es condensación: el vapor se enfría y vuelve a ser líquido.
La ropa tendida se seca. ¿Adónde va el agua? | Al aire, como vapor | Dentro de la tela | Al sol | Desaparece | Es evaporación.
¿A qué temperatura se congela el agua? | A 0 grados | A 10 grados | A 100 grados | A 37 grados | Por debajo de 0 grados es hielo.
¿A qué temperatura hierve el agua al nivel del mar? | A 100 grados | A 0 grados | A 37 grados | A 50 grados | A 100 grados pasa a vapor con burbujas.
Mezclas un vaso de agua caliente con otro igual de agua fría. ¿Cómo queda? | Templada | Más caliente que la caliente | Más fría que la fría | Helada | El calor se reparte hasta que todo queda igual.
¿Qué suele hacer un metal al calentarse? | Ocupar un poco más | Encoger mucho | Volverse madera | Pesar el doble | Se dilata. Por eso los puentes tienen juntas.
Un cubito se derrite en un vaso. ¿Cuánta agua hay al final? | La misma cantidad de materia | Mucha más materia | Mucha menos materia | Ninguna | Cambia el estado, pero no la cantidad de agua.
¿Qué instrumento mide la temperatura? | El termómetro | La balanza | La brújula | El cronómetro | La mide en grados.`);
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
const INVESTIGAR = banco(`
Quieres saber si las plantas necesitan luz. ¿Qué haces? | Poner una con luz y otra sin luz | Regar una y no mirar la otra | Preguntar a la planta | Poner las dos a oscuras | Se comparan dos casos que solo se diferencian en la luz.
En ese experimento, ¿qué debe ser igual en las dos plantas? | El agua, la tierra y la maceta | La luz | Nada | Solo el nombre | Si cambias dos cosas, no sabes cuál ha influido.
«Creo que el hielo se derrite antes al sol.» ¿Qué es esa frase? | Una hipótesis | Un resultado | Una conclusión | Un instrumento | Una hipótesis es una respuesta posible que luego se comprueba.
¿Para qué se repite un experimento varias veces? | Para estar más seguros | Para gastar material | Para que salga otra cosa | Para tardar más | Una sola vez puede salir así por casualidad.
Los datos no apoyan tu hipótesis. ¿Qué haces? | Aceptarlo y pensar otra | Cambiar los datos | Esconderlos | Decir que sí la apoyan | Equivocarse también enseña. Los datos no se cambian.
¿Qué se hace primero al investigar? | Hacerse una pregunta | Escribir la conclusión | Dibujar la gráfica | Contar el resultado | Pregunta, hipótesis, experimento, datos y conclusión.
¿Con qué mides cuánto pesa una piedra? | Con una balanza | Con una regla | Con un termómetro | Con un cronómetro | La balanza da la masa en gramos o kilos.
¿Con qué mides cuánto tarda una pelota en caer? | Con un cronómetro | Con una balanza | Con una lupa | Con una regla | El cronómetro mide el tiempo.
Mides tres veces la altura de una planta: 11, 11 y 25 cm. ¿Qué piensas? | Que hay que medir otra vez | Que mide 25 | Que la planta encoge | Que da igual | El 25 es muy distinto: quizá fue un error.
¿Dónde es más fiable buscar información sobre volcanes? | En la web de un museo de ciencias | En un anuncio | En un chiste | En un mensaje sin autor | Interesa saber quién lo dice y cómo lo sabe.
¿Qué es una conclusión? | Lo que se aprende de los datos | La primera pregunta | El material que se usa | Un dibujo | Dice si la hipótesis se cumple o no.
Hundes una piedra en un vaso lleno y se derrama agua. ¿Qué has medido con esa agua? | El volumen de la piedra | Su color | Su temperatura | Su edad | El agua que sale ocupa lo mismo que la piedra.`);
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
¿Qué pasa en la polinización? | El polen llega de una flor a otra | Cae la hoja | Nace la raíz | Se seca el tallo | A menudo lo llevan las abejas.
Un tronco grande flota y un clavo pequeño se hunde. ¿Por qué? | El clavo es más denso que el agua | El clavo pesa más que el tronco | El tronco está vivo | El clavo es más largo | No importa el tamaño, sino cuánta materia hay en el mismo espacio.
Echas aceite en un vaso de agua. ¿Qué pasa? | El aceite queda arriba | El aceite se va al fondo | Se mezclan para siempre | El agua desaparece | El aceite es menos denso que el agua.`);
const BIENESTAR = banco(`
Un amigo está triste. ¿Qué puede ayudarle? | Escucharle | Reírse de él | Decirle que no llore | Contárselo a todos | Sentirse escuchado alivia.
Estás muy enfadado. ¿Qué te ayuda a calmarte? | Respirar despacio y esperar un poco | Gritar más fuerte | Romper algo | Empujar | Con calma se piensa mejor.
En clase dejan siempre solo a un compañero y se burlan de él. ¿Qué haces? | Acompañarle y contárselo a un adulto | Mirar a otro lado | Reírme también | Grabar un vídeo | Contarlo no es ser chivato: es ayudar.
¿Es normal sentir miedo o vergüenza? | Sí, le pasa a todo el mundo | No, nunca | Solo a los pequeños | Solo a los mayores | Todas las emociones sirven para algo. Lo que cuenta es qué hacemos con ellas.
Llevas días preocupado por algo. ¿Qué es lo mejor? | Hablarlo con alguien de confianza | No decírselo a nadie | Dejar de comer | No dormir | Puede ser tu familia, un maestro u otra persona adulta.
Alguien que no conoces te pide una foto por internet. ¿Qué haces? | No enviarla y avisar a un adulto | Enviarla | Pedirle la suya | Quedar con él | No sabemos quién hay detrás de la pantalla.
Un amigo te presiona para hacer algo que no quieres. ¿Qué puedes decir? | No quiero, gracias | Vale, qué remedio | Nada, y hacerlo | Que lo haga otro por mí | Un buen amigo respeta un «no».
¿Cuánto movimiento al día conviene a tu edad? | Una hora o más | Cinco minutos | Nada | Solo el domingo | Vale jugar, correr, ir en bici, bailar…
¿Qué pasa si usas pantallas en la cama? | Cuesta más dormirse | Se duerme mejor | Crecen los huesos | No pasa nada | La luz y la actividad mantienen despierto al cerebro.
¿Qué plato es más completo? | Verduras, arroz y pescado | Solo patatas fritas | Solo pan | Dos postres | Tiene vitaminas, energía y proteínas.
Has discutido con una amiga. ¿Cómo se arregla mejor? | Diciendo cómo te sientes y escuchándola | Dejando de hablarle para siempre | Insultando | Buscando quién se ponga de tu parte | Se habla del problema, no se ataca a la persona.
¿Qué efecto tiene el tabaco en los pulmones? | Los daña | Los limpia | Los hace crecer | Ninguno | Respirar el humo de otros también hace daño.`);
const AUXILIOS = banco(`
Ves un accidente. ¿Cuál es el orden? | Proteger, avisar y socorrer | Socorrer, avisar y proteger | Avisar, correr y mirar | Mover, avisar y proteger | Primero, que nadie más se haga daño. Se recuerda como PAS.
¿Qué dices al llamar al 112? | Qué pasa, dónde y cómo están los heridos | Solo «¡ayuda!» | Tu juego favorito | Nada, y cuelgas | No cuelgues hasta que te lo digan.
Te haces un raspón. ¿Qué es lo primero? | Lavarse las manos y limpiar la herida con agua | Taparlo sucio | Ponerle tierra | Soplar | Después se tapa con una gasa o tirita limpia.
Alguien se quema un poco con agua caliente. ¿Qué se hace? | Echar agua fresca del grifo unos minutos | Poner hielo encima | Poner pasta de dientes | Reventar la ampolla | Al menos 10 minutos de agua. El hielo y las cremas caseras pueden dañar más la piel.
¿Qué no se debe hacer con una ampolla? | Reventarla | Taparla con cuidado | Dejarla tranquila | Enseñarla a un adulto | La piel de la ampolla protege de los microbios.
Te sangra la nariz. ¿Cómo pones la cabeza? | Un poco hacia delante | Muy hacia atrás | Entre las rodillas | Da igual | Así no tragas la sangre. Se aprieta la parte blanda de la nariz unos minutos.
Una herida sangra bastante. ¿Qué se hace? | Apretar con una gasa limpia y pedir ayuda | Lavarla una hora | Dejarla al aire | Quitar la gasa cada poco | Si la gasa se empapa, se pone otra encima sin quitar la primera.
Un compañero se cae y le duele mucho el cuello. ¿Qué haces? | No moverle y avisar a un adulto | Levantarle deprisa | Girarle la cabeza | Darle agua | Moverle podría empeorar la lesión.
Alguien se ha dado un golpe en el brazo y se hincha. ¿Qué alivia? | Frío envuelto en un paño | Calor muy fuerte | Darle más golpes | Correr | El hielo no se pone nunca directamente sobre la piel.
Una persona toca un cable y recibe corriente. ¿Qué haces? | No tocarla y pedir que corten la luz | Agarrarla de la mano | Echarle agua | Darle un abrazo | La corriente pasaría también a ti.
Has encontrado una pastilla en el suelo. ¿Qué haces? | Dársela a un adulto | Probarla | Guardarla para luego | Dársela al perro | Una medicina que no es para ti puede envenenar.
Alguien ha estado mucho rato al sol y se marea. ¿Qué se hace? | Llevarle a la sombra y refrescarle | Taparle con mantas | Hacerle correr | Dejarle al sol | También conviene avisar a un adulto y que beba agua a sorbos si está despierto.
¿Qué debe hacer un niño ante una emergencia? | Avisar a un adulto o llamar al 112 | Esconderse | Arreglarlo todo solo | Hacer una foto | Pedir ayuda pronto es lo que más ayuda.`);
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
const PLANETA6 = banco(`
¿Cómo se llama la capa exterior y sólida de la Tierra? | Corteza | Manto | Núcleo | Atmósfera | Debajo están el manto y el núcleo.
¿Cómo se llama el centro de la Tierra? | Núcleo | Manto | Corteza | Magma | Está formado sobre todo por hierro.
¿Qué causa muchos terremotos? | El movimiento de las placas | El viento | La Luna llena | La lluvia | Las placas de la corteza se mueven muy despacio.
¿Qué sale de un volcán en erupción? | Lava, gases y cenizas | Agua de mar | Petróleo | Arena de playa | Dentro se llama magma y fuera, lava.
¿Qué capa de gases protege la Tierra? | La atmósfera | La corteza | La hidrosfera | El núcleo | Nos da aire y nos protege del Sol.
¿Qué filtra los rayos dañinos del Sol? | La capa de ozono | Las nubes negras | El manto | El viento | Está en la atmósfera.
¿Qué es la biodiversidad? | La variedad de seres vivos | El número de ríos | El clima de un lugar | Un tipo de roca | Cuanta más hay, más fuerte es el ecosistema.
¿Cómo se llama una roca que viene de lava enfriada? | Volcánica | Sedimentaria | Caliza | Arcilla | Como el basalto.
¿Qué son los fósiles? | Restos o huellas de seres vivos antiguos | Piedras preciosas | Piedras con forma rara | Rocas volcánicas | Nos cuentan cómo era la vida hace mucho.
¿En qué galaxia estamos? | En la Vía Láctea | En Andrómeda | En Orión | En Marte | Tiene miles de millones de estrellas.`);

// Cada tema: [nombre, preguntas, su guía en js/guias/]
const NATURA_BASE = [
  { nombre: 'Mi cuerpo, lo que siento y los seres vivos', temas: [['los sentidos y el cuerpo', SENT, 'sentidos', MIN], ['los seres vivos', VIVOS, 'vivos', MIN], ['hábitos sanos', HIGIENE, 'higiene', MIN], ...NATURA1] },
  { nombre: 'Animales, materiales, luz y aparatos', temas: [['hábitos sanos', HIGIENE, 'higiene', MIN], ['dónde viven los animales', CASAS, 'casas', MIN], ['los seres vivos', VIVOS, 'vivos', MIN], ...NATURA2] },
  { nombre: 'Animales, plantas y cuidarme', temas: [['los animales', animal, 'animales', MIN], ['las plantas', planta, 'plantas', MIN], ...NATURA3, ['qué comen los animales', comida, 'comida', DES], ...NATURA3B] },
  { nombre: 'Materiales, luz, sonido y esqueletos', temas: [['animales con y sin huesos', VERT, 'vertebrados', MIN], ['agua y materiales', AGUA, 'agua', MIN], ...NATURA4, ['los animales', animal, 'animales', MIN], ...NATURA4B] },
  { nombre: 'Mi cuerpo, los animales y las plantas', temas: [['el cuerpo humano', cuerpo, 'cuerpo', MIN], ['los animales y la salud', CUIDA3, 'salud', MIN], ['los reinos y las plantas', REINOS, 'reinos', MIN], ...NATURA5] },
  { nombre: 'Fuerzas, materia, energía y máquinas', temas: [['máquinas e imanes', MAQUINAS, 'maquinas', MIN], ['los reinos y las plantas', REINOS, 'reinos', MIN], ['los animales y la salud', CUIDA3, 'salud', MIN], ['las plantas', planta, 'plantas', MIN], ...NATURA6] },
  { nombre: 'Seres vivos, ecosistemas y calor', temas: [['ecosistemas', ECO, 'ecosistemas', MIN], ['el calor y los cambios de estado', CALOR, 'calor', MIN], ['los reinos y las plantas', REINOS, 'reinos', MIN], ...NATURA7, ...NATURA7B] },
  { nombre: 'Fuerzas, máquinas, materia y proyectos', temas: [['fuerzas, luz y sonido', FUERZAS, 'fuerzas', MIN], ['investigar como en la ciencia', INVESTIGAR, 'investigar', MIN], ['ecosistemas', ECO, 'ecosistemas', MIN], ...NATURA8, ...NATURA8B] },
  { nombre: 'El cuerpo humano, crecer y cuidarse', temas: [['los aparatos del cuerpo', APARATOS, 'aparatos', MIN], ['células y mezclas', CEL, 'celulas', MIN], ['sentirse bien', BIENESTAR, 'bienestar', MIN], ...NATURA9, ...NATURA9B] },
  { nombre: 'Materia, energía, circuitos e inventos', temas: [['primeros auxilios', AUXILIOS, 'auxilios', MIN], ['células y mezclas', CEL, 'celulas', MIN], ['los aparatos del cuerpo', APARATOS, 'aparatos', MIN], ...NATURA10, ...NATURA10B] },
  { nombre: 'El cuerpo, crecer y cuidarse', temas: [['el cuerpo por dentro', CUERPO6, 'cuerpo6', MIN], ['electricidad y cambios', FIS6, 'electricidad', MIN], ['la Tierra por dentro', PLANETA6, 'planeta', MIN], ...NATURA11, ...NATURA11B] },
  { nombre: 'Fuerzas, energía, inventos e investigar', temas: [['la energía', RENOV, 'energia', MIN], ['electricidad y cambios', FIS6, 'electricidad', MIN], ['investigar como en la ciencia', INVESTIGAR, 'investigar', MIN], ['la Tierra por dentro', PLANETA6, 'planeta', MIN], ...NATURA12, ...NATURA12B] },
];
export const NATURA = NATURA_BASE.map(n => ({ ...n, temas: n.temas.map(([t, f, id, ...x]) => [t, conMas(f, id), id, ...x]) }));
