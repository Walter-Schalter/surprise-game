// Sammelbild im Grafikspeicher. Oben liegen die festen Bilder, darunter Wechselplätze für Gruppen: eine Fret-Art oder ein Kissenstoff.
// So bleibt der Speicher gleich groß, egal wie viele Welten es gibt. Gemalt wird in kleinen Schritten:
// step(ms) malt so lange, finish() alle festen Bilder auf einmal, need() holt eine Gruppe sofort, soon() nach und nach.
const PAD = 2, PLACES = { fret:8, pillow:4 };
export function createSheet(G, K, extra = 0) {
  const gl = G.gl, W = Math.min(G.maxTex, K > 1.3 ? 4096 : 2048), SW = W / 4, spr = {}, fixed = [], groups = new Map(), at = new Map(), slots = [], A = { spr, K, W, H:0, tex:null };
  let into = fixed, tick = 0, work = null, job = null;
  // staged: sieht je Ebene etwas anders aus. robe: Verkleidung, nur in dieser Welt nötig; alle einer Art teilen sich einen Platz
  A.add = (id, x, y, w, h, fn, { staged = false, robe = 0 } = {}) => { into.push({ id, x, y, w, h, fn, staged, robe, pw:Math.ceil(w * K) + PAD * 2, ph:Math.ceil(h * K) + PAD * 2, px:0, py:0 }); spr[id] = { x0:x, y0:y, w, h, u0:0, v0:0, u1:0, v1:0 }; };
  A.group = (type, key, fn) => { into = []; fn(); groups.set(key, { type, list:into }); into = fixed; };
  // Dicht packen: jedes Bild kommt an die tiefste freie Stelle. Was über die Höhe high ragen würde, bleibt für die nächste Seite übrig
  function pack(list, wide, high = 1e9) { let line = [{ x:0, w:wide, y:0 }], h = 0; const put = [], rest = []; for (const o of [...list].sort((a, b) => b.ph - a.ph || b.pw - a.pw)) { let best = null; for (let i = 0; i < line.length; i++) { const x = line[i].x; if (x + o.pw > wide) break; let y = 0; for (let j = i; j < line.length && line[j].x < x + o.pw; j++) y = Math.max(y, line[j].y); if (y + o.ph <= high && (!best || y < best.y)) best = { x, y }; } if (!best) { rest.push(o); continue; }
      o.px = best.x; o.py = best.y; put.push(o); const a = best.x, b = a + o.pw, next = []; for (const q of line) { const e = q.x + q.w; if (e <= a || q.x >= b) next.push(q); else { if (q.x < a) next.push({ x:q.x, w:a - q.x, y:q.y }); if (e > b) next.push({ x:b, w:e - b, y:q.y }); } } next.push({ x:a, w:o.pw, y:best.y + o.ph }); line = next.sort((p, q) => p.x - q.x); h = Math.max(h, best.y + o.ph); } return { list:put, rest, h }; }
  const canvas = (w, h) => { const v = document.createElement('canvas'); v.width = w; v.height = h; return v.getContext('2d', { willReadFrequently:true }); };
  const paint = (c, d, x, y, stage) => { c.save(); c.beginPath(); c.rect(x, y, d.pw, d.ph); c.clip(); c.translate(x + PAD, y + PAD); c.scale(K, K); c.translate(-d.x, -d.y); d.fn(c, stage); c.restore(); };
  const put = (c, x, y) => { G.use(A.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGBA, gl.UNSIGNED_BYTE, c.canvas); c.canvas.width = 1; };
  // Leeren Rand abschneiden: Der Grafikchip muss dann viel weniger durchsichtige Fläche füllen. x0/y0 = Lage der Leinwand im Sammelbild
  function trim(c, d, x0, y0) { const s = spr[d.id], w = d.pw, D = new Uint32Array(c.getImageData(d.px, d.py, w, d.ph).data.buffer), X1 = PAD + d.w * K, Y1 = PAD + d.h * K; let l = PAD, t = PAD, r = X1, b = Y1, a = 1e9, e = -1, f = -1, g = -1;
    if (d.id !== 'white' && d.id !== 'iris') for (let y = PAD; y < Math.ceil(Y1); y++) { const o = y * w, xe = Math.ceil(X1); let q = PAD; while (q < xe && !D[o + q]) q++; if (q === xe) continue; if (q < a) a = q; q = xe - 1; while (!D[o + q]) q--; if (q > e) e = q; if (f < 0) f = y; g = y; }
    if (e >= 0) { l = Math.max(PAD, a - 1); t = Math.max(PAD, f - 1); r = Math.min(X1, e + 2); b = Math.min(Y1, g + 2); }
    x0 += d.px; y0 += d.py; s.x0 = d.x + (l - PAD) / K; s.y0 = d.y + (t - PAD) / K; s.w = (r - l) / K; s.h = (b - t) / K; s.u0 = (x0 + l) / W; s.v0 = (y0 + t) / A.H; s.u1 = (x0 + r) / W; s.v1 = (y0 + b) / A.H; }
  function* bake(list, w, h, x, y, stage) { const c = canvas(w, h); for (const d of list) { paint(c, d, d.px, d.py, stage); trim(c, d, x, y); yield; } put(c, x, y); yield; }
  function* bakeFixed(pages) { for (const p of pages) yield* bake(p.list, W, p.h, 0, p.y, 0); }
  const bakeGroup = (g, o, stage, world) => bake(g.list.filter(d => !d.robe || d.robe === world), SW, o.h, o.x, o.y, stage);
  // Freier oder am längsten unbenutzter Platz; was in diesem Bild schon gebraucht wird, bleibt liegen
  function place(type) { let best = null; for (const o of slots) if (o.type === type && o !== job?.o && o.used < tick && (!best || o.used < best.used)) best = o; if (best?.key) at.delete(best.key); if (best) best.key = null; return best; }
  const settle = (o, key, stage, world) => { Object.assign(o, { key, stage, world, used:tick }); at.set(key, o); };
  A.open = () => { const pages = []; let y = 0; for (let left = fixed; left.length;) { const p = pack(left, W, Math.max(...left.map(o => o.ph))); pages.push({ list:p.list, h:p.h, y }); y += p.h; left = p.rest; }
    for (const g of groups.values()) { const robe = g.list.filter(d => d.robe); g.h = pack(g.list.filter(d => !d.robe || d === robe[0]), SW).h; for (const d of robe) { d.px = robe[0].px; d.py = robe[0].py; } }
    for (const [type, n] of Object.entries(PLACES)) { const h = Math.max(0, ...[...groups.values()].filter(g => g.type === type).map(g => g.h)); for (let i = 0; i < n + extra; i++) slots.push({ type, x:i % 4 * SW, y:y + (i >> 2) * h, h, key:null, used:-1, stage:0, world:0 }); y += h * Math.ceil((n + extra) / 4); }
    A.H = y; if (y > G.maxTex) throw Error('Sammelbild zu groß: ' + y); A.tex = gl.createTexture(); G.use(A.tex); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, y, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); work = bakeFixed(pages); return A; };
  const drain = it => { while (!it.next().done); }, land = () => { settle(job.o, job.key, job.stage, job.world); job = null; };
  A.finish = () => { if (work) { drain(work); work = null; } };
  A.step = ms => { const end = performance.now() + ms; while (work || job) { if ((work || job.it).next().done) { if (work) work = null; else land(); } if (performance.now() >= end) return false; } return true; };
  A.tick = () => { tick++; };
  A.has = key => groups.has(key);
  // false = alle Plätze werden gerade gebraucht
  A.need = (key, stage = 0, world = 0) => { let o = at.get(key);
    if (o && o.world === world) { o.used = tick; if (o.stage !== stage) { for (const d of groups.get(key).list) if (d.staged) { const c = canvas(d.pw, d.ph); paint(c, d, 0, 0, stage); put(c, o.x + d.px, o.y + d.py); } o.stage = stage; } return true; }
    if (job?.key === key) { if (job.stage === stage && job.world === world) { drain(job.it); land(); return true; } job = null; }
    const g = groups.get(key); if (!g) return true; if (o) { at.delete(key); o.key = null; } else o = place(g.type); if (!o) return false; drain(bakeGroup(g, o, stage, world)); settle(o, key, stage, world); return true; };
  A.soon = (key, stage = 0, world = 0) => { if (job) return true; if (at.has(key)) return false; const g = groups.get(key), o = g && place(g.type); if (!o) return false; job = { key, stage, world, o, it:bakeGroup(g, o, stage, world) }; return true; };
  A.free = () => { if (gl.isTexture(A.tex)) G.free(A.tex); A.tex = work = job = null; };
  return A; }
