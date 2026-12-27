// Construir frases: se tocan las palabras hasta formar la frase. Una por línea: frase | por qué.
// Las barras separan partes que en español pueden ir en otro orden («La niña salta» o «Salta la niña»): todos valen. Con = delante solo vale ese orden.
import { pick } from './util.js';
import { FRASES1, FRASES2 } from './lengua-mas1.js';
import { FRASES3, FRASES4 } from './lengua-mas3.js';
import { FRASES5 } from './lengua-mas4.js';
import { FRASES6 } from './lengua-mas5.js';

const DET = /^(el|la|los|las|un|una|mi|mis|tu|su|sus|este|esta|cada)$/i, NOMBRES = /^(I|I'm|I'll|I've|Ana|Leo|Sara|Nico|Marta|Murcia|Cartagena|Tom|Peter|Spain|London|May|Saturday|Sunday|English)$/;
const sin = s => s.replace(/[¿?¡!.,;:«»"]/g, '').replace(/\s+/g, ' ').trim();
export const igualFrase = (a, b) => sin(a).toLowerCase() === sin(b).toLowerCase();
// Las palabras para tocar, sin pistas de mayúscula ni punto final
export const palabrasDeFrase = s => s.replace(/^[¿¡]/, '').replace(/[.!?]+$/, '').split(' ').map((w, i) => i || NOMBRES.test(w) ? w : w[0].toLowerCase() + w.slice(1));
const permuta = l => l.length < 2 ? [l] : l.flatMap((x, i) => permuta([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));
// orden: lo que lleva la pregunta en «ordena»; dado: la frase que ha formado el niño
export const ordenOk = (orden, dado) => orden[0] === '=' ? igualFrase(orden.slice(1), dado) : permuta(orden.split('/').slice(0, 4)).some(l => igualFrase(l.join(' '), dado));
const cierra = s => s[0].toUpperCase() + s.slice(1) + (/[.!?]$/.test(s) ? '' : '.');

// Para quien elige en vez de ordenar (refuerzo, ficha en papel): dos órdenes imposibles, con el artículo detrás del nombre o todo al revés
function ordenar(texto) {
  const l = texto.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
  return () => {
    const [orden, porque] = pick(l), fija = orden[0] === '=', frase = (fija ? orden.slice(1) : orden.replace(/\//g, ' ')), w = palabrasDeFrase(frase.replace(/,/g, '')), i = w.findIndex(x => DET.test(x)), cruce = [...w];
    [cruce[i], cruce[i + 1]] = [cruce[i + 1], cruce[i]];
    const correct = cierra(frase);
    return { prompt: '¿Qué frase está bien construida?', correct, options: [correct, cierra(cruce.join(' ')), cierra([...w].reverse().join(' '))], why: `${porque} Queda así: «${correct}»`, ordena: orden };
  };
}
export const ORDENAR = [
  ordenar(`
la niña/salta | Empieza con mayúscula y acaba con punto.
el perro/come/un hueso | «El» y «un» van delante de su nombre.
mi gato/duerme | «Mi» va delante de «gato».
la abuela/hace/pan | Se dice quién y qué hace.
el sol/brilla | «El» va delante de «sol».
un pez/nada/en el agua | «En el agua» dice dónde.
Leo/tiene/una pelota | Leo es un nombre: siempre con mayúscula.
el tren/es/rojo | «Rojo» dice cómo es el tren.
mis amigos/juegan | Son varios: juegan.
la vaca/da/leche | Se dice quién y qué da.` + FRASES1),
  ordenar(`
el coche azul/corre/mucho | «Azul» va pegado a «coche».
=¿Dónde está mi mochila? | En la pregunta, «dónde» va al principio.
la maestra/lee/un cuento | Se dice quién, qué hace y qué lee.
=¿Quién ha comido la tarta? | La pregunta empieza por «quién».
en el parque/hay/un lago | «En el parque» dice dónde.
=¡Qué bonito es el mar! | «Qué» va delante de «bonito».
Ana/no come/la sopa | «No» va justo delante del verbo.
por la tarde/jugamos/en la calle | Una parte dice cuándo y otra dónde.
=¿Cuántos años tiene tu hermana? | «Cuántos» va delante de «años».
los pájaros/cantan/en el árbol | Son varios: cantan.` + FRASES2),
  ordenar(`
ayer/fuimos/a la playa | «Ayer» dice cuándo.
mi hermana pequeña/dibuja/un caballo | «Pequeña» acompaña a «hermana».
el domingo/veremos/una película | «Veremos» habla del futuro.
los niños de tercero/plantaron/un árbol | «De tercero» dice qué niños son.
=Compré pan, queso y una manzana | La coma separa las cosas de la lista y la «y» va antes de la última.
la bici de Marta/está/en el garaje | «De Marta» dice de quién es la bici.
nosotros/no hemos visto/el mapa | «No» va delante de todo el verbo.
en el bosque/vivía/un oso viejo | «Vivía» cuenta algo del pasado.
=¿Por qué llora el bebé? | «Por qué», separado y con tilde, empieza la pregunta.
el panadero/abre/la tienda/muy temprano | «Muy temprano» dice cuándo.` + FRASES3),
  ordenar(`
=No salimos porque llovía mucho en la sierra | «Porque» une lo que pasó con su causa.
=Quería un helado, pero la tienda estaba cerrada | «Pero» une dos ideas que chocan. Delante lleva coma.
=Si acabas la tarea, iremos al parque | «Si» pone una condición. Después va una coma.
=Cuando sonó el timbre, todos salieron al patio | «Cuando» dice en qué momento.
el río Segura/pasa/por la ciudad de Murcia | «Por la ciudad de Murcia» dice por dónde.
=Mi primo estudia para ser un buen médico | «Para» dice con qué fin.
=El libro que me prestaste es muy divertido | «Que me prestaste» dice de qué libro hablas.
la gata negra/tuvo/cinco gatitos | «Negra» acompaña a «gata».
=Primero pela la fruta y luego córtala | «Primero» y «luego» ordenan los pasos.
=Le regalé a mi abuela una planta | «Le» y «a mi abuela» hablan de la misma persona.` + FRASES4),
  ordenar(`
=Aunque estaba cansada, terminó la carrera | «Aunque» dice que eso no lo impidió.
=Como no había luz, encendimos una vela | «Como» al principio da la causa.
=Estudió mucho y, por eso, aprobó el examen | «Por eso» da el resultado. Va entre comas.
=Mientras yo cocinaba, mi padre ponía la mesa | «Mientras» une dos cosas a la vez.
=El tren ya había salido cuando llegamos | «Había salido» pasó antes que «llegamos».
=La casa donde vivía mi abuelo tiene un pozo | «Donde vivía mi abuelo» dice qué casa es.
=Me pidió que cerrara la ventana | «Que» introduce lo que me pidió.
=No sé si vendrá el sábado | «Si» introduce una duda.
=Cada vez que llueve, sale un caracol | «Cada vez que» quiere decir siempre que pasa.
=Le dije a la profesora que no lo entendía | «Que» introduce lo que dije.` + FRASES5),
  ordenar(`
=Me gusta la playa; sin embargo, prefiero la montaña | «Sin embargo» une ideas contrarias. Va detrás de punto y coma y con coma.
=En primer lugar, hay que escuchar la pregunta | «En primer lugar» ordena un texto que da razones.
=Si hubiera más árboles, la calle estaría más fresca | Es una condición que ahora no se cumple.
=La novela que ganó el premio transcurre en Cartagena | «Que ganó el premio» dice de qué novela se habla.
=A pesar de la lluvia, el concierto continuó | «A pesar de» dice que la lluvia no lo impidió.
=Creo que deberíamos cuidar más el agua | «Creo que» presenta una opinión.
=Tanto el teatro como la música cuentan historias | «Tanto… como» une dos cosas del mismo valor.
=En conclusión, un gesto pequeño también ayuda | «En conclusión» cierra el texto.
=No solo canta, sino que también toca la guitarra | «No solo… sino que también» añade algo más.
=Gracias a la vacuna, desapareció la viruela | «Gracias a» presenta una causa buena.` + FRASES6),
];
