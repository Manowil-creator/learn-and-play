/* =====================================================================
   Friends Stars · catálogo de personajes por rareza y cápsulas de premio seguro
   Este archivo solo tiene DATOS y la lógica pura de las cápsulas:
   el juego (index.html) lo lee como window.FS_CHARS.
   ===================================================================== */
window.FS_CHARS=(function(){
  'use strict';
  // p = de cada 100 rivales automáticos, cuántos son de esa rareza (los personajes del niño no salen al azar)
  // bonus = bonificación del personaje · dup = monedas si te sale repetido · precio = monedas que cuesta conseguirlo
  const RARITY={
    comun: {n:'Común',      p:58, bonus:0,  col:'#8f9bc2',dup:40, precio:150},
    super: {n:'Súper',      p:25, bonus:.15,col:'#2f9bff',dup:80, precio:150},
    mega:  {n:'Mega',       p:12, bonus:.30,col:'#b04dff',dup:150,precio:150},
    legend:{n:'Legendario', p:3,  bonus:.50,col:'#ffb800',dup:400,precio:150},
    ultra:  {n:'Ultra legendario',p:1.4,bonus:.60,col:'#ff3d6e',dup:300,precio:300},
    megaleg:{n:'Mega legendario', p:.6, bonus:.75,col:'#19d3c5',dup:500,precio:500},
  };
  const ORDER=['comun','super','mega','legend','ultra','megaleg'];
  const TOP=['legend','ultra','megaleg'],esTop=r=>TOP.includes(r); // los que llevan aura y pasiva
  // tipos de bonificación: monedas (al acabar la partida), trofeos (al acabar) o velocidad (al correr)
  const BONUSN={monedas:'monedas',trofeos:'trofeos',velocidad:'velocidad'};
  // habilidades pasivas: solo de legendario para arriba · da = qué efectos tiene (coraza, estrella, fenix); los mega legendarios juntan dos
  const PASSIVES={
    coraza:{n:'Coraza de roca',d:'Empieza cada vida con un escudo de 40.',da:['coraza']},
    estrella:{n:'Magia estelar',d:'Empieza cada vida con el Súper a la mitad y lo carga un 25% más rápido.',da:['estrella']},
    fenix:{n:'Llama fénix',d:'Se cura el doble de rápido y empieza a curarse antes.',da:['fenix']},
    cosmos:{n:'Fuerza del cosmos',d:'Empieza con escudo y el Súper a la mitad.',da:['coraza','estrella']},
    eterna:{n:'Llama eterna',d:'Empieza con escudo y se cura muy rápido.',da:['coraza','fenix']},
    reloj:{n:'Reloj mágico',d:'Empieza con el Súper a la mitad y se cura muy rápido.',da:['estrella','fenix']},
  };
  const pasDa=(k,q)=>!!(PASSIVES[k]&&PASSIVES[k].da.includes(q));
  // av = cuerpo (y súper, si no se cambia con 'sup') · trim = color de su gorro/orejas/antena · pat = dibujo del cuerpo
  const LIST=[
    {id:'bolita', n:'Bolita',          av:'bolita',rar:'comun'},
    {id:'gatito', n:'Gatito Ninja',    av:'gatito',rar:'comun'},
    {id:'robot',  n:'Robot',           av:'robot', rar:'comun'},
    {id:'mago',   n:'Mago',            av:'mago',  rar:'comun'},
    {id:'dino',   n:'Dinosaurio',      av:'dino',  rar:'comun'},
    {id:'astro',  n:'Astronauta',      av:'astro', rar:'comun'},
    {id:'pirata', n:'Pirata',          av:'pirata',rar:'comun'},
    {id:'panda',  n:'Panda Bambú',     av:'panda', sup:'dino',  rar:'comun'},
    {id:'rana',   n:'Ranita Saltarina',av:'rana',  sup:'bolita',rar:'comun'},
    {id:'conejo', n:'Conejo Veloz',    av:'conejo',sup:'gatito',rar:'comun'},
    {id:'gato_rayo',  n:'Gatito Relámpago',av:'gatito',atk:'rayo',rar:'super',bonus:'velocidad',trim:'#ffd23f',pat:'rayos'},
    {id:'dino_lava',  n:'Dino Lava',       av:'dino',  rar:'super',bonus:'monedas',  trim:'#ff5a1f',pat:'lunares'},
    {id:'pirata_coral',n:'Pirata Coral',   av:'pirata',atk:'misil',rar:'super',bonus:'trofeos',  trim:'#ff8fc7',pat:'rayas'},
    {id:'mago_hielo', n:'Mago de Hielo',   av:'mago',atk:'hielo',rar:'super',bonus:'monedas',  trim:'#7fe3ff',pat:'estrellas'},
    {id:'pulpo_tinta',n:'Pulpo Tinta',     av:'pulpo', sup:'astro', rar:'super',bonus:'trofeos',  trim:'#9b6bff',pat:'lunares'},
    {id:'robot_buzo', n:'Robot Buzo',      av:'robot', atk:'atrapa',rar:'super',bonus:'monedas',  trim:'#29e0d0',pat:'lunares'},
    {id:'coneja_dulce',n:'Coneja Algodón', av:'conejo',sup:'bolita',atk:'confeti',rar:'super',bonus:'velocidad',trim:'#ff8fc7',pat:'rayas'},
    {id:'astro_nebula',n:'Astro Nebulosa', av:'astro', rar:'mega', bonus:'velocidad',trim:'#c46bff',pat:'estrellas'},
    {id:'robot_turbo',n:'Robot Turbo',     av:'robot', rar:'mega', bonus:'monedas',  trim:'#4ee06b',pat:'rayas'},
    {id:'gato_arcoiris',n:'Gatito Arcoíris',av:'gatito',rar:'mega',bonus:'trofeos',  trim:'arcoiris',pat:'lunares'},
    {id:'unicornio',  n:'Unicornio Galáctico',av:'unicornio',sup:'mago',rar:'mega',bonus:'monedas',trim:'arcoiris',pat:'estrellas'},
    {id:'fantasmin',  n:'Fantasmín',       av:'fantasma',sup:'gatito',rar:'mega',bonus:'velocidad',trim:'#e6f0ff'},
    {id:'pulpo_rock', n:'Pulpo Rockero',   av:'pulpo', sup:'pirata',atk:'rayo',rar:'mega',bonus:'trofeos',trim:'#ff5aa8',pat:'rayos'},
    {id:'rey_dino',   n:'Rey Dino Dorado', av:'dino',  rar:'legend',bonus:'trofeos', trim:'#ffd23f',pat:'estrellas',passive:'coraza'},
    {id:'gran_mago',  n:'Gran Mago Estelar',av:'mago', rar:'legend',bonus:'monedas', trim:'#ffd23f',pat:'estrellas',passive:'estrella'},
    {id:'capitana_fenix',n:'Capitana Fénix',av:'pirata',rar:'legend',bonus:'monedas',trim:'#ff5a1f',pat:'rayos',passive:'fenix'},
    {id:'panda_emperador',n:'Panda Emperador',av:'panda',sup:'dino',atk:'misil',rar:'legend',bonus:'monedas',trim:'#d6293e',pat:'rayas',passive:'coraza'},
    {id:'reina_unicornio',n:'Reina Unicornio',av:'unicornio',sup:'astro',rar:'legend',bonus:'trofeos',trim:'#ffd23f',pat:'estrellas',passive:'estrella'},
    // ultra legendarios: cuerpo único y un superpoder que no tiene nadie más
    {id:'dragon_sol', n:'Dragón del Sol',  av:'dragon',sup:'sol',     rar:'ultra',bonus:'monedas',trim:'#ff8a2b',pat:'rayas',passive:'fenix'},
    {id:'titan_trueno',n:'Titán del Trueno',av:'titan',sup:'tormenta',rar:'ultra',bonus:'trofeos',trim:'#ffe14d',pat:'rayos',passive:'coraza'},
    {id:'reina_hielo',n:'Reina de la Ventisca',av:'hielo',sup:'ventisca',rar:'ultra',bonus:'monedas',trim:'#bfefff',pat:'estrellas',passive:'estrella'},
    // mega legendarios: superpoder para todo el campo y dos pasivas en una
    {id:'rey_cosmos', n:'Rey del Cosmos',  av:'cosmos',sup:'agujero',rar:'megaleg',bonus:'monedas',trim:'#b46cff',pat:'estrellas',passive:'cosmos'},
    {id:'fenix_eterno',n:'Fénix Eterno',   av:'fenix', sup:'renacer',rar:'megaleg',bonus:'trofeos',trim:'#ff5a1f',pat:'rayos',passive:'eterna'},
    {id:'guardian_tiempo',n:'Guardián del Tiempo',av:'reloj',sup:'tiempo',rar:'megaleg',bonus:'monedas',trim:'#19d3c5',pat:'lunares',passive:'reloj'},
  ];
  // ataque propio: cada cuerpo tiene el suyo y algún personaje lo cambia con 'atk'
  const ATK={bolita:'burbuja',gatito:'confeti',robot:'laser',mago:'rayo',dino:'fuego',astro:'hielo',pirata:'cohete',
    panda:'atrapa',rana:'burbuja',conejo:'rayo',pulpo:'burbuja',unicornio:'laser',fantasma:'hielo',dragon:'fuego',titan:'rayo',hielo:'hielo',cosmos:'laser',fenix:'misil',reloj:'burbuja'};
  const atkOf=c=>c.atk||ATK[c.av],supOf=c=>c.sup||c.av;
  // fuerza de cada ataque según quién lo usa, ajustada con partidas simuladas para que ninguno destaque
  const FUERZA={bolita:1.06,gatito:1.46,robot:.43,mago:.43,dino:1.98,astro:1.17,pirata:.86,gato_rayo:.64,mago_hielo:.98,pirata_coral:.66,capitana_fenix:.68,gran_mago:.38,rey_dino:2.05,
    panda:4.2,rana:1.06,conejo:.72,pulpo_tinta:1,robot_buzo:3.9,coneja_dulce:1.55,unicornio:.6,fantasmin:1.4,pulpo_rock:.47,panda_emperador:.58,reina_unicornio:.68,
    dragon_sol:2.45,titan_trueno:.27,reina_hielo:1.05,rey_cosmos:.37,fenix_eterno:.54,guardian_tiempo:.48};
  const fuerzaOf=c=>FUERZA[c.id]||FUERZA[c.av]||1;
  const precioDe=c=>RARITY[c.rar].precio;
  const CAPSULE={price:150,pity:25}; // precio en monedas · legendario seguro como mucho cada 25 cápsulas
  const byId=id=>LIST.find(c=>c.id===id)||LIST[0];
  const bonusOf=c=>c&&c.bonus?RARITY[c.rar].bonus:0;
  // probabilidad ponderada: tira un número de 0 a 100 y mira en qué tramo cae
  function rollRarity(rng){let r=rng()*100;for(const k of ORDER){r-=RARITY[k].p;if(r<0)return k;}return 'comun';}
  // personaje al azar para los bots (con las mismas probabilidades)
  function randomChar(rng){const rar=rollRarity(rng),pool=LIST.filter(c=>c.rar===rar);return pool[Math.floor(rng()*pool.length)];}
  // abre una cápsula: cobra y trae a un personaje nuevo
  // los tres siguientes: el niño elige a cuál acercarse
  const nextOf=state=>LIST.filter(c=>!state.chars.includes(c.id)).slice(0,3);
  const allOwned=state=>LIST.every(c=>state.chars.includes(c.id));
  function openCapsule(state,id){
    if(!state||allOwned(state))return null; // con todos conseguidos no se vende: un repetido devolvía más de lo que cuesta
    // Sin azar: trae el personaje elegido entre los tres siguientes (o el primero de ellos).
    const N=nextOf(state),ch=N.find(c=>c.id===id)||N[0];
    if(state.coins<precioDe(ch))return null;
    state.coins-=precioDe(ch);state.capsules=(state.capsules|0)+1;
    const rar=ch.rar,dup=false,coins=0,pity=false;
    state.pity=0;state.chars.push(ch.id);
    return {ch,rar,dup,coins,pity};
  }
  return {RARITY,ORDER,esTop,pasDa,supOf,precioDe,BONUSN,PASSIVES,LIST,CAPSULE,byId,bonusOf,rollRarity,randomChar,openCapsule,nextOf,allOwned,atkOf,FUERZA,fuerzaOf};
})();
