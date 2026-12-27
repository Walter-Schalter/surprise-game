// Zeichenwerkzeug: Pinselkontur mit wechselnder Stärke, Schattenkante, Handschrift. Keine Bilddateien.
export const C = { ink:'#1e1630', cream:'#fff0cf', white:'#fffaf0' };
export const rng = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
const hash = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const noise = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i, s) * (1 - u) + hash(i + 1, s) * u; };
export function smooth(p, closed = true, n = 8) {
  const o = [], L = p.length, g = i => closed ? p[(i + L) % L] : p[Math.max(0, Math.min(L - 1, i))];
  for (let i = 0; i < (closed ? L : L - 1); i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } }
  if (!closed) o.push(p[L - 1]); return o;
}
export const trace = (c, p, close = true) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (close) c.closePath(); };
// Kontur als gefüllte Fläche: unten/rechts dicker (Schattenseite), mit Druckschwankung
export function outline(c, p, w, seed = 1, col = C.ink, closed = true) {
  const L = p.length, a = [], b = []; let s = 0;
  for (let i = 0; i < L; i++) { const q = closed ? p[(i - 1 + L) % L] : p[Math.max(0, i - 1)], r = closed ? p[(i + 1) % L] : p[Math.min(L - 1, i + 1)];
    let tx = r[0] - q[0], ty = r[1] - q[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const nx = ty, ny = -tx; s += l / 2;
    let area = .74 + .5 * noise(s / 22, seed); if (closed) area += .3 * (nx * .45 + ny * .9) * dir(p); else area *= Math.sin(Math.PI * Math.min(1, Math.max(.04, .08 + i / (L - 1) * .9)));
    const h = w * area / 2, j = (noise(s / 13, seed + 9) - .5) * w * .22; a.push([p[i][0] + nx * (h + j), p[i][1] + ny * (h + j)]); b.push([p[i][0] - nx * (h - j), p[i][1] - ny * (h - j)]); }
  c.fillStyle = col; c.beginPath(); a.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); if (closed) { c.closePath(); [...b].reverse().forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fill('evenodd'); } else { [...b].reverse().forEach(q => c.lineTo(...q)); c.closePath(); c.fill(); }
}
const dirs = new WeakMap(); function dir(p) { let d = dirs.get(p); if (d) return d; let A = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; A += p[i][0] * q[1] - q[0] * p[i][1]; } d = A > 0 ? 1 : -1; dirs.set(p, d); return d; }
// Körper: Fläche, Schattenkante unten rechts, Lichtkante oben links, Muster, Kontur
export function shape(c, pts, o) {
  const p = o.raw ? pts : smooth(pts, true, o.n || 8), w = o.w ?? 5;
  c.save(); trace(c, p); c.fillStyle = o.fill; c.fill(); c.clip();
  if (o.draw) o.draw(c);
  if (o.shade) { const [dx, dy] = o.off || [-7, -8]; c.fillStyle = o.shade; c.globalCompositeOperation = 'multiply'; c.beginPath(); c.rect(-3000, -3000, 6000, 6000); p.forEach((q, i) => i ? c.lineTo(q[0] + dx, q[1] + dy) : c.moveTo(q[0] + dx, q[1] + dy)); c.closePath(); c.fill('evenodd'); c.globalCompositeOperation = 'source-over'; }
  if (o.light) { c.globalAlpha = o.la ?? .55; c.fillStyle = o.light; c.beginPath(); c.rect(-3000, -3000, 6000, 6000); p.forEach((q, i) => i ? c.lineTo(q[0] + 4, q[1] + 5) : c.moveTo(q[0] + 4, q[1] + 5)); c.closePath(); c.fill('evenodd'); c.globalAlpha = 1; }
  c.restore(); if (w) outline(c, p, w, o.seed || 1, o.ink || C.ink); return p;
}
export const line = (c, pts, w, col = C.ink, seed = 3) => outline(c, smooth(pts, false, 8), w, seed, col, false);
export const blob = (x, y, rx, ry, n = 10, wob = 0, s = 1) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.2832, r = 1 + (hash(i, s) - .5) * wob; return [x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r]; });
// Wolke = Hülle aus echten Kreisen, damit sie weich statt sternförmig wirkt
export const puff = (x, y, r, n = 7, s = 1) => { const L = Array.from({ length:n }, (_, i) => { const a = (i + hash(i, s) * .35) / n * 6.2832 + s, k = .4 + .16 * hash(i, s + 3); return [Math.cos(a) * r * .56, Math.sin(a) * r * .54, r * k]; }), o = [];
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832, u = Math.cos(a), v = Math.sin(a); let m = r * .6; for (const [p, q, k] of L) { const b = u * p + v * q, d = b * b - p * p - q * q + k * k; if (d > 0) m = Math.max(m, b + Math.sqrt(d)); } o.push([x + u * m, y + v * m]); } return o; };
export function hatch(c, x, y, w, n, len, col, seed = 1) { for (let i = 0; i < n; i++) { const a = x + w * i / n + hash(i, seed) * 5, b = y + (hash(i, seed + 4) - .5) * 8, l = len * (.6 + .6 * hash(i, seed + 8)); line(c, [[a, b], [a - l * .4, b + l * .5], [a - l * .75, b + l]], 2.6, col, seed + i); } }
// Handschrift aus Strichen, 1 breit × 1.4 hoch
const G = { 0:[[[.5,0],[.08,.3],[.06,1],[.5,1.4],[.94,1],[.92,.3],[.5,0]]],1:[[[.2,.3],[.55,0],[.55,1.4]]],2:[[[.08,.35],[.3,.02],[.8,.05],[.88,.45],[.45,.95],[.06,1.38]],[[.06,1.38],[.95,1.34]]],3:[[[.1,.12],[.6,0],[.86,.32],[.4,.62]],[[.4,.62],[.95,.8],[.8,1.32],[.08,1.3]]],4:[[[.7,1.4],[.7,0]],[[.7,0],[.04,.95]],[[.04,.95],[1,.9]]],5:[[[.88,.02],[.2,.04]],[[.2,.04],[.14,.6]],[[.14,.6],[.7,.5],[.95,.95],[.6,1.38],[.06,1.26]]],6:[[[.8,.04],[.25,.4],[.08,1],[.45,1.4],[.9,1.08],[.6,.7],[.12,.92]]],7:[[[.06,.05],[.94,.02]],[[.94,.02],[.5,.7],[.36,1.4]]],8:[[[.5,.66],[.12,.38],[.48,0],[.88,.32],[.5,.66],[.06,1.04],[.5,1.4],[.94,1.04],[.5,.66]]],9:[[[.9,.45],[.5,.75],[.1,.42],[.45,0],[.88,.3],[.84,.9],[.4,1.4]]],
T:[[[0,.05],[1,0]],[[.5,.04],[.48,1.4]]],H:[[[.06,0],[.08,1.4]],[[.92,0],[.9,1.4]],[[.08,.72],[.9,.66]]],U:[[[.06,0],[.08,.95],[.5,1.4],[.9,.95],[.92,0]]],M:[[[.02,1.4],[.12,0]],[[.12,0],[.5,.85]],[[.5,.85],[.9,0]],[[.9,0],[1,1.4]]],P:[[[.1,1.4],[.1,0]],[[.1,.02],[.85,.08],[.9,.62],[.12,.8]]],I:[[[.5,0],[.5,1.4]]],L:[[[.12,0],[.1,1.36]],[[.1,1.36],[.9,1.32]]],D:[[[.1,0],[.1,1.38]],[[.1,.02],[.85,.2],[.92,1],[.1,1.38]]],A:[[[.02,1.4],[.5,0]],[[.5,0],[1,1.4]],[[.2,.95],[.82,.9]]],W:[[[0,0],[.24,1.4]],[[.24,1.4],[.5,.5]],[[.5,.5],[.78,1.4]],[[.78,1.4],[1,0]]],N:[[[.08,1.4],[.1,0]],[[.1,0],[.88,1.36]],[[.88,1.36],[.9,0]]],Z:[[[.06,.04],[.92,0]],[[.92,0],[.06,1.38]],[[.06,1.38],[.96,1.34]]],'!':[[[.5,0],[.46,.9]],[[.46,1.3],[.48,1.4]]],'×':[[[.15,.5],[.85,1.2]],[[.85,.5],[.15,1.2]]],' ':[] };
export const textW = (s, z) => [...s].reduce((a, ch) => a + (ch === 'I' || ch === '!' ? .62 : ch === ' ' ? .6 : 1.24) * z, 0) - .24 * z;
export function text(c, s, x, y, z, o = {}) { // mittig
  let px = x - textW(s, z) / 2; const w = z * (o.weight || .27); c.save(); c.lineCap = c.lineJoin = 'round';
  for (const pass of [0, 1, 2]) { let q = px; [...s].forEach((ch, i) => { const nar = ch === 'I' || ch === '!'; c.save(); c.translate(q - (nar ? .2 * z : 0), y - z * .7 + (hash(i, 5) - .5) * z * .14); c.rotate((hash(i, 2) - .5) * .13);
      for (const st of G[ch] || []) { const p = smooth(st, false, 6); if (pass === 0) { c.strokeStyle = o.ink || C.ink; c.lineWidth = w + z * .3; } else if (pass === 1) { c.strokeStyle = o.low || o.fill || C.white; c.lineWidth = w; } else { c.strokeStyle = o.fill || C.white; c.lineWidth = w * .72; }
        const dy = pass === 0 ? z * .04 : pass === 2 ? -w * .1 : 0; c.beginPath(); p.forEach((k, j) => j ? c.lineTo(k[0] * z, k[1] * z + dy) : c.moveTo(k[0] * z, k[1] * z + dy)); c.stroke(); if (pass === 0) { c.translate(0, z * .1); c.stroke(); c.translate(0, -z * .1); } }
      c.restore(); q += (nar ? .62 : ch === ' ' ? .6 : 1.24) * z; }); }
  c.restore();
}
