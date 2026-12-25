// v3.25: «Conocimiento del medio» se separa en Naturaleza y Sociales, y las lecturas de Lengua pasan a tener su tema en cada nivel.
// Aquí se reparte lo guardado para que nadie pierda niveles, temas aprendidos, repasos ni fallos. Se hace una vez: queda la marca learn.tem.
import { localDay } from './progress.js';
import { TEMARIO } from './temario/index.js';

export const TEM = 25;
const NUEVAS = ['natura', 'sociales'], NIVELES = 12;
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : null, lista = x => Array.isArray(x) ? x : [], propio = (o, k) => Object.hasOwn(o, k) ? o[k] : undefined;
const limpia = s => String(s).replace(/<[^>]*>/g, '').trim();

// El temario de Medio hasta la v3.24: en cada nivel, las guías que aparecían por primera vez (así se guardaban los temas aprendidos)
const MEDIO = ['sentidos vivos estaciones', 'diaria', 'animales comida plantas', 'agua reciclaje', 'cuerpo tierra salud', 'municipio', 'comunidades ecosistemas relieve', 'fuerzas antigua edades', 'solar aparatos media celulas', 'gobierno mapa edades', 'moderna cuerpo6 edades', 'electricidad energia planeta'].map(x => x.split(' '));
const NOMBRES = { 'los sentidos y el cuerpo': 'sentidos', 'los seres vivos': 'vivos', 'las estaciones y el calendario': 'estaciones', 'vida diaria': 'diaria', 'los animales': 'animales', 'qué comen los animales': 'comida', 'las plantas': 'plantas', 'agua y materiales': 'agua', 'reciclaje y oficios': 'reciclaje', 'el cuerpo humano': 'cuerpo', 'la Tierra y el paisaje': 'tierra', 'los animales y la salud': 'salud', 'el municipio y los trabajos': 'municipio', 'comunidades autónomas': 'comunidades', ecosistemas: 'ecosistemas', 'ríos y montañas': 'relieve', 'fuerzas, luz y sonido': 'fuerzas', 'Prehistoria y Edad Antigua': 'antigua', 'las edades de la historia': 'edades', 'el Sistema Solar': 'solar', 'los aparatos del cuerpo': 'aparatos', 'la Edad Media': 'media', 'células y mezclas': 'celulas', 'leyes, climas y geografía': 'gobierno', 'orientarse en el mapa': 'mapa', 'historia moderna': 'moderna', 'el cuerpo por dentro': 'cuerpo6', 'electricidad y cambios': 'electricidad', 'la energía': 'energia', 'la Tierra por dentro y el clima': 'planeta' };
// Temas que se han repartido entre varios nuevos; los demás conservan su guía en la materia a la que han ido
const REPARTO = { diaria: [['sociales', 'vial'], ['sociales', 'familia'], ['natura', 'higiene']], municipio: [['sociales', 'municipio'], ['sociales', 'tiempo']], planeta: [['natura', 'planeta'], ['sociales', 'cambio']] };

const TEMAS = Object.fromEntries(NUEVAS.map(m => [m, TEMARIO[m].flatMap((n, i) => n.temas.map(t => ({ m, nivel: i + 1, nombre: t[0], f: t[1], guia: t[2] })))]));
export const destinos = guia => propio(REPARTO, guia) || NUEVAS.filter(m => TEMAS[m].some(t => t.guia === guia)).map(m => [m, guia]);
// La misma guía puede estar en varios niveles con preguntas distintas (las edades de la historia): se prefiere el nivel que tenía
const temaEn = (m, guia, nivel) => { const l = TEMAS[m].filter(t => t.guia === guia); return l.find(t => t.nivel === nivel) || l[0]; };
const claveEn = (m, guia, nivel) => { const t = temaEn(m, guia, nivel); return `${TEMAS[m].find(x => x.guia === guia && x.f === t.f).nivel}:${guia}`; };

// Dónde está ahora cada pregunta de los bancos
let indice = null;
function busca(prompt, correcta) {
  if (!indice) {
    indice = new Map();
    for (const m of NUEVAS) for (const t of TEMAS[m]) for (const x of t.f.fichas || []) for (const k of [x[0], `${x[0]}|${x[1]}`.slice(0, 110)]) if (!indice.has(k)) indice.set(k, t);
  }
  return indice.get(`${prompt}|${correcta}`.slice(0, 110)) || indice.get(prompt);
}
const SOCIAL = /comunidad|provincia|capital|ciudad|país|continente|océano|\bmar\b|\brío|montaña|mapa|planeta|\bLuna\b|\bSol\b|siglo|\brey|época|contenedor|\bley|estación|\bmes\b|\bdía\b|alcalde|sector/i;
// Tema nuevo de algo guardado con el temario de antes: por la pregunta, por su guía o su tema y, si no hay nada, por las palabras
function sitio(prompt, correcta, guia, tema, nivel) {
  const t = busca(prompt, correcta); if (t) return t;
  const d = destinos(typeof guia === 'string' && guia || propio(NOMBRES, String(tema)) || '')[0];
  return d ? temaEn(d[0], d[1], nivel) : { m: SOCIAL.test(prompt) ? 'sociales' : 'natura' };
}

const hasta = (o, m) => { let n = 0; for (const x of [obj(o.niv), obj(o.alto)]) for (const c of Object.values(x || {})) if (obj(c) && Number.isFinite(c[m])) n = Math.max(n, c[m]); return n; };
// Lo aprendido de Medio, por su clave de entonces, en las claves de ahora
function reparteDominio(viejo) {
  const D = { natura: {}, sociales: {} };
  for (const [k, e] of Object.entries(viejo)) { const [n, guia] = k.split(':'); for (const [m, id] of destinos(guia)) D[m][claveEn(m, id, +n)] = e; }
  return D;
}
// Las lecturas de Lengua: antes dos niveles compartían los mismos textos. Quien ya lo había aprendido y había llegado al segundo, lo tiene en los dos
const LECTURAS = [[2, 3], [6, 8], [9, 11]];
function reparteLecturas(lengua, tope) {
  const D = { ...lengua };
  for (const [a, b] of LECTURAS) { const e = propio(D, `${a}:lectura`); if (obj(e) && tope >= b && !Object.hasOwn(D, `${b}:lectura`)) D[`${b}:lectura`] = { ...e, r: [...lista(e.r)] }; }
  return D;
}

// o: lo guardado en p.learn, tal cual. Devuelve lo mismo con las dos materias nuevas (no cambia o)
export function separaMedio(o) {
  if (o.tem >= TEM) return o;
  const r = { ...o, tem: TEM };
  const dobla = x => { const c = { ...x }; if (Number.isFinite(x.medio)) for (const m of NUEVAS) if (!Number.isFinite(c[m])) c[m] = x.medio; delete c.medio; return c; };
  if (obj(o.lvl)) r.lvl = dobla(o.lvl);
  for (const k of ['niv', 'alto']) if (obj(o[k])) r[k] = Object.fromEntries(Object.entries(o[k]).map(([c, x]) => [c, obj(x) ? dobla(x) : x]));
  if (obj(o.vis)) { r.vis = { ...o.vis }; if (Array.isArray(o.vis.medio)) for (const m of NUEVAS) r.vis[m] = [...o.vis.medio]; delete r.vis.medio; }
  if (obj(o.guias)) {
    r.guias = { ...o.guias }; delete r.guias.medio;
    for (const id of lista(o.guias.medio)) if (typeof id === 'string') for (const [m, g] of destinos(id)) r.guias[m] = [...new Set([...lista(r.guias[m]), g])];
  }
  if (obj(o.rep)) {
    r.rep = { ...o.rep }; delete r.rep.medio;
    for (const q of lista(o.rep.medio)) if (obj(q)) { const t = sitio(limpia(q.prompt), q.correct, q.guia, q.tema, q.nivel); (r.rep[t.m] = [...lista(r.rep[t.m])]).push(t.guia ? { ...q, tema: t.nombre, guia: t.guia, nivel: t.nivel } : q); }
  }
  if (obj(o.miss)) {
    r.miss = { ...o.miss }; delete r.miss.medio;
    for (const x of lista(o.miss.medio)) if (typeof x === 'string') {
      const [, tema = '', resto] = /^§([^§]{1,40})§([^]*)$/.exec(x) || [0, '', x], i = resto.lastIndexOf('|'), t = sitio(i < 0 ? resto : resto.slice(0, i), i < 0 ? '' : resto.slice(i + 1), '', tema);
      (r.miss[t.m] = [...lista(r.miss[t.m])]).push(t.guia ? `§${t.nombre}§${resto}` : x);
    }
  }
  if (obj(o.dom)) {
    r.dom = { ...o.dom }; delete r.dom.medio;
    const D = reparteDominio(obj(o.dom.medio) || {}); for (const m of NUEVAS) r.dom[m] = { ...D[m], ...obj(r.dom[m]) };
    if (obj(o.dom.lengua)) r.dom.lengua = reparteLecturas(o.dom.lengua, hasta(o, 'lengua'));
  }
  return r;
}

// Quien viene de antes de la v3.24 no tenía apuntados sus temas: los de los niveles que ya pasó cuentan como aprendidos y se repasan repartidos en tres
// semanas. Los temas que no existían entonces no se dan por sabidos. superados: { materia: [niveles] }; D: el dominio, que se cambia; temas: temasDeNivel
const ANTES_LENGUA = [2, 3, 6, 8, 9, 11];
// Temas de 2.º que llegaron en la v3.35, de 1.º en la v3.36, de 3.º en la v3.38, de 4.º en la v3.40, de 5.º en la v3.41 y de 6.º en la v3.42: tampoco se dan por sabidos
const NUEVOS = new Set('mental leer100 igualdad medir calendario pictograma patrones ordinales centenas llevar999 queCuenta compras cuerpos2 mover medios estimar grupos azar simetria repartir dosPasos puntos nombres trabadas escuchar textos campos comoEs cuando enlaces hablar cuentos diminutivos dosSentidos clase2 gustos2 sonidos2 describe2 tiempo2 rutina2 notas2 numeros50 meses2 masMenos amigos10 posicion series1 cuerpos1 ordinales1 hasta99 sumar99 igual1 comparaMide votos pasos1 dobles1 falta1 colores1 cuerpo1 familia1 permiso1 cuantos1 dias1 fiestasI1 numeros20 vocales pbd formar escuchar1 cortesia digrafos unoVarios accion1 signos1 orden1 textos1 cuentos1 adivinanzas compuestas escuelaI3 familiaI3 casaI3 comidaI3 canI3 sonidosI3 oficiosI3 ciudadI3 tiendaI3 viajeI3 animalesI3 fechasI3 culturaI3 leer9999 orden4 grupos3 queCuenta3 inversas division3 mental3 redondeo3 series3 fraccion3 poligonos litros compras3 duracion moda3 azar3 igual3 mover3 ejes bucles3 parteDe doble3 ideaPrincipal escuchar3 diccionario comas concordar describir3 gue3 finalDZ partir narracion3 conectores3 textos3 poemas3 intencion3 repetir3 buscar3 hablar3 refranes3 lenguas3 resumir3 metaforas3 presentar4 semana4 hay4 dequien4 ahoraSiempre4 numeros1000 conversar4 salud4 normas4 natur4 libre4 cuanto4 cartas4 lugares4 culturaI4 sonidosI4 adivina4 inferir4 escuchar4 adjetivo4 signos4 reglas4 varios4 exponer4 parrafos4 comunicar4 hablas4 xs4 acento4 quien4 verbo4 resumir4 personajes4 poemas4 opinar4 fiable4 planear4 imagenes4 dichos4 prestamos4 juegoPal4 descomponer4 sumar4 propiedades4 prueba4 mental4 ordenFrac4 estimar4 rectas4 patrones4 romanos4 logica4 figuras4 cuerpos4 perimetro4 gastos4 duracion4 compara4 tablas4 azar4 incognita4 robot4 plano4 datos4 mover4 cubos4 combinar4 eraI5 ayerI5 fechasI5 milI5 trabajosI5 describirI5 direccionesI5 preguntasI5 pedirI5 tengoqueI5 mioI5 viajesI5 planetaI5 tecnoI5 opinarI5 mensajesI5 culturaI5 sonidosI5 adivinaI5 inferir5 escuchar5 tipos5 argumentar5 noticia5 resumen5 generos5 registro5 buscarCitar5 oral5 lenguas5 poesia5 clasicos5 reglasTilde5 nombres5 pronombres5 adverbios5 tiempos5 familias5 puntuacion5 letras5 diccionario5 intencion5 nucleo5 enlaces5 neologismos5 angulos5 circulo5 poligonos5 cuerpos5 unidades5 coordenadas5 giros5 compuesta5 graficos5 moda5 probable5 compra5 algoritmo5 sexag5 superficie5 escalas5 combinar5 millones5 redondear5 milesimas5 combinadas5 mental5 divisores5 primos5 mixtas5 fracDe5 decPor5 problemas5 patrones5 incognita5 romanos5 logica5 planesI6 mientrasI6 historiaI6 cantidadI6 comoI6 saludI6 sentirI6 hablarI6 ordenI6 sonidosI6 phrasalI6 consejosI6 igualI6 cienciaI6 correoI6 lugaresI6 quienI6 tecnoI6 opinarI6 culturaI6 perfectoI6 siI6 modismosI6 tiempos6 subjuntivo6 clases6 modalidad6 tildes6 parejas6 ortografia6 puntuacion6 lexico6 cohesion6 correcto6 predicado6 origen6 inferir6 escuchar6 exponer6 debatir6 bulos6 formal6 asertivo6 respeto6 chats6 narrador6 versos6 teatro6 comunicacion6 lenguas6 clasicos6 potencias6 enteros6 fracComp6 fracMul6 simplifica6 divDec6 porcen6 divis6 combinadas6 mental6 magnitud6 problemas6 ecuacion6 patrones6 intereses6 logica6 areas6 angulos6 cuerpos6 volumen6 unidades6 semejanza6 coord6 propor6 graficos6 media6 azar6 algoritmo6 consumo6 horas6 contar6'.split(' '));
export function dominioDeAntes(D, superados, temas) {
  let i = 0;
  const sabe = (m, k) => { if (!D[m][k]) D[m][k] = { n: 1, dia: localDay(1 + i++ % 21), v: 0, r: [] }; };
  for (const m of ['ingles', 'maths', 'lengua']) for (const n of superados[m] || []) for (const x of temas(m, n)) if (!NUEVOS.has(x.id)) if (m !== 'lengua' || (x.id !== 'ordenar' && (x.id !== 'lectura' || ANTES_LENGUA.includes(n)))) sabe(m, x.clave);
  const d = {}; for (const n of superados.natura || []) if (n <= NIVELES) for (const g of MEDIO[n - 1]) d[`${n}:${g}`] = true;
  for (const [m, l] of Object.entries(reparteDominio(d))) for (const k of Object.keys(l)) sabe(m, k);
  return D;
}
