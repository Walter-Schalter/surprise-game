// Werkzeug für den Dachboden: alles leicht schief, wie von Hand gesägt. Festes wird einmal gemalt und danach nur noch gezeigt.
import { part, ink, el, P } from './pen.js';
export const GROUND = 580; // Boden der Stationen im Raum. Nods Füße stehen meist bei 600, also 20 tiefer und damit davor
export const SPOTS = { stall:300, junk:640, bench:930, sewer:1190, quilt:1560, bed:1960 };
export const rnd = s => () => (s = s * 48271 % 2147483647) / 2147483647;
export const TAU = 6.2832, mix = (a, b, k) => a + (b - a) * k;
const n1 = v => Math.round(v * 10) / 10;
// Geschlossene Form aus Ecken: Kanten leicht gebogen, Ecken weich. j = wie krumm, r = wie rund
export function shape(R, pts, j = 1.6, r = 4) { const q = pts.map(([x, y]) => [x + (R() - .5) * j, y + (R() - .5) * j]); let d = ''; q.forEach((a, i) => { const b = q[(i + 1) % q.length], z = q[(i + 2) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, M = Math.hypot(z[0] - b[0], z[1] - b[1]) || 1, k = Math.min(.4, r / L), m = Math.min(.4, r / M), o = (R() - .5) * j, at = (p, s, u) => [mix(p[0], s[0], u), mix(p[1], s[1], u)], s = at(a, b, k), e = at(a, b, 1 - k), f = at(b, z, m), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  if (!i) d += `M${n1(s[0])} ${n1(s[1])}`; d += `Q${n1((s[0] + e[0]) / 2 + nx * o)} ${n1((s[1] + e[1]) / 2 + ny * o)} ${n1(e[0])} ${n1(e[1])}Q${n1(b[0])} ${n1(b[1])} ${n1(f[0])} ${n1(f[1])}`; }); return d + 'Z'; }
export const slab = (R, x, y, w, h, j = 1.6, r = 4) => shape(R, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], j, r);
// Ein Brett mit eigener Maserung, Astloch, Nägeln und Macken. up = steht senkrecht
export function plank(c, R, x, y, w, h, { f, hi, lo, l, up = false, j = 2.4, r = 3, lw = 2, knot = .4, nails = true, grain = 1, worn = true } = {}) {
  const d = slab(R, x, y, w, h, j, r), s = [], L = up ? h : w, W = up ? w : h, pt = (a, b) => up ? `${n1(x + b)} ${n1(y + a)}` : `${n1(x + a)} ${n1(y + b)}`;
  s.push([up ? `M${x - 4} ${y - 4}h${4 + w * .2}v${h + 8}h${-4 - w * .2}Z` : `M${x - 4} ${y - 4}h${w + 8}v${4 + h * .2}h${-w - 8}Z`, hi], [up ? `M${x + w * .84} ${y - 4}h${w}v${h + 8}h${-w}Z` : `M${x - 4} ${y + h * .8}h${w + 8}v${h}h${-w - 8}Z`, lo]);
  for (let i = 0; i < L / 90 * grain + 1; i++) { const a = R() * L * .8, b = W * (.2 + R() * .64), len = 30 + R() * Math.min(150, L * .5), k = (R() - .5) * 5; s.push([`M${pt(a, b)}Q${pt(a + len * .5, b + k)} ${pt(a + len, b + (R() - .5) * 3)}`, R() < .7 ? lo : hi, .9 + R() * 1.1]); }
  if (R() < knot && L > 60 && W > 14) { const a = L * (.15 + R() * .7), b = W * (.36 + R() * .28), q = Math.min(6.5, W * .16) * (.7 + R() * .5), [px, py] = up ? [x + b, y + a] : [x + a, y + b]; const open = R() < .4, t = R() - .5, g = (k, o = 0) => el(px + o, py + o * .6, up ? q * k : q * k * 1.7, up ? q * k * 1.7 : q * k, t); s.push([g(1.8), lo, 1.2]); if (open) s.push([g(1), l], [g(.5, 1.5), lo]); else s.push([g(1), lo], [g(.55), hi, 1.1]); s.push([`M${pt(a - q * 5, b - q * 1.5)}Q${pt(a, b - q * 3.4)} ${pt(a + q * 5, b - q * 1.4)}M${pt(a - q * 5, b + q * 1.5)}Q${pt(a, b + q * 3.4)} ${pt(a + q * 5, b + q * 1.6)}`, lo, 1.2]); }
  part(c, d, { f, s }); ink(c, d, l, lw);
  if (worn && R() < .45) { const a = L * R() * .7 + 8, e = R() < .5 ? 0 : W; ink(c, `M${pt(a, e)}l${up ? (e ? -4 : 4) + ' ' + (6 + R() * 9) : (6 + R() * 9) + ' ' + (e ? -4 : 4)}l${up ? (e ? 3 : -3) + ' ' + 8 : 8 + ' ' + (e ? 3 : -3)}`, l, 1.4); } // abgesplitterte Kante
  if (nails) for (const a of [9, L - 9]) for (const b of W > 34 ? [W * .26, W * .74] : [W * .5]) { const [px, py] = up ? [x + b, y + a] : [x + a, y + b], q = R() * 2 - 1; c.fillStyle = l; c.fill(el(px + q, py + q, 1.9)); c.fillStyle = 'rgba(255,236,206,.28)'; c.fill(el(px + q - .5, py + q - .6, .8)); } }
export const soft = (c, x, y, rx, ry, col, a) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.45, `rgba(${col},${a * .48})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); };
export const shade = (c, x, y, rx, ry = rx * .17, a = .5) => { soft(c, x, y, rx * 1.2, ry * 1.6, '12,5,14', a); c.fillStyle = `rgba(12,5,14,${a * .5})`; c.fill(el(x, y, rx, ry)); };
export const at = (c, x, y, fn, r = 0, sx = 1, sy = sx) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (sx !== 1 || sy !== 1) c.scale(sx, sy); fn(c); c.restore(); };
// Einmal malen, dann zeigen. Bis zu zwei Schärfen je Bild bleiben liegen, etwa vor und nach dem Drehen des Handys
const store = new Map(), sheet = (w, h) => Object.assign(document.createElement('canvas'), { width:Math.ceil(w), height:Math.ceil(h) });
export function once(c, key, x, y, w, h, draw, max = 3) { const m = c.getTransform(), K = Math.max(.25, Math.min(max, Math.ceil(Math.hypot(m.a, m.b) * 4 - .01) / 4)); let L = store.get(key); if (!L) store.set(key, L = []); const need = Math.hypot(m.a, m.b); let e = L.find(q => q.K >= Math.min(max, need) * .97 && q.K <= Math.max(.25, need) * 1.7);
  if (!e) { const v = sheet(w * K, h * K), q = v.getContext('2d'); q.scale(K, K); q.translate(-x, -y); q.lineCap = q.lineJoin = 'round'; draw(q); e = { K, v }; L.unshift(e); if (L.length > 2) L.pop(); } c.drawImage(e.v, x, y, e.v.width / e.K, e.v.height / e.K); }
export const forget = () => store.clear();
// Flamme und Kerzenstummel
export function flame(c, x, y, t, z = 1) { const w = Math.sin(t * 7) * 1.5 + Math.sin(t * 17.3) * .7, h = 1 + Math.sin(t * 9.1) * .05; at(c, x, y, () => { part(c, `M0 1C-8-2-7-13 ${w}-24C7-13 8-2 0 1Z`, { f:'#f2a03e', l:'#a4521f', w:1.5 }); c.fillStyle = '#ffe8a4'; c.fill(el(w * .15, -6, 3, 5.6)); }, 0, z, z * h); }
export function stub(c, x, y, h = 18, w = 12) { part(c, `M${x - w / 2} ${y}V${y - h + 2}Q${x - w * .2} ${y - h - 3} ${x + w / 2} ${y - h}V${y}Q${x} ${y + 3} ${x - w / 2} ${y}Z`, { f:'#f3e4c4', l:'#6b4a30', w:1.8, s:[[`M${x + w * .12} ${y - h - 6}h${w}v${h + 10}h${-w}Z`, '#d8bf92'], [`M${x - w * .5} ${y - h}q${w * .2} 3 ${w * .15} ${h * .5}`, '#fffaea', 2]] }); ink(c, `M${x} ${y - h}v-4`, '#4a342a', 1.6); }
export { part, ink, el, P };
