// Zeichenwerkzeug: weiche Formen, dünne Kontur in dunkler Eigenfarbe, eine Schattenform, ein Lichtfleck.
export const el = (x, y, rx, ry = rx, a = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, a, 0, 7); return p; };
export const P = d => typeof d === 'string' ? new Path2D(d) : d;
// o: f Füllung, l Linie, w Linienstärke, s [[Form, Farbe], …] innerhalb der Fläche
export function part(c, d, o) { const p = P(d); if (o.f) { c.fillStyle = o.f; c.fill(p); } if (o.s) { c.save(); c.clip(p); for (const [q, col, w] of o.s) { if (w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(P(q)); } else { c.fillStyle = col; c.fill(P(q)); } } c.restore(); }
  if (o.l) { c.strokeStyle = o.l; c.lineWidth = o.w || 2.4; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } }
export const ink = (c, d, col, w = 2.2) => part(c, d, { l:col, w });
export const eyes = (c, x, y, gap, r = 3, col = '#2b1d22') => { for (const s of [-1, 1]) { c.fillStyle = col; c.fill(el(x + s * gap, y, r, r * 1.28)); c.fillStyle = 'rgba(255,250,240,.9)'; c.fill(el(x + s * gap + r * .3, y - r * .5, r * .34)); } };
// Wolkenrand aus weichen Bögen
export function cloud(x, y, rx, ry, n, bulge = .3, turn = 0) { let d = ''; for (let i = 0; i <= n; i++) { const a = turn + i / n * 6.2832, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; if (!i) d = `M${px} ${py}`; else { const m = a - 3.1416 / n, q = 1 + bulge * 2; d += `Q${x + Math.cos(m) * rx * q} ${y + Math.sin(m) * ry * q} ${px} ${py}`; } } return d + 'Z'; }
// Einmal zeichnen, danach nur noch als Bild bewegen. white = weißer Umriss für Treffer.
export function bake(fn, x0, y0, w, h, K) { const mk = () => { const v = document.createElement('canvas'); v.width = Math.ceil(w * K); v.height = Math.ceil(h * K); return v; };
  const a = mk(), c = a.getContext('2d'); c.scale(K, K); c.translate(-x0, -y0); fn(c); const m = mk(), d = m.getContext('2d'); d.drawImage(a, 0, 0); d.globalCompositeOperation = 'source-in'; d.fillStyle = '#fffaf0'; d.fillRect(0, 0, 9999, 9999);
  const g = mk(), e = g.getContext('2d'); for (let i = 0; i < 20; i++) e.drawImage(m, Math.cos(i * .314) * 4.2 * K, Math.sin(i * .314) * 4.2 * K); return { a, g, x0, y0, w, h }; }
export const put = (c, s, white) => c.drawImage(white ? s.g : s.a, s.x0, s.y0, s.w, s.h);
const G = { 0:'M0-9C5-9 6-5 6 0S5 9 0 9-6 5-6 0-5-9 0-9Z', 1:'M-3-6L1-9V9', 2:'M-5-5C-4-10 5-10 5-4C5 0-2 4-5.500 9H6', 3:'M-5-7C-1-11 5-9 5-5S1-.5-1-.5C3-.5 6 1 6 4.500S0 11-5.500 7', 4:'M3 9V-9L-6 4H6.500', 5:'M5-9H-4L-5-1C0-3 6-1 6 4S0 11-5 7', 6:'M4-9C-2-7-6-1-6 4S-3 9 0 9 6 7 6 3.500-1-3-5 2', 7:'M-6-9H6C2-4-1 2-1 9', 8:'M0-9C6-9 6-1 0-1S-6-9 0-9ZM0-1C8-1 8 9 0 9S-8-1 0-1Z', 9:'M5-2C2 2-6 1-6-4S0-10 3-8 7 3-1 9' };
export function digits(c, s, x, y, z = 1, col = '#fff6e4', edge = '#2c1f28') { s = String(s); c.save(); c.translate(x, y); c.scale(z, z); c.lineCap = c.lineJoin = 'round'; for (const [q, w] of [[edge, 8], [col, 3.500]]) { c.strokeStyle = q; c.lineWidth = w; [...s].forEach((g, i) => { c.save(); c.translate((i - (s.length - 1) / 2) * 16, 0); c.stroke(P(G[g])); c.restore(); }); } c.restore(); }
