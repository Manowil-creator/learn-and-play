// Dibujo en 3D para las carreras de coches (v4.62): un motor pequeño sobre WebGL, sin bibliotecas.
// Estilo de dibujo animado: caras planas, luz en dos tonos y contorno oscuro como el resto de la app.
export const TINTA = '#1d1440';
export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mezcla = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

// ---- Matrices 4x4 por columnas ----
export const M4 = {
  id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  por(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  mueve: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  escala: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  // rumbo: gira en planta de modo que el morro (+x) mire hacia (cos a, sin a)
  rumbo(a) { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1]; },
  rotX(a) { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; },
  rotZ(a) { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; },
  lente(fy, asp, n, f) { const t = 1 / Math.tan(fy / 2); return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]; },
  mira(o, a) { const v = (p, q) => p.map((x, i) => x - q[i]), nor = p => { const l = Math.hypot(...p) || 1; return p.map(x => x / l); }, x = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], e = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const f = nor(v(a, o)), s = nor(x(f, [0, 1, 0])), u = x(s, f); return [s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -e(s, o), -e(u, o), e(f, o), 1]; },
  punto: (m, p) => [0, 1, 2, 3].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]),
};

// ---- Constructor de mallas. Todo son triángulos sueltos con su color; brillo: no le afecta la luz ----
export class Malla {
  constructor() { this.p = []; this.c = []; this.g = []; this.pila = [M4.id()]; this.grupo = 0; this.borde = true; }
  get m() { return this.pila[this.pila.length - 1]; }
  con(m, f) { this.pila.push(M4.por(this.m, m)); f(this); this.pila.pop(); return this; }
  tri(a, b, c, col, brillo = 0) { const m = this.m, k = rgb(col); for (const q of [a, b, c]) { this.p.push(m[0] * q[0] + m[4] * q[1] + m[8] * q[2] + m[12], m[1] * q[0] + m[5] * q[1] + m[9] * q[2] + m[13], m[2] * q[0] + m[6] * q[1] + m[10] * q[2] + m[14]); this.c.push(k[0], k[1], k[2], brillo ? 255 : 0); this.g.push(this.borde ? this.grupo : -1); } return this; }
  cara(l, col, b) { for (let i = 1; i < l.length - 1; i++) this.tri(l[0], l[i], l[i + 1], col, b); return this; }
  // Prisma entre dos polígonos con el mismo número de puntos (base y tapa, vistas desde arriba en sentido antihorario)
  prisma(a, b, col, { tapa = col, brillo = 0, abajo = true } = {}) { this.grupo++; const n = a.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.cara([a[i], a[j], b[j], b[i]], col, brillo); } this.cara(b, tapa, brillo); if (abajo) this.cara([...a].reverse(), col, brillo); return this; }
  // Caja con la base centrada en x, y, z. w: largo (x), h: alto, d: ancho (z). s y t: cuánto se estrecha arriba; dx: cuánto se inclina
  caja(x, y, z, w, h, d, col, { s = 1, t = 1, dx = 0, tapa, brillo = 0 } = {}) { const q = (yy, a, b, o) => [[x + o - a / 2, yy, z + b / 2], [x + o + a / 2, yy, z + b / 2], [x + o + a / 2, yy, z - b / 2], [x + o - a / 2, yy, z - b / 2]]; return this.prisma(q(y, w, d, 0), q(y + h, w * s, d * t, dx), col, { tapa, brillo }); }
  // Tronco de cono vertical de n lados
  tubo(x, y, z, r0, r1, h, col, { n = 8, tapa, brillo = 0, giro = 0 } = {}) { const q = (yy, r) => Array.from({ length: n }, (_, i) => { const a = -i / n * Math.PI * 2 + giro; return [x + Math.cos(a) * r, yy, z + Math.sin(a) * r]; }); return this.prisma(q(y, r0), q(y + h, Math.max(.001, r1)), col, { tapa, brillo }); }
  bola(x, y, z, r, col, { n = 8, m = 5, ry = r, rz = r, brillo = 0, abajo } = {}) { this.grupo++; const q = (i, j) => { const a = -i / n * Math.PI * 2, b = (j / m - .5) * Math.PI; return [x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(b) * ry, z + Math.sin(a) * Math.cos(b) * rz]; };
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const c = abajo && j < m / 2 ? abajo : col; if (j) this.tri(q(i, j), q(i + 1, j), q(i + 1, j + 1), c, brillo); if (j < m - 1) this.tri(q(i, j), q(i + 1, j + 1), q(i, j + 1), c, brillo); if (!j) this.tri(q(i, 0), q(i + 1, 1), q(i, 1), c, brillo); } return this; }
  get vertices() { return this.p.length / 3; }
  // 24 bytes por vértice: posición, normal, color y dirección del contorno (media de las caras que comparten el punto)
  cierra() {
    const n = this.vertices, B = new ArrayBuffer(n * 24), F = new Float32Array(B), I = new Int8Array(B), U = new Uint8Array(B), P = this.p, N = new Float32Array(n * 3), junto = new Map();
    for (let i = 0; i < n; i += 3) { const [a, b, c] = [i, i + 1, i + 2].map(k => k * 3), u = [0, 1, 2].map(e => P[b + e] - P[a + e]), v = [0, 1, 2].map(e => P[c + e] - P[a + e]); let x = u[1] * v[2] - u[2] * v[1], y = u[2] * v[0] - u[0] * v[2], z = u[0] * v[1] - u[1] * v[0]; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
      for (let k = i; k < i + 3; k++) { N[k * 3] = x; N[k * 3 + 1] = y; N[k * 3 + 2] = z; if (this.g[k] < 0) continue; const key = `${this.g[k]}|${Math.round(P[k * 3] * 200)}|${Math.round(P[k * 3 + 1] * 200)}|${Math.round(P[k * 3 + 2] * 200)}`, o = junto.get(key); if (!o) junto.set(key, { n: [x, y, z], l: [k] }); else { if (!o.v || !o.v.includes(`${x.toFixed(2)}${y.toFixed(2)}${z.toFixed(2)}`)) { o.n[0] += x; o.n[1] += y; o.n[2] += z; } (o.v = o.v || []).push(`${x.toFixed(2)}${y.toFixed(2)}${z.toFixed(2)}`); o.l.push(k); } } }
    for (let i = 0; i < n; i++) { F.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], i * 6); for (let e = 0; e < 3; e++) I[i * 24 + 12 + e] = Math.round(N[i * 3 + e] * 127); U.set(this.c.slice(i * 4, i * 4 + 4), i * 24 + 16); }
    for (const o of junto.values()) { const l = Math.hypot(...o.n) || 1; for (const k of o.l) for (let e = 0; e < 3; e++) I[k * 24 + 20 + e] = Math.round(o.n[e] / l * 127); }
    return { datos: B, n };
  }
}

const VS = `attribute vec3 p;attribute vec3 n;attribute vec4 c;attribute vec3 o;uniform mat4 VP,M;uniform vec3 ojo;uniform mediump float borde;varying vec4 vc;varying vec3 vn;varying float vd;
void main(){vec4 w=M*vec4(p,1.);vd=distance(w.xyz,ojo);if(borde>0.){vec3 q=mat3(M)*o;float l=length(q);if(l>.01)w.xyz+=q/l*min(.16,borde*(.018+vd*.0016));}vc=c;vn=mat3(M)*n;gl_Position=VP*w;}`;
const FS = `precision mediump float;varying vec4 vc;varying vec3 vn;varying float vd;uniform vec3 sol,luz,sombra,niebla,tinta;uniform float borde,lejos,alfa,destello;
void main(){float f=smoothstep(lejos*.35,lejos,vd);if(borde>0.){gl_FragColor=vec4(mix(tinta,niebla,f),1.);return;}
vec3 n=normalize(vn);float d=dot(n,sol);vec3 k=mix(sombra,luz,smoothstep(-.05,.35,d))*(.9+.1*smoothstep(.5,.95,d));vec3 q=mix(vc.rgb*k,vc.rgb,step(.5,vc.a));q=mix(q,vec3(1.),destello);gl_FragColor=vec4(mix(q,niebla,f*(1.-.35*step(.5,vc.a))),alfa);}`;
// Cosas planas y transparentes: sombras, chispas, humo, llamas y marcas de rueda. t: 0 = lleno, 1 = redondo con borde suave
const VB = `attribute vec3 p;attribute vec4 c;attribute vec3 t;uniform mat4 VP;varying vec4 vc;varying vec3 vt;void main(){vc=c;vt=t;gl_Position=VP*vec4(p,1.);}`;
const FB = `precision mediump float;varying vec4 vc;varying vec3 vt;void main(){float r=length(vt.xy);float a=vt.z>.5?1.-smoothstep(vt.z>1.5?.1:.75,1.,r):1.;gl_FragColor=vec4(vc.rgb,vc.a*a);}`;
const VC = `attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,.9999,1.);}`;
const FC = `precision mediump float;varying vec2 v;uniform vec3 arriba,abajo,mar;uniform float linea;void main(){float y=v.y-linea;vec3 c=y<0.?mar:mix(abajo,arriba,smoothstep(0.,.9,y));gl_FragColor=vec4(c,1.);}`;

export function motor3d(cv, { alfa = false } = {}) {
  const gl = cv.getContext('webgl', { antialias: true, alpha: alfa, premultipliedAlpha: false, powerPreference: 'high-performance' }); if (!gl) return null;
  const prog = (vs, fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p)); const u = {}, a = {};
    for (let i = 0; i < (gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0); i++) { const x = gl.getActiveUniform(p, i).name; u[x] = gl.getUniformLocation(p, x); } for (let i = 0; i < (gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES) || 0); i++) { const x = gl.getActiveAttrib(p, i).name; a[x] = gl.getAttribLocation(p, x); } return { p, u, a }; };
  const S = prog(VS, FS), B = prog(VB, FB), C = prog(VC, FC), pant = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pant); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const MAX = 6000, bd = new ArrayBuffer(MAX * 28), bf = new Float32Array(bd), bu = new Uint8Array(bd), buf = gl.createBuffer(); let bn = 0; gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, bd.byteLength, gl.DYNAMIC_DRAW);
  let A = {}, VP = M4.id(), planos = []; const v3 = h => rgb(h).map(x => x / 255);
  const ata = (P, l, paso) => { gl.useProgram(P.p); for (const [k, n, t, nor, off] of l) { const i = P.a[k]; if (i === undefined || i < 0) continue; gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, nor, paso, off); } };
  const suelta = P => Object.values(P.a).forEach(i => i >= 0 && gl.disableVertexAttribArray(i));
  const R = {
    gl, perdido: () => gl.isContextLost(),
    sube(m) { const { datos, n } = m.cierra ? m.cierra() : m, b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW); return { b, n }; },
    borra(x) { if (x) gl.deleteBuffer(x.b); },
    // a: { arriba, abajo, mar, niebla, luz, sombra, sol, lejos }
    empieza(a, ojo, mira, fov, linea) {
      A = a; const w = cv.width, h = cv.height; gl.viewport(0, 0, w, h); const V = M4.mira(ojo, mira); VP = M4.por(M4.lente(fov, w / h, .4, 1400), V); R.VP = VP; R.der = [V[0], V[4], V[8]]; R.sube3 = [V[1], V[5], V[9]]; R.ojo = ojo;
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (a.arriba) { gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindBuffer(gl.ARRAY_BUFFER, pant); ata(C, [['p', 2, gl.FLOAT, false, 0]], 8); gl.uniform3fv(C.u.arriba, v3(a.arriba)); gl.uniform3fv(C.u.abajo, v3(a.abajo)); gl.uniform3fv(C.u.mar, v3(a.mar || a.niebla)); gl.uniform1f(C.u.linea, linea); gl.drawArrays(gl.TRIANGLES, 0, 3); suelta(C); gl.enable(gl.DEPTH_TEST); }
      gl.useProgram(S.p); gl.uniformMatrix4fv(S.u.VP, false, VP); gl.uniform3fv(S.u.ojo, ojo); gl.uniform3fv(S.u.sol, a.sol); for (const k of ['luz', 'sombra', 'niebla']) gl.uniform3fv(S.u[k], v3(a[k])); gl.uniform3fv(S.u.tinta, v3(TINTA)); gl.uniform1f(S.u.lejos, a.lejos); gl.uniform1f(S.u.alfa, 1); gl.uniform1f(S.u.destello, 0); gl.enable(gl.CULL_FACE); bn = 0;
      // Planos de la vista, para no mandar lo que no se ve
      planos = [[0, 1], [0, -1], [1, 1], [1, -1]].map(([e, s]) => { const q = [0, 1, 2, 3].map(c => VP[c * 4 + 3] + s * VP[c * 4 + e]), l = Math.hypot(q[0], q[1], q[2]); return q.map(x => x / l); });
    },
    seVe: (x, y, z, r) => planos.every(q => q[0] * x + q[1] * y + q[2] * z + q[3] > -r) && Math.hypot(x - R.ojo[0], z - R.ojo[2]) < (A.lejos || 1e9) + r,
    pinta(x, m = M4.id(), { borde = 1, destello = 0, lejos } = {}) {
      if (!x || !x.n) return; gl.bindBuffer(gl.ARRAY_BUFFER, x.b); ata(S, [['p', 3, gl.FLOAT, false, 0], ['n', 3, gl.BYTE, true, 12], ['c', 4, gl.UNSIGNED_BYTE, true, 16], ['o', 3, gl.BYTE, true, 20]], 24); gl.uniformMatrix4fv(S.u.M, false, m); if (lejos) gl.uniform1f(S.u.lejos, lejos);
      gl.cullFace(gl.BACK); gl.uniform1f(S.u.borde, 0); if (destello) gl.uniform1f(S.u.destello, destello); gl.drawArrays(gl.TRIANGLES, 0, x.n); if (destello) gl.uniform1f(S.u.destello, 0);
      if (borde) { gl.cullFace(gl.FRONT); gl.uniform1f(S.u.borde, borde); gl.drawArrays(gl.TRIANGLES, 0, x.n); gl.cullFace(gl.BACK); } if (lejos) gl.uniform1f(S.u.lejos, A.lejos); suelta(S);
    },
    // Una pieza plana: cuatro esquinas, color, opacidad y forma (0 lleno, 1 redondo, 2 muy suave)
    plano(q, col, alfa = 1, forma = 0) { if (bn + 6 > MAX) return; const c = typeof col === 'string' ? rgb(col) : col, uv = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const i of [0, 1, 2, 0, 2, 3]) { const o = bn * 7; bf[o] = q[i][0]; bf[o + 1] = q[i][1]; bf[o + 2] = q[i][2]; const b = bn * 28 + 12; bu[b] = c[0]; bu[b + 1] = c[1]; bu[b + 2] = c[2]; bu[b + 3] = Math.max(0, Math.min(255, alfa * 255)); bf[o + 4] = uv[i][0]; bf[o + 5] = uv[i][1]; bf[o + 6] = forma; bn++; } },
    // Siempre de cara a la cámara
    chispa(x, y, z, r, col, alfa = 1, forma = 1, ry = r) { const a = R.der, b = R.sube3; R.plano([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + a[0] * u * r + b[0] * v * ry, y + a[1] * u * r + b[1] * v * ry, z + a[2] * u * r + b[2] * v * ry]), col, alfa, forma); },
    // Vuelca lo plano. luz: se suma a lo que hay detrás (llamas, neón); atras: despega un poco del suelo
    vuelca(luz = false) { if (!bn) return; gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, luz ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -2); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Uint8Array(bd, 0, bn * 28)); ata(B, [['p', 3, gl.FLOAT, false, 0], ['c', 4, gl.UNSIGNED_BYTE, true, 12], ['t', 3, gl.FLOAT, false, 16]], 28); gl.uniformMatrix4fv(B.u.VP, false, VP); gl.drawArrays(gl.TRIANGLES, 0, bn); suelta(B); bn = 0; gl.disable(gl.POLYGON_OFFSET_FILL); gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.useProgram(S.p); },
    // Dónde cae en la pantalla un punto del mundo, en píxeles (o null si está detrás)
    enPantalla(p) { const q = M4.punto(VP, p); return q[3] <= .1 ? null : [(q[0] / q[3] + 1) / 2 * cv.width, (1 - q[1] / q[3]) / 2 * cv.height]; },
    cierra() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
  return R;
}
