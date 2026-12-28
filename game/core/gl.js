// Zeichnet alle Figuren in einem Rutsch über den Grafikchip.
// Eine Fläche („Sprite“) = { u0,v0,u1,v1, x0,y0,w,h }: Ausschnitt im Sammelbild und Lage zum Ursprung der Figur.
const VS = `attribute vec2 p; attribute vec2 uv; attribute vec4 col; attribute vec4 fx; uniform vec4 view; varying vec2 vuv; varying vec4 vcol; varying vec4 vfx;
void main(){ vuv = uv; vcol = col; vfx = fx; gl_Position = vec4((p.x - view.x) * view.z - 1.0, 1.0 - (p.y - view.y) * view.w, 0.0, 1.0); }`;
const FS = `precision mediump float; varying vec2 vuv; varying vec4 vcol; varying vec4 vfx; uniform sampler2D s;
void main(){ vec4 t = texture2D(s, vuv); vec3 c = mix(t.rgb * vcol.rgb, vec3(1.0, 0.98, 0.94) * t.a, vfx.x); gl_FragColor = vec4(c * vcol.a, t.a * vcol.a * (1.0 - vfx.y)); }`;
const MAX = 6000;
export function createGL(canvas) {
  const gl = canvas.getContext('webgl', { alpha:false, antialias:false, depth:false, stencil:false, powerPreference:'high-performance' }); if (!gl) return null;
  const buf = new ArrayBuffer(MAX * 4 * 24), f = new Float32Array(buf), u = new Uint32Array(buf); let n = 0, cur = null, prog, view, lost = false, draws = 0, quads = 0;
  const m = new Float64Array(6 * 32); let k = 0; // Stapel für verschachtelte Bewegungen
  const G = { gl, W:0, H:0, get lost() { return lost; }, get stats() { return { draws, quads }; }, onRestore:null };
  function setup() { const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; }; prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); ['p', 'uv', 'col', 'fx'].forEach((a, i) => gl.bindAttribLocation(prog, i, a)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(prog)); gl.useProgram(prog); view = gl.getUniformLocation(prog, 'view');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, buf.byteLength, gl.DYNAMIC_DRAW); const ix = new Uint16Array(MAX * 6); for (let i = 0; i < MAX; i++) ix.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2], i * 6); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    for (const [i, s, t, norm, o] of [[0, 2, gl.FLOAT, false, 0], [1, 2, gl.FLOAT, false, 8], [2, 4, gl.UNSIGNED_BYTE, true, 16], [3, 4, gl.UNSIGNED_BYTE, true, 20]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, t, norm, 24, o); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.clearColor(.055, .035, .06, 1); }
  setup(); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); canvas.addEventListener('webglcontextrestored', () => { lost = false; setup(); G.onRestore?.(); });
  G.maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  G.texture = (src, old) => { const t = old && gl.isTexture(old) ? old : gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); cur = t; for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t; };
  G.free = t => t && gl.deleteTexture(t);
  G.flush = () => { if (!n) return; gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Uint8Array(buf, 0, n * 96)); gl.drawElements(gl.TRIANGLES, n * 6, gl.UNSIGNED_SHORT, 0); quads += n; draws++; n = 0; };
  G.begin = (x, y, w, h) => { gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(view, x, y, 2 / w, 2 / h); k = 0; m.set([1, 0, 0, 1, 0, 0]); n = draws = quads = 0; };
  G.use = t => { if (t !== cur) { G.flush(); gl.bindTexture(gl.TEXTURE_2D, t); cur = t; } };
  // Bewegung stapeln: verschieben, drehen, strecken
  G.push = (x, y, sx = 1, sy = sx, r = 0) => { const o = k * 6, q = ++k * 6, a = m[o], b = m[o + 1], c = m[o + 2], d = m[o + 3], co = r ? Math.cos(r) : 1, si = r ? Math.sin(r) : 0; m[q] = (a * co + c * si) * sx; m[q + 1] = (b * co + d * si) * sx; m[q + 2] = (c * co - a * si) * sy; m[q + 3] = (d * co - b * si) * sy; m[q + 4] = a * x + c * y + m[o + 4]; m[q + 5] = b * x + d * y + m[o + 5]; };
  G.pop = () => { k--; };
  // flash 0-1 färbt weiß, add 0-1 leuchtet, tint = 0xBBGGRR
  G.spr = (s, alpha = 1, flash = 0, add = 0, tint = 0xffffff) => { if (alpha <= .004) return; if (!s) { if (!G.miss) { G.miss = Error('Bild fehlt'); console.error(G.miss.stack); } return; } if (n >= MAX) G.flush(); const o = k * 6, a = m[o], b = m[o + 1], c = m[o + 2], d = m[o + 3], e = m[o + 4], g = m[o + 5], x0 = s.x0, y0 = s.y0, x1 = x0 + s.w, y1 = y0 + s.h, col = ((alpha * 255 & 255) << 24 | tint) >>> 0, fx = (flash * 255 & 255) | (add * 255 & 255) << 8; let i = n * 24;
    f[i] = a * x0 + c * y0 + e; f[i + 1] = b * x0 + d * y0 + g; f[i + 2] = s.u0; f[i + 3] = s.v0; u[i + 4] = col; u[i + 5] = fx; i += 6; f[i] = a * x1 + c * y0 + e; f[i + 1] = b * x1 + d * y0 + g; f[i + 2] = s.u1; f[i + 3] = s.v0; u[i + 4] = col; u[i + 5] = fx; i += 6;
    f[i] = a * x0 + c * y1 + e; f[i + 1] = b * x0 + d * y1 + g; f[i + 2] = s.u0; f[i + 3] = s.v1; u[i + 4] = col; u[i + 5] = fx; i += 6; f[i] = a * x1 + c * y1 + e; f[i + 1] = b * x1 + d * y1 + g; f[i + 2] = s.u1; f[i + 3] = s.v1; u[i + 4] = col; u[i + 5] = fx; n++; };
  G.at = (s, x, y, sx = 1, sy = sx, r = 0, alpha = 1, flash = 0, add = 0, tint = 0xffffff) => { G.push(x, y, sx, sy, r); G.spr(s, alpha, flash, add, tint); G.pop(); };
  return G; }
// Sammelbild: Jede Figur wird einmal scharf gezeichnet und danach nur noch bewegt.
export function createAtlas(K, max = 4096) { const W = Math.min(max, 2048 * (K > 1.3 ? 2 : 1)), list = [], A = { spr:{}, K };
  A.add = (id, x0, y0, w, h, fn) => { list.push({ id, x0, y0, w, h, fn, pw:Math.ceil(w * K) + 4, ph:Math.ceil(h * K) + 4 }); A.spr[id] = { x0, y0, w, h, u0:0, v0:0, u1:0, v1:0 }; return A.spr[id]; };
  A.build = () => { const L = [...list].sort((a, b) => b.ph - a.ph); let x = 0, y = 0, row = 0; for (const o of L) { if (x + o.pw > W) { x = 0; y += row; row = 0; } o.x = x; o.y = y; x += o.pw; row = Math.max(row, o.ph); } const H = y + row; if (H > max) throw Error('Sammelbild zu groß: ' + H); const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    for (const o of L) { c.save(); c.beginPath(); c.rect(o.x, o.y, o.pw, o.ph); c.clip(); c.translate(o.x + 2, o.y + 2); c.scale(K, K); c.translate(-o.x0, -o.y0); o.fn(c); c.restore(); const s = A.spr[o.id]; s.u0 = (o.x + 2) / W; s.v0 = (o.y + 2) / H; s.u1 = (o.x + 2 + o.w * K) / W; s.v1 = (o.y + 2 + o.h * K) / H; } A.canvas = cv; return cv; };
  return A; }
