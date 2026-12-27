// Nod, Sockodile, Grumbun, Effekte. Alle Figuren blicken nach rechts, Ursprung = Bodenpunkt.
import { C, shape, line, blob, puff, outline, smooth, trace, hatch } from './ink.js';
const ease = x => x * x * (3 - 2 * x);
const { sin, cos, PI, max, min, abs } = Math;
export const groundShadow = (c, rx, ry, a = .42) => { c.save(); c.globalAlpha = a; c.fillStyle = '#231a3a'; c.beginPath(); c.ellipse(6, 4, rx, ry, 0, 0, 7); c.fill(); c.globalAlpha = a * .8; hatch(c, rx * .35, ry * .1, rx * .75, 5, 12, '#231a3a', 5); c.restore(); };
export function pillow(c, sq = 0, seed = 1) { // Mitte im Ursprung; sq: Quetschung
  const w = 47 * (1 + sq * .22), h = 35 * (1 - sq * .3), b = 1 + sq * .25;
  shape(c, [[-w * 1.12, -h * 1.16], [-w * .5, -h * .98 * b], [0, -h * 1.08 * b], [w * .55, -h * .95 * b], [w * 1.14, -h * 1.12], [w * 1.0, -h * .4], [w * 1.03, h * .35], [w * 1.13, h * 1.15], [w * .5, h * 1.0 * b], [-w * .1, h * 1.1 * b], [-w * .55, h * .97 * b], [-w * 1.13, h * 1.13], [-w * 1.0, h * .4], [-w * 1.04, -h * .4]],
    { fill:'#fff6e2', shade:'#c9b9dd', light:'#ffffff', off:[-8, -9], w:5.4, seed, draw: k => {
      k.strokeStyle = '#6fa8d8'; k.lineWidth = 6; for (const x of [-32, -13, 6, 25]) { k.beginPath(); k.moveTo(x - 5, -60); k.quadraticCurveTo(x + 7 + sq * 8, 0, x - 5, 60); k.stroke(); }
      k.strokeStyle = '#a9cfec'; k.lineWidth = 2; for (const x of [-24, -5, 14, 33]) { k.beginPath(); k.moveTo(x - 5, -60); k.quadraticCurveTo(x + 7 + sq * 8, 0, x - 5, 60); k.stroke(); } } });
  shape(c, [[-22, 4], [-3, 2], [-1, 20], [-21, 22]], { fill:'#ff8f6b', shade:'#d58a9a', w:3, seed:seed + 3 }); // Flicken
  c.strokeStyle = C.cream; c.lineWidth = 2; c.setLineDash([4, 3]); c.strokeRect(-18, 7, 13, 10); c.setLineDash([]);
  for (const [x, y, d] of [[-w, -h, 1], [w, -h, -1], [w, h, -1], [-w, h, 1]]) line(c, [[x * .98, y * .9], [x * .84 , y * .72], [x * .7, y * .68]], 3, C.ink, 4 + d);
}
const hand = (c, x, y, s = 7.5) => shape(c, blob(x, y, s, s * .92, 7, .1, 4), { fill:'#ffd9b0', shade:'#e0a0a0', off:[-3, -3], w:3.6 });
// pose: t Zeit, walk 0..1, sw -1 ruhig sonst Schlagfortschritt 0..1, tail Kettenpunkte (lokal), blink, look
export function nod(c, P) {
  const { t, walk = 0, sw = -1, lag, seed = 1, hurt = 0 } = P, step = sin(t * 13) * walk, bob = abs(cos(t * 13)) * 5 * walk + sin(t * 2.6) * 1.3 * (1 - walk);
  // Schlagkurve: ausholen -> durchziehen -> nachschwingen
  const REST = -2.42; let ang = REST + sin(t * 2.6) * .05 + step * .05, lean = walk * .07, sq = 0, px = -33, py = -48;
  if (sw >= 0) { const k = sw < .3 ? sw / .3 : 0, e = x => 1 - (1 - x) ** 3;
    if (sw < .3) { ang = REST - .45 * e(k); lean = -.2 * e(k); } else if (sw < .5) { const u = (sw - .3) / .2; ang = REST - .45 + 3.35 * u; lean = -.2 + .5 * u; sq = sin(u * PI) * .8; } else { const u = ease((sw - .5) / .5); ang = .48 + (REST - .48) * u; lean = .3 * (1 - u); sq = .3 * (1 - u) * cos(u * 14); } }
  const front = sw > .36 && sw < .74;
  const arm = () => { c.save(); c.translate(-1, -45); c.rotate(ang); const R = 60 + sq * 14; c.save(); c.translate(R, 0); c.rotate((front ? 1.35 : 1.75) + sq * .4); pillow(c, sq, seed); c.restore(); line(c, [[2, 0], [10, 3], [19, 1]], 20, C.ink); line(c, [[2, 0], [10, 3], [19, 1]], 13, '#5f7ae0'); hand(c, 23, 1, 8.5); c.restore(); };
  groundShadow(c, 40, 13);
  c.save(); c.rotate(lean);
  if (!front) { c.save(); c.translate(0, -bob); arm(); c.restore(); }
  // Zipfel der Mütze (hinter dem Körper), Kette aus tail
  const hatTop = [-7, -122 - bob];
  if (lag) { const q = [hatTop, ...[[-24, -17], [-44, -24], [-64, -19], [-78, -3], [-84, 17], [-83, 34]].map(([x, y], i) => { const u = ((i + 1) / 6) ** 1.4; return [hatTop[0] + x + lag[0] * u + sin(t * 3.1 - i * .7) * 4 * u, hatTop[1] + y + lag[1] * u + cos(t * 3.1 - i * .7) * 4 * u]; })], s = smooth(q, false, 6), n = s.length, L = [], R = []; s.forEach((a, i) => { const b = s[min(n - 1, i + 1)], z = s[max(0, i - 1)], l = Math.hypot(b[0] - z[0], b[1] - z[1]) || 1, w = 17 * (1 - i / n) ** .7 + 4; L.push([a[0] + (b[1] - z[1]) / l * w, a[1] - (b[0] - z[0]) / l * w]); R.push([a[0] - (b[1] - z[1]) / l * w, a[1] + (b[0] - z[0]) / l * w]); });
    shape(c, [...L, ...R.reverse()], { raw:1, fill:'#ffbe2e', shade:'#e58a5a', light:'#ffe58a', off:[-4, -5], w:5, seed, draw: k => { k.strokeStyle = '#f0832e'; k.lineWidth = 7; for (let i = 7; i < n - 2; i += 7) { k.beginPath(); k.moveTo(...L[i]); k.lineTo(...R[R.length - 1 - i]); k.stroke(); } } });
    const e = q.at(-1); c.save(); c.translate(e[0], e[1] + 5); c.rotate(.3 + sin(t * 4) * .14); moon(c, 19); c.restore(); }
  // Pantoffeln
  for (const s of [-1, 1]) { const f = s * step, x = s * 13 + f * 12, y = -4 - max(0, f) * 9; shape(c, [[x - 12, y + 1], [x - 9, y - 9], [x + 3, y - 11], [x + 17, y - 6], [x + 20, y + 2], [x + 6, y + 5]], { fill:'#e8574e', shade:'#b06a8c', light:'#ff9b7e', off:[-3, -4], w:4.2, seed:seed + 2 }); shape(c, blob(x + 15, y - 5, 5, 5, 6), { fill:C.white, shade:'#c9b9dd', off:[-2, -2], w:2.8 }); }
  c.translate(0, -bob);
  // Mantel
  shape(c, [[-16, -56], [4, -60], [20, -54], [27, -30], [30, -8], [12, -3], [-10, -3], [-30, -8], [-26, -32]], { fill:'#4a63c4', shade:'#7466a8', light:'#8fb0ff', off:[-8, -6], w:5.2, seed, draw: k => { k.fillStyle = '#f3d08a'; k.fillRect(-40, -13, 80, 5); k.fillStyle = '#3a4ea6'; k.fillRect(9, -60, 4, 60); } });
  for (const y of [-39, -24]) shape(c, blob(15, y, 4.2, 4.2, 6), { fill:'#ffd45e', w:2.6 });
  shape(c, [[-20, -33], [-8, -34], [-7, -21], [-19, -20]], { fill:'#ff9d5c', shade:'#d58a9a', off:[-2, -2], w:2.8, seed:7 });
  // Schal
  shape(c, [[-22, -58], [0, -52], [25, -58], [24, -48], [0, -42], [-22, -48]], { fill:'#e8574e', shade:'#b06a8c', light:'#ff9b7e', off:[-3, -4], w:4, seed:seed + 1 });
  // Gesicht
  shape(c, [[-29, -80], [-18, -97], [4, -100], [27, -93], [34, -76], [27, -59], [6, -52], [-18, -56]], { fill:'#ffe0b8', shade:'#e7a7a4', light:'#fff4dc', off:[-6, -6], w:5, seed });
  c.fillStyle = '#ff9a86'; c.globalAlpha = .75; for (const [x, y] of [[-3, -66], [29, -67]]) { c.beginPath(); c.ellipse(x, y, 6, 3.6, 0, 0, 7); c.fill(); } c.globalAlpha = 1;
  const bl = (t % 3.1) < .11 ? .12 : 1, fierce = sw >= 0 && sw < .75;
  for (const x of [6, 24]) { c.fillStyle = C.ink; c.beginPath(); c.ellipse(x, -76, 4.9, 7.8 * bl, .04, 0, 7); c.fill(); if (bl > .5) { c.fillStyle = C.white; c.beginPath(); c.arc(x + 1.7, -79.5, 2.1, 0, 7); c.fill(); c.beginPath(); c.arc(x - 1.4, -73, 1.1, 0, 7); c.fill(); } }
  if (fierce) { line(c, [[-1, -90], [11, -85]], 5); line(c, [[31, -90], [20, -85]], 5); shape(c, blob(17, -61, 5.5, 5, 7), { fill:'#8c2f4c', w:3 }); }
  else line(c, [[10, -63], [15, -60.5], [21, -63.5]], 3.6);
  shape(c, blob(17, -69, 3.6, 2.8, 6), { fill:'#ff9b7e', w:2.2 });
  // Mütze
  shape(c, [[-33, -84], [-34, -103], [-24, -122], [-8, -133], [8, -127], [22, -113], [33, -94], [20, -91], [-6, -90]], { fill:'#ffbe2e', shade:'#e58a5a', light:'#ffe99a', off:[-8, -8], w:5.4, seed, draw: k => { k.strokeStyle = '#f0832e'; k.lineWidth = 8; for (const y of [0, 21]) { k.beginPath(); k.moveTo(-40, -102 - y); k.quadraticCurveTo(0, -113 - y * 1.1, 40, -98 - y * 1.2); k.stroke(); } } });
  shape(c, [[-37, -85], [-31, -96], [-14, -98], [4, -100], [22, -99], [36, -92], [39, -83], [31, -79], [14, -85], [-6, -86], [-24, -81], [-34, -77]], { fill:'#fff3d6', shade:'#d3bfd8', light:'#fff', off:[-3, -5], w:5, seed:seed + 5 });
  for (let i = 0; i < 5; i++) line(c, [[-25 + i * 13, -92 + abs(i - 2) * 1.2], [-22 + i * 13, -88 + abs(i - 2) * 1.2]], 2.6, '#b9a4c6', i);
  if (front) arm(); else { shape(c, blob(-21, -40, 9, 11, 7), { fill:'#5f7ae0', shade:'#7466a8', off:[-3, -3], w:4 }); }
  { const h = front ? [-20, -30] : [31, -36 + step * 3]; line(c, [[front ? -14 : 19, -46], [(front ? -20 : 28), -44], h], 17, C.ink); line(c, [[front ? -14 : 19, -46], [(front ? -20 : 28), -44], h], 11, '#5f7ae0'); hand(c, h[0], h[1] + 3, 7.5); }
  c.restore();
}
export function moon(c, r) { shape(c, [[r * .3, -r], [-r * .55, -r * .72], [-r, 0], [-r * .55, r * .74], [r * .35, r], [r * .72, r * .72], [r * .02, r * .42], [-r * .16, 0], [r * .02, -r * .42], [r * .72, -r * .74]], { fill:'#fff3a8', shade:'#ffc56b', light:'#fff', off:[-2, -3], w:3.6, n:5 }); }
// flash 0..1 weißer Umriss, sq Quetschung
const flashRim = (c, p, f, w = 13) => { if (f <= 0) return; c.save(); c.lineJoin = 'round'; c.strokeStyle = '#fffdf2'; c.lineWidth = w * min(1, f * 1.6) + 4; trace(c, p); c.stroke(); c.restore(); };
export function sockodile(c, { t, open = .3, flash = 0, sq = 0, walk = 1, seed = 1, wind = 0 }) {
  groundShadow(c, 72, 16); const s = sin(t * 9), hop = abs(s) * 6 * walk; c.save(); c.translate(0, -hop); c.scale(1 + sq * .25 - wind * .1, 1 - sq * .28 + wind * .06);
  // Wäscheklammer-Beine
  for (const [x, k] of [[-20, -1], [22, -1], [-36, 1], [6, 1]]) { const a = s * k * .34 * walk; c.save(); c.translate(x, -27); c.rotate(a); shape(c, [[-7, -8], [7, -8], [8, 6], [7, 28], [2.5, 29], [.5, 13], [-1.5, 13], [-3, 29], [-7.5, 28], [-8, 6]], { fill:k > 0 ? '#d99a55' : '#b97a45', shade:'#a87078', light:'#ffd694', off:[-3, -3], w:4, seed:seed + 1, raw:1 }); line(c, [[-11, 5], [11, 4]], 7, C.ink); line(c, [[-10, 5], [10, 4]], 3.6, '#dfe6f5'); c.restore(); }
  const j = open * 24, wag = sin(t * 7) * 5; c.translate(0, -13);
  // Körper: Strumpf, Zehe als Schwanz oben links, Ferse als Buckel, Bund als Maul rechts
  const up = [[-60, -29], [-83, -46], [-93, -72 + wag], [-82, -91 + wag], [-63, -87 + wag * .6], [-55, -68], [-36, -66], [-14, -83], [10, -83], [30, -78 - j * .55], [58, -80 - j]];
  const body = [...up, [66, -66 - j], [50, -48 - j * .2], [40, -40], [54, -31 + j * .22], [66, -17 + j * .3], [56, -8 + j * .28], [26, -14], [-16, -15], [-42, -18]];
  const P = smooth(body); flashRim(c, P, flash);
  shape(c, body, { fill:'#ff5f4a', shade:'#c65c86', light:'#ffb08a', off:[-9, -10], w:6, seed, draw: k => {
    k.strokeStyle = '#fff0cf'; k.lineWidth = 11; for (const [x, b] of [[-39, -9], [-14, -4], [11, 3]]) { k.beginPath(); k.moveTo(x - 3, -100); k.quadraticCurveTo(x + 9 + b, -50, x - 1, 0); k.stroke(); }
    k.fillStyle = '#1fb5a8'; k.beginPath(); k.ellipse(-83, -84 + wag, 25, 20, .5, 0, 7); k.fill(); k.beginPath(); k.ellipse(-2, -91, 21, 16, 0, 0, 7); k.fill();
    k.strokeStyle = '#0f8580'; k.lineWidth = 2; k.setLineDash([5, 4]); k.beginPath(); k.ellipse(-2, -91, 17, 12, 0, 0, 7); k.stroke(); k.beginPath(); k.ellipse(-83, -84 + wag, 21, 16, .5, 0, 7); k.stroke(); k.setLineDash([]); } });
  // Rachen
  shape(c, [[63, -69 - j], [48, -50 - j * .3], [37, -40], [49, -31 + j * .22], [62, -18 + j * .3], [69, -40]], { fill:'#5a1638', w:3.4, seed:seed + 2, draw: k => { k.fillStyle = '#ff8aa0'; k.beginPath(); k.ellipse(61, -24 + j * .22, 17, 9, -.35, 0, 7); k.fill(); } });
  // Bund-Lippen mit Rippen
  const lip = (a, b, th, f) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), n = [-d[1] / l * th, d[0] / l * th]; shape(c, [[a[0] - n[0], a[1] - n[1]], [(a[0] + b[0]) / 2 - n[0] * 1.15, (a[1] + b[1]) / 2 - n[1] * 1.15], [b[0] - n[0], b[1] - n[1]], [b[0] + d[0] / l * 7, b[1] + d[1] / l * 7], [b[0] + n[0], b[1] + n[1]], [(a[0] + b[0]) / 2 + n[0], (a[1] + b[1]) / 2 + n[1]], [a[0] + n[0], a[1] + n[1]]], { fill:'#1fb5a8', shade:'#5a78a8', light:'#8df0d8', off:[-3, -4], w:4.6, seed:seed + 3 });
    for (let i = 1; i < 5; i++) { const u = i / 5; line(c, [[a[0] + d[0] * u - n[0] * .75, a[1] + d[1] * u - n[1] * .75], [a[0] + d[0] * u + n[0] * .7, a[1] + d[1] * u + n[1] * .7]], 2.6, '#0d6f70', i); }
    for (let i = 0; i < 3; i++) { const u = .3 + i * .3, x = a[0] + d[0] * u + n[0] * f * .9, y = a[1] + d[1] * u + n[1] * f * .9; shape(c, [[x - 6, y - f * 1], [x + 6, y - f * 1], [x + 1, y + f * 13]], { fill:'#fffaf0', shade:'#c9b9dd', off:[-2, -2], w:3, raw:1 }); } };
  lip([38, -53 - j * .16], [70, -76 - j], 9, 1); lip([38, -29 + j * .1], [70, -13 + j * .3], 8, -1);
  // Knopfaugen, verschieden groß
  const eye = (x, y, r, col) => { shape(c, blob(x, y, r, r, 9), { fill:col, shade:'#b89ac0', light:'#fff', off:[-3, -3], w:4.2 }); if (flash > .3) { line(c, [[x - r * .5, y - r * .5], [x + r * .5, y + r * .5]], 4.5); line(c, [[x + r * .5, y - r * .5], [x - r * .5, y + r * .5]], 4.5); } else for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { c.fillStyle = C.ink; c.beginPath(); c.arc(x + 1 + a * r / 11, y + b * r / 11, r * .15, 0, 7); c.fill(); } };
  eye(17, -86 - j * .3, 14, '#ffd84d'); eye(41, -87 - j * .62, 10.5, '#eaf4ff'); line(c, [[1, -106 - j * .3], [16, -103 - j * .34], [28, -95 - j * .4]], 7); line(c, [[54, -101 - j * .66], [43, -101 - j * .64], [34, -95 - j * .55]], 6);
  // Loser Faden
  line(c, [[-60, -58], [-68, -40], [-58, -30 + wag], [-70, -20]], 3.4, '#ffb08a', 2); c.restore();
}
export function grumbun(c, { t, flash = 0, sq = 0, walk = 1, seed = 1, air = 0 }) {
  const s = sin(t * 11), hop = abs(s) * 12 * walk; groundShadow(c, 36 - hop * .5, 11 - hop * .2); c.save(); c.translate(0, -hop - air); const st = (abs(s) - .4) * .12 * walk; c.scale(1 + sq * .32 - st, 1 - sq * .34 + st);
  for (const x of [-15, 14]) shape(c, blob(x, -3, 12, 7, 7), { fill:'#178f95', shade:'#8a7ab8', w:4.2, off:[-3, -3] });
  const ear = (x, r, l, bend) => { c.save(); c.translate(x, -56); c.rotate(r + s * .1 * walk); shape(c, [[-9, 6], [-12, -l * .5], [-5 + bend * .5, -l], [7 + bend, -l * .9 + abs(bend) * .5], [10 + bend * .3, -l * .45], [9, 6]], { fill:'#25c9bd', shade:'#7a86c8', light:'#a4f7e4', off:[-4, -5], w:5, seed }); shape(c, [[-4, 0], [-5, -l * .48], [bend * .4, -l * .78], [5 + bend * .3, -l * .45], [4, 0]], { fill:'#ff8fb0', w:0 }); c.restore(); };
  ear(-13, -.34, 41, 0); ear(14, .3, 37, 17);
  const F = []; const n = 17; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI - PI / 2, a2 = (i + .5) / n * 2 * PI - PI / 2, k = 1 + .05 * sin(i * 2.7 + t * 5); F.push([cos(a) * 32, -33 + sin(a) * 28], [cos(a2 + .08) * 40 * k, -33 + sin(a2 + .08) * 35 * k]); }
  const P = smooth(F, true, 3); flashRim(c, P, flash);
  shape(c, F, { n:3, fill:'#25c9bd', shade:'#7a86c8', light:'#b4ffe9', off:[-9, -9], w:5.4, seed, draw: k => { k.fillStyle = '#c9fff0'; k.globalAlpha = .9; k.beginPath(); k.ellipse(9, -16, 21, 15, 0, 0, 7); k.fill(); k.globalAlpha = 1; } });
  for (const [x, y] of [[-24, -42], [-27, -28], [-19, -17], [-14, -52]]) line(c, [[x, y], [x + 4, y + 5], [x + 9, y + 4]], 3, '#0e7f86', x);
  for (const [x, r] of [[0, 8.5], [21, 7.5]]) { shape(c, blob(x, -39, r, r * 1.08, 8), { fill:C.white, shade:'#c9b9dd', off:[-2, -3], w:3.4 }); if (flash > .3) { line(c, [[x - 4, -43], [x + 3, -39], [x - 4, -35]], 4); } else { c.fillStyle = C.ink; c.beginPath(); c.arc(x + 2.6, -37.5, 3.8, 0, 7); c.fill(); c.fillStyle = C.white; c.beginPath(); c.arc(x + 3.8, -39, 1.3, 0, 7); c.fill(); } }
  line(c, [[-10, -53], [0, -50], [8, -44]], 6.5); line(c, [[32, -51], [23, -49], [15, -44]], 6.5);
  shape(c, blob(12, -29, 4.2, 3, 6), { fill:'#ff6f98', w:2.8 }); line(c, [[0, -20], [6, -24], [13, -22], [20, -25], [25, -20]], 4.2); shape(c, [[4, -22], [12, -23], [8, -12]], { raw:1, fill:C.white, w:3 });
  c.restore();
}
export const fluff = (c, r, col, seed, spin) => { c.save(); c.rotate(spin); shape(c, puff(0, 0, r, 6, seed), { raw:1, fill:col[0], shade:col[1], light:col[2], la:.8, off:[-r * .28, -r * .32], w:r * .3, seed }); line(c, [[-r * .3, -r * .1], [0, -r * .32], [r * .28, -r * .05]], r * .17, col[1], seed); c.restore(); };
export function feather(c, s) { shape(c, [[-17 * s, 3 * s], [-8 * s, -6 * s], [8 * s, -7 * s], [18 * s, -2 * s], [9 * s, 5 * s], [-6 * s, 6 * s]], { fill:C.white, shade:'#b9b4e0', off:[-1, -3], w:3 * s + .6 }); line(c, [[-22 * s, 5 * s], [-4 * s, 0], [13 * s, -2 * s]], 2.4 * s, '#8b7fb0'); }
export function button(c, r) { shape(c, blob(0, 0, r, r, 9), { fill:'#ffd34a', shade:'#ec8f5a', light:'#fff6b0', off:[-3, -4], w:4 }); shape(c, blob(0, 0, r * .62, r * .62, 8), { fill:'#ffc02e', w:2.2, ink:'#a65a32' }); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.fillStyle = C.ink; c.beginPath(); c.arc(a * r * .23, b * r * .23, r * .13, 0, 7); c.fill(); } }
// Schlagbogen: Sichel, die sich auflöst
export function swoosh(c, k, big) { const a0 = -2.5 + 2.7 * k ** 1.3, a1 = -2.5 + 3.3 * min(1, .35 + k * 2), R = big ? 128 : 108, L = [], I = []; for (let i = 0; i <= 26; i++) { const u = i / 26, a = a0 + (a1 - a0) * u, th = (big ? 52 : 38) * sin(PI * u ** .55) * (1 - k * .75); L.push([cos(a) * R, sin(a) * R * .82]); I.push([cos(a) * (R - th), sin(a) * (R - th) * .82]); }
  const p = [...L, ...I.reverse()]; c.save(); c.globalAlpha = 1 - k ** 3; c.fillStyle = big ? '#ffe27a' : '#d8e6ff'; trace(c, p); c.fill(); c.save(); c.translate(-3, -3); c.scale(.965, .965); c.fillStyle = C.white; trace(c, p); c.fill(); c.restore(); outline(c, L, big ? 6 : 4.5, 3, C.ink, false); c.restore(); }
export function burst(c, r, k, col = '#ffe27a') { const p = [], n = 11; for (let i = 0; i < n * 2; i++) { const a = i / n * PI + .2, q = i % 2 ? r * (.5 + k * .3) : r * (1 + (i * 37 % 7) / 14); p.push([cos(a) * q, sin(a) * q * .86]); } c.save(); c.scale(1 - k ** 2, 1 - k ** 2); if (k > .97) { c.restore(); return; } shape(c, p, { raw:1, fill:col, w:5 }); c.scale(.62, .62); shape(c, p, { raw:1, fill:C.white, w:0 }); c.restore(); }
