// Entiende inglés hablado dentro del móvil: la voz no sale de aquí. Va aparte, en un worker, para no parar la pantalla.
// Modelo Moonshine tiny (MIT) con ONNX Runtime Web (MIT). Los archivos se bajan una vez y se quedan guardados en el navegador.
importScripts('ort.js');
const ALMACEN = 'lp-oido-1', ARCHIVOS = [['ort-wasm-simd.wasm', 10595041], ['oye.onnx', 7937661], ['escribe.onnx', 20243286], ['trozos.txt', 0]], TOTAL = ARCHIVOS.reduce((s, x) => s + x[1], 0);
const CAPAS = 6, FIN = 2;
let oye, escribe, trozos, listo = null;

async function trae(nombre, lleva) {
  const c = await caches.open(ALMACEN).catch(() => null); let r = c && await c.match(nombre);
  if (!r) {
    r = await fetch(nombre); if (!r.ok) throw new Error('descarga ' + r.status);
    const l = []; for (const lector = r.body.getReader(); ;) { const { done, value } = await lector.read(); if (done) break; l.push(value); lleva(value.length); }
    r = new Response(new Blob(l)); if (c) await c.put(nombre, r.clone()).catch(() => {}); // sin sitio, se usa igual y se baja otro día
  }
  return r.arrayBuffer();
}
async function prepara() {
  let van = 0; const lleva = n => { van += n; postMessage({ baja: Math.min(1, van / TOTAL) }); }, d = [];
  for (const [n] of ARCHIVOS) d.push(await trae(n, lleva));
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = { 'ort-wasm-simd.wasm': URL.createObjectURL(new Blob([d[0]], { type: 'application/wasm' })) };
  const op = { executionProviders: ['wasm'] };
  oye = await ort.InferenceSession.create(d[1], op); escribe = await ort.InferenceSession.create(d[2], op); trozos = new TextDecoder().decode(d[3]).split('\n');
}
// audio: Float32Array a 16.000 Hz. Devuelve lo que se ha dicho
async function entiende(audio) {
  const h = (await oye.run({ input_values: new ort.Tensor('float32', audio, [1, audio.length]) })).last_hidden_state, memoria = {}, t = [1];
  for (let i = 0; i < CAPAS; i++) for (const a of ['decoder', 'encoder']) for (const b of ['key', 'value']) memoria[`past_key_values.${i}.${a}.${b}`] = new ort.Tensor('float32', [], [0, 8, 1, 36]);
  for (let i = 0, max = Math.trunc(audio.length / 16000 * 6); i < max; i++) {
    const r = await escribe.run({ input_ids: new ort.Tensor('int64', [BigInt(t[t.length - 1])], [1, 1]), encoder_hidden_states: h, use_cache_branch: new ort.Tensor('bool', [i > 0]), ...memoria }), g = r.logits.data;
    let m = 0; for (let k = 1; k < g.length; k++) if (g[k] > g[m] && (i > 1 || k !== FIN)) m = k; // con un acento fuerte se rendía sin escribir nada
    if (m === FIN) break; t.push(m);
    for (const k in memoria) if (!i || k.includes('decoder')) memoria[k] = r[k.replace('past_key_values', 'present')];
  }
  return t.slice(1).map(k => trozos[k] || '').join('').replace(/<0x[0-9A-F]{2}>/g, '').replace(/▁/g, ' ').trim();
}
onmessage = async ({ data }) => {
  try {
    await (listo = listo || prepara()); postMessage({ listo: 1 });
    if (data.audio) postMessage({ id: data.id, texto: await entiende(data.audio) });
  } catch (e) { listo = null; postMessage({ id: data.id, error: String(e && e.message || e).slice(0, 200) }); }
};
