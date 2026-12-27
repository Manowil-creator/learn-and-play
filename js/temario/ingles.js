// Inglés de 1.º a 6.º: 12 niveles, dos por curso, con frases, diálogos, gramática y lecturas,
// y el curso de cada una de las palabras de data/*.json.
import { rnd, pick, shuffle, pares, may, mc, banco, lecturas } from './util.js';
import { MIN, DES, EXT } from './segundo.js';
import { conMas } from './ingles-mas.js';
import { conEscucha } from './escucha.js';

// Curso en el que se presenta cada palabra (lo que no está en la lista es de 4.º)
const CURSO_PALABRAS = {
  1: 'dog,cat,bird,fish,horse,duck,lion,frog,apple,banana,milk,water,egg,cake,pizza,bread,red,blue,green,yellow,one,two,three,four,five,big,small,happy,sad,mother,father,sister,brother,baby,family,house,head,arm,leg,hand,foot,mouth,book,pencil,bag,school,sun,moon,star,car,bus,ball,cow,pig,hat,shoes,run,jump,Christmas,Santa,tree,flower,eyes,nose,ears,friend',
  2: 'monkey,elephant,rabbit,bear,cheese,orange,carrot,grandmother,grandfather,garden,hair,teeth,finger,door,window,table,chair,bed,key,teacher,desk,read,write,sing,dance,eat,drink,sleep,play,swim,draw,sheep,goat,mouse,train,plane,bike,boat,shirt,dress,socks,coat,hot,cold,up,down,day,night,present,snow,snowman,bell,hero,fly,sunny,rainy,football,tired,hungry,beach,sea,park,shop,babies',
  3: 'strawberry,knee,back,heart,love,kitchen,bedroom,bathroom,stairs,roof,listen,speak,question,answer,truck,road,helicopter,trousers,skirt,gloves,scarf,jumper,pyjamas,doctor,farmer,nurse,cook,driver,cloudy,windy,snowy,rainbow,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday,today,birthday,basketball,tennis,swimming,running,dancing,team,fast,slow,strong,open,closed,angry,scared,thirsty,river,mountain,street,zoo,cinema,guitar,piano,drum,song,shark,turtle,crab,barn,tractor,candle,leaf,seeds',
  5: 'lighthouse,shell,wave,telescope,orbit,astronaut,comet,concert,band,melody,trumpet,violin,flute,proud,shy,reindeer,sleigh,elf,family dinner,nutrition,interaction,living things,energy,power,shield,cape,suitcase,ticket,passport,airport,map,hotel,camera,compass,tent,desert,ship,anchor,computer,laptop,keyboard,phone,password,battery,printer,message,headphones,robot,website,video,medicine,headache,fever,sneeze,plaster,ambulance,toothbrush,soap,thermometer,germs,bone,vaccine',
  6: 'gravity,universe,rhythm,reproduction,recycle,rubbish,factory,volcano,wind,lightning,ice,polar bear,bee,butterfly,plant,electricity,salt,butter,knife,spoon,bowl,pan,onion,garlic,potato,tomato,rice,honey,castle,king,queen,crown,sword,jewel,pirate,dragon,detective,clue,footprints,scroll',
};
const DE = new Map(Object.entries(CURSO_PALABRAS).flatMap(([c, l]) => l.split(',').map(w => [w, +c])));
export const cursoPalabra = en => DE.get(en) || 4;
export const PALABRAS_CON_CURSO = [...DE.keys()];
// Curso de un tema: el de la mediana de sus palabras
export const cursoTema = words => { const l = words.map(w => cursoPalabra(w.en)).sort((a, b) => a - b); return l[Math.floor((l.length - 1) / 2)]; };

// Orden para la misión diaria: lo que toca repasar, lo nuevo de su curso, lo de cursos anteriores y, al final, lo ya sabido.
// Lo de cursos superiores solo sale si no queda otra cosa. El repaso ocupa como mucho el 60 %.
// viaje: las palabras del capítulo de ahora y de los siguientes, en orden (js/viaje.js); lo nuevo sale de ahí
export function elegirPalabras(words, mastery, curso, total, ahora = Date.now(), viaje = []) {
  const vistas = new Set(), todas = shuffle(words).filter(w => !vistas.has(w.en) && vistas.add(w.en));
  const nota = w => { const m = mastery[w.en], c = cursoPalabra(w.en), v = viaje.indexOf(w.en); return m ? (m.due <= ahora ? 0 : m.level < 3 ? 3 : 4) : v >= 0 ? .1 + v / 1000 : c === curso ? 1 : c < curso ? 2 + (curso - c) / 10 : 5 + c; };
  const orden = todas.map(w => [nota(w), w]).sort((a, b) => a[0] - b[0]), repaso = orden.filter(x => x[0] === 0), resto = orden.filter(x => x[0] !== 0);
  const n = Math.min(repaso.length, Math.ceil(total * .6)), l = [...repaso.slice(0, n), ...resto].slice(0, total);
  return shuffle([...l, ...repaso.slice(n, n + total - l.length)].map(x => x[1]));
}

const EN = { idioma: 'en-GB' };
// Frases con su significado: se escuchan, se leen y se traducen
const frases = s => { const l = s.trim().split('\n').map(x => x.split('|').map(y => y.trim())); const f = () => { const [en, sp] = pick(l), o = shuffle(l.filter(x => x[0] !== en && x[1] !== sp)).slice(0, 3); return pick([
  () => ({ prompt: 'Escucha. ¿Qué significa?', correct: sp, options: [sp, ...o.map(x => x[1])], why: `Ha dicho: «${en}»`, decir: en, oir: true, ...EN }),
  () => ({ prompt: `¿Qué significa «${en}»?`, correct: sp, options: [sp, ...o.map(x => x[1])], why: `«${en}» = «${sp}»`, decir: en, ...EN }),
  () => ({ prompt: `¿Cómo se dice «${sp}»?`, correct: en, options: [en, ...o.map(x => x[0])], why: `«${sp}» = «${en}»`, decir: en, ...EN, alFinal: true, ...(en.split(' ').length > 2 && en.split(' ').length < 9 && Math.random() < .5 ? { ordena: '=' + en } : {}) }),
])(); }; return f; };
// Una frase con su hueco, o sus dos huecos («is, on»), ya rellenos
export const rellena = (frase, r) => { const l = String(r).split(', '), dos = l.length > 1 && l.length === (frase.match(/_+/g) || []).length; return frase.replace(/_+/g, () => dos ? l.shift() : r); };
// Fichas en inglés: al responder se escucha la frase completa. Si la respuesta va en español («Go past the school. ¿Qué haces?»), Emma no la lee:
// dice antes la frase inglesa, que está a la vista
const EN_ESPANOL = /^(cerrado|tirar|mezclar|liso|no funciona|No tocar|Puedes venir o no|No estoy seguro|la hermana de Leo)$/;
const soloIngles = q => { const x = q.prompt.match(/^([^¿]*[a-z][^¿]*)¿/i), t = x ? x[1] : EN_ESPANOL.test(q.correct) ? (q.prompt.match(/«([^»]+)»/) || [0, q.prompt.replace(/ \S+ es…$/, '')])[1] : ''; return t.replace(/[«»]/g, '').trim(); };
const conVozIngles = f => () => { const q = f(), ing = soloIngles(q); if (ing) return { ...q, decir: ing, ...EN }; const full = q.prompt.includes('___') ? rellena(q.prompt, q.correct).replace(/\s+/g, ' ').replace(/\s*\(.*?\)\s*$/, '') : q.correct; return { ...q, decir: /[áéíóúñ¿¡]/i.test(full) ? undefined : full, ...EN, alFinal: true }; };
export const fichas = s => conVozIngles(banco(s));
const lee = s => { const f = lecturas(s); return () => { const q = f(); return { ...q, decir: q.lee, ...EN }; }; };

const NUM = 'zero,one,two,three,four,five,six,seven,eight,nine,ten,eleven,twelve,thirteen,fourteen,fifteen,sixteen,seventeen,eighteen,nineteen'.split(','), DEC = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
export const enIngles = n => n < 20 ? NUM[n] : n === 100 ? 'one hundred' : DEC[Math.floor(n / 10)] + (n % 10 ? '-' + NUM[n % 10] : '');
export const numeros = (lo, hi) => () => { const n = rnd(lo, hi), v = [n + 1, n - 1, n + 10, n - 10, n + 2, (n % 10) * 10 + Math.floor(n / 10), n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n), t = rnd(0, 2), w = enIngles(n), b = { why: `${n} se dice «${w}».`, decir: w, ...EN }; return t === 0 ? mc('Escucha. ¿Qué número es?', String(n), v.map(String), b.why, { ...b, oir: true }) : t === 1 ? mc(`¿Qué número es «${w}»?`, String(n), v.map(String), b.why, b) : mc(`¿Cómo se dice el ${n}?`, w, v.map(enIngles), b.why, { ...b, alFinal: true }); };
const hora = () => { const h = rnd(1, 12), m = pick([0, 15, 30, 45]), t = (h, m) => m === 0 ? `It's ${NUM[h]} o'clock.` : m === 15 ? `It's quarter past ${NUM[h]}.` : m === 30 ? `It's half past ${NUM[h]}.` : `It's quarter to ${NUM[h % 12 + 1]}.`; return mc('What time is it?', t(h, m), [t(h % 12 + 1, m), t(h, (m + 30) % 60), t(h, (m + 15) % 60), t((h + 10) % 12 + 1, m)], m === 30 ? 'Half past = y media.' : m === 15 ? 'Quarter past = y cuarto.' : m === 45 ? 'Quarter to = menos cuarto, y se dice la hora que viene.' : "O'clock = en punto.", { fig: ['reloj', h, m], decir: t(h, m), ...EN, alFinal: true }); };
const PLUR = pares('dog,dogs;cat,cats;box,boxes;bus,buses;baby,babies;child,children;foot,feet;tooth,teeth;man,men;woman,women;mouse,mice;sheep,sheep;fish,fish;city,cities;watch,watches;leaf,leaves;person,people;story,stories;knife,knives;book,books;girl,girls;boy,boys;day,days;key,keys;toy,toys;glass,glasses;dress,dresses;fox,foxes;beach,beaches;brush,brushes;sandwich,sandwiches;potato,potatoes;tomato,tomatoes;party,parties;family,families;country,countries;puppy,puppies;wolf,wolves;shelf,shelves;wife,wives;goose,geese;pencil,pencils');
const REGLA = { box: 'acaba en x: -es', bus: 'acaba en s: -es', watch: 'acaba en ch: -es', baby: 'la y cambia a -ies', city: 'la y cambia a -ies', story: 'la y cambia a -ies', leaf: 'la f cambia a -ves', knife: 'la f cambia a -ves', dog: 'se añade -s', cat: 'se añade -s' };
const reglaPlural = (s, p) => p === s + 's' ? 'se añade -s' : /ves$/.test(p) ? 'la f cambia a -ves' : /ies$/.test(p) ? 'la y cambia a -ies' : p === s + 'es' ? /o$/.test(s) ? 'acaba en o: -es' : `acaba en ${s.match(/(ss|sh|ch|x|s)$/)[0]}: -es` : 'es un plural irregular';
const plural = () => { const [s, p] = pick(PLUR); return mc(`One ${s}, two ______.`, p, [s + 's', s + 'es', s, s.replace(/y$/, 'i') + 'es', s + 'en'].filter(x => x !== 'fishes' && x !== 'persons'), `One ${s}, two ${p}: ${REGLA[s] || reglaPlural(s, p)}.`, { decir: `one ${s}, two ${p}`, ...EN, alFinal: true, teclea: true }); };
// Pasados irregulares más usados, siempre dentro de una frase que ya dice cuándo pasó: verbo, pasado, -s, -ing, significado y dos frases
const IRR = `
go|went|goes|going|ir|We ___ to the beach last summer.|He ___ to bed early last night.
see|saw|sees|seeing|ver|I ___ a rainbow yesterday.|She ___ a film last Friday.
eat|ate|eats|eating|comer|We ___ pizza last night.|The dog ___ my sandwich yesterday.
have|had|has|having|tener|I ___ a cold last week.|She ___ a party last Saturday.
make|made|makes|making|hacer|Grandma ___ a cake yesterday.|We ___ a snowman last winter.
come|came|comes|coming|venir|My cousins ___ to my house last Sunday.|He ___ home late yesterday.
take|took|takes|taking|coger, llevar|She ___ the bus yesterday.|I ___ my umbrella this morning because it was raining.
write|wrote|writes|writing|escribir|I ___ a letter last week.|He ___ a story yesterday.
drink|drank|drinks|drinking|beber|I ___ two glasses of water an hour ago.|The cat ___ all the milk last night.
run|ran|runs|running|correr|We ___ in the park yesterday.|The dog ___ after the ball last Sunday.
buy|bought|buys|buying|comprar|Dad ___ a new bike last month.|I ___ a present for my sister yesterday.
give|gave|gives|giving|dar|Grandpa ___ me a watch last Christmas.|She ___ the dog a bone yesterday.
find|found|finds|finding|encontrar|I ___ ten euros in the street yesterday.|They ___ an old map last week.
swim|swam|swims|swimming|nadar|We ___ in the sea last summer.|He ___ fifty metres yesterday.
read|read|reads|reading|leer|She ___ a long book last month.|We ___ a poem in class yesterday.
sleep|slept|sleeps|sleeping|dormir|I ___ very well last night.|The baby ___ all afternoon yesterday.
break|broke|breaks|breaking|romper|Tom ___ his arm last year.|I ___ a plate yesterday.
sing|sang|sings|singing|cantar|They ___ a song at the party last night.|She ___ in the concert last Friday.
fall|fell|falls|falling|caerse|He ___ off his bike yesterday.|A lot of snow ___ last winter.
get|got|gets|getting|recibir, conseguir|I ___ a book for my last birthday.|She ___ a letter yesterday.`.trim().split('\n').map(x => x.split('|'));
const irregular = () => { const [v, p, z, ing, s, ...fr] = pick(IRR), f = pick(fr); return mc(`${f.replace('___', '______')} (${v})`, p, [v, z, ing], `Ya pasó, y «${v}» (${s}) es irregular: ${v}, ${p}.`, { decir: f.replace('___', p), ...EN, alFinal: true, teclea: true }); };
const ADJ = pares('tall,taller,the tallest;small,smaller,the smallest;fast,faster,the fastest;old,older,the oldest;big,bigger,the biggest;hot,hotter,the hottest;happy,happier,the happiest;easy,easier,the easiest;good,better,the best;bad,worse,the worst;beautiful,more beautiful,the most beautiful;expensive,more expensive,the most expensive;dangerous,more dangerous,the most dangerous;interesting,more interesting,the most interesting;young,younger,the youngest;long,longer,the longest;short,shorter,the shortest;cold,colder,the coldest;strong,stronger,the strongest;slow,slower,the slowest;cheap,cheaper,the cheapest;clean,cleaner,the cleanest;high,higher,the highest;large,larger,the largest;nice,nicer,the nicest;safe,safer,the safest;thin,thinner,the thinnest;wet,wetter,the wettest;heavy,heavier,the heaviest;funny,funnier,the funniest;pretty,prettier,the prettiest;dirty,dirtier,the dirtiest;noisy,noisier,the noisiest;busy,busier,the busiest;difficult,more difficult,the most difficult;popular,more popular,the most popular;famous,more famous,the most famous;delicious,more delicious,the most delicious;colourful,more colourful,the most colourful;comfortable,more comfortable,the most comfortable');
const comparativo = () => { const [a, b, c] = pick(ADJ), l = [a, c, a.length > 7 ? 'as ' + a : 'more ' + a]; return mc(`This one is ______ than that one. (${a})`, b, [...l, 'most ' + a], a.length > 7 ? 'Los adjetivos largos usan «more»… than.' : b === 'better' || b === 'worse' ? `Es irregular: ${a}, ${b}.` : `Los adjetivos cortos añaden -er: ${b}.`, { decir: `This one is ${b} than that one.`, ...EN, alFinal: true, teclea: true }); };
const superlativo = () => { const [a, b, c] = pick(ADJ); return mc(`It is ______ of all. (${a})`, c, [b, a, 'the ' + b, ...(a.length > 7 ? [] : [`the most ${a}`])], a.length > 7 ? 'Los adjetivos largos usan «the most».' : c === 'the best' || c === 'the worst' ? `Es irregular: ${a}, ${b}, ${c}.` : `Los adjetivos cortos usan «the» y añaden -est: ${c}.`, { decir: `It is ${c} of all.`, ...EN, alFinal: true }); };
const SUJ = [['I', 0, 'am'], ['You', 1, 'are'], ['He', 2, 'is'], ['She', 2, 'is'], ['It', 2, 'is'], ['We', 1, 'are'], ['They', 1, 'are'], ['My dad', 2, 'is'], ['Tom and Ana', 1, 'are'], ['The cats', 1, 'are'], ['My sister', 2, 'is']];
const toBe = () => { const [s, , v] = pick(SUJ), c = pick(s === 'It' || s === 'The cats' ? ['happy', 'small', 'black'] : ['happy', 'tired', 'at school', 'in the park', 'hungry']); return mc(`${s} ______ ${c}.`, v, ['am', 'is', 'are', 'be'], `I am, he/she/it is, you/we/they are: ${s} ${v}.`, { decir: `${s} ${v} ${c}.`, ...EN, alFinal: true }); };
const haveGot = () => { const [s, k] = pick(SUJ.filter(x => x[0] !== 'It')), o = pick(['a ball', 'big eyes', 'a red toy', 'two friends']), v = k === 2 ? 'has got' : 'have got'; return mc(`${s} ______ ${o}.`, v, ['have got', 'has got', 'is got', 'are got'], `He, she, it: has got. Los demás: have got. ${s} ${v} ${o}.`, { decir: `${s} ${v} ${o}.`, ...EN, alFinal: true }); };
const VERB3 = pares('play,plays,playing;eat,eats,eating;watch,watches,watching;go,goes,going;read,reads,reading;study,studies,studying;live,lives,living;swim,swims,swimming;write,writes,writing;like,likes,liking');
const COMPL = { play: 'football', eat: 'fruit', watch: 'TV', go: 'to school', read: 'books', study: 'English', live: 'in Spain', swim: 'in the sea', write: 'stories', like: 'music' };
const presente = () => { const [s, k] = pick(SUJ.filter(x => x[0] !== 'It' && x[0] !== 'The cats')), [v, z, g] = pick(VERB3), c = k === 2 ? z : v; const cola = v === 'live' || v === 'like' ? '' : ' every day'; return mc(`${s} ______ ${COMPL[v]}${cola}.`, c, [v, z, g, 'is ' + v], `Con he, she, it el verbo lleva -s o -es. ${s}: ${c}.`, { decir: `${s} ${c} ${COMPL[v]}${cola}.`, ...EN, alFinal: true, teclea: true }); };
const continuo = () => { const [s, , b] = pick(SUJ.filter(x => x[0] !== 'It' && x[0] !== 'The cats')), [v, z, g] = pick(VERB3.filter(x => x[0] !== 'like' && x[0] !== 'live')), c = `${b} ${g}`; const mira = /^(I|You|We)$/.test(s) ? '' : 'Look! '; return mc(`${mira}${s} ______ ${COMPL[v]} now.`, c, [z, v, `${b} ${v}`, g, `${b === 'is' ? 'are' : 'is'} ${g}`], `Para lo que pasa ahora: am, is o are + verbo en -ing: ${c}.`, { decir: `${s} ${c} ${COMPL[v]} now.`, ...EN, alFinal: true }); };

const F1 = frases(`
Hello! | ¡Hola!
Goodbye! | ¡Adiós!
Good morning. | Buenos días.
Good night. | Buenas noches.
Thank you. | Gracias.
Please. | Por favor.
My name is Leo. | Me llamo Leo.
I am six. | Tengo seis años.
It is a cat. | Es un gato.
I like pizza. | Me gusta la pizza.
Sit down, please. | Siéntate, por favor.
Stand up. | Ponte de pie.
Open the book. | Abre el libro.
The ball is red. | La pelota es roja.
This is my mother. | Esta es mi madre.
See you tomorrow! | ¡Hasta mañana!
I have a dog. | Tengo un perro.
Look at me! | ¡Mírame!
It is big. | Es grande.
Give me the ball. | Dame la pelota.`);
const D1 = fichas(`
— Hello! — ______! | Hi | Bye | Please | Red | Hi y hello quieren decir «hola».
— How are you? — I'm ______. | fine | six | blue | a dog | How are you? = ¿Cómo estás? Fine = bien.
— What's your name? — ______ | My name is Ana. | I'm six. | It's blue. | Yes, I do. | Pregunta cómo te llamas.
— How old are you? — ______ | I'm seven. | I'm Leo. | I'm fine. | It's a cat. | Pregunta cuántos años tienes.
— What colour is it? — ______ | It's green. | It's a dog. | I'm five. | It's big. | Pregunta de qué color es.
— What is it? — It's ______. | a dog | five | fine | hello | Pregunta qué es.
— Thank you! — ______ | You're welcome. | Good night. | I'm six. | It's red. | You're welcome = de nada.
The sun is ______. | yellow | blue | green | sad | El sol es amarillo.
A frog is ______. | green | red | blue | one | Las ranas son verdes.
One, two, three, ______. | four | five | one | red | Después de three va four.`);
const G1 = fichas(`
It's ______ apple. | an | a | two | is | Delante de sonido de vocal se dice an.
It's ______ dog. | a | an | two | am | Delante de sonido de consonante se dice a.
It's ______ elephant. | an | a | is | two | Elephant empieza por sonido de vocal: an.
It's ______ egg. | an | a | am | three | Egg empieza por sonido de vocal: an.
It's ______ cat. | a | an | is | two | Cat empieza por sonido de consonante: a.
I like ______. | cats | cat | a cats | an cat | Lo que nos gusta en general va en plural.
Two ______. | dogs | dog | a dog | doges | Con más de uno se añade -s.
Three ______. | books | book | a book | bookes | Con más de uno se añade -s.
I ______ milk. (me gusta) | like | likes | am | is | I like = me gusta.
I ______ like fish. (no me gusta) | don't | not | isn't | no | I don't like = no me gusta.
______ is my brother. | This | These | Am | An | This is = este es.`);
const F2 = frases(`
I can swim. | Sé nadar.
I can't fly. | No puedo volar.
The cat is under the table. | El gato está debajo de la mesa.
The book is on the chair. | El libro está encima de la silla.
There is a dog in the garden. | Hay un perro en el jardín.
There are two birds. | Hay dos pájaros.
I have got a bike. | Tengo una bici.
She has got long hair. | Ella tiene el pelo largo.
He is my friend. | Él es mi amigo.
We are happy. | Estamos contentos.
Are you tired? | ¿Estás cansado?
Where is my bag? | ¿Dónde está mi mochila?
Let's play! | ¡Vamos a jugar!
It's hot today. | Hoy hace calor.
Can you help me? | ¿Puedes ayudarme?
I'm cold. | Tengo frío.
He can run fast. | Él corre muy deprisa.
My eyes are brown. | Tengo los ojos marrones.
Put on your coat. | Ponte el abrigo.
This is my sister. | Esta es mi hermana.`);
const G2 = fichas(`
A bird can ______. | fly | read | drive | write | Los pájaros pueden volar.
A fish ______ walk. | can't | can | is | has | Los peces no pueden andar.
— Can you swim? — Yes, I ______. | can | am | do | have | Se responde con la misma palabra: can.
There ______ a cat on the bed. | is | are | am | have | Una sola cosa: there is.
There ______ three books. | are | is | am | has | Varias cosas: there are.
The ball is ______ the box. (dentro) | in | on | under | to | In = dentro.
The cat is ______ the table. (debajo) | under | on | in | at | Under = debajo.
The book is ______ the desk. (encima) | on | in | under | of | On = encima.
______ is your teacher? — She is Miss Green. | Who | Where | What | How | Who pregunta por una persona.
______ is my pencil? — On the desk. | Where | Who | How | What | Where pregunta por un lugar.
Leo is a boy. ______ is seven. | He | She | It | They | Un chico: he.
Ana is a girl. ______ is eight. | She | He | It | We | Una chica: she.
Leo and Ana are friends. ______ are eight. | They | He | She | It | Más de uno: they.`);
const L2 = lee(`
# This is Tim. He is seven. He has got a big dog. The dog is brown. Tim and his dog play in the park.
How old is Tim? | Seven | Six | Eight | Ten | «He is seven».
What colour is the dog? | Brown | Black | White | Big | «The dog is brown».
Where do they play? | In the park | In the house | At school | In the sea | «Play in the park».
# My bedroom is blue. There is a bed and a small table. There are ten books on the table. My cat is under the bed.
Where is the cat? | Under the bed | On the table | In the garden | On the bed | Under = debajo.
How many books are there? | Ten | Two | One | Seven | «There are ten books».
What colour is the bedroom? | Blue | Red | Green | White | «My bedroom is blue».
# I have got a small garden. There are red flowers and one big tree. A green frog lives next to the water. I like the frog!
Where does the frog live? | Next to the water | In the tree | In the house | Under the bed | «Next to the water».
How many trees are there? | One | Two | Red | Ten | «One big tree».
What colour are the flowers? | Red | Green | Blue | Yellow | «There are red flowers».
# Hello! I'm Lucy. My brother is a baby. He can't walk, but he can laugh. My sister can swim and ride a bike.
Who is a baby? | Her brother | Her sister | Lucy | Her dog | «My brother is a baby».
What can the baby do? | Laugh | Walk | Swim | Ride a bike | «He can laugh».
Who can swim? | Her sister | Her brother | The baby | Nobody | «My sister can swim».`);
const F3 = frases(`
What are you doing? | ¿Qué estás haciendo?
I am reading a book. | Estoy leyendo un libro.
She is eating an apple. | Ella está comiendo una manzana.
I get up at seven o'clock. | Me levanto a las siete.
He goes to school by bus. | Él va al colegio en autobús.
Do you like carrots? | ¿Te gustan las zanahorias?
I don't like cheese. | No me gusta el queso.
How much is it? | ¿Cuánto cuesta?
What time is it? | ¿Qué hora es?
It's raining. | Está lloviendo.
My birthday is in May. | Mi cumpleaños es en mayo.
I want some water. | Quiero un poco de agua.
They live in a small house. | Viven en una casa pequeña.
Whose hat is this? | ¿De quién es este sombrero?
She doesn't eat meat. | Ella no come carne.
We are playing in the park. | Estamos jugando en el parque.
Can I have a glass of milk? | ¿Me das un vaso de leche?
Where do you live? | ¿Dónde vives?
He is wearing a green shirt. | Él lleva una camisa verde.
See you on Monday. | Nos vemos el lunes.`);
const G3 = fichas(`
______ you like pizza? — Yes, I do. | Do | Does | Are | Is | Con you se pregunta con do.
______ she like music? — Yes, she does. | Does | Do | Is | Are | Con he, she, it se pregunta con does.
He ______ like fish. | doesn't | don't | isn't | aren't | Con he, she, it: doesn't.
We ______ go to school on Sunday. | don't | doesn't | isn't | aren't | Con we: don't.
I get up ______ seven o'clock. | at | in | on | to | Con las horas se usa at.
I play football ______ Mondays. | on | in | at | of | Con los días se usa on.
My birthday is ______ June. | in | on | at | to | Con los meses se usa in.
______ do you live? — In Madrid. | Where | When | Who | What | Where = dónde.
______ is your birthday? — In May. | When | Where | Who | How | When = cuándo.
______ apples are there? — Five. | How many | How much | How old | Where | How many = cuántos.
This is Ana. This is ______ bag. | her | his | my | he | De ella: her.
This is Tom. This is ______ bike. | his | her | its | she | De él: his.
Can I have ______ water, please? | some | a | an | many | El agua no se cuenta: some.
There isn't ______ milk. | any | some | a | many | En frases negativas: any.
Are there ______ eggs? | any | a | an | much | En preguntas: any.`);
const L3 = lee(`
# Sara gets up at eight o'clock on Saturdays. She has breakfast with her brother. Then she plays basketball in the park. In the afternoon she reads or draws. She doesn't watch TV in the morning.
What does Sara do in the park? | She plays basketball | She reads | She draws | She watches TV | «She plays basketball in the park».
What time does she get up? | At eight | At seven | At nine | At ten | «At eight o'clock».
When does she read? | In the afternoon | In the morning | At night | At breakfast | «In the afternoon she reads or draws».
# It is a windy day. Two children are flying a kite on the beach. A dog is running in the sand. Their father is sleeping under a big hat.
Who is sleeping? | The father | The dog | The children | The mother | «Their father is sleeping».
What are the children doing? | Flying a kite | Swimming | Running | Eating | Flying a kite = volando una cometa.
What is the weather like? | Windy | Snowy | Rainy | Foggy | «It is a windy day».
# Tom's school starts at nine. He walks to school with his friend Ali. They like science, but they don't like getting up early. After school Tom goes to the library and Ali plays the drums.
How does Tom go to school? | He walks | By bus | By car | By bike | «He walks to school».
What does Ali do after school? | He plays the drums | He goes to the library | He sleeps | He gets up | «Ali plays the drums».
What don't they like? | Getting up early | Science | The library | Walking | «They don't like getting up early».
# FRUIT SALAD. You need two apples, a banana and an orange. Wash the apples. Cut the fruit with an adult. Put it in a bowl. Add some orange juice. Eat it cold!
What do you do first? | Wash the apples | Add juice | Eat it | Cut the banana | «Wash the apples».
How many apples do you need? | Two | One | Three | Four | «You need two apples».
What kind of text is it? | A recipe | A letter | A song | A story | Dice qué necesitas y los pasos.`);
const F4 = frases(`
I always brush my teeth. | Siempre me lavo los dientes.
I never drink coffee. | Nunca bebo café.
You must listen to the teacher. | Debes escuchar al profesor.
You mustn't run here. | No debes correr aquí.
I was at home yesterday. | Ayer estuve en casa.
We played football last Sunday. | Jugamos al fútbol el domingo pasado.
An elephant is bigger than a horse. | Un elefante es más grande que un caballo.
She is the tallest girl in the class. | Ella es la chica más alta de la clase.
There were many people. | Había mucha gente.
Would you like a sandwich? | ¿Quieres un bocadillo?
What's the matter? | ¿Qué te pasa?
I've got a headache. | Me duele la cabeza.
The bank is next to the school. | El banco está al lado del colegio.
Turn left at the park. | Gira a la izquierda en el parque.
How often do you swim? | ¿Con qué frecuencia nadas?
How often do you play tennis? | ¿Cada cuánto juegas al tenis?
The train is faster than the bus. | El tren es más rápido que el autobús.
I'm sorry I'm late. | Siento llegar tarde.
What does this word mean? | ¿Qué significa esta palabra?
She visited her grandmother yesterday. | Ayer visitó a su abuela.`);
const G4 = fichas(`
I ______ go to bed late. I go at nine every night. | never | always | often | usually | Si va todas las noches a las nueve, nunca se acuesta tarde.
You ______ cross when the light is red. | mustn't | must | can | are | Mustn't = no debes, está prohibido.
You ______ wear a helmet on your bike. | must | mustn't | can't | don't | Must = debes.
I ______ at school yesterday. | was | were | am | is | Pasado de am: was.
They ______ in the park yesterday. | were | was | are | is | Pasado de are: were.
There ______ a storm last night. | was | were | is | are | Una tormenta, en pasado: was.
We ______ TV last night. | watched | watch | watches | watching | En pasado se añade -ed.
She ______ her friend yesterday. | helped | help | helps | helping | En pasado se añade -ed.
Did you play tennis? — Yes, I ______. | did | do | was | played | En pasado se responde con did.
The cinema is ______ the bank and the park. | between | next | under | on | Between = entre dos cosas.
The shop is next ______ the school. | to | of | at | in | Next to = al lado de.
Today is the ______ of May. (1) | first | one | once | third | Las fechas usan ordinales: first.
My class is on the ______ floor. (2) | second | two | twice | third | Ordinal de two: second.
She is ______ years old. (12) | twelve | twenty | two | twelfth | Doce = twelve. Twelfth es «duodécimo».
He runs ______. (rápido) | fast | quick | slowly | faster than | Fast sirve igual como adverbio.`);
const L4 = lee(`
# Last Saturday, Ben and his grandmother visited the zoo. The monkeys were funny, but Ben liked the penguins best. It rained in the afternoon, so they looked at the fish inside.
Which animals did Ben like best? | The penguins | The monkeys | The fish | The lions | «Ben liked the penguins best».
Why did they go inside? | Because it rained | Because it was late | Because Ben was tired | Because it was hot | «It rained…, so they looked at the fish inside».
Who went with Ben? | His grandmother | His sister | His teacher | His father | «Ben and his grandmother».
# The blue whale is the biggest animal in the world. It is longer than two buses. It eats very small animals called krill. It must come up to breathe because it isn't a fish.
What is the biggest animal? | The blue whale | The elephant | The bus | The shark | Biggest = el más grande.
What does it eat? | Very small animals | Big fish | Plants | People | Krill: animales muy pequeños.
Why does it come up? | To breathe | To eat | To sleep | To play | Breathe = respirar. Es un mamífero.
# Yesterday Emma lost her keys. She looked in her bag, under the sofa and in the kitchen. They weren't there. Then she heard a noise: the dog had them in his mouth!
What did Emma lose? | Her keys | Her bag | Her dog | Her phone | «Emma lost her keys».
Where were the keys? | In the dog's mouth | In the bag | Under the sofa | In the kitchen | «The dog had them in his mouth».
What did she hear? | A noise | A song | The phone | A car | «She heard a noise».
# SWIMMING POOL RULES. You must have a shower before you swim. You mustn't run near the water. Children under eight must be with an adult. The pool closes at seven o'clock.
What must you do before you swim? | Have a shower | Run | Eat | Close the pool | «You must have a shower before you swim».
Who must be with an adult? | Children under eight | Everybody | The teacher | Nobody | «Children under eight must be with an adult».
What time does it close? | At seven | At eight | At six | At ten | «The pool closes at seven o'clock».`);
const F5 = frases(`
I went to the beach last summer. | El verano pasado fui a la playa.
We didn't see the film. | No vimos la película.
What did you eat? | ¿Qué comiste?
I am going to visit my cousins. | Voy a visitar a mis primos.
Are you going to come? | ¿Vas a venir?
How much money have you got? | ¿Cuánto dinero tienes?
There aren't many chairs. | No hay muchas sillas.
He was sad because he lost his dog. | Estaba triste porque perdió a su perro.
It's too expensive. | Es demasiado caro.
Could you repeat that, please? | ¿Podrías repetirlo, por favor?
I think you are right. | Creo que tienes razón.
We had a great time. | Lo pasamos genial.
She wants to be a scientist. | Ella quiere ser científica.
Be careful! | ¡Ten cuidado!
I forgot my homework. | Se me olvidaron los deberes.
I have to do my homework. | Tengo que hacer los deberes.
How long does it take? | ¿Cuánto se tarda?
This book is mine. | Este libro es mío.
Go straight on. | Sigue todo recto.
I prefer tea. | Prefiero el té.`);
const G5 = fichas(`
I ______ to the park yesterday. | went | go | goes | going | Go es irregular: went.
______ you see the film? — Yes, I did. | Did | Do | Was | Have | Preguntas en pasado: did.
Did she ______ the letter? | write | wrote | writes | writing | Después de did, el verbo no cambia.
We didn't ______ the bus. | take | took | taking | takes | Después de didn't, el verbo no cambia.
I am going ______ a cake tomorrow. | to make | make | making | made | Planes: be going to + verbo.
They ______ going to play tomorrow. | are | is | am | be | They are going to.
How ______ sugar do you want? | much | many | some | any | El azúcar no se cuenta: much.
How ______ brothers have you got? | many | much | some | any | Los hermanos se cuentan: many.
I was hungry, ______ I ate a sandwich. | so | because | but | or | So = así que.
I ate a sandwich ______ I was hungry. | because | so | but | or | Because = porque.
I like tea, ______ I don't like coffee. | but | so | because | or | But = pero.
This soup is ______ hot. I can't eat it. | too | enough | much | many | Too = demasiado.
He gave ______ a present. (a mí) | me | I | my | mine | Después del verbo: me.
I saw ______ at the park. (a ellos) | them | they | their | theirs | Después del verbo: them.
This book is ______. (mío) | mine | my | me | I | Mine va solo, sin el nombre detrás.
She can sing very ______. | well | good | nice | better than | Well = bien. Good = bueno.`);
const L5 = lee(`
# Last summer, Nadia's family drove to the mountains. On the second day, their car broke down in a tiny village. They waited for three days, but they weren't bored: a farmer taught them to make cheese. Now they want to go back.
Why did they stay in the village? | Their car broke down | They were lost | It was snowing | They bought a house | Broke down = se averió.
What did they learn? | To make cheese | To drive | To climb | To fix cars | «A farmer taught them to make cheese».
How did they feel about the village? | They liked it | They hated it | They were bored | They were afraid | Quieren volver: les gustó.
# Dear Max, I'm sorry I missed your party. I had a terrible cold and I couldn't get out of bed. I'm much better now. Are you free on Friday? I'm going to bring you your present! Love, Eva.
Why didn't Eva go to the party? | She was ill | She forgot | She was angry | She was on holiday | Cold = resfriado.
What is she going to do on Friday? | Give Max his present | Have a party | Stay in bed | Buy a present | «I'm going to bring you your present».
What kind of text is it? | A letter | A recipe | A story | An advert | Empieza con «Dear Max» y acaba con su firma.
# Mary Anning was born in England in 1799. Her family was poor, so she looked for fossils on the beach and sold them. When she was about twelve, she and her brother found the skeleton of a huge sea animal. Scientists learnt a lot from her work.
Why did she sell fossils? | Because her family was poor | Because she hated them | Because they were heavy | Because she was famous | «Her family was poor, so she looked for fossils».
What did she find with her brother? | The skeleton of a sea animal | A treasure | A boat | A new beach | «The skeleton of a huge sea animal».
What kind of text is it? | A biography | A recipe | An advert | A letter | Cuenta la vida de una persona real.
# Next weekend our class is going to clean the beach. We are going to meet at ten o'clock at the bus stop. Bring gloves, a hat and a bottle of water. There aren't any shops there, so bring some food too.
What are they going to do? | Clean the beach | Go shopping | Play a match | Visit a farm | «Our class is going to clean the beach».
Why should they bring food? | Because there aren't any shops | Because it is cheap | Because it is cold | Because they are late | «There aren't any shops there».
Where are they going to meet? | At the bus stop | At the beach | At school | At the shop | «At the bus stop».`);
const F6 = frases(`
I will help you. | Te ayudaré.
It will be sunny tomorrow. | Mañana hará sol.
You should drink more water. | Deberías beber más agua.
I have never been to London. | Nunca he estado en Londres.
Have you ever ridden a horse? | ¿Has montado alguna vez a caballo?
I was sleeping when you called. | Estaba durmiendo cuando llamaste.
If it rains, we will stay at home. | Si llueve, nos quedaremos en casa.
That is the boy who won the race. | Ese es el chico que ganó la carrera.
I have already finished. | Ya he terminado.
She hasn't arrived yet. | Ella todavía no ha llegado.
What would you like to be? | ¿Qué te gustaría ser?
It is made of wood. | Está hecho de madera.
I'm looking forward to it. | Tengo muchas ganas.
Don't give up! | ¡No te rindas!
It doesn't matter. | No importa.
How long have you lived here? | ¿Cuánto tiempo llevas viviendo aquí?
I used my phone to take a photo. | Usé el móvil para hacer una foto.
Turn off the light, please. | Apaga la luz, por favor.
It depends on the weather. | Depende del tiempo que haga.
He speaks English very well. | Él habla inglés muy bien.`);
const G6 = fichas(`
I think it ______ tomorrow. | will rain | rained | raining | was raining | Para predecir el futuro: will + verbo.
Don't worry, I ______ help you. | will | am | did | have | Cuando te ofreces a ayudar: will.
You look ill. You ______ see a doctor. | should | shouldn't | did | are | Should = deberías.
You ______ eat so many sweets. | shouldn't | should | aren't | haven't | Shouldn't = no deberías.
I ______ watching TV when the phone rang. | was | were | am | did | Pasado continuo: was + -ing.
They ______ playing when it started to rain. | were | was | are | did | Con they: were + -ing.
Next year I ______ in secondary school. | will be | was | am being | were | Next year es futuro: will + verbo.
______ you come to my party? — Yes, I will. | Will | Did | Were | Are | Se responde con la misma palabra: will.
We ______ be late. We have lots of time. | won't | will | didn't | aren't | Won't = will not.
She ______ be ten next month. | will | did | was | has | Next month es futuro: will.
You ______ brush your teeth before bed. | should | shouldn't | did | were | Should = deberías. Sirve para dar consejos.
______ I open the window? It's hot. | Should | Did | Was | Am | Should I…? pide un consejo u opinión.
We ______ make noise in the library. | shouldn't | should | will | are | Shouldn't = no deberíamos.
I like tennis, ______ my brother likes football. | but | because | so | or | But une dos ideas distintas.
Take an umbrella ______ it is raining. | because | so | but | or | Because dice por qué.
It was late, ______ we went home. | so | because | but | or | So dice lo que pasó por eso.
First we made the cake. ______ we ate it. | Then | Because | But | Or | Then = después. Sirve para contar en orden.
Do you want tea ______ milk? | or | but | so | because | Or = o. Da a elegir.
______ I was reading, my cat was sleeping. | While | So | But | Or | While = mientras: dos cosas a la vez.
What ______ you doing when I called? | were | was | did | are | Con you, en pasado: were + -ing.
We met five years ______. | ago | before that | since | for | Ago = hace, y va al final.`);
const L6 = lee(`
# Have you ever wondered why we see lightning before we hear thunder? They happen at the same moment, but light travels much faster than sound. If you count the seconds between them and divide by three, you will know how many kilometres away the storm is.
Why do we see lightning first? | Light is faster than sound | It happens before thunder | Thunder is louder | Our eyes are bigger | «Light travels much faster than sound».
You count nine seconds. How far is the storm? | About three kilometres | About nine kilometres | About one kilometre | About thirty kilometres | 9 ÷ 3 = 3 kilómetros.
What does «thunder» mean? | Trueno | Relámpago | Lluvia | Viento | Se oye después de la luz.
# Mia had been afraid of the sea since she was little. This year, her cousin Ravi taught her to float in a swimming pool first. In August, she put one foot in the water, then two. When the wave came, she didn't run. She laughed.
How did Mia change? | She stopped being afraid | She learnt to run | She left the beach | She became angry | Al final se ríe con la ola.
What did Ravi do? | He helped her step by step | He pushed her into the sea | He laughed at her | He stayed at home | Primero la piscina, después el mar.
Where did she learn to float? | In a swimming pool | In the sea | In a river | At school | «In a swimming pool first».
# Should children have homework every day? Leo thinks they shouldn't. "We need time to play and rest," he says. Amy doesn't agree. "A little homework helps you remember," she says. Their teacher has an idea: only ten minutes a day, and never at weekends.
What does Leo think? | Children need time to rest | Homework is easy | Weekends are boring | Teachers are wrong | «We need time to play and rest».
What does «agree» mean? | Estar de acuerdo | Enfadarse | Descansar | Recordar | Amy opina otra cosa: «doesn't agree».
What is the teacher's idea? | A short homework, not at weekends | No homework at all | Homework at weekends | More homework | «Only ten minutes a day, and never at weekends».
# In the future, we will probably use less plastic. Some shops already sell food without bags, and people bring their own boxes. If everyone does it, there will be less rubbish in the sea. It isn't difficult: you should start with one small change.
What do some people bring to the shop? | Their own boxes | More plastic | Food | Rubbish | «People bring their own boxes».
What will happen if everyone does it? | There will be less rubbish | Shops will close | Food will be expensive | The sea will be cold | «There will be less rubbish in the sea».
What advice does the writer give? | Start with a small change | Stop eating | Buy more bags | Never go shopping | «You should start with one small change».`);

// Cada tema: [nombre, preguntas, su guía en js/guias/]
// Temas añadidos a 6.º en la v3.42
const PLAN6 = fichas(`
Look at those black clouds! It ______ rain. | is going to | will to | goes to | is | Lo vemos venir: be going to.
I've got my ticket. I ______ visit Rome in May. | am going to | going to | will to | am go to | Es un plan ya hecho: going to.
I think robots ______ clean our houses in 2050. | will | are | going | do | Una idea sobre el futuro: will.
The phone is ringing. — OK, I ______ answer it! | will | am going | did | was | Lo decide en ese momento: will.
She won't come to the party. ¿Qué significa? | No vendrá | Quiere venir | Ha venido | Vino tarde | Won't es will not.
______ you help me with this box, please? | Will | Are | Did | Have | Will you…? pide un favor.
What ______ you going to do this weekend? | are | is | do | will | Con you: are you going to.
They ______ going to travel by bus. They want to walk. | aren't | don't | won't | isn't | Se niega el verbo be: aren't.
I promise I ______ tell anyone your secret. | won't | don't going to | am not | didn't | Una promesa se hace con will o won't.
We're going to have a test ______. | tomorrow | yesterday | last week | two days ago | Going to habla de lo que pasará.
Will there be flying cars? — ______ | Maybe one day. | Yes, they were. | I had a car. | Yes, last year. | Maybe es quizás.`);
const MIENTRAS6 = fichas(`
I ______ having a shower when the phone rang. | was | were | am | did | Con I: was. Era algo que estaba pasando.
They were ______ football at five o'clock. | playing | played | play | plays | Was o were y el verbo en -ing.
What ______ you doing at ten last night? | were | was | did | are | Con you: were.
She wasn't sleeping. She was ______ a book. | reading | read | reads | to read | Was y -ing: estaba leyendo.
It was raining, ______ we stayed at home. | so | because | but | when | So es así que.
While I was cooking, my brother ______ the table. | was laying | is laying | lay | lays | While es mientras: dos cosas a la vez.
We were walking in the park ______ we saw a fox. | when | while | because | who | When anuncia lo que pasó de pronto.
Were they dancing? — No, they ______. | weren't | wasn't | didn't | aren't | Se contesta con were.
The baby was crying because he ______ hungry. | was | were | is | did | En pasado, todo en pasado.
At eight o'clock this morning I was having ______. | breakfast | dinner | midnight | a dream job | Es la comida de la mañana.
«I was running when I fell.» What happened first? | I started running | I fell | I got up | Nothing | Ya corría cuando se cayó.`);
const HISTORIA6 = fichas(`
The Romans ______ a theatre in Cartagena. | built | build | builded | building | Build cambia: built.
Columbus ______ in America in 1492. | arrived | arrive | arriving | arrives | Verbo regular: arrived.
Shakespeare ______ many plays. | wrote | write | writed | written by | Write cambia: wrote.
A dinosaur died and became a ______ in the rock. | fossil | king | battery | planet | Fossil es fósil.
Long ago, people ______ in caves. | lived | live | living | lives | Long ago es hace mucho.
Marie Curie ______ two Nobel Prizes. | won | win | winned | wins | Win cambia: won.
Isaac Peral invented a ______ that went under the water. | submarine | spaceship | bicycle | helicopter | Submarine es submarino.
The king ______ a gold crown. | wore | wear | weared | wearing | Wear cambia: wore.
When did it happen? Which answer is correct? | In the 19th century | In the kitchen | With a sword | By a queen | When pregunta el momento. Century es siglo.
The Egyptians made ______ for their dead kings. | pyramids | skyscrapers | airports | windmills | Pyramid es pirámide.
The people ______ a wall around the city to be safe. | put | putted | puts | putting | Put no cambia en pasado.`);
const CANTIDAD6 = fichas(`
There isn't ______ milk in my glass. | much | many | a few | some | Milk no se cuenta: much.
There aren't ______ chairs. We need two more. | many | much | a little | some of | Las sillas se cuentan: many.
Have you got ______ brothers? | any | some of | a | much | En preguntas y negaciones, any.
There are ______ biscuits in the box. Take one! | some | any | much | a | En frases afirmativas, some.
Can I have a ______ water, please? | little | few | many | any | Un poco de algo que no se cuenta: a little.
I've got a ______ friends in London. | few | little | much | any | Unos pocos que se cuentan: a few.
Don't eat too ______ sweets. | many | much | little | any | Demasiados, y se cuentan: too many.
I can't sleep. There's too ______ noise. | much | many | few | any | El ruido no se cuenta: too much.
There isn't ______ food for everyone. We need more. | enough | too | many | few | Enough es suficiente.
How much sugar do you want? — ______ | Just a little. | Just a few. | Two years. | Many. | El azúcar no se cuenta.
There is ______ in the box. It's empty. | nothing | something | everything | anyone | Empty es vacío.`);
const COMO6 = fichas(`
She sings very ______. | well | good | goodly | nice | Dice cómo canta: well.
He's a slow walker. He walks ______. | slowly | slow is | fast | slower one | A muchos adjetivos se les añade -ly.
The children are playing ______ in the garden. | happily | happy | happyly | happiness | La y cambia a i: happily.
Please speak ______. The baby is asleep. | quietly | loudly | angrily | badly | Quietly es en voz baja.
A cheetah runs ______. | fast | fastly | slowly | fastness | Fast no cambia.
I brush my teeth ______ a day. | three times | three time | thrice times | three clocks | Una vez, once; dos, twice; tres, three times.
How often do you do sport? — ______ | Twice a week. | For my health. | With Tom. | Two kilometres. | How often pregunta cada cuánto.
He works hard, so he does his job ______. | carefully | careful | careless | care | Dice cómo lo hace: carefully.
I ______ eat fish. I don't like it. | hardly ever | always | every day | usually | Hardly ever es casi nunca.
She ______ late for school. | is never | never is | never does | is ever not | Con be, el adverbio va detrás.
He drove dangerously. What does it mean? | It wasn't safe. | It was slow. | It was careful. | It was a new car. | Dangerous es peligroso.`);
const SALUD6 = fichas(`
I've got a ______. I ate too much. | stomach ache | toothbrush | headphone | sunset | Ache es dolor. Stomach, estómago.
My tooth hurts. I need to see a ______. | dentist | baker | pilot | farmer | Tooth es diente.
She's got a high ______. She's very hot. | temperature | mountain | bridge | weather | Es fiebre.
What's the matter? ¿Qué pregunta? | Qué te pasa | Qué hora es | Qué quieres comer | Dónde vives | Se dice cuando alguien tiene mala cara.
You've got a cough. You should drink ______. | warm water and honey | lots of cola | sea water | perfume | Cough es tos.
How many hours should a child of 11 sleep? | Between 9 and 12 | 4 | 6 | 20 | Dormir bien ayuda a crecer y a aprender.
A balanced ______ has fruit, vegetables, cereals and protein. | diet | ball | desk | shoe | Diet es alimentación.
Which drink is the healthiest? | Water | Cola | An energy drink | A milkshake with sugar | Healthy es sano.
There's an accident. In Spain you call ______. | 112 | 911 | 999 | 000 | 911 es de Estados Unidos y 999, del Reino Unido.
You ______ when you have a cold. | sneeze | sleep all year | fly | smile | Sneeze es estornudar.
It's sunny and hot. Put on some ______. | sun cream | toothpaste | shampoo | a scarf | Sun cream es crema para el sol.`);
const SENTIR6 = fichas(`
I didn't win, but I did my best. I feel ______. | proud | broken | ugly | hungry | Proud es orgulloso.
There's nothing to do. I'm ______. | bored | boring | excited | exciting | Bored, aburrido; boring, que aburre.
This film is very ______. Let's watch another one. | boring | bored | tired | sleepy boy | La película aburre: boring.
Tomorrow is my birthday! I'm so ______! | excited | exciting | worried | angry | Excited es con muchas ganas.
My friend moved to another city. I ______ him. | miss | lose | forget to | like to go | Miss es echar de menos.
You look upset. — ______ | I had an argument with Ana. | I look at the board. | I have a blue coat. | It's sunny. | Upset es disgustado.
A friend is sad. What's a kind thing to say? | I'm here if you want to talk. | Don't be a baby. | It's your fault. | Go away. | Escuchar ya es ayudar.
I'm nervous about the exam. — ______ | Take a deep breath. You can do it! | Happy birthday! | Good night. | Me too, it's hot. | Deep breath es respirar hondo.
She said sorry and I ______ her. | forgave | forgot my | fought | fell | Forgive es perdonar.
Someone laughs at you in a chat. What should you do? | Tell an adult you trust | Laugh at others | Say nothing for months | Send your password | Trust es confiar.
He's jealous of his baby sister. ¿Qué siente? | Celos | Miedo | Orgullo | Sueño | Jealous es celoso.`);
const HABLAR6 = fichas(`
You don't understand. What do you say? | Sorry, could you say that again? | Shut up! | I don't like you. | Goodbye. | Say again es repetir.
You want to know a word. What do you ask? | How do you say «puente» in English? | Who is «puente»? | Do you like bridges? | How are you? | How do you say…? pide una palabra.
What does «bridge» ______? | mean | say it | speak | is | Mean es significar.
You need time to think. What can you say? | Let me think… | Nothing at all | It's yours. | See you. | También: Well… o Um…
Could you speak more ______, please? | slowly | slow | quick | loud | Dice cómo hablar: slowly.
You want to change the topic. What do you say? | By the way… | The end. | Yours sincerely, | Once upon a time… | By the way es por cierto.
How do you ______ your surname? — M, A, R, T, I, N. | spell | speak | count | draw | Spell es deletrear.
Your friend tells you good news. What do you say? | That's great! Congratulations! | Oh, poor you. | Get well soon. | What a pity. | Congratulations es enhorabuena.
«What about you?» ¿Para qué se dice? | Para preguntar lo mismo al otro | Para despedirse | Para pedir la cuenta | Para quejarse | Ayuda a que la charla siga.
You step on someone's foot. What do you say? | I'm so sorry! Are you OK? | Well done! | You're welcome. | Nice to meet you. | Step on es pisar.
You want to join a game. What do you say? | Can I play with you? | Give me that! | Go home. | I play yesterday. | Join es unirse.`);
const ORDEN6 = fichas(`
______, wash the lettuce. Then, cut the tomatoes. | First | Finally | But | Because | First es primero.
Mix everything. ______, put it in the oven for 20 minutes. | Next | Before | Yesterday | First of all day | Next es a continuación.
______, enjoy your cake! | Finally | First | Although | While | Finally es por último.
I was tired. ______, I finished the race. | However | Because | So that | For example | However es sin embargo.
I like fruit, for ______, apples and pears. | example | ever | sample | instance of | For example es por ejemplo.
______ it was cold, we went swimming. | Although | Because | So | Then | Although es aunque.
Wash your hands ______ you eat. | before | after of | until | since | Before es antes de.
Wait here ______ the light is green. | until | before | since | so | Until es hasta que.
I love animals. I ______ like plants. | also | too | but | either | Also va delante del verbo; too, al final.
Brush your teeth ______ dinner. | after | before of | during a | while | After es después de.
Which is the last step of a recipe? | Serve it | Buy the food | Read the recipe | Wash your hands | Serve es servir.`);
const CONSEJO6 = fichas(`
You look tired. You ______ go to bed early. | should | shouldn't | shoulds | should to | Should da un consejo.
You ______ look at the sun. It's bad for your eyes. | shouldn't | should | must | could | Shouldn't dice que no es buena idea.
We could ______ a film tonight. What do you think? | watch | watching | to watch | watched | Detrás de could, el verbo va sin to.
______ I open the window? It's hot here. | Shall | Am | Do have | Did | Shall I…? ofrece ayuda.
______ don't we play chess? — Good idea! | Why | What | Who | How | Why don't we…? propone un plan.
What about ______ a picnic? | having | have | to have | had | Detrás de about, el verbo va con -ing.
Let's ______ to the beach. | go | going | to go | goes | Let's y el verbo solo.
It ______ be true, but I'm not sure. | might | must to | should to | is | Might es quizás.
My bike is broken. — You should ______ it. | repair | repairs | repairing | repaired | Detrás de should, el verbo no cambia.
I've got a problem with a classmate. — You ______ talk to your teacher. | should | mustn't | can't | don't | Un buen consejo: pedir ayuda.
I'd rather stay at home. ¿Qué significa? | Prefiero quedarme en casa | Tengo que irme | No tengo casa | Me quedé en casa | I'd rather es preferiría.`);
const IGUAL6 = fichas(`
I'm 1.50 m and Leo is 1.50 m. I'm ______ Leo. | as tall as | taller than | the tallest | not as tall as | Iguales: as… as.
A bike isn't as ______ as a car. | fast | faster | fastest | more fast | Entre as y as, el adjetivo no cambia.
This is the ______ day of my life! | best | better | goodest | most good | Good, better, the best.
It was the ______ film of the year. I fell asleep. | worst | worse | baddest | most bad | Bad, worse, the worst.
Maths is ______ interesting than I thought. | more | most | the more | as | Con adjetivos largos: more.
Which is the ______ river, the Segura or the Ebro? | longer | long | most long | as long | Entre dos: longer.
The Teide is the ______ mountain in Spain. | highest | higher | high | most high | Entre todas: the highest.
Gold is ______ expensive than silver. | more | most | as | much | Expensive es largo: more expensive.
Is English as difficult as maths? — ______ | For me, it's easier. | It's the tallest. | Yes, it does. | At ten. | Easy, easier.
My phone is the ______ expensive of all. It was very cheap. | least | less | most | more | The least es el que menos.
A mouse is ______ than an elephant. | much smaller | much small | more small | the smallest | Much delante dice que es mucha la diferencia.`);
const CIENCIA6 = fichas(`
Plants make their food with sunlight, water and ______. | carbon dioxide | plastic | milk | iron | Es el CO₂ del aire.
Wind, sun and water are ______ energies. | renewable | broken | dirty | expensive toy | Renewable es renovable.
Coal and oil are ______ fuels. | fossil | fresh | flying | free | Se formaron con restos de seres vivos.
An ice cube ______ when it gets warm. | melts | freezes | breaks a leg | grows | Melt es derretirse.
Water ______ at 0 degrees. | freezes | boils | burns | sinks | Freeze es congelarse.
The heart pumps ______ around the body. | blood | bread | air | bones | Blood es sangre.
What do we use to see very small things? | A microscope | A telescope | A thermometer | A magnet | Telescope es para lo que está lejos.
A material that lets electricity pass is a ______. | conductor | driver of a bus | battery bin | singer | Conductor de la electricidad.
The planet is getting warmer. This is ______. | global warming | the weekend | recycling | a holiday | Global warming es calentamiento global.
First you ask a question, then you do an ______. | experiment | accident | island | orchestra | Así trabaja la ciencia.
The Earth goes around the ______ in one year. | Sun | Moon | Mars | clouds | Go around es girar alrededor.`);
const CORREO6 = fichas(`
A formal letter starts with… | Dear Mr Brown, | Hey you! | What's up, | Hiya, | Dear es estimado.
An email to a friend ends with… | Love, Ana | Yours faithfully, | The Director | Dear Ana, | Yours faithfully es muy formal.
A formal letter ends with… | Yours sincerely, | Kisses! | See ya! | LOL | Yours sincerely es atentamente.
Which is more formal? | I would like some information. | Gimme some info. | I want info now. | Info? | Would like es más educado.
What goes in the «Subject» of an email? | What the email is about | Your address | Your photo | The time | Subject es asunto.
I'm looking ______ to your answer. | forward | back | up | after | Look forward to es esperar con ganas.
Thank you ______ your email. | for | of | by | to | Thank you for es gracias por.
I'm ______ to ask you about the summer camp. | writing | write | wrote | writes | Así se empieza un correo formal.
In an email, an attachment is… | a file you send with it | a bad word | a stamp | a password | Attach es adjuntar.
An invitation must say the place, the day and the ______. | time | weather | price of milk | colour | Para que la gente sepa cuándo ir.
What do you check before you send an email? | Spelling and who gets it | Your shoes | The weather | Nothing | Spelling es ortografía.`);
const LUGAR6 = fichas(`
My town is ______ the coast. It has got a beach. | on | in | at | under | Se dice on the coast.
There ______ a lot of old buildings in the centre. | are | is | has | have | Varios edificios: there are.
The streets are ______ on market day: you can hardly walk! | crowded | empty | asleep | thin | Crowded es lleno de gente.
Madrid is in the ______ of Spain. | centre | north coast | island | corner | Centre es centro.
A ______ is a piece of land with water all around. | island | desert | valley | forest | Island es isla.
A ______ is a dry place with very little rain. | desert | dessert | lake | jungle | Desert, con una s, es desierto. Dessert es postre.
The village is ______ by mountains. | surrounded | closed up | eaten | turned | Surrounded es rodeado.
What's the weather like in Murcia in August? | Very hot and dry | Snowy | Freezing | Foggy every day | Dry es seco.
Edinburgh is the ______ of Scotland. | capital | country | river | king | Es la ciudad principal.
It's a ______ village. It's 900 years old. | historic | modern | brand new | futuristic | Tiene mucha historia.
In the picture, there's a boat in the ______, very near us. | foreground | background | sky | attic | Foreground es lo que está delante.`);
const QUIEN6 = fichas(`
A vet is a person ______ looks after animals. | who | which | where | when | Para personas, who.
A library is a place ______ you can borrow books. | where | who | which | what | Para lugares, where.
A thermometer is a thing ______ measures temperature. | which | who | where | whose | Para cosas, which o that.
The girl ______ is wearing a red hat is my cousin. | who | which | where | what | Una persona: who.
This is the park ______ we play. | where | who | that is | which it | Un lugar: where.
Summer is the time ______ we go to the beach. | when | where | who | which it | Un momento: when.
A person who writes books is a ______. | writer | reader | book | library | Write es escribir.
A place where planes land is an ______. | airport | aeroplane | airline | island | Land es aterrizar.
A machine which washes clothes is a ______. | washing machine | dishwasher | fridge | cooker | Clothes es ropa.
The boy ______ bike is broken is sad. | whose | who | which | where | La bici es suya: whose.
You don't know the word «spoon». What can you say? | It's a thing which we use to eat soup. | It's a person. | I'm hungry. | It's a place where we eat. | Explicarlo con otras palabras salva la conversación.`);
const TECNO6 = fichas(`
A strong ______ has got letters, numbers and symbols. | password | passport | postcard | keyboard | Password es contraseña.
You type with a ______. | keyboard | screen | speaker | printer | Type es escribir con teclas.
Never share your ______ with strangers online. | home address | favourite colour | love of music | opinion on pizza | Address es dirección.
You ______ a file from the internet to your computer. | download | upload | delete | print out of | Down, hacia ti: descargar.
You ______ your work so you don't lose it. | save | lose | kill | throw | Save es guardar.
Is everything on the internet true? | No, you should check it. | Yes, always. | Yes, if it has a photo. | Yes, in English. | Check es comprobar.
A robot follows ______ written by people. | instructions | dreams | birds | its mother | Los programas son instrucciones.
Someone you don't know asks for a photo. You should ______. | say no and tell an adult | send it | send two | ask for one back | Stranger es desconocido.
The battery is low. You need to ______ your phone. | charge | change colour of | wash | drop | Charge es cargar.
Before you post a photo of a friend, you should ______. | ask for permission | add a joke | wait a minute | tell nobody | Permission es permiso.
You've been on the screen for hours. What's good for you? | Take a break and go outside | Watch one more video | Turn the volume up | Play until midnight | Break es descanso.`);
const OPINA6 = fichas(`
In my ______, homework should be shorter. | opinion | idea of | think | head | In my opinion es en mi opinión.
I ______ with you. You're right. | agree | am agree | agreeing | agrees | Agree es un verbo: I agree, sin am.
I don't agree ______ I think it's dangerous. | because | so | but | although of | Because da la razón.
On the one hand… On the ______ hand… | other | second | left | another | Sirve para ver los dos lados.
I see your point, ______ I don't agree. | but | because | so | for | Se puede no estar de acuerdo con educación.
What do you think ______ school uniforms? | about | on it | to | at | Think about pide tu opinión.
Which is a reason, not only an opinion? | Bikes don't pollute the air. | Bikes are cool. | I love bikes. | Bikes! | Una razón se puede comprobar.
Which is the most polite? | I'm afraid I don't agree. | You're wrong! | That's stupid. | Be quiet. | I'm afraid aquí es me temo que.
I'd ______ walk than go by car. | rather | better | like | more | I'd rather… than es prefiero… a.
What's the best way to finish a debate? | Say your main idea again | Shout | Leave the room | Change your name | Main idea es idea principal.
Everybody ______ the right to give their opinion. | has | have | is | are | Everybody va en singular: has.`);
const SI6 = fichas(`
If you heat ice, it ______. | melts | will melted | melted | melting | Siempre pasa: los dos verbos en presente.
If it rains tomorrow, we ______ at home. | will stay | stayed | stays | staying | Si pasa esto, pasará lo otro: will.
If I ______ time, I will call you. | have | will have | had have | having | Detrás de if, el verbo va en presente.
You'll miss the bus if you ______ hurry. | don't | won't | didn't | aren't | Hurry es darse prisa.
If you mix blue and yellow, you ______ green. | get | got | getting | are get | Get aquí es obtener.
If you're cold, ______ on your coat. | put | puts | putting | will put | Se puede dar una orden: put on.
What will you do if you find a wallet? | I'll take it to the police. | I found it. | I'm finding it. | I do my homework. | Wallet es cartera.
If we don't save water, there ______ be enough. | won't | isn't | didn't | don't | Won't es will not.
She will be happy if you ______ her. | visit | will visit | visited to | visiting | Detrás de if, presente.
If you don't water plants, they ______. | die | died | dying | dead | Water aquí es regar.
Unless you study, you won't pass. ¿Qué significa? | Si no estudias, no aprobarás | Aunque estudies, no aprobarás | Has aprobado | No estudies | Unless es a no ser que.`);
const PERFECTO6 = fichas(`
I ______ been to Paris twice. | have | has | am | did | Con I: have been.
She ______ finished her homework. She can play now. | has | have | is | did | Con she: has.
Have you ______ my keys? I can't find them. | seen | saw | see | seeing | See, saw, seen.
We have ______ in this house since 2015. | lived | live | living | lives | Since dice desde cuándo.
He has played the piano ______ five years. | for | since | ago | in | For dice durante cuánto tiempo.
I haven't eaten sushi ______. | yet | already | ago | last | Yet es todavía, en frases negativas.
They've ______ arrived. They are at the door! | just | yet | ago | tomorrow | Just: acaban de llegar.
Has he broken his arm? — Yes, he ______. | has | is | did | broke | Se contesta con has.
I've ______ a letter to my grandma. | written | wrote | write | writing | Write, wrote, written.
I've never ______ a horse. | ridden | rode | ride | riding to | Ride, rode, ridden.
Which sentence is about yesterday? | I saw Tom. | I've seen Tom. | I see Tom. | I'll see Tom. | Con un momento acabado se usa el pasado simple.`);
const VERBOS6 = fichas(`
It's cold. ______ on your jacket. | Put | Take | Get | Give | Put on es ponerse.
You take ______ your shoes before you go to bed. | off | on | up | in | Take off es quitarse.
What time do you get ______? — At seven. | up | off to | over | down at | Get up es levantarse.
Please ______ down. The chair is free. | sit | stand | look | get | Sit down es sentarse.
I can't hear the TV. Turn it ______. | up | down | off | out | Turn up es subir el volumen.
She's looking ______ her glasses. She can't find them. | for | at | after | up | Look for es buscar.
My aunt looks ______ my cat when we travel. | after | for | at | up | Look after es cuidar.
Don't give ______! You can do it. | up | off | in to | down | Give up es rendirse.
Pick ______ that paper from the floor. | up | off | out | over | Pick up es recoger.
Our car broke ______ on the motorway. | down | up | off | on | Break down es averiarse.
Fill ______ this form with your name. | in | at | off | on it | Fill in es rellenar.`);
const SONIDO6 = fichas(`
Which word has a silent K? | knife | kite | milk | park | Knife se dice «naif».
Which word has a silent W? | write | water | window | winter | Write suena igual que right.
Which word has a silent B? | climb | blue | baby | rabbit | La b final de climb no se dice.
Which word rhymes with «blue»? | shoe | blow | show | bus | Se escriben distinto y suenan parecido.
Which word rhymes with «said»? | bed | made | rain | paid | Said suena «sed».
Which word sounds the same as «meat»? | meet | mate | met | mat | Meat es carne y meet, conocer o quedar.
Which word sounds the same as «sun»? | son | soon | some | sung | Son es hijo.
How do you say the -ed in «wanted»? | «id» | «t» | «d» | It is silent | Tras t o d, -ed suena «id».
How do you say the -ed in «jumped»? | «t» | «id» | «ed» | It is silent | Jumped suena «yampt».
Which word starts with the same sound as «phone»? | fish | pen | piano | ship | Ph suena como f.
Which word has got the stress on the last part? | hotel | table | window | teacher | Se dice ho-TEL.`);
const CULTURA6 = fichas(`
Where is the Statue of Liberty? | New York | London | Sydney | Dublin | Fue un regalo de Francia a Estados Unidos.
Which four nations are in the United Kingdom? | England, Scotland, Wales and Northern Ireland | England, France, Spain and Italy | Canada, the USA, India and Malta | Scotland, Iceland, Norway and Wales | La capital es Londres.
Which day is Thanksgiving for? | To say thank you | To scare people | To plant trees | To celebrate the New Year | Se celebra en noviembre en Estados Unidos.
Which country has got kangaroos? | Australia | Ireland | Canada | Scotland | Allí también se habla inglés.
What do people wear in Ireland on St Patrick's Day? | Something green | A black mask | A wedding dress | Only blue | Es el 17 de marzo.
In London, look ______ first when you cross the street. | right | left | up | behind | Allí los coches van por la izquierda y llegan por la derecha.
What money do people use in the UK? | Pounds | Euros | Dollars | Yens | En Estados Unidos usan el dólar.
Who wrote «Romeo and Juliet»? | William Shakespeare | Agatha Christie | J. K. Rowling | Charles Dickens | Murió en 1616, el mismo año que Cervantes.
British English «football» is American English… | soccer | basketball | rugby | baseball | En Estados Unidos, football es otro deporte.
In which African country do many people speak English? | Kenya | Morocco | Algeria | Tunisia | El inglés es oficial en muchos países.
What is Big Ben? | The bell of a clock tower in London | A giant dog | A king | A football team | Mucha gente llama así a toda la torre.`);
const MODISMO6 = fichas(`
«It's raining cats and dogs.» ¿Qué pasa? | Llueve muchísimo | Caen animales | Hay perros en la calle | Hace sol | Es un modismo: no se traduce palabra por palabra.
«It's a piece of cake.» ¿Qué significa? | Es muy fácil | Es un trozo de tarta | Está rico | Es mi cumpleaños | En español decimos «pan comido».
«Break a leg!» ¿Cuándo se dice? | Para desear suerte antes de actuar | Cuando te caes | En el médico | En un partido, para hacer daño | Es del mundo del teatro.
«I'm all ears.» ¿Qué significa? | Te escucho con atención | Tengo las orejas grandes | No oigo | Me duelen los oídos | Ear es oreja.
«Once in a blue moon.» ¿Cada cuánto? | Casi nunca | Todos los días | Cada noche | Cada hora | Blue moon es luna azul.
I have cities but no houses, and rivers but no water. What am I? | A map | A fish | A road | A boat | Todo está dibujado.
What gets wetter the more it dries? | A towel | The sun | A stone | A fire | Towel es toalla.
What has a neck but no head? | A bottle | A giraffe | A hat | A pillow | Neck es cuello.
What can you catch but not throw? | A cold | A ball | A frisbee | A fish | Catch a cold es resfriarse.
Which word is spelled the same forwards and backwards? | level | river | table | apple | Es un palíndromo.
«Better late than never.» ¿Qué quiere decir? | Más vale tarde que nunca | Nunca llegues tarde | Es muy tarde | Lo mejor es la noche | Late es tarde y never, nunca.`);

// Temas añadidos a 5.º en la v3.41
const ERA5 = fichas(`
I ______ at home yesterday. | was | were | am | is | Con I, he, she, it: was.
They ______ very tired last night. | were | was | are | is | Con we, you, they: were.
______ you at school on Monday? | Were | Was | Are | Did | Al preguntar, were va delante.
Was it cold? — No, it ______. | wasn't | weren't | isn't | didn't | Se contesta con el mismo verbo: was not.
There ______ a castle here 500 years ago. | was | were | is | are | Uno solo y en pasado: there was.
There ______ no cars in the Middle Ages. | were | was | are | is | Varios y en pasado: there were.
Where ______ your parents last weekend? | were | was | are | did | Parents son padre y madre: were.
My grandmother ______ a nurse when she was young. | was | were | is | are | Habla de cuando era joven.
We ______ hungry, so we made a sandwich. | were | was | are | be | So es así que.
Who ______ the first person on the Moon? | was | were | is | are | Una persona y en pasado.
How was your birthday party? — ______ | It was great! | It is Monday. | They were ten. | I am eleven. | How was…? pregunta qué tal estuvo.`);
const AYER5 = fichas(`
Yesterday I ______ my grandparents. | visited | visit | visiting | visits | A muchos verbos se les añade -ed para el pasado.
She ______ TV last night. | watched | watches | watch | watching | Last night es anoche.
We didn't ______ football yesterday. | play | played | playing | plays | Detrás de didn't, el verbo va sin -ed.
Did you ______ your room? | tidy | tidied | tidying | tidies | Did ya dice que es pasado.
Did they enjoy the film? — Yes, they ______. | did | do | were | enjoy | Se contesta con did.
The bus ______ at the traffic lights. | stopped | stoped | stop | stopping | Stop dobla la p: stopped.
I ______ for my exam last Sunday. | studied | studyed | study | studying | La y cambia a i: studied.
What time did you ______ home? | arrive | arrived | arrives | arriving | Detrás de did, el verbo no cambia.
First we cooked, then we ______ the kitchen. | cleaned | clean | cleaning | are clean | Todo pasó antes: cooked, cleaned.
I ______ English two years ago. | started | start | starting | starts | Ago es hace: hace dos años.
______ did you go on holiday? — To Italy. | Where | When | Who | What | Se contesta con un lugar.`);
const FECHAS5 = fichas(`
What's the date today? — It's the ______ of May. (3) | third | three | thirteen | thirtieth | Para las fechas: first, second, third…
January is the ______ month of the year. | first | one | second | last | First es primero.
December is the ______ month of the year. | twelfth | twelve | tenth | second | Twelfth: el número doce en orden.
After the fourth comes the ______. | fifth | five | third | sixth | Fifth es quinto.
My birthday is on the ______ of June. (21) | twenty-first | twenty-one | twelfth | twentieth | Acaba en 1: first.
How do you say the year 1995? | nineteen ninety-five | one nine nine five hundred | nineteen fifty-nine | ninety ninety-five | Los años se leen de dos en dos cifras.
How do you say the year 2020? | twenty twenty | two hundred twenty | twelve twenty | twenty two | Dos veces twenty.
The month before August is ______. | July | June | September | October | Before es antes de.
We use «on» with… | days and dates | months | years | hours | On Monday, on the 5th of May.
We use «in» with… | months and years | days | hours | dates | In July, in 2015.
How many seasons are there in a year? | Four | Twelve | Two | Seven | Season es estación del año.`);
const MIL5 = fichas(`
«one thousand» is… | 1000 | 100 | 10 000 | 1100 | Thousand es mil.
«two thousand five hundred» is… | 2500 | 2050 | 25 000 | 250 | 2000 y 500.
«three thousand and ten» is… | 3010 | 3100 | 310 | 30 010 | 3000 y 10.
«ten thousand» is… | 10 000 | 1000 | 100 000 | 10 100 | Diez miles.
«one hundred thousand» is… | 100 000 | 1000 | 10 000 | 1 000 000 | Cien miles.
«a million» is… | 1 000 000 | 1000 | 100 000 | 10 000 | Un millón.
How do you say 4700? | four thousand seven hundred | four hundred and seventy | forty-seven thousand | four thousand and seventy | 4 miles y 7 cientos.
How do you say 1250? | one thousand two hundred and fifty | twelve thousand and fifty | one hundred and twenty-five | one thousand and twenty-five | 1000, 200 y 50.
How do you say 3,5 in English? | three point five | three comma five | thirty-five | three and five | En inglés los decimales llevan punto: 3.5.
How do you say 1/2? | a half | a quarter | a third | two | A half es la mitad.
How do you say 25 %? | twenty-five per cent | twenty-five point | a hundred twenty-five | per cent | Per cent es por ciento.`);
const TRABAJO5 = fichas(`
A person who puts out fires is a ______. | firefighter | farmer | nurse | driver | Fire es fuego.
A person who flies planes is a ______. | pilot | waiter | builder | singer | Fly es volar.
A person who works in a restaurant and brings the food is a ______. | waiter | vet | pilot | dentist | Bring es traer.
A person who looks after ill animals is a ______. | vet | cook | mechanic | teacher | Look after es cuidar.
A person who repairs cars is a ______. | mechanic | baker | scientist | dancer | Repair es reparar.
A scientist works in a ______. | laboratory | bakery | farm | bus | Laboratory es laboratorio.
What does your mum do? — ______ | She's an engineer. | She's fine. | She does her bed. | She's at the shop. | What does she do? pregunta en qué trabaja.
What do you want to be when you grow up? | I want to be an actor. | I want to go to bed. | I'm ten. | I want an apple. | Grow up es hacerse mayor.
A builder ______ houses. | builds | drives | cooks | sells fish | Build es construir.
My uncle ______ in a hospital. He's a nurse. | works | work | working | is work | Con he, works.
Nurses can be men or women. Is it true? | Yes, of course. | No, only women. | No, only men. | Only in films. | Cualquiera puede ser lo que quiera.`);
const DESCRIBE5 = fichas(`
She's got long ______ hair. | curly | tall | young | kind | Curly es rizado.
He isn't tall. He's ______. | short | long | thin hair | high | Short es bajo.
What does he look like? — ______ | He's tall and he's got a beard. | He likes music. | He's at school. | He's fine. | Look like pregunta por el aspecto.
What's she like? — ______ | She's kind and funny. | She likes pizza. | She's in the park. | She's got a cat. | What's she like? pregunta cómo es su carácter.
He always tells the truth. He's ______. | honest | lazy | rude | shy | Truth es verdad.
She doesn't like working. She's ______. | lazy | hard-working | brave | polite | Lazy es vago.
He says «please» and «thank you». He's ______. | polite | rude | angry | noisy | Polite es educado.
She isn't afraid of anything. She's ______. | brave | shy | sad | weak | Brave es valiente.
He doesn't talk much with new people. He's ______. | shy | noisy | tall | famous | Shy es tímido.
My grandad has got a ______ on his face. | moustache | hat | shoe | belt | Moustache es bigote.
She wears ______ because she can't see well. | glasses | gloves | boots | a scarf | Glasses son gafas.`);
const LLEGAR5 = fichas(`
Excuse me, how can I get to the museum? ¿Qué pregunta? | Cómo llegar | Qué hora abre | Cuánto cuesta | Quién trabaja allí | Get to es llegar a.
Go ______ on and turn left. | straight | right | strong | street | Go straight on es seguir recto.
The opposite of left is ______. | right | wrong | straight | near | Left, izquierda; right, derecha.
______ the street at the traffic lights. | Cross | Close | Jump | Clean | Cross es cruzar.
Take the ______ street on the right. (2.ª) | second | two | twice | seconds | En orden: first, second, third.
The bank is ______ the post office. (enfrente de) | opposite | next to | behind | under | Opposite es enfrente.
Walk ______ the bridge. | over | on top | in | at | Se pasa por encima.
The dog ran ______ the tunnel. | through | over | on | between | Through es a través de.
Is it far? — No, it's very ______. | near | far | long | high | Near es cerca.
Go past the school. ¿Qué haces? | Pasar por delante de la escuela | Entrar en la escuela | Ir a la escuela vieja | Volver | Go past es pasar de largo.
You are lost. What do you say? | Excuse me, can you help me? | Excuse me, I'm hungry. | See you! | Good night. | Lost es perdido.`);
const PREGUNTA5 = fichas(`
______ do you live? — In Lorca. | Where | When | Who | Why | Se contesta con un lugar.
______ are you sad? — Because I lost my game. | Why | Where | What | Who | Because contesta a why.
______ is your teacher? — Mrs Green. | Who | Which | Where | When | Se contesta con una persona.
______ is the match? — At five. | When | Where | Who | Whose | Se contesta con un momento.
______ do you prefer, tea or milk? | Which | Who | When | How many | Which elige entre pocas cosas.
______ old is your cat? — Three. | How | What | Which | When | How old pregunta la edad.
How ______ is this T-shirt? — Ten euros. | much | many | old | long | How much pregunta el precio.
How ______ people are there in your family? — Five. | many | much | often | tall | Las personas se cuentan: many.
How ______ is it from here? — Two kilometres. | far | tall | old | many | How far pregunta la distancia.
How ______ does the film last? — Two hours. | long | far | much | tall | How long pregunta cuánto dura.
How ______ is your brother? — One metre fifty. | tall | old | far | long time | How tall pregunta la altura.`);
const PIDE5 = fichas(`
Are you ready to order? Who says this? | A waiter | A doctor | A teacher | A driver | Order es pedir.
I'd like a chicken salad, please. ¿Qué hace? | Pedir comida | Pagar | Quejarse | Despedirse | I'd like es quisiera.
What would you like to drink? — ______ | Some water, please. | Yes, I like. | At two o'clock. | A chair, please. | Drink es beber.
How much is it? — ______ | It's four pounds fifty. | It's four o'clock. | It's four years old. | Four people. | Pound es libra.
Can I ______ these trainers on? | try | buy | go | look | Try on es probarse.
They're too small. Have you got a ______ size? | bigger | smaller | worse | slower | Size es talla.
Here's your change. ¿Qué te dan? | La vuelta | La ropa | La cuenta | El menú | Change es el cambio.
I'd like a ______ of orange juice. | carton | pair | slice | loaf | Carton es brik.
A ______ of bread, please. | loaf | bottle | glass | cup | Loaf es barra o pan entero.
Can I ______ by card? | pay | eat | cook | wear | Pay es pagar.
Would you like some more? — ______ | No, thanks. I'm full. | No, I'm not a cook. | Yes, I am. | It's Monday. | Full es lleno.`);
const TENGO5 = fichas(`
You ______ wear a helmet on your bike. It's the rule. | have to | has to | having to | haven't | Have to es tener que.
She ______ do her homework before dinner. | has to | have to | having to | is to have | Con she: has to.
We ______ go to school on Sundays. | don't have to | have to | has to | doesn't have to | Don't have to: no hace falta.
You ______ smoke in a hospital. | mustn't | must | have to | can | Mustn't es no se debe: está prohibido.
I ______ swim when I was three, but now I can. | couldn't | can't | mustn't | don't | Couldn't es no podía.
She ______ read when she was four. | could | can | must to | cans | Could es podía o sabía.
______ I borrow your ruler, please? | Can | Do | Am | Must to | Can I…? pide permiso. Borrow es coger prestado.
Do you have to get up early? — Yes, I ______. | do | have | am | must to | Se pregunta con do y se contesta con do.
You ______ eat in class. Wait for the break. | can't | can | have to | must | Break es recreo.
It's raining. You ______ take an umbrella. | should | shouldn't | mustn't | can't | Should da un consejo.
Does he have to work today? — No, he ______. | doesn't | don't | hasn't to | isn't | Con he: does, doesn't.`);
const MIO5 = fichas(`
This red pencil is ______. (mío) | mine | my | me | I | Mine va sin nombre detrás.
Is this pen ______? (tuyo) | yours | your | you | you're | Yours va solo; your, con nombre: your pen.
That's not my coat. It's ______. (de ella) | hers | her | she | she's | Hers va solo.
The blue car is ______. (nuestro) | ours | our | us | we | Ours va solo.
Give the ball to ______. (a mí) | me | I | my | mine | Detrás de to: me, him, her, us, them.
I like Tom. I play with ______. | him | he | his | her | Tom es un chico: him.
Where are my keys? I can't find ______. | them | they | it | their | Keys son varias: them.
Can you help ______? We're lost. | us | we | our | ours | A nosotros: us.
Ana is my friend. I phoned ______ yesterday. | her | she | hers | him | A ella: her.
______ of these bags is yours? | Which | Who | Why | How | Which elige entre varias.
«There is someone at the door.» ¿Qué significa «someone»? | Alguien | Nadie | Todos | Algo | Something es algo; nobody, nadie.`);
const VIAJA5 = fichas(`
We went to Paris ______ plane. | by | on | in | with | Con transportes: by plane, by train.
We went to school ______ foot. | on | by | in | with | Andando: on foot.
You need a ______ to travel on a train. | ticket | kitchen | blanket | rubber | Ticket es billete.
You put your clothes in a ______. | suitcase | fridge | cupcake | sandcastle | Suitcase es maleta.
You wait for the train at the ______. | station | library | pool | farm | Station es estación.
Planes leave from an ______. | airport | island | office | orchestra | Airport es aeropuerto.
You sleep in a ______ when you go camping. | tent | lift | desk | boat race | Tent es tienda de campaña.
You need this document to travel to other countries. | passport | menu | comic | birthday card | Passport es pasaporte.
The train is late. ¿Qué pasa? | Llega tarde | Sale antes | Va lleno | Es viejo | Late es tarde.
We are ______ to visit London next summer. | going | go | went | goes | Be going to habla de planes.
How long is the trip? — ______ | Three hours. | Three metres tall. | By car. | On Monday. | Pregunta cuánto dura el viaje.`);
const PLANETA5 = fichas(`
We must ______ the planet. | protect | break | drop | burn | Protect es proteger.
Turn ______ the lights when you leave the room. | off | on | up | in | Turn off es apagar.
Put the glass bottle in the ______ bin. | recycling | bread | shoe | swimming | Recycling bin es contenedor de reciclaje.
Don't waste water. ¿Qué significa? | No malgastes agua | No bebas agua | No toques el agua | No hay agua | Waste es malgastar.
A plastic bag is ______ for sea animals. | dangerous | delicious | friendly | useful | Dangerous es peligroso.
The Earth is getting hotter. ¿Qué dice? | La Tierra se está calentando | La Tierra está lejos | Hace frío | La tierra es roja | Hotter es más caliente.
What's the weather like? — It's ______. | foggy | funny | Friday | far | Foggy es con niebla.
There's thunder and lightning. It's a ______. | storm | rainbow | sunny day | breeze | Storm es tormenta.
Bees are important because they help ______ grow. | plants | cars | phones | stones | Grow es crecer.
Tigers are in danger. There ______ many. | aren't | isn't | don't | are | In danger es en peligro.
Instead of going by car, we can ______. | walk | shout | drive faster | sleep | Instead of es en lugar de.`);
const TECNO5 = fichas(`
You use this to see your work on a computer. It's the ______. | screen | speaker | mouse mat | plug | Screen es pantalla.
You use this to write on a computer. It's the ______. | keyboard | screen | camera | battery | Key es tecla.
My phone doesn't work. I need to ______ it. | charge | wash | cook | plant | Charge es cargar.
Never tell anyone your ______. | password | favourite colour | shoe size | breakfast | Password es contraseña.
Can I ______ a photo of you? | take | do | make | put | Take a photo es hacer una foto.
Save your work. ¿Qué haces? | Guardar el trabajo | Borrarlo | Imprimirlo | Copiarlo a mano | Save es guardar.
I ______ my friend a message. | sent | send yesterday | sending | sended | Send es irregular: sent.
Click ______ the blue button. | on | off | to | from | Click on es hacer clic en.
You use a ______ to print your work. | printer | fridge | fan | radio | Print es imprimir.
A stranger online asks where you live. What do you do? | I don't answer and I tell an adult. | I tell him. | I send a photo. | I give him my key. | Stranger es desconocido.
We use the internet to ______ information. | look for | look like | look after | look out | Look for es buscar.`);
const OPINA5 = fichas(`
I think English is fun. — ______ | I agree. | I'm agree. | I am a tree. | I agree not. | Agree es estar de acuerdo.
What do you think ______ this song? | about | on it | at | for | Think about es opinar de.
In my ______, dogs are better than cats. | opinion | think | idea of | head on | In my opinion: en mi opinión.
I don't agree ______ you. | with | to | at | of | Agree with es estar de acuerdo con.
This film is boring. I want to ______. | stop watching it | watch it again | eat it | buy it twice | Boring es aburrido.
He failed the exam. He feels ______. | disappointed | proud | excited | sleepy music | Disappointed es decepcionado.
She won first prize. She feels ______. | proud | ashamed | scared | bored | Proud es orgullosa.
It's my birthday tomorrow! I'm really ______. | excited | angry | bored | ill | Excited es emocionado.
What a good idea! ¿Qué expresa? | Que le gusta la idea | Que no la entiende | Que pregunta | Que se va | What a…! expresa sorpresa o alegría.
I like reading, ______ I don't like writing. | but | because | so | or | But une dos ideas que chocan.
Why do you like summer? — ______ | Because I can swim. | Because summer. | So I swim. | At the beach on. | Why se contesta con because.`);
const CORREO5 = lee(`
# Hi Emma! I'm writing from Edinburgh. We arrived on Monday and it rained all day, so we visited a museum. Yesterday was better: we climbed a hill and saw the whole city. Tomorrow we are going to visit the castle. I miss my dog! See you on Sunday. Love, Nora
Where is Nora? | In Edinburgh | In a museum | At home | In London | «I'm writing from Edinburgh».
What did they do on Monday? | They visited a museum | They climbed a hill | They visited the castle | They played with the dog | Llovía: «so we visited a museum».
What are they going to do tomorrow? | Visit the castle | Climb a hill | Go home | Buy a dog | «Tomorrow we are going to visit the castle».
Who does Nora miss? | Her dog | Emma's dog | Her city | Her castle | Miss es echar de menos.
# To make a fruit salad you need two apples, a banana, some strawberries and an orange. First, wash the fruit. Then, cut it into small pieces. Next, squeeze the orange and add the juice. Finally, put it in the fridge for an hour.
What kind of text is this? | A recipe | A letter | A story | A poem | Explica paso a paso cómo se prepara algo.
What is the first step? | Wash the fruit | Cut the fruit | Squeeze the orange | Eat it | First es primero.
How long does it stay in the fridge? | One hour | One day | Ten minutes | Two hours | «For an hour».
# ROBOT CLUB. Do you like science? Come to the new Robot Club! Every Wednesday from 4 to 5.30 in the library. For students aged 10 to 12. It's free, but there are only 15 places. Ask Mr Khan for more information.
When is the club? | On Wednesdays | On weekends | Every day | On Mondays | «Every Wednesday».
Lucy is eight. Can she join? | No, she's too young. | Yes, she can. | Yes, it's free. | No, she's too old. | Es de 10 a 12 años.
How much does it cost? | Nothing | 15 euros | 4 euros | 10 euros | Free es gratis.
# Once upon a time, a fox was very hungry. He saw some grapes high on a wall. He jumped again and again, but he couldn't reach them. At last he walked away and said: «Those grapes are sour. I don't want them».
What did the fox want? | The grapes | The wall | A friend | Water | «He saw some grapes».
Why did he walk away? | Because he couldn't reach them | Because he was full | Because it was late | Because they were bad | Reach es alcanzar.
What does the story teach? | Some people say they don't want what they can't have | Grapes are bad for you | Foxes can fly | Walls are dangerous | Es una fábula de Esopo.`);
const CULTURA5 = fichas(`
What is the capital city of Scotland? | Edinburgh | Dublin | London | Cardiff | Dublin es de Irlanda; Cardiff, de Gales.
The United Kingdom is England, Scotland, Wales and ______. | Northern Ireland | France | Australia | Canada | Son cuatro países.
In the UK, people drive on the ______. | left | right | middle | grass | Left es izquierda.
Thanksgiving is an important day in ______. | the USA | Spain | Japan | Egypt | Se celebra en noviembre, con la familia.
In Britain, many people put ______ in their tea. | milk | soup | cheese | salt | Es una costumbre muy británica.
In which of these countries do people speak English? | New Zealand | Brazil | Italy | Portugal | También en Irlanda, Australia, Nigeria…
What animal can you see in Australia? | A kangaroo | A polar bear | A camel with wings | A llama | Kangaroo es canguro.
Bonfire Night in the UK is in November. People watch ______. | fireworks | snowmen | elephants | tomatoes | Fireworks son fuegos artificiales.
In the UK, you pay with ______. | pounds | euros | dollars | pesos | En Estados Unidos, con dólares.
British students often wear a ______ at school. | uniform | swimsuit | crown | helmet | Uniform es uniforme.`);
const SONIDO5 = fichas(`
Which word rhymes with «light»? | kite | nice | neat | knit | La gh no suena: nait, kait.
In «know», which letter is silent? | k | n | o | w and o | Silent es muda. También en knee y knife.
In «write», which letter is silent? | w | r | i | t | También en wrong y wrist.
In «listen», which letter is silent? | t | l | s | n | Se dice «lisen».
Which word has got the same sound as «blue»? | shoe | show | blow | bowl | Se escriben distinto y suenan igual.
«Played» ends with the sound of… | d | t | id | ed-ed | La e no suena: pleid.
«Wanted» has got ______ syllables. | two | one | three | four | Tras t o d, la -ed sí suena: want-ed.
«Watched» ends with the sound of… | t | id | e | ch-ed | Suena «wotcht».
Which word sounds like «their»? | there | three | then | that | Se escriben distinto y suenan igual.
Which word starts with a different sound? | chef | chair | cheese | chicken | Chef suena como sh.
Which word rhymes with «chair»? | bear | hear | beer | near | Chair, bear, there: se escriben distinto y riman.`);
const ADIVINA5 = fichas(`
I have keys but I can't open doors. What am I? | A piano | A house | A car | A window | Key es llave, pero también tecla.
I have hands but I can't clap. What am I? | A clock | A glove | A monkey | A baby | Las agujas del reloj se llaman hands.
The more you take, the more you leave behind. What are they? | Steps | Photos | Sweets | Books | Take a step es dar un paso.
What has got a neck but no head? | A bottle | A giraffe | A snake | A ball | Neck es cuello.
What gets wet when it dries you? | A towel | The sun | A fish | A fan | Towel es toalla.
I'm tall when I'm young and short when I'm old. What am I? | A candle | A tree | A man | A giraffe | Candle es vela.
What has got one eye but can't see? | A needle | A pirate | A potato chip | A cat | El agujero de la aguja se llama eye.
What month has got 28 days? | All of them | February only | January | None | Todos tienen al menos 28.
What goes up but never comes down? | Your age | A ball | A plane | The rain | Age es la edad.`);
// Temas añadidos a 4.º en la v3.40
const PRESENTA4 = fichas(`
Where are you from? — I'm ______ Spain. | from | in the | of | at | From dice de dónde eres.
Anna is from Italy. She's ______. | Italian | Italy | Spanish | an Italy | El país es Italy; la nacionalidad, Italian.
Pierre is from France. He's ______. | French | France | German | English | De France, French.
Nice to meet you. — ______ | Nice to meet you too. | I'm eleven. | Goodbye forever. | It's a pen. | Se contesta lo mismo con too: también.
How do you spell your name? — ______ | L-E-O. | I'm Leo Ruiz's brother. | Yes, I do. | It's nice. | Spell es deletrear.
This is my friend Eva. — ______ | Hi, Eva! | Yes, please. | It's Friday. | She's a book. | This is… sirve para presentar a alguien.
What languages do you speak? — I speak ______. | Spanish and English | Spain and England | football | in the morning | Language es idioma.
When is your birthday? — It's ______. | in June | nine years old | at school | very well | Con los meses se usa in.
What's your phone ______? | number | colour | friend | old | Phone number es número de teléfono.
See you tomorrow! — ______ | See you! | Good, thanks, and you? | I'm from Murcia. | Yes, I am. | Es una despedida.`);
const SEMANA4 = fichas(`
______ Mondays I play tennis. | On | In | At | By | Con los días se usa on.
I get up ______ half past seven. | at | on | in | by | Con las horas se usa at.
I do my homework ______ the afternoon. | in | on | at | by | In the morning, in the afternoon, in the evening.
I brush my teeth every day. I ______ brush my teeth. | always | never | sometimes | don't | Always es siempre.
He doesn't like fish. He ______ eats fish. | never | always | usually | every | Never es nunca.
I go to the cinema once a month. I ______ go to the cinema. | sometimes | always | never | don't | Sometimes es a veces.
How often do you swim? — ______ | Twice a week. | At the pool. | With Tom. | Yes, I swim. | How often pregunta cada cuánto.
What time do you go to bed? — ______ | At nine o'clock. | In my bed. | With my cat. | On the wall. | What time pregunta la hora.
First I have breakfast, ______ I go to school. | then | but | because | or | Then es después.
The day after Tuesday is ______. | Wednesday | Thursday | Monday | Sunday | After es después de.
Saturday and Sunday are the ______. | weekend | week | month | morning | Weekend es fin de semana.`);
const HAY4 = fichas(`
There ______ a park near my house. | is | are | am | be | Es uno solo: there is.
There ______ three shops in my street. | are | is | am | has | Son tres: there are.
Is there a library in your town? — Yes, ______. | there is | it has | there are | they are | Se contesta igual que se pregunta.
Are there any lions in the park? — No, there ______. | aren't | isn't | don't | haven't | Son varios: aren't.
There are ______ apples in the bag. | some | any | a | an | Al afirmar con varios se usa some.
There isn't ______ milk in the fridge. | any | some | a | many | Al negar se usa any.
Are there ______ chairs in the room? | any | some of a | a | much | Al preguntar se suele usar any.
The bank is ______ the school and the park. (entre) | between | under | behind | on | Between es entre dos cosas.
The car is ______ the house. (delante de) | in front of | behind | under | in | In front of es delante de.
The plane is flying ______ the city. (por encima de) | over | under | in | between | Over es por encima.`);
const DEQUIEN4 = fichas(`
______ is this coat? — It's Anna's. | Whose | Who | Where | When | Whose pregunta de quién es.
It's ______ bike. (de Tom) | Tom's | Tom | Toms | of the Tom | Se añade 's al dueño.
This is my ______ car. (de mi padre) | father's | father | fathers | father is | El coche de mi padre: my father's car.
We have a dog. ______ dog is brown. | Our | Us | We | They | Our es nuestro.
Ben and Eva have a house. ______ house is big. | Their | They | Them | His | Their es de ellos.
You have a pencil. Is this ______ pencil? | your | you | my of you | yours is | Your es tu.
The cat is drinking ______ milk. | its | it's | it | is | Its, sin apóstrofo, es de un animal o una cosa.
______ is that boy? — He's my cousin. | Who | Whose | What time | How | Who pregunta quién.
Whose are these shoes? — They're ______. | Sara's | Sara | Saras | she | Los zapatos son de Sara.
I've got a sister. ______ name is Lucy. | Her | His | Its | She | De ella: her.`);
const AHORA4 = fichas(`
Look! The dog ______ in the river. | is swimming | swims | swim | swimming | Look! avisa de que pasa ahora.
We ______ to the beach every summer. | go | are going | goes | going | Every summer es costumbre: presente simple.
She ______ to music now. | is listening | listens | listen | listening | Now pide is + verbo en -ing.
They usually ______ lunch at two. | have | are having | has | having | Usually es normalmente: costumbre.
What ______ you doing? — I'm drawing. | are | do | is | does | Si se contesta con -ing, se pregunta con are.
What ______ you do on Sundays? — I ride my bike. | do | are | does | is | On Sundays es costumbre: do.
Be quiet! The baby ______. | is sleeping | sleeps | sleep | sleeping | Está durmiendo ahora.
Cows ______ grass. | eat | are eat | eats | eating | Es algo que hacen siempre.
He isn't playing. He ______ TV. | is watching | watch | watches | watching | Isn't playing habla de ahora.
Do you like carrots? — Yes, I ______. | do | am | is | like it do | Se contesta con do.`);
// Las decenas y unidades son fijas: cada número lleva su grabación
const CIEN4 = () => { const b = pick([0, 3, 8, 10, 16, 20, 42, 57, 80, 95]), a = rnd(b ? 1 : 2, 9), en = (x, y) => `${enIngles(x)} hundred${y ? ` and ${enIngles(y)}` : ''}`, v = a * 100 + b, w = en(a, b), o = [[a % 9 + 1, b], [a, b + 10 > 99 ? b - 10 : b + 10], [a, b > 1 ? b - 1 : b + 1]], r = { why: `${v} se dice «${w}».`, decir: w, ...EN };
  return Math.random() < .5 ? mc(`¿Qué número es «${w}»?`, String(v), o.map(([x, y]) => String(x * 100 + y)), r.why, r) : mc(`¿Cómo se dice ${v} en inglés?`, w, o.map(([x, y]) => en(x, y)), r.why, { ...r, alFinal: true }); };
const CONVERSA4 = fichas(`
You don't understand your teacher. What do you say? | Sorry, can you repeat that, please? | Go away! | I'm nine. | Good night. | Repeat es repetir.
You don't know the word for «mesa». What do you say? | How do you say «mesa» in English? | Where is the table? | I have a table. | Table is blue. | How do you say…? pregunta cómo se dice.
You want to go to the toilet. What do you ask? | Can I go to the toilet, please? | Where are you from? | Do you like the toilet? | I am the toilet. | Can I…? pide permiso.
Your friend has a problem. What do you say? | Can I help you? | Happy birthday! | It's sunny. | No, thanks. | Ofreces ayuda.
Someone steps on your foot and says «I'm sorry». You say: | That's OK. | You're welcome to my foot. | Yes, please. | Good morning. | Es «no pasa nada».
Your friend says «I'm not very well». You say: | Oh dear! What's wrong? | Great! | Me too, yes please. | See you never. | What's wrong? es «¿qué te pasa?».
You want your turn in a game. You say: | It's my turn! | It's my Tuesday! | I'm my turn! | Turn off! | Turn es turno.
Someone asks a question and you need time. You say: | Let me think… | Let me sleep. | Think you. | I think blue. | Es «déjame pensar».
You want to do something with a friend. You say: | Let's play! | Play me! | I'm play. | Plays! | Let's invita a hacer algo juntos.
Your friend won the race. You say: | Well done! | Bad luck! | I'm sorry. | Go to bed! | Well done! es «¡bien hecho!».
What does «cat» mean? ¿Qué pregunta? | El significado | El precio | La hora | El color | Mean es significar.`);
const SALUD4 = fichas(`
What's the matter? — I've got a ______. My head hurts. | headache | toothache | cold foot | hat | Head es cabeza y ache, dolor.
My tooth hurts. I've got ______. | toothache | a headache | earache | a cough | Tooth es diente.
I ate too many sweets. I've got a ______. | stomach ache | sore arm | headband | new tooth | Stomach es estómago.
I'm very hot and I feel ill. I've got a ______. | temperature | ice cream | fan | summer | Have a temperature es tener fiebre.
You are ill. You go to the ______. | doctor | baker | cinema | farmer | Ill es enfermo.
To be healthy, eat lots of ______. | fruit and vegetables | sweets | crisps | sugar | Healthy es sano.
You are tired. You need to ______. | sleep | run | shout | jump | Tired es cansado.
My ______ hurts. I can't write. | hand | foot | ear | nose | Hurt es doler.
My ______ hurt. I can't walk. | feet | hands | ears | eyes | Foot, uno; feet, dos.
Wash your ______ before you eat. | hands | shoes | hair | teeth with soap | Before es antes de.
Get well soon! ¿Cuándo se dice? | Cuando alguien está enfermo | En un cumpleaños | Al llegar | Al comer | Es «que te mejores».`);
const NORMAS4 = fichas(`
«Keep quiet.» Where can you see this sign? | In a library | In a playground | On a boat | At a party | Quiet es en silencio.
«Do not touch.» What does it mean? | No tocar | No correr | No entrar | No comer | Touch es tocar.
«Keep off the grass.» What can't you do? | Walk on the grass | Read a book | Sit on a bench | Drink water | Grass es césped.
«Exit.» What can you do there? | Go out | Buy food | Sleep | Swim | Exit es salida.
«No food or drink.» What can't you do? | Eat | Listen | Look | Walk | Food es comida.
Our class rule: ______ your hand before you speak. | Put up | Put on | Take off | Eat | Put up your hand es levantar la mano.
______ run in the corridor. | Don't | Not | Doesn't | No | Para prohibir: Don't + verbo.
______ the door, please. It's cold. | Close | Closes | Closing | You closes | Al mandar o pedir, el verbo va solo.
«Pull» on a door means… | tirar | empujar | cerrado | peligro | Push es empujar.
«Closed» on a shop door means… | cerrado | abierto | rebajas | salida | Open es abierto.
Recycle your ______. Put it in the blue bin. | paper | brother | homework book | banana | Bin es cubo o contenedor.`);
const NATUR4 = fichas(`
A very high place with snow on top is a ______. | mountain | beach | river | field | High es alto.
A place with lots of trees is a ______. | forest | desert | lake | street | Tree es árbol.
A very dry place with sand is a ______. | desert | forest | river | garden | Dry es seco y sand, arena.
Land with water all around it is an ______. | island | airport | ocean | egg | All around es por todo alrededor.
You can see fish and boats in the ______. | sea | desert | forest | sky | Boat es barco.
In autumn the ______ fall from the trees. | leaves | flowers | birds | roots | Leaf, una hoja; leaves, varias.
Bees make ______. | honey | milk | bread | silk | Honey es miel.
Plants need water and ______. | sunlight | chocolate | shoes | music | Sunlight es luz del sol.
The season after winter is ______. | spring | summer | autumn | snow | Season es estación.
At night we can see the moon and the ______. | stars | clouds in the sea | sun | rainbow | Star es estrella.
Don't drop ______ in the countryside. | rubbish | water | flowers | songs | Rubbish es basura y countryside, campo.`);
const LIBRE4 = fichas(`
What do you do in your free time? — I ______ | read comics. | am ten. | have brown hair. | am from Lorca. | Free time es tiempo libre.
I'm good ______ drawing. | at | in | on | to | To be good at es ser bueno en algo.
I collect ______. | stamps | swimming | running | tired | Collect es coleccionar.
My hobby is ______ photos. | taking | doing | playing | making a | Hacer fotos es take photos.
Do you want to play chess? — ______ | Yes, I'd love to! | Yes, I chess. | I am a king. | It's black. | I'd love to: me encantaría.
I love ______ with my friends. | skating | skate | skates | to skating | Después de love: verbo en -ing.
We go ______ in the mountains. | hiking | to hike them | hike | hikes | Go hiking es hacer senderismo.
She plays ______ guitar. | the | a | an | in | Con los instrumentos: play the guitar.
I don't like football. I ______ basketball. | prefer | hate | don't want | never | Prefer es preferir.
What's on TV? — ______ | A cartoon. | A table. | Under the TV. | On Monday I'm TV. | Cartoon es dibujos animados.
Let's go to the ______. I want to swim. | swimming pool | library | museum | bakery | Swimming pool es piscina.`);
const CUANTO4 = fichas(`
How ______ eggs do we need? | many | much | old | long | Los huevos se cuentan: many.
How ______ milk do we need? | much | many | tall | often | La leche no se cuenta: much.
A ______ of water, please. | glass | slice | loaf | pair | Glass es vaso.
A ______ of cheese, please. | slice | glass | bottle | cup | Slice es loncha o porción.
A ______ of trousers. | pair | glass | slice | bottle | Trousers va con pair, como unos zapatos.
Pizza is made with flour, tomato and ______. | cheese | shampoo | paper | ice | Flour es harina.
First, wash the apples. Then, ______ the apples. | cut | drink | read | sing | Cut es cortar.
Mix the eggs and the sugar. Mix es… | mezclar | cortar | comer | lavar | Es una receta: recipe.
This lemon is ______. | sour | noisy | round music | cheap talk | Sour es ácido.
Can I have the bill, please? Where are you? | In a restaurant | In a swimming pool | In bed | On a bike | The bill es la cuenta.
I'm vegetarian. I don't eat ______. | meat | carrots | rice | apples | Meat es carne.`);
const CARTA4 = lee(`
# Hi Lucas! My name is Emily and I'm ten. I live in York, in England. I've got a brother and a rabbit called Snowy. I love climbing and I don't like rain, but it rains a lot here! What about you? Write soon. Emily
Where does Emily live? | In England | In Spain | In Snowy | In a tent | «I live in York, in England».
Who is Snowy? | Her rabbit | Her brother | Her town | Lucas | «A rabbit called Snowy».
What doesn't she like? | Rain | Climbing | Rabbits | Writing | «I don't like rain».
# To: Emily. Hi! Thanks for your email. I live in Cartagena, near the sea. It's sunny today and I'm eating an ice cream with my grandad. On Saturdays I play football. Do you play any sports? Bye for now! Lucas
What is Lucas doing now? | Eating an ice cream | Playing football | Swimming in the sea | Writing a book | «I'm eating an ice cream».
When does he play football? | On Saturdays | Every day | On Sundays | Never | «On Saturdays I play football».
What does he want to know about Emily? | If she plays sports | How old she is | If she has a rabbit | Where York is | «Do you play any sports?».
# LOST CAT! Her name is Misty. She is small and grey, with green eyes and a red collar. She is afraid of dogs. Please call Mr Brown: 555 0134. Thank you!
What is this text? | A notice about a lost cat | A story | A recipe | A birthday card | Lost es perdido.
What colour are the cat's eyes? | Green | Grey | Red | Blue | «With green eyes».
What do you do if you see Misty? | Call Mr Brown | Call a dog | Buy a collar | Go to a shop | «Please call Mr Brown».
# SCHOOL TRIP. Friday, 10th May. We are going to the zoo. Bring: a packed lunch, water, a hat and comfortable shoes. Don't bring your phone. The bus leaves at 8.30. Don't be late!
What time does the bus leave? | At half past eight | At eight o'clock | At ten o'clock | At half past ten | 8.30 es half past eight.
What can't they bring? | A phone | A hat | Water | Lunch | «Don't bring your phone».
What is a «packed lunch»? | Comida que llevas de casa | Un restaurante | Una mochila | Un autobús | Lunch es la comida del mediodía.`);
const MIPUEBLO4 = fichas(`
My town is small and ______. I sleep very well. | quiet | noisy | dangerous | expensive | Quiet es tranquilo.
In the city there is a lot of ______. | traffic | grass | sheep | snow in July | Traffic es tráfico.
You can buy bread in a ______. | bakery | bookshop | chemist's | shoe shop | Bakery es panadería.
You can send a letter at the ______. | post office | cinema | sports centre | park | Letter es carta.
You can see a football match in a ______. | stadium | library | bakery | kitchen | Match es partido.
How do I get to the museum? — ______ the second street on the right. | Take | Make | Eat | Do | Take the second street: coge la segunda calle.
Go ______ the bridge. | over | on foot | into the | between | Over the bridge es por encima del puente.
Excuse me, is it far? — No, it's ______. | five minutes on foot | a long, long way | five euros | very tall | Far es lejos.
What's your town like? — It's ______. | old and beautiful | at home | in a hurry | an uncle | What's … like? pregunta cómo es.
We live ______ the third floor. | on | in | at | by | On the third floor es en el tercer piso.
There's a castle on top of the ______. | hill | sea | road | spoon | Hill es colina.`);
const SONIDO4 = fichas(`
Which word rhymes with «four»? | door | our | flower | foot | Se escriben distinto y suenan igual al final.
Which word rhymes with «green»? | bean | train | ten | grin | La «ea» de bean suena larga, como «ee».
Which word rhymes with «snow»? | go | now | cow | new | Now y cow suenan de otra manera.
Which word rhymes with «hair»? | pear | hear | here | ear | Pear es pera y suena como hair.
Which word has a different sound? | give | five | drive | nine | La i de give es corta.
Which word has a silent letter? | write | win | wet | want | La w de write no suena.
Which word sounds the same as «sea»? | see | say | she | saw | Se escriben distinto y suenan igual.
Which word sounds the same as «two»? | too | toe | the | do | Too es también.
Which word starts with a silent h? | hour | house | hand | horse | Por eso se dice an hour.
Which word has the sound of «th» in «think»? | bath | that | father | they | En los otros, la th suena suave, con voz.`);
const CULTURA4 = fichas(`
On Pancake Day, people in the UK eat ______. | pancakes | turrón | paella | grapes | Es un martes de febrero o marzo.
On 5th November there are ______ in the UK. | fireworks | Easter eggs | snowmen in every street | school exams | Es Bonfire Night, la noche de las hogueras.
At Easter, children look for chocolate ______. | eggs | shoes | fish | trees | Easter es Pascua.
Thanksgiving is a big holiday in ______. | the USA | Spain | Italy | Egypt | Las familias cenan juntas, a menudo pavo.
On St Patrick's Day people in Ireland wear ______. | green | black | purple | white | Es el 17 de marzo.
British people often drink tea with ______. | milk | salt | oil | juice | Es una costumbre muy inglesa.
Big red ______ have two floors in London. | buses | bikes | boats | trains | Se llaman double-decker buses.
Many children in the UK wear a ______ at school. | uniform | costume | swimsuit | crown | Uniform es uniforme.
The Statue of Liberty is a present from ______. | France | Spain | Australia | Ireland | Francia se la regaló a Estados Unidos.
Edinburgh is the capital of ______. | Scotland | Wales | Ireland | Canada | Allí se toca la gaita: bagpipes.`);
const ADIVINA4 = fichas(`
I have hands but I can't clap. I tell you the time. What am I? | A clock | A teacher | A monkey | A glove | Las manecillas se llaman hands.
I'm full of keys but I can't open a door. You can play me. What am I? | A piano | A door | A bag | A car | Las teclas también se llaman keys.
I have four legs but I can't walk. You eat on me. What am I? | A table | A dog | A chair | A horse | You eat on me: comes encima de mí.
I'm yellow and long. Monkeys love me. What am I? | A banana | A lemon | A bus | The sun | Long es largo.
I have a neck but no head. I hold water. What am I? | A bottle | A giraffe | A shirt | A river | Neck es cuello.
I get wet when I dry you. What am I? | A towel | An umbrella | A fish | A shower | Dry es secar y wet, mojado.
I'm tall when I'm new and short when I'm old. I give light. What am I? | A candle | A tree | A man | A lamp post | Candle es vela.
You can catch me but you can't throw me. I make you sneeze. What am I? | A cold | A ball | A bus | A frisbee | Catch a cold es resfriarse.`);
// Temas añadidos a 3.º en la v3.38
const ESCUELA3 = fichas(`
We learn about animals and plants in ______. | Science | Maths | Music | P.E. | Science es Ciencias.
We add and subtract numbers in ______. | Maths | Art | English | Music | Add es sumar y subtract, restar.
We run and jump in ______. | P.E. | Art | Maths | Science | P.E. es Educación Física.
We draw and paint in ______. | Art | P.E. | Science | Maths | Draw es dibujar y paint, pintar.
We sing songs in ______. | Music | Maths | Science | P.E. | Sing es cantar.
What's your favourite subject? — My favourite subject is ______. | English | Monday | pizza | blue | Subject es asignatura.
We read books in the ______. | library | gym | kitchen | bathroom | Library es biblioteca. Librería es bookshop.
We play in the ______ at break time. | playground | classroom | library | office | Playground es el patio.
We have lunch in the ______. | canteen | library | corridor | gym | Canteen es comedor.
Do you have Maths today? — Yes, I ______. | do | does | am | have got | Se contesta con el mismo auxiliar: do.`);
const FAMILIA3 = fichas(`
My mother's brother is my ______. | uncle | aunt | cousin | grandfather | Uncle es tío.
My father's sister is my ______. | aunt | uncle | cousin | grandmother | Aunt es tía.
My uncle's daughter is my ______. | cousin | sister | aunt | mother | Cousin es primo o prima.
She has got ______ hair. (rizado) | curly | long | straight | short | Curly es rizado.
He has got ______ hair. (liso) | straight | curly | long | red | Straight es liso.
My grandad is 70. He is ______. | old | young | new | small | Old es mayor. Young es joven.
Eva is 1.20 m and Leo is 1.50 m. Leo is ______. | tall | short | old | thin | Tall es alto y short, bajo.
He can't see well. He wears ______. | glasses | gloves | a belt | boots | Glasses son gafas.
Sara loves her cat. ______ cat is black. | Her | His | My | Your | Her: de ella. His: de él.
Tom has got a sister. ______ sister is five. | His | Her | Its | Their | His: de él.
What does she look like? — She ______ | is tall. | likes pizza. | is at home. | is in May. | Pregunta cómo es por fuera.`);
const CASA3 = fichas(`
I sleep in my ______. | bedroom | kitchen | garage | bathroom | Bed es cama y bedroom, dormitorio.
Dad is cooking in the ______. | kitchen | bathroom | bedroom | garden | Cook es cocinar.
I have a shower in the ______. | bathroom | living room | kitchen | garage | Shower es ducha.
We watch TV in the ______. | living room | bathroom | garage | garden | Living room es salón.
There are flowers in the ______. | garden | fridge | bathroom | wardrobe | Garden es jardín.
The milk is in the ______. | fridge | bed | sofa | lamp | Fridge es nevera.
My clothes are in the ______. | wardrobe | oven | sink | fridge | Wardrobe es armario.
The cat is ______ the table. (debajo de) | under | on | in | behind | Under es debajo de.
The ball is ______ the door. (detrás de) | behind | in front of | on | under | Behind es detrás de.
The lamp is ______ the sofa. (al lado de) | next to | under | in | behind | Next to es al lado de.
There ______ two bedrooms in my house. | are | is | am | has | Son dos: there are.`);
const COMIDA3 = fichas(`
What would you like? — I'd like ______, please. | a sandwich | Monday | a pencil case | sunny | I'd like es «me gustaría» o «quiero».
Would you like some juice? — Yes, ______. | please | sorry | goodbye | hello | Para aceptar: Yes, please.
Would you like more rice? — No, ______. | thank you | please | sorry | hello | Para decir que no: No, thank you.
In the morning I have ______. | breakfast | dinner | lunch | supper | Breakfast es desayuno.
In the evening we have ______. | dinner | breakfast | a break | school | Dinner es cena.
Carrots and tomatoes are ______. | vegetables | drinks | sweets | meat | Vegetables son verduras.
Water and milk are ______. | drinks | fruit | meat | vegetables | Drinks son bebidas.
I'm ______. I want a sandwich. | hungry | thirsty | tired | cold | Hungry: con hambre.
I'm ______. I want some water. | thirsty | hungry | hot dog | sad | Thirsty: con sed.
There ______ some bread on the table. | is | are | am | have | Bread no se cuenta: is.
Apples are good for you. They are ______. | healthy | noisy | dangerous | wooden | Healthy es sano.`);
const CAN3 = fichas(`
A fish can ______. | swim | fly | read | talk | Swim es nadar.
A bird can ______. | fly | drive | write | cook | Fly es volar.
A baby can't ______. | drive a car | cry | sleep | drink milk | Can't es no puede.
Can you ride a bike? — Yes, I ______. | can | am | do | have | Se contesta con can.
Can penguins fly? — No, they ______. | can't | aren't | don't like | haven't | Los pingüinos nadan, pero no vuelan.
She can ______ the guitar. | play | ride | read | swim | Tocar un instrumento es play.
I can ______ a horse. | ride | play | drive | fly | Montar a caballo es ride.
We play ______ with a ball and our feet. | football | tennis | chess | cards | Foot es pie.
You need a racket to play ______. | tennis | football | basketball | chess | Racket es raqueta.
In my free time I like ______. | reading | read to | books read | am reading | Después de like: verbo en -ing.`);
const OFICIO3 = fichas(`
A ______ works in a hospital. | nurse | farmer | pilot | baker | Nurse es enfermera o enfermero.
A ______ flies planes. | pilot | cook | vet | singer | Pilot es piloto.
A ______ helps sick animals. | vet | dentist | driver | builder | Vet es veterinaria o veterinario.
A ______ puts out fires. | firefighter | teacher | baker | waiter | Fire es fuego.
A ______ makes bread. | baker | farmer | nurse | painter | Bread es pan.
A ______ grows vegetables. | farmer | pilot | dentist | actor | Grow es cultivar.
A ______ builds houses. | builder | singer | cook | teacher | Build es construir.
What does she do? — She's a ______. | doctor | tall | kitchen | Tuesday | What does she do? pregunta en qué trabaja.
A teacher works in a ______. | school | farm | ship | bakery | School es colegio.
What do you want to be? — I want to be ______. | an artist | in London | nine | hungry | Quiero ser…
He ______ a bus. | drives | flies | rides | sails | Conducir un autobús es drive.`);
const CIUDAD3 = fichas(`
You buy medicine at the ______. | chemist's | bakery | library | cinema | Medicine son medicinas.
You see films at the ______. | cinema | museum | bank | chemist's | Film es película.
You see old things at the ______. | museum | supermarket | bus stop | bank | Old things son cosas antiguas.
You wait for the bus at the ______. | bus stop | airport | park | bakery | Bus stop es parada de autobús.
You take a plane at the ______. | airport | station | cinema | school | Plane es avión.
Where is the bank? — Go ______. (todo recto) | straight on | left | right | back | Straight on es todo recto.
______ left at the park. | Turn | Go to | Play | Open | Turn es girar.
Excuse me, ______ is the station? | where | who | when | what | Where pregunta dónde.
The park is ______ the school. (enfrente de) | opposite | under | in | between | Opposite es enfrente de.
You buy fruit at the ______. | market | cinema | hospital | library | Market es mercado.
Cross the ______ at the green light. | street | river | table | bed | Street es calle.`);
const TIENDA3 = fichas(`
Can I help you? — Yes, I'd like ______. | a T-shirt | at home | on Monday | tall | Can I help you? es «¿le puedo ayudar?».
______ is it? — It's five pounds. | How much | How many | How old | How tall | How much pregunta el precio.
How much are the shoes? — ______ twenty pounds. | They're | It's | He's | I'm | Shoes son varios: they're.
In the UK people pay with ______. | pounds | euros only | dollars | leaves | La libra es la moneda del Reino Unido.
It's cold. I'm wearing a ______. | scarf | swimsuit | T-shirt | cap for the sun | Scarf es bufanda.
It's sunny. I'm wearing ______. | sunglasses | gloves | a scarf | a coat | Sunglasses son gafas de sol.
I wear ______ on my feet. | socks | gloves | a hat | a shirt | Socks son calcetines.
I wear ______ on my hands. | gloves | socks | trousers | boots | Gloves son guantes.
These trousers are too ______. I need a big size. | small | big | long ago | cheap | Too small: demasiado pequeños.
What are you wearing? — I'm wearing ______. | a blue skirt | in the park | very well | at seven | Wear es llevar puesto.
Here's your change. — ______ | Thank you. | Good night. | I'm nine. | It's a cat. | Change es el cambio.`);
const VIAJE3 = fichas(`
I go to school ______ bus. | by | in the | with | at | Con los transportes: by bus, by car, by train.
I go to school ______ foot. | on | by | in | with | Andando se dice on foot.
A ______ has got two wheels and no engine. | bike | car | train | plane | Wheels son ruedas y engine, motor.
A ______ travels on water. | ship | train | bus | bike | Ship es barco.
A ______ travels on rails. | train | plane | ship | taxi | Rails son raíles.
A plane is ______ than a car. | faster | slower | smaller | shorter | Faster: más rápido.
How do you go to school? — ______ | By car. | At nine. | With my book. | It's Monday. | How pregunta cómo.
We are going to the beach. We need ______. | a towel | a snowman | boots for snow | a desk | Towel es toalla.
In the mountains we can see ______. | snow | the sea floor | sharks | a classroom | Snow es nieve.
Frogs live near the ______. | river | desert | road | roof | River es río.
A lion lives in ______. | Africa | the sea | my kitchen | the sky | África también se escribe con mayúscula.`);
const ANIMAL3 = fichas(`
It's grey and big. It's got a long nose. It's ______. | an elephant | a mouse | a parrot | a snake | Grey es gris.
It's got eight legs. It's ______. | a spider | a cat | a bird | a fish | Eight es ocho.
It's long and it hasn't got legs. It's ______. | a snake | a horse | a duck | a frog | Hasn't got es no tiene.
It's green and it can jump. It's ______. | a frog | a cow | a shark | a bear | Jump es saltar.
A giraffe has got a long ______. | neck | tail feather | wing | shell | Neck es cuello.
A bird has got two ______. | wings | tails | noses | horns | Wings son alas.
A tortoise has got a hard ______. | shell | wing | feather | fin | Shell es caparazón.
Cows eat ______. | grass | meat | fish | bread | Grass es hierba.
Lions eat ______. | meat | grass | leaves | flowers | Meat es carne.
A rabbit is ______ than a horse. | smaller | bigger | taller | longer | Smaller: más pequeño.
Bats sleep in the ______ and fly at night. | day | night | evening school | winter sea | Day es día.`);
const FECHA3 = fichas(`
The first month of the year is ______. | January | March | June | December | Month es mes.
The second month is ______. | February | January | April | May | Second es segundo.
The third letter of the alphabet is ______. | C | B | D | A | Third es tercero.
The day after the fourth is the ______. | fifth | third | sixth | first | Fifth es quinto.
Christmas is in ______. | December | August | May | March | Christmas es Navidad.
In Spain, summer is hot. It's in ______. | July | January | February | November | Summer es verano.
Leaves fall from the trees in ______. | autumn | spring | summer | July | Autumn es otoño.
1st is ______. | first | one | once | third | 1st es first.
2nd is ______. | second | two | twice | first | 2nd es second.
My birthday is ______ 5th May. | on | in | at | by | Con un día concreto: on.`);
const SONIDO3 = fichas(`
Which word rhymes with «cake»? | lake | cat | milk | clock | Cake y lake acaban igual.
Which word rhymes with «tree»? | sea | tea bag | train | red | Suenan igual al final, aunque se escriben distinto.
Which word rhymes with «moon»? | spoon | man | mouse | book | Moon es luna y spoon, cuchara.
Which word rhymes with «night»? | light | nine | neck | nut | La «gh» no suena.
Which word rhymes with «bear»? | chair | ear | beer mat | bed | Se escriben distinto y suenan igual al final.
Which word starts with the sound of «ship»? | shoe | chip | sun | jam | Sh suena como al pedir silencio.
Which word starts with the sound of «cheese»? | chair | sheep | key | juice | Ch suena como en «chocolate».
Which word starts with a silent letter? | knife | kite | king | kitchen | La k de knife no suena.
Which word starts with the sound of «three»? | thumb | tree | two | tea | Pon la lengua entre los dientes.`);
const CULTURA3 = fichas(`
Big Ben is in ______. | London | Paris | New York | Dublin | Big Ben es la campana de una torre muy famosa.
What colour are London's famous buses? | Red | Green | Yellow | Blue | Muchos tienen dos pisos.
In the UK, cars drive on the ______. | left | right | pavement | grass | Al revés que en España.
People speak English in ______. | Australia | Italy | Portugal | Greece | También en Irlanda, Canadá o Nueva Zelanda.
The Statue of Liberty is in ______. | New York | London | Sydney | Madrid | Está en Estados Unidos.
Kangaroos live in ______. | Australia | Scotland | Canada | Ireland | Viven en Australia y cerca de allí.
Saint Patrick's Day is a big party in ______. | Ireland | Spain | Australia only | Italy | Es el 17 de marzo y la gente se viste de verde.
Pancake Day is before Easter. People eat ______. | pancakes | turkey | paella | soup | Pancakes son tortitas.
Bonfire Night in the UK is in ______. | November | June | April | August | Es el 5 de noviembre, con hogueras y fuegos artificiales.`);
// Temas añadidos a 1.º en la v3.36
const COLORES1 = fichas(`
What colour is a banana? It's ______. | yellow | blue | pink | black | Los plátanos son amarillos.
What colour is grass? It's ______. | green | red | white | pink | Grass es hierba.
What colour is snow? It's ______. | white | green | red | brown | Snow es nieve.
What colour is a tomato? It's ______. | red | blue | black | white | Los tomates maduros son rojos.
What colour is the sky on a sunny day? It's ______. | blue | green | pink | brown | Sky es cielo.
It's round. It's a ______. | circle | square | triangle | dog | Round es redondo.
It's got three sides. It's a ______. | triangle | circle | square | ball | Three es tres: tres lados.
A window is often a ______. | square | circle | triangle | cat | Square es cuadrado.`);
const CUERPO1 = fichas(`
I see with my ______. | eyes | ears | hands | feet | Eyes son los ojos.
I hear with my ______. | ears | eyes | nose | legs | Ears son las orejas.
I smell with my ______. | nose | mouth | hands | feet | Nose es la nariz.
I eat with my ______. | mouth | ears | nose | feet | Mouth es la boca.
I walk with my ______. | feet | hands | eyes | ears | Feet son los pies.
I've got two ______. | hands | nose | mouth | head | Tenemos dos manos: hands.
I've got one ______. | nose | eyes | ears | hands | Solo tenemos una nariz.
Touch your ______! (la cabeza) | head | foot | hand | mouth | Head es cabeza.
I've got ten ______. | fingers | eyes | ears | mouths | Fingers son los dedos de las manos.`);
const FAMILIA1 = fichas(`
This is my ______. (mi madre) | mother | father | brother | dog | Mother es madre. También se dice mum.
This is my ______. (mi padre) | father | mother | sister | cat | Father es padre. También se dice dad.
This is my ______. (mi hermana) | sister | brother | father | bird | Sister es hermana.
This is my ______. (mi hermano) | brother | sister | mother | fish | Brother es hermano.
This is my ______. (mi abuela) | grandmother | brother | father | teacher | Grandmother es abuela. También se dice grandma.
She is my mother. She is a ______. | woman | man | boy | dog | Woman es mujer.
He is my brother. He is a ______. | boy | girl | mother | cat | Boy es chico.
— Who is this? — ______ | It's my mum. | It's blue. | I'm six. | It's a pen. | Who pregunta quién es.`);
const PERMISO1 = frases(`
Can I play, please? | ¿Puedo jugar, por favor?
Can I have a pencil? | ¿Me das un lápiz?
Yes, of course. | Sí, claro.
I'm sorry. | Lo siento.
Can you help me? | ¿Me ayudas?
Here you are. | Aquí tienes.
Listen! | ¡Escucha!
Look at me! | ¡Mírame!
Let's play! | ¡Vamos a jugar!
See you tomorrow. | Hasta mañana.
It's my turn. | Me toca a mí.`);
const CUANTOS1 = fichas(`
How many legs has a dog got? | Four | Two | Six | One | Four es cuatro.
How many legs has a bird got? | Two | Four | Three | Ten | Two es dos.
How many eyes have you got? | Two | One | Four | Five | Eyes son ojos.
How many days are there in a week? | Seven | Five | Ten | Two | Days son días y week, semana.
How many wheels has a bike got? | Two | Four | Three | Six | Wheels son ruedas y bike, bici.
How many wheels has a car got? | Four | Two | One | Ten | Car es coche.
One cat, two ______. | cats | cat | cates | dog | Si hay varios, se añade -s.
One and one is ______. | two | three | one | four | Uno y uno son dos.
Two and three is ______. | five | four | six | two | Dos y tres son cinco.
Ten, nine, eight, ______! | seven | six | ten | one | Vamos hacia atrás.`);
const DIAS1 = fichas(`
Monday, ______, Wednesday. | Tuesday | Sunday | Friday | Saturday | Lunes, martes, miércoles.
Friday, ______, Sunday. | Saturday | Monday | Tuesday | Thursday | Viernes, sábado, domingo.
After Sunday comes ______. | Monday | Friday | Tuesday | Saturday | Después del domingo va el lunes.
Look! The sun is in the sky. It's ______. | sunny | rainy | night | cold | Sunny viene de sun, sol.
Take your umbrella! It's ______. | rainy | sunny | hot | blue | Umbrella es paraguas.
Brrr! It's ______. | cold | hot | sunny | green | Cold es frío.
I'm at the beach. It's ______! | hot | cold | snowy | night | Beach es playa.
I sleep at ______. | night | school | sun | morning | Dormimos por la noche: at night.`);
const FIESTASI1 = fichas(`
It's your birthday! What do people say? | Happy birthday! | Good night! | Goodbye! | Sorry! | Es «feliz cumpleaños».
It's 25th December. What do you say? | Merry Christmas! | Happy birthday! | Good night! | Please! | Christmas es Navidad.
On Halloween you see a ______. | pumpkin | beach | bike | fish | Pumpkin es calabaza.
At a birthday party there is a ______. | cake | bed | school | bus | Cake es tarta.
Father Christmas brings ______. | presents | rain | homework | shoes | Presents son regalos.
What colour is Father Christmas's coat? | Red | Blue | Green | Black | Va de rojo.
Easter in the UK: children look for ______. | eggs | cars | hats | books | En Pascua buscan huevos de chocolate.`);
// Temas añadidos a 2.º en la v3.35
const CLASE2 = frases(`
Give me the ball. | Dame la pelota.
Look at the board. | Mira la pizarra.
Close the door. | Cierra la puerta.
Put your hand up. | Levanta la mano.
Write your name. | Escribe tu nombre.
Colour the star. | Colorea la estrella.
Come here, please. | Ven aquí, por favor.
Line up. | Poneos en fila.
Be quiet, please. | Silencio, por favor.
Can I go to the toilet? | ¿Puedo ir al baño?
I'm sorry. | Lo siento.
I don't understand. | No lo entiendo.
Can you repeat, please? | ¿Puedes repetir, por favor?`);
const GUSTOS2 = fichas(`
— Do you like apples? — Yes, I ______. | do | am | can | like | Se contesta con la misma palabra: do.
— Do you like fish? — No, I ______. | don't | not | isn't | am not | Para decir que no: I don't.
______ you like milk? | Do | Are | Is | Have | La pregunta empieza por Do.
I ______ pizza. It's my favourite food! | like | don't like | am | can | Si es tu comida favorita, te gusta: like.
I ______ carrots. Yuck! | don't like | like | am | can | «Yuck!» quiere decir «¡qué asco!».
— What's your favourite colour? — ______ | It's blue. | It's a dog. | I'm seven. | Yes, I do. | Pregunta por un color.
— What's your favourite food? — ______ | It's pizza. | It's green. | I'm fine. | It's Monday. | Pregunta por una comida.
Can I have some ______, please? I'm thirsty. | water | bread | cheese | a book | Thirsty quiere decir que tienes sed.
I'm hungry. Can I have a ______? | sandwich | pencil | chair | car | Hungry quiere decir que tienes hambre.
Which one is a fruit? | banana | bread | milk | cheese | Banana es una fruta.
Which one is a drink? | juice | cake | egg | rice | Juice es zumo: se bebe.`);
const TIEMPOI = fichas(`
— What's the weather like? — It's ______. (sol) | sunny | rainy | cold | snowy | Sun es sol y sunny, soleado.
— What's the weather like? — It's ______. (lluvia) | rainy | sunny | hot | windy | Rain es lluvia y rainy, lluvioso.
It's ______. Take your umbrella. | raining | sunny | hot | Monday | Umbrella es paraguas.
It's very cold. Put on your ______. | coat | T-shirt | sunglasses | swimsuit | Coat es abrigo.
It's very hot. Let's go to the ______! | beach | bed | snow | classroom | Beach es playa.
In winter it is ______. | cold | hot | green | funny | Winter es invierno.
In summer it is ______. | hot | cold | snowy | sad | Summer es verano.
I sleep at ______. | night | morning | noon | lunch | At night quiere decir «por la noche».
Good ______! It's 8 o'clock and I'm going to school. | morning | night | evening | bye | Por la mañana: good morning.
There is white snow. I can make a ______. | snowman | sandcastle | cake | boat | Snowman es muñeco de nieve.
It's dark and the moon is in the sky. It's ______. | night | day | morning | summer | La luna se ve sobre todo de noche.`);
const DESCRIBE2 = fichas(`
It's a ______. (una pelota roja) | red ball | ball red | red balls | ball | En inglés el color va delante.
It's a ______. (un perro grande) | big dog | dog big | small dog | dogs big | En inglés, cómo es va delante: big dog.
I've got ______. (ojos azules) | blue eyes | eyes blue | blues eyes | a blue eye | Blue va delante y no lleva -s.
An elephant is ______. | big | small | a bird | blue | Los elefantes son grandes.
A mouse is ______. | small | big | tall | a fish | Los ratones son pequeños.
She's got ______. (pelo largo) | long hair | hair long | short hair | long hairs | Long es largo y va delante.
One dog, two ______. | dogs | dog | doges | dogies | Para varios se añade -s.
It's got four legs and it says «miaow». It's a ______. | cat | dog | bird | fish | Miaow es miau.
It's yellow and it says «quack». It's a ______. | duck | cow | horse | cat | Los patos dicen quack.
It's got two wings and it can fly. It's a ______. | bird | rabbit | horse | pig | Wings son alas.
It's long and it's got no legs. It's a ______. | snake | cat | horse | chicken | Snake es serpiente.`);
const RUTINA2 = frases(`
I get up. | Me levanto.
I have breakfast. | Desayuno.
I brush my teeth. | Me cepillo los dientes.
I wash my hands. | Me lavo las manos.
I go to school. | Voy al colegio.
I have lunch. | Como al mediodía.
I play with my friends. | Juego con mis amigos.
I do my homework. | Hago los deberes.
I have dinner. | Ceno.
I read a story. | Leo un cuento.
I go to bed. | Me voy a la cama.`);
const SONIDOS2 = banco(`
Which word rhymes with «cat»? | hat | dog | cup | sun | Cat y hat acaban igual.
Which word rhymes with «dog»? | frog | cat | pig | duck | Dog y frog acaban igual.
Which word rhymes with «sun»? | run | sea | moon | sit | Sun y run acaban igual.
Which word rhymes with «red»? | bed | blue | book | ball | Red y bed acaban igual.
Which word rhymes with «car»? | star | cat | bus | train | Car y star acaban igual.
Which word rhymes with «ten»? | pen | two | tin | nine | Ten y pen acaban igual.
Which word rhymes with «big»? | pig | bag | dog | small | Big y pig acaban igual.
Which word starts like «sun»? | sea | shoe | cat | zoo | Sun y sea empiezan con el mismo sonido.
Which word starts like «fish»? | four | three | wish | dish | Fish y four empiezan con f.
Which word starts like «ship»? | shoe | sun | car | chair | Ship y shoe empiezan con sh, como cuando pides silencio.
Which word starts like «chair»? | cheese | shoe | car | key | Chair y cheese empiezan con ch.`);
const sonidos2 = () => ({ ...SONIDOS2(), ...EN, oir: false });
const NOTAS2 = fichas(`
What do you write on a birthday card? | Happy birthday! | Good night! | Sit down! | I'm fine. | Es ¡feliz cumpleaños!
What do people say on 25th December? | Merry Christmas! | Happy birthday! | Good morning! | Happy Halloween! | Es ¡feliz Navidad!
What do children say on 31st October at the door? | Trick or treat! | Merry Christmas! | Good night! | Thank you! | Es «truco o trato», en Halloween.
What do people say on 1st January? | Happy New Year! | Happy birthday! | Goodbye! | Happy Halloween! | Es ¡feliz año nuevo!
How do you start a letter to Tom? | Dear Tom, | Bye, Tom | Love, Tom | I'm Tom | Dear quiere decir «querido».
How do you finish a letter to your grandma? | Love, Ana | Dear Ana | Hello, Ana | What's Ana? | Love, al final, es «con cariño».
«Milk, bread, eggs, apples.» What is it? | A shopping list | A birthday card | A story | A song | Shopping list es lista de la compra.
«Party! Saturday, 5 o'clock. Please come!» What is it? | An invitation | A shopping list | A story | A menu | Te invitan a una fiesta: party.
Where do many people speak English? | In the United Kingdom | In Portugal | In Italy | In France | También en Irlanda, Estados Unidos o Australia.
«No running!» What can't you do? | Run | Walk | Sit | Listen | No running quiere decir «prohibido correr».`);
const MESES2 = fichas(`
Monday, Tuesday, ______. | Wednesday | Sunday | Friday | January | Lunes, martes, miércoles.
Thursday, Friday, ______. | Saturday | Monday | Tuesday | March | Jueves, viernes, sábado.
January, February, ______. | March | May | Sunday | July | Enero, febrero, marzo.
April, May, ______. | June | August | Monday | January | Abril, mayo, junio.
October, November, ______. | December | September | Friday | March | Octubre, noviembre, diciembre.
Christmas is in ______. | December | August | June | April | Navidad es en diciembre.
There is no school on Saturday and ______. | Sunday | Monday | Tuesday | May | El fin de semana son el sábado y el domingo.
A ball is a ______. | sphere | square | cube | triangle | Sphere es esfera.
It's got three sides. It's a ______. | triangle | circle | square | star | Sides son lados: el triángulo tiene tres.
It's got four sides, all the same. It's a ______. | square | circle | triangle | star | Es el cuadrado.
A clock is often a ______. | circle | triangle | star | month | Circle es círculo.`);
const INGLES_BASE = [
  { nombre: 'Saludos, colores, mi cuerpo y números', temas: [['frases útiles', F1, 'frases1', MIN], ['saludos y preguntas', D1, 'saludos', MIN], ['números', numeros(1, 10), 'numeros', MIN], ['colores y formas', COLORES1, 'colores1', MIN], ['mi cuerpo', CUERPO1, 'cuerpo1', MIN], ['mi familia', FAMILIA1, 'familia1', MIN]] },
  { nombre: 'Pedir, contar y lo que me gusta', temas: [['frases útiles', F1, 'frases1', MIN], ['saludos y preguntas', D1, 'saludos', MIN], ['números', numeros(1, 12), 'numeros', MIN], ['pedir y ayudar', PERMISO1, 'permiso1', MIN], ['how many…?', CUANTOS1, 'cuantos1', MIN], ['los días y el tiempo', DIAS1, 'dias1', MIN], ['a, an, me gusta', G1, 'aAn', MIN], ['las fiestas', FIESTASI1, 'fiestasI1', DES], ['números hasta 20', numeros(11, 20), 'numeros20', EXT]] },
  { nombre: 'En clase, gustos, am, is, are', temas: [['frases útiles', F2, 'frases2', MIN], ['números', numeros(1, 20), 'numeros', MIN], ['en clase, en inglés', CLASE2, 'clase2', MIN], ['am, is, are', toBe, 'toBe', MIN], ['can, there is, in/on', G2, 'puedoHay', MIN], ['do you like…?', GUSTOS2, 'gustos2', MIN], ['mi día', RUTINA2, 'rutina2', MIN], ['rimas y sonidos', sonidos2, 'sonidos2', DES]] },
  { nombre: 'Tengo, cómo es y el tiempo que hace', temas: [['have got', haveGot, 'haveGot', MIN], ['can, there is, in/on', G2, 'puedoHay', MIN], ['frases útiles', F2, 'frases2', MIN], ['big dog, blue eyes', DESCRIBE2, 'describe2', MIN], ['sol, lluvia, día y noche', TIEMPOI, 'tiempo2', MIN], ['lectura', L2, 'lectura1', MIN], ['días, meses y formas', MESES2, 'meses2', MIN], ['fiestas y notas', NOTAS2, 'notas2', MIN], ['números hasta 50', numeros(20, 50), 'numeros50', EXT]] },
  { nombre: 'Lo que hago cada día, mi casa y mi familia', temas: [['rutinas (-s)', presente, 'rutinas', MIN], ['do, does, preguntas', G3, 'preguntas3', MIN], ['frases útiles', F3, 'frases3', MIN], ['números', numeros(20, 100), 'numeros100', MIN], ['plurales', plural, 'plurales', MIN], ['las asignaturas y el cole', ESCUELA3, 'escuelaI3', MIN], ['mi familia y cómo es', FAMILIA3, 'familiaI3', MIN], ['mi casa', CASA3, 'casaI3', MIN], ['pedir de comer', COMIDA3, 'comidaI3', MIN], ['can, can\'t y deportes', CAN3, 'canI3', MIN], ['rimas y sonidos', SONIDO3, 'sonidosI3', DES]] },
  { nombre: 'Lo que hago ahora, la hora y la ciudad', temas: [['lo que pasa ahora (-ing)', continuo, 'ahora', MIN], ['la hora', hora, 'horas', MIN], ['do, does, preguntas', G3, 'preguntas3', MIN], ['frases útiles', F3, 'frases3', MIN], ['lectura', L3, 'lectura2', MIN], ['los trabajos', OFICIO3, 'oficiosI3', MIN], ['la ciudad y el camino', CIUDAD3, 'ciudadI3', MIN], ['comprar y vestirse', TIENDA3, 'tiendaI3', MIN], ['viajar', VIAJE3, 'viajeI3', MIN], ['animales: cómo son', ANIMAL3, 'animalesI3', MIN], ['fechas y puestos', FECHA3, 'fechasI3', DES], ['países donde se habla inglés', CULTURA3, 'culturaI3', EXT]] },
  { nombre: 'Mi semana, mi casa y lo que hago ahora', temas: [['frases útiles', F4, 'frases4', MIN], ['plurales', plural, 'plurales', MIN], ['presentarse y de dónde eres', PRESENTA4, 'presentar4', MIN], ['mi semana', SEMANA4, 'semana4', MIN], ['qué hay en cada sitio', HAY4, 'hay4', MIN], ['de quién es', DEQUIEN4, 'dequien4', MIN], ['ahora o siempre', AHORA4, 'ahoraSiempre4', MIN], ['números hasta 999', CIEN4, 'numeros1000', MIN], ['conversar y pedir ayuda', CONVERSA4, 'conversar4', MIN], ['comparar (-er, more)', comparativo, 'comparar', DES], ['must, was, -ed', G4, 'reglasPasado', DES]] },
  { nombre: 'Salud, lugares, cartas y tiempo libre', temas: [['frases útiles', F4, 'frases4', MIN], ['la salud', SALUD4, 'salud4', MIN], ['normas y carteles', NORMAS4, 'normas4', MIN], ['la naturaleza', NATUR4, 'natur4', MIN], ['el tiempo libre', LIBRE4, 'libre4', MIN], ['cantidades y comida', CUANTO4, 'cuanto4', MIN], ['correos y avisos', CARTA4, 'cartas4', MIN], ['mi pueblo y mi ciudad', MIPUEBLO4, 'lugares4', MIN], ['fiestas y costumbres', CULTURA4, 'culturaI4', DES], ['los sonidos del inglés', SONIDO4, 'sonidosI4', DES], ['must, was, -ed', G4, 'reglasPasado', DES], ['lectura', L4, 'lectura3', DES], ['adivinanzas', ADIVINA4, 'adivina4', EXT], ['el más… (-est, most)', superlativo, 'elMas', EXT]] },
  { nombre: 'Ayer, personas, trabajos y caminos', temas: [['pasados irregulares', irregular, 'irregulares', MIN], ['pasado, planes y conectores', G5, 'pasadoPlanes', MIN], ['frases útiles', F5, 'frases5', MIN], ['lectura', L4, 'lectura3', MIN], ['era y estaba (was, were)', ERA5, 'eraI5', MIN], ['lo que hice ayer (-ed, did)', AYER5, 'ayerI5', MIN], ['fechas y años', FECHAS5, 'fechasI5', MIN], ['números grandes', MIL5, 'milI5', MIN], ['los trabajos', TRABAJO5, 'trabajosI5', MIN], ['cómo es una persona', DESCRIBE5, 'describirI5', MIN], ['indicar un camino', LLEGAR5, 'direccionesI5', MIN], ['hacer preguntas', PREGUNTA5, 'preguntasI5', MIN]] },
  { nombre: 'Planes, viajes, opiniones y mensajes', temas: [['pasado, planes y conectores', G5, 'pasadoPlanes', MIN], ['pasados irregulares', irregular, 'irregulares', MIN], ['frases útiles', F5, 'frases5', MIN], ['lectura', L5, 'lectura4', MIN], ['pedir en tiendas y restaurantes', PIDE5, 'pedirI5', MIN], ['tener que, poder y no deber', TENGO5, 'tengoqueI5', MIN], ['mío, tuyo, a él, a ella', MIO5, 'mioI5', MIN], ['viajar', VIAJA5, 'viajesI5', MIN], ['cuidar la Tierra', PLANETA5, 'planetaI5', MIN], ['ordenador y móvil', TECNO5, 'tecnoI5', MIN], ['opinar y sentir', OPINA5, 'opinarI5', MIN], ['cartas, recetas y cuentos', CORREO5, 'mensajesI5', MIN], ['comparar (-er, more)', comparativo, 'comparar', MIN], ['el más… (-est, most)', superlativo, 'elMas', DES], ['países y costumbres', CULTURA5, 'culturaI5', DES], ['los sonidos del inglés', SONIDO5, 'sonidosI5', DES], ['adivinanzas', ADIVINA5, 'adivinaI5', EXT]] },
  { nombre: 'Planes, historia, salud y conversación', temas: [['will, should y conectores', G6, 'futuro', MIN], ['frases útiles', F6, 'frases6', MIN], ['pasados irregulares', irregular, 'irregulares', MIN], ['lectura', L5, 'lectura4', MIN], ['planes y promesas (going to, will)', PLAN6, 'planesI6', MIN], ['lo que estaba pasando (was -ing)', MIENTRAS6, 'mientrasI6', MIN], ['historia en inglés', HISTORIA6, 'historiaI6', MIN], ['mucho, poco y bastante', CANTIDAD6, 'cantidadI6', MIN], ['cómo y cada cuánto', COMO6, 'comoI6', MIN], ['la salud', SALUD6, 'saludI6', MIN], ['sentimientos (-ed, -ing)', SENTIR6, 'sentirI6', MIN], ['conversar sin perderse', HABLAR6, 'hablarI6', MIN], ['primero, después, aunque', ORDEN6, 'ordenI6', MIN], ['los sonidos del inglés', SONIDO6, 'sonidosI6', DES], ['verbos de dos palabras', VERBOS6, 'phrasalI6', DES]] },
  { nombre: 'Consejos, comparar, cartas y opiniones', temas: [['will, should y conectores', G6, 'futuro', MIN], ['frases útiles', F6, 'frases6', MIN], ['lectura', L6, 'lectura4', MIN], ['comparar (-er, more)', comparativo, 'comparar', MIN], ['consejos y propuestas', CONSEJO6, 'consejosI6', MIN], ['tan como y el más', IGUAL6, 'igualI6', MIN], ['ciencia y planeta', CIENCIA6, 'cienciaI6', MIN], ['cartas y correos', CORREO6, 'correoI6', MIN], ['describir lugares', LUGAR6, 'lugaresI6', MIN], ['who, which, where', QUIEN6, 'quienI6', MIN], ['internet con cabeza', TECNO6, 'tecnoI6', MIN], ['opinar y debatir', OPINA6, 'opinarI6', MIN], ['países y costumbres', CULTURA6, 'culturaI6', DES], ['lo que he hecho (have been)', PERFECTO6, 'perfectoI6', DES], ['si pasa esto… (if)', SI6, 'siI6', DES], ['dichos y adivinanzas', MODISMO6, 'modismosI6', EXT]] },
];
// Las preguntas de más (v4.19). Con dos temas de frases («How do you…?» y su traducción) cada una vale por tres
const YA = { permiso1: 33, clase2: 39, rutina2: 33, irregulares: 24 };
export const INGLES = INGLES_BASE.map(n => ({ ...n, temas: n.temas.map(([t, f, id, ...x]) => [t, conEscucha(conMas(f, id, { fichasDe: conVozIngles, leeDe: lee, cuantas: YA[id] || 12 }), id), id, ...x]) }));
