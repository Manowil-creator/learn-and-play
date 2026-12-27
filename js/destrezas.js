// El mapa de destrezas (v4.17): cada tema del temario pertenece a una destreza, y el porcentaje dice cuántos de su curso ha demostrado saber.
// Solo cuenta lo comprobado (js/dominio.js): ni lo que viene de antes sin preguntar, ni lo que está a medias. Lo extra no entra.
import { localDay } from './progress.js';
import { temasDeNivel, estadoTema, comprobado } from './dominio.js';

// Materia: [clave, nombre, temas]
export const DESTREZAS = Object.fromEntries(Object.entries({
  maths: [
    ['numeros', 'Números', 'contar vecino mayor hasta99 ordinales1 decenas leer100 igualdad ordinales cifras mayor3 centenas estimar leer9999 orden4 redondeo3 redondeo descomponer4 estimar4 romanos4 millones5 redondear5 multiplos divisores5 primos5 romanos5 potencias negativos potencias6 enteros6 divis6 magnitud6 raices mcmMcd'],
    ['sumar', 'Sumar y restar', 'sumar10 restar10 masMenos amigos10 sumar20 restar20 sumar99 igual1 sumar100 restar100 hasta999 llevar999 sumar999 restar999 inversas igual3 sumar4 incognita4 mental mental3'],
    ['multiplicar', 'Multiplicar y dividir', 'dobles1 dobles tabla1 grupos repartir tablas dividir grupos3 division3 multiplicar doble3 divResto prueba4 propiedades4 dividir2 multiplicar2 combinadas5 dividir3 orden combinadas6 mental4 mental5 mental6'],
    ['fracciones', 'Fracciones y decimales', 'medios fraccion fraccion3 parteDe ordenFrac4 fraccionDe decimas decMayor decSuma decDiez equivalentes fracSuma milesimas5 mixtas5 fracDe5 decPor5 tresFormas decMultiplicar fracDistinta fracComp6 fracMul6 simplifica6 divDec6'],
    ['porcentajes', 'Porcentajes y proporciones', 'porcentajes proporcion escalas5 rebajas porcen6 intereses6 escalas semejanza6 propor6 consumo6'],
    ['medida', 'Medidas y dinero', 'comparaMide dinero1 medir medidas1 compras dinero2 medidas litros compras3 cambio gastos4 compara4 unidades5 superficie5 compra5 unidades6'],
    ['tiempo', 'El reloj y el tiempo', 'reloj1 reloj2 calendario reloj3 reloj4 duracion digital duracion4 tiempo sexag5 horas6'],
    ['figuras', 'Figuras y espacio', 'formas posicion cuerpos1 lados cuerpos2 mover simetria perimetro cuerpos poligonos ejes angulos rectas4 cuadros triangulos figuras4 cuerpos4 perimetro4 plano4 mover4 cubos4 area angulos5 circulo5 poligonos5 cuerpos5 coordenadas5 giros5 compuesta5 circulo volumen angulosTri areas6 angulos6 cuerpos6 volumen6 coord6'],
    ['datos', 'Datos y azar', 'votos pictograma barras azar barras2 moda3 azar3 moda tablas4 azar4 combinar4 media graficos5 moda5 probable5 combinar5 probabilidad datos graficos6 media6 azar6 contar6'],
    ['problemas', 'Problemas y lógica', 'series1 problemas1 serie pasos1 falta1 patrones queCuenta dosPasos problemas2 queCuenta3 series3 problemas3 mover3 bucles3 problemas4 patrones4 logica4 robot4 datos4 problemas5 patrones5 incognita5 logica5 algoritmo5 problemas6 ecuacion6 patrones6 logica6 algoritmo6'],
  ],
  ingles: [
    ['conversar', 'Conversar', 'frases1 saludos permiso1 frases2 clase2 frases3 frases4 presentar4 conversar4 frases5 opinarI5 frases6 hablarI6 consejosI6 opinarI6 tiendaI3 comidaI3 pedirI5 direccionesI5 fechasI3'],
    ['vocabulario', 'Palabras y temas', 'numeros colores1 cuerpo1 familia1 dias1 numeros20 describe2 tiempo2 meses2 numeros50 numeros100 escuelaI3 familiaI3 casaI3 horas oficiosI3 ciudadI3 viajeI3 animalesI3 numeros1000 semana4 salud4 natur4 libre4 lugares4 fechasI5 milI5 trabajosI5 describirI5 viajesI5 planetaI5 tecnoI5 saludI6 sentirI6 cienciaI6 lugaresI6 tecnoI6 cuanto4'],
    ['gramatica', 'Gramática', 'cuantos1 aAn toBe puedoHay gustos2 rutina2 haveGot rutinas preguntas3 plurales canI3 ahora hay4 dequien4 ahoraSiempre4 comparar reglasPasado normas4 elMas irregulares pasadoPlanes eraI5 ayerI5 preguntasI5 tengoqueI5 mioI5 futuro planesI6 mientrasI6 cantidadI6 comoI6 ordenI6 phrasalI6 igualI6 quienI6 perfectoI6 siI6'],
    ['leer', 'Leer, escribir y sonidos', 'sonidos2 sonidosI3 sonidosI4 sonidosI5 sonidosI6 lectura1 lectura2 notas2 cartas4 lectura3 adivina4 lectura4 mensajesI5 adivinaI5 correoI6 modismosI6'],
    ['cultura', 'Países y fiestas', 'fiestasI1 culturaI3 culturaI4 culturaI5 historiaI6 culturaI6'],
  ],
  lengua: [
    ['leer', 'Leer y entender', 'lectura escuchar1 orden1 textos1 escuchar textos ideaPrincipal escuchar3 textos3 intencion3 buscar3 resumir3 inferir4 escuchar4 comunicar4 resumir4 opinar4 fiable4 imagenes4 inferir5 escuchar5 tipos5 noticia5 resumen5 buscarCitar5 intencion5 inferir6 escuchar6 bulos6 comunicacion6'],
    ['escribir', 'Escribir y hablar', 'ordenar cortesia enlaces hablar describir3 conectores3 repetir3 hablar3 exponer4 parrafos4 planear4 enlaces5 argumentar5 registro5 oral5 conectores cohesion6 exponer6 debatir6 formal6 asertivo6 respeto6 chats6 correcto6'],
    ['ortografia', 'Ortografía', 'letra vocales pbd formar silabas mayusculas caQui digrafos signos1 cz gu puntos trabadas mn rr gj comas gue3 finalDZ partir bv h lly signos4 reglas4 xs4 ortografia puntuacion5 letras5 homofonos parejas6 ortografia6 puntuacion6'],
    ['tildes', 'Sílabas y tildes', 'tonica tildes acento4 acento diptongos reglasTilde5 diacritica tildes6'],
    ['palabras', 'Palabras', 'contrarios compuestas alfabeto campos sinonimos diminutivos dosSentidos familias diccionario colectivos refranes3 prefijos varios4 dichos4 prestamos4 juegoPal4 familias5 diccionario5 neologismos5 dichos lexico6 origen6'],
    ['gramatica', 'Gramática', 'articulos unoVarios accion1 plurales nombres tiposFrase femeninos comoEs cuando clases persona concordar tiempos determinantes adjetivo4 quien4 verbo4 sujeto nombres5 pronombres5 adverbios5 tiempos5 nucleo5 relato modos oracion tiempos6 subjuntivo6 clases6 modalidad6 predicado6'],
    ['literatura', 'Cuentos, poemas y lenguas', 'rimas cuentos1 adivinanzas cuentos narracion3 poemas3 lenguas3 metaforas3 hablas4 personajes4 poemas4 generos5 lenguas5 poesia5 clasicos5 literatura narrador6 versos6 teatro6 lenguas6 clasicos6'],
  ],
  natura: [
    ['cuerpo', 'El cuerpo humano', 'sentidos cuerpo nutricion3 huesos4 aparatos celulas digestion5 sangre5 relacion5 nacer5 pubertad5 cuerpo6 sistemas6 celulas6 adolescencia6 genes6'],
    ['salud', 'Salud y emociones', 'higiene siento1 emociones comer2 emociones3 emociones4 estudio4 bienestar menus5 drogas5 descanso5 enfermedades5 auxilios accidentes5 relaciones6 dieta6 adicciones6 emergencias6 salud6'],
    ['seres', 'Animales y plantas', 'vivos plantas1 comida1 casas animales1 nacer1 animales plantas comida arboles vertebrados crecer salud reinos vertebrados3 invertebrados3 plantas3 animales4 plantas4 microbios4'],
    ['ecosistemas', 'Cuidar la naturaleza', 'cuidar1 adaptarse cadenas3 ecosistemas redes4 biodiver4 regalos4 planeta'],
    ['materia', 'Materia y energía', 'materiales1 luz1 mezcla1 agua materiales mezclar luzSonido maquinas fuerzas3 materia3 cambios3 energia3 termometro3 calor fuerzas imanes4 cambios4 conducir4 luz4 densidad5 formasEnergia5 renovables5 circuitos5 electroiman5 electricidad energia fuerzas6 densidad6 circuitos6 centrales6'],
    ['ciencia', 'Investigar e inventar', 'mirar1 aparatos1 cientifico construir aparatos2 cientifico3 programar3 disenar3 sabias3 investigar maquinas4 instrumentos4 proyecto4 bloques4 digital4 inventoras4 fases5 diseno5 ordenador5 vuelo5 hitos5 metodo6 robots6 prototipo6 datosDigitales6 profesiones6 volar6 ia6 cientificos6'],
  ],
  sociales: [
    ['convivir', 'Vivir juntos', 'familia vial escuela1 iguales1 fiestas1 normas senales vial3 derechos3 internet3 igualdad4 trafico4 enRed4 convivir4 derechos5 igualdad5 culturas5 huella5 participar6 paz6 internet6'],
    ['pueblo', 'Mi pueblo, España y Europa', 'barrio murcia1 pueblo2 miRegion mundo2 municipio espana3 comunidades region gobierno4 servicios4 europa4 gobierno estado5 autonomia5 ciudad5 europa instituciones6 constitucion6'],
    ['tierra', 'La Tierra y los mapas', 'estaciones cielo1 paisajes1 cielo meteo paisajes orientarse tierra planos tiempo globo3 solar3 relieve3 rocas3 aguas3 catastrofes3 clima3 relieve mapas4 atmosfera4 agua4 climas4 solar espacio5 movTierra5 minerales5 modelado5 planisferio5 relieve5 climasEsp5 mapa universo6 climasMundo6 placas6 geoEuropa6'],
    ['trabajo', 'Trabajo y dinero', 'oficios1 transportes1 oficios productos3 poblacion3 consumo3 poblacion4 sectores4 dinero poblacion5 economia5 impuestos5 consumo5 economia piramides6 mercado6 desigualdad6 sectores6'],
    ['historia', 'Historia y arte', 'antes1 antes huellas personas siglos3 prehistoria3 espacios4 antigua edades linea4 piedra4 iberos4 roma4 huellas4 egipto4 arte4 argar4 media fuentes andalus5 reinos5 viajes5 arteMedieval5 castillos5 siglos5 mujeres5 moderna edadModerna6 america6 siglo19 sigloXX6 transicion6 mundo20 arteModerno6 arteHoy6 fuentes6 mujeres6 patrimonio6'],
    ['planeta', 'Cuidar el planeta', 'reciclar1 reciclaje cuidar calentar4 sostenible4 sostenible5 cambio climatico6'],
  ],
}).map(([m, l]) => [m, l.map(([id, n, t]) => ({ id, n, temas: new Set(t.split(' ')) }))]));
const deTema = (m, id) => DESTREZAS[m].find(d => d.temas.has(id));

// Los temas de un curso repartidos por destrezas, sin lo extra: [{ id, n, temas: [{ clave, nombre… }] }]. Un tema que sale en dos niveles con las mismas preguntas cuenta una vez
export function destrezasDe(m, curso) {
  const temas = [...new Map([curso * 2 - 1, curso * 2].flatMap(k => temasDeNivel(m, k)).filter(x => x.t[3] !== 'ext').map(x => [x.clave, x])).values()];
  return DESTREZAS[m].map(d => ({ id: d.id, n: d.n, temas: temas.filter(x => deTema(m, x.id) === d) })).filter(d => d.temas.length);
}
// Cómo va en una materia: { pct, si, de, l: [{ id, n, si, de, pct, faltan: [nombres] }] }
export function mapaDe(D, m, curso) {
  const l = destrezasDe(m, curso).map(d => { const faltan = d.temas.filter(x => !comprobado(estadoTema(D, m, x))), de = d.temas.length, si = de - faltan.length; return { id: d.id, n: d.n, si, de, pct: Math.floor(100 * si / de), faltan: [...new Set(faltan.map(x => x.nombre))] }; });
  const si = l.reduce((t, d) => t + d.si, 0), de = l.reduce((t, d) => t + d.de, 0);
  return { si, de, pct: Math.floor(100 * si / de), l };
}

// ---- Diplomas: uno por destreza y curso. p.diplomas = { 'maths:fracciones:4': día }. No se pierden aunque luego falle algo ----
const DIA = /^\d{4}-\d{2}-\d{2}$/, MATERIA = { ingles: 'Inglés', maths: 'Mates', lengua: 'Lengua', natura: 'Naturaleza', sociales: 'Sociales' };
export const claveDiploma = (m, id, curso) => `${m}:${id}:${curso}`;
// Los guardados, del último al primero: [{ clave, m, materia, n, curso, dia, temas }]
export function diplomas(p) {
  const o = p.diplomas && typeof p.diplomas === 'object' && !Array.isArray(p.diplomas) ? p.diplomas : {};
  return Object.entries(o).map(([clave, dia]) => {
    const [m, id, c] = clave.split(':'), d = Object.hasOwn(DESTREZAS, m) && /^[1-6]$/.test(c) && DIA.test(dia) && destrezasDe(m, +c).find(x => x.id === id);
    return d && clave === claveDiploma(m, id, c) && { clave, m, materia: MATERIA[m], n: d.n, curso: +c, dia, temas: [...new Set(d.temas.map(x => x.nombre))] };
  }).filter(Boolean).sort((a, b) => a.dia < b.dia ? 1 : a.dia > b.dia ? -1 : 0);
}
// Apunta los que se acaban de completar en una materia, de cualquier curso. Cambia p; quien llama lo guarda. Devuelve los nuevos
export function anotaDiplomas(p, D, m) {
  const nuevos = [];
  for (let c = 1; c <= 6; c++) for (const d of mapaDe(D, m, c).l) { const k = claveDiploma(m, d.id, c); if (d.pct === 100 && !(p.diplomas && DIA.test(p.diplomas[k]))) { p.diplomas = { ...(p.diplomas || {}), [k]: localDay() }; nuevos.push(k); } }
  return diplomas(p).filter(x => nuevos.includes(x.clave));
}
