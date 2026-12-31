// Qué sabe cada niño de cada tema (v3.24): cuándo está aprendido, cuándo toca recordarlo y cuándo se pasa de nivel. Sin pantalla.
import { localDay } from './progress.js';
import { TEMARIO } from './temario/index.js';
import { deTema } from './temario/util.js';
import { dominioDeAntes } from './migra.js';
import { sinDar } from './aplaza.js';

const VENTANA = 10, BIEN = 8, DIRECTO = 5; // aprendido: las 5 primeras seguidas u 8 de las 10 últimas, a la primera y sin pista
const ATASCO = 20;                         // un solo tema con 20 respuestas o más y aún sin aprender no cierra el paso al nivel siguiente
export const RECUERDO = [2, 7, 14, 30];    // días hasta volver a preguntar un tema aprendido, según las veces que se ha recordado
export const REPETIR = [1, 4, 10];         // lo mismo para una pregunta fallada: tres aciertos en días distintos y se olvida
const SEGURO = 3;                          // recordado dos veces: han pasado al menos nueve días desde que se aprendió

// Un tema puede salir en varios niveles. Si las preguntas son las mismas es un solo tema; si se complican, se aprende en cada nivel.
const TEMAS = Object.fromEntries(Object.entries(TEMARIO).map(([m, niveles]) => {
  const l = [];
  niveles.forEach((n, i) => n.temas.forEach(t => { const igual = l.find(x => x.t[1] === t[1] && x.id === t[2]); l.push({ nivel: i + 1, id: t[2], nombre: t[0], t, clave: igual ? igual.clave : `${i + 1}:${t[2]}` }); }));
  return [m, l];
}));
export const temasDeNivel = (m, nivel) => TEMAS[m].filter(x => x.nivel === nivel);
export const temaPorClave = (m, clave) => TEMAS[m].find(x => x.clave === clave);
const temaDeQ = (m, q) => q.guia && TEMAS[m].find(x => x.nivel === q.nivel && x.id === q.guia);

// Forma de una pregunta: la misma frase con otros números u otra palabra es la misma forma
const cifra = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 99991; return h; };
const forma = q => cifra([String(q.prompt).replace(/<[^>]*>/g, '').replace(/«[^»]*»/g, '«»').replace(/\d[\d\s\u00a0.,]*/g, '#'), q.fig ? q.fig[0] : '', q.oir ? 'oír' : ''].join('|'));
const cuantas = new Map();
function formasDe(x) {
  if (!cuantas.has(x.clave + x.nombre)) { const s = new Set(); for (let i = 0; i < 40 && s.size < 2; i++) s.add(forma(deTema(x.t))); cuantas.set(x.clave + x.nombre, s.size); }
  return cuantas.get(x.clave + x.nombre);
}

// ---- Lo guardado: { materia: { 'nivel:tema': { n, dia, v, r } } } ----
// p: se lo saltó en la prueba de nivel (v4.18) y aún no lo ha demostrado
// n: 0 en marcha, 1 aprendido, 2-4 recordado otros días; dia: cuándo toca recordarlo; a: día en que se aprendió (desde la v3.26); v: respuestas dadas; r: las últimas, [bien, pregunta, forma]
const DIA = /^\d{4}-\d{2}-\d{2}$/, obj = x => x && typeof x === 'object' && !Array.isArray(x), nat = (x, max) => Number.isInteger(x) && x > 0 ? Math.min(x, max) : 0;
export function dominioOk(o) {
  const D = {};
  for (const m of Object.keys(TEMAS)) {
    D[m] = {};
    // De la v4.19 a la v4.22, diez temas de Inglés y Lengua que salen en dos niveles se guardaban dos veces: vale el que va por delante
    if (obj(o) && obj(o[m])) for (const x of TEMAS[m]) for (const k of new Set([x.clave, `${x.nivel}:${x.id}`])) {
      const e = Object.hasOwn(o[m], k) ? o[m][k] : null; if (!obj(e)) continue;
      const n = nat(e.n, RECUERDO.length), ya = D[m][x.clave]; if (ya && (ya.n > n || (ya.n === n && ya.v >= nat(e.v, 9999)))) continue;
      D[m][x.clave] = { n, dia: n && DIA.test(e.dia) ? e.dia : '', v: nat(e.v, 9999), r: Array.isArray(e.r) && !n ? e.r.filter(y => Array.isArray(y) && y.length === 3 && y.every(Number.isInteger)).slice(-VENTANA) : [], ...(n && DIA.test(e.a) ? { a: e.a } : {}), ...(n === 1 && e.p ? { p: 1 } : {}) };
    }
  }
  return D;
}
// Quien viene de una versión anterior a la v3.24: lo de los niveles que ya pasó cuenta como aprendido (js/migra.js)
export const dominioInicial = superados => dominioDeAntes(dominioOk(null), superados, temasDeNivel);
export const estadoTema = (D, m, x) => D[m][x.clave] || { n: 0, dia: '', v: 0, r: [] };
export const aprendido = (D, m, x) => estadoTema(D, m, x).n > 0;
// Comprobado: lo aprendió respondiendo o lo ha recordado después. Los temas que vienen de niveles pasados antes de la v3.24 (js/migra.js) no lo están hasta que los acierte
export const comprobado = e => e.n > 1 || (e.n === 1 && e.v > 0);
const aciertos = e => e.r.filter(y => y[0]).length;
// Cuánto le falta a un tema para estar aprendido, de 0 a 100
export const avanceTema = e => e.n ? 100 : Math.min(95, Math.round(100 * aciertos(e) / BIEN));

// Apunta una respuesta (bien: a la primera y sin pista). Cambia D. Devuelve 'aprendido' si el tema se acaba de aprender
export function anotaRespuesta(D, m, q, bien, huella) {
  const x = temaDeQ(m, q); if (!x) return '';
  const e = D[m][x.clave] = estadoTema(D, m, x), hoy = localDay(), manana = localDay(1);
  if (e.n) {
    if (bien && e.dia <= hoy) { e.n = Math.min(RECUERDO.length, e.n + 1); delete e.p; e.dia = localDay(RECUERDO[e.n - 1]); }
    else if (!bien) { if (e.dia <= hoy) e.n = 1; e.dia = manana; } // no se pierde lo aprendido: se pregunta otra vez mañana
    return '';
  }
  e.v++;
  if (bien && e.r.slice(-3).some(y => y[1] === huella)) return ''; // la misma pregunta otra vez no demuestra nada nuevo
  e.r = [...e.r, [bien ? 1 : 0, huella, forma(q)]].slice(-VENTANA);
  const ok = e.r.filter(y => y[0]), basta = ok.length >= BIEN || (ok.length === e.r.length && ok.length >= DIRECTO);
  if (!basta || (e.v < VENTANA && new Set(ok.map(y => y[2])).size < formasDe(x))) return ''; // y no siempre con la misma forma de preguntar, si hay más
  Object.assign(e, { n: 1, dia: localDay(RECUERDO[0]), a: hoy, r: [] });
  return 'aprendido';
}
// Los niveles que se salta en la prueba de nivel: sus temas pasan por sabidos para no volver a enseñarlos, y los repasos se los van preguntando durante tres semanas.
// Lo que ya tenía empezado o aprendido se queda como estaba
export function daPorSabidos(D, m, niveles) {
  let i = 0;
  for (const n of niveles) for (const x of temasDeNivel(m, n)) if (!D[m][x.clave]) D[m][x.clave] = { n: 1, dia: localDay(1 + i++ % 21), v: 0, r: [], p: 1 };
}
const ganado = e => e.n > 0 && !e.p;
// Lo extra (de 1.º a 6.º) no frena: basta con haberlo empezado. Un nivel está hecho con todos los demás temas aprendidos. Si solo queda uno y ya se ha intentado mucho, se sigue adelante y ese tema continúa saliendo
// Objetivos del curso (1.º a 6.º): cuántos temas distintos hay de cada clase y cuántos sabe ya. null si el curso no los tiene
export function objetivos(D, curso) {
  const n = { min: [0, 0], des: [0, 0], ext: [0, 0] };
  for (const m of Object.keys(TEMARIO)) for (const x of new Map([curso * 2 - 1, curso * 2].flatMap(k => temasDeNivel(m, k)).map(x => [x.clave, x])).values()) if (x.t[3]) { n[x.t[3]][1]++; if (ganado(estadoTema(D, m, x))) n[x.t[3]][0]++; }
  return n.min[1] ? n : null;
}
// no: los temas que aún no ha dado (js/aplaza.js). Tampoco frenan, salvo que lo sean todos
export function nivelHecho(D, m, nivel, no = new Set()) {
  const temas = temasDeNivel(m, nivel).filter(x => !no.has(x.id)); if (!temas.length) return false;
  const faltan = temas.filter(x => !aprendido(D, m, x) && !(x.t[3] === 'ext' && estadoTema(D, m, x).v > 0));
  return !faltan.length || (faltan.length === 1 && estadoTema(D, m, faltan[0]).v >= ATASCO);
}
// Temas ya aprendidos, del último que se empezó al primero, sin repetir nombre
export function sabidos(D, m) {
  const l = Object.keys(D[m]).filter(k => ganado(D[m][k])).reverse().map(k => ({ nombre: temaPorClave(m, k).nombre, seguro: D[m][k].n >= SEGURO }));
  return l.filter((x, i) => l.findIndex(y => y.nombre === x.nombre) === i);
}
export const cuantosSabe = (D, m) => Object.values(D[m]).filter(e => e.n).length;
// Los que dan luces y cosas para el cuarto: todos menos los que se saltó en la prueba de nivel
export const cuantosGanados = (D, m) => Object.values(D[m]).filter(ganado).length;
export const cuantosComprobados = (D, m) => Object.values(D[m]).filter(comprobado).length;
// Temas aprendidos desde un día (y hasta otro), con su guía
export const aprendidosDesde = (D, m, dia, hasta = '9') => Object.entries(D[m]).filter(([, e]) => e.n && e.a >= dia && e.a <= hasta).sort((a, b) => a[1].a < b[1].a ? 1 : -1).map(([k]) => temaPorClave(m, k));
// Temas en marcha: { id, nombre, avance, flojo }. flojo: cinco respuestas o más y menos de la mitad a la primera
export const enMarcha = (D, m) => Object.entries(D[m]).filter(([, e]) => !e.n && e.r.length).map(([k, e]) => { const x = temaPorClave(m, k); return { id: x.id, nombre: x.nombre, avance: avanceTema(e), flojo: e.r.length >= 5 && aciertos(e) * 2 < e.r.length }; });
export const cuantosSeguros = (D, m) => Object.values(D[m]).filter(e => e.n >= SEGURO).length;

// ---- Lo que toca repasar hoy ----
// De una materia: preguntas falladas y temas aprendidos cuya fecha ha llegado, primero lo más atrasado
export function pendientes(L, m, hoy = localDay()) {
  const no = sinDar(L, m), fallos = (L.rep[m] || []).filter(q => (q.dia || '') <= hoy && !no.has(q.guia)).map(q => ({ tipo: 'repaso', mat: m, q, dia: q.dia || '' }));
  const temas = Object.entries(L.dom[m]).filter(([k, e]) => e.n && e.dia <= hoy && !no.has(k.split(':')[1])).map(([k, e]) => { const x = temaPorClave(m, k); return { tipo: 'sabido', mat: m, id: x.id, nivel: x.nivel, dia: e.dia }; });
  return [...fallos, ...temas].sort((a, b) => a.dia < b.dia ? -1 : a.dia > b.dia ? 1 : 0);
}
// Todas las materias por turnos, hasta cinco preguntas
export function repasoDeHoy(L, max = 5) {
  const colas = Object.keys(TEMAS).map(m => pendientes(L, m)).filter(l => l.length).sort((a, b) => a[0].dia < b[0].dia ? -1 : a[0].dia > b[0].dia ? 1 : 0), out = [];
  while (out.length < max && colas.some(l => l.length)) for (const l of colas) if (l.length && out.length < max) out.push(l.shift());
  return out;
}
