/* =====================================================================
   Friends Stars · catálogo de personajes por rareza y cápsulas de premio seguro
   Este archivo solo tiene DATOS y la lógica pura de las cápsulas:
   el juego (index.html) lo lee como window.FS_CHARS.
   ===================================================================== */
window.FS_CHARS=(function(){
  'use strict';
  // p = probabilidad (%) de cada rareza al abrir una cápsula
  // bonus = bonificación del personaje · dup = monedas si te sale repetido
  const RARITY={
    comun: {n:'Común',      p:60,bonus:0,  col:'#8f9bc2',dup:40},
    super: {n:'Súper',      p:25,bonus:.15,col:'#2f9bff',dup:80},
    mega:  {n:'Mega',       p:12,bonus:.30,col:'#b04dff',dup:150},
    legend:{n:'Legendario', p:3, bonus:.50,col:'#ffb800',dup:400},
  };
  const ORDER=['comun','super','mega','legend'];
  // tipos de bonificación: monedas (al acabar la partida), trofeos (al acabar) o velocidad (al correr)
  const BONUSN={monedas:'monedas',trofeos:'trofeos',velocidad:'velocidad'};
  // habilidades pasivas: solo los legendarios
  const PASSIVES={
    coraza:{n:'Coraza de roca',d:'Empieza cada vida con un escudo de 40.'},
    estrella:{n:'Magia estelar',d:'Empieza cada vida con el Súper a la mitad y lo carga un 25% más rápido.'},
    fenix:{n:'Llama fénix',d:'Se cura el doble de rápido y empieza a curarse antes.'},
  };
  // av = cuerpo y súper que usa · trim = color de su gorro/orejas/antena · pat = dibujo del cuerpo
  const LIST=[
    {id:'bolita', n:'Bolita',          av:'bolita',rar:'comun'},
    {id:'gatito', n:'Gatito Ninja',    av:'gatito',rar:'comun'},
    {id:'robot',  n:'Robot',           av:'robot', rar:'comun'},
    {id:'mago',   n:'Mago',            av:'mago',  rar:'comun'},
    {id:'dino',   n:'Dinosaurio',      av:'dino',  rar:'comun'},
    {id:'astro',  n:'Astronauta',      av:'astro', rar:'comun'},
    {id:'pirata', n:'Pirata',          av:'pirata',rar:'comun'},
    {id:'gato_rayo',  n:'Gatito Relámpago',av:'gatito',atk:'rayo',rar:'super',bonus:'velocidad',trim:'#ffd23f',pat:'rayos'},
    {id:'dino_lava',  n:'Dino Lava',       av:'dino',  rar:'super',bonus:'monedas',  trim:'#ff5a1f',pat:'lunares'},
    {id:'pirata_coral',n:'Pirata Coral',   av:'pirata',atk:'misil',rar:'super',bonus:'trofeos',  trim:'#ff8fc7',pat:'rayas'},
    {id:'mago_hielo', n:'Mago de Hielo',   av:'mago',atk:'hielo',rar:'super',bonus:'monedas',  trim:'#7fe3ff',pat:'estrellas'},
    {id:'astro_nebula',n:'Astro Nebulosa', av:'astro', rar:'mega', bonus:'velocidad',trim:'#c46bff',pat:'estrellas'},
    {id:'robot_turbo',n:'Robot Turbo',     av:'robot', rar:'mega', bonus:'monedas',  trim:'#4ee06b',pat:'rayas'},
    {id:'gato_arcoiris',n:'Gatito Arcoíris',av:'gatito',rar:'mega',bonus:'trofeos',  trim:'arcoiris',pat:'lunares'},
    {id:'rey_dino',   n:'Rey Dino Dorado', av:'dino',  rar:'legend',bonus:'trofeos', trim:'#ffd23f',pat:'estrellas',passive:'coraza'},
    {id:'gran_mago',  n:'Gran Mago Estelar',av:'mago', rar:'legend',bonus:'monedas', trim:'#ffd23f',pat:'estrellas',passive:'estrella'},
    {id:'capitana_fenix',n:'Capitana Fénix',av:'pirata',rar:'legend',bonus:'monedas',trim:'#ff5a1f',pat:'rayos',passive:'fenix'},
  ];
  // ataque propio: cada cuerpo tiene el suyo y algún personaje lo cambia con 'atk'
  const ATK={bolita:'burbuja',gatito:'confeti',robot:'laser',mago:'rayo',dino:'fuego',astro:'hielo',pirata:'cohete'};
  const atkOf=c=>c.atk||ATK[c.av];
  // fuerza de cada ataque según quién lo usa, ajustada con partidas simuladas para que ninguno destaque
  const FUERZA={bolita:1.06,gatito:1.46,robot:.43,mago:.43,dino:1.98,astro:1.17,pirata:.86,gato_rayo:.64,mago_hielo:.98,pirata_coral:.66,capitana_fenix:.68,gran_mago:.38,rey_dino:2.05};
  const fuerzaOf=c=>FUERZA[c.id]||FUERZA[c.av]||1;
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
    if(!state||state.coins<CAPSULE.price||allOwned(state))return null; // con todos conseguidos no se vende: un repetido devolvía más de lo que cuesta
    state.coins-=CAPSULE.price;state.capsules=(state.capsules|0)+1;
    // Sin azar: trae el personaje elegido entre los tres siguientes (o el primero de ellos).
    const N=nextOf(state),ch=N.find(c=>c.id===id)||N[0],rar=ch.rar,dup=false,coins=0,pity=false;
    state.pity=0;state.chars.push(ch.id);
    return {ch,rar,dup,coins,pity};
  }
  return {RARITY,ORDER,BONUSN,PASSIVES,LIST,CAPSULE,byId,bonusOf,rollRarity,randomChar,openCapsule,nextOf,allOwned,atkOf,FUERZA,fuerzaOf};
})();
