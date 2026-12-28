// Der Held Nod, der müde Wanderer, in Einzelteilen für die Bewegung. Ursprung = Boden zwischen den Füßen, Blick nach rechts.
import { part, ink, el, cloud, shift, bendy } from './pen.js';
const L = '#2a2134', SH = '#2a2236', SL = '#171120', F = '#7b6594', D = '#5a4a72', H = '#a18cba', S = '#e9d3ae';
// Die Mütze ist EIN Stück Stoff. warp biegt alle Punkte links der Falte um so stärker, je näher sie an der Spitze liegen.
const PIV = [-31, -101], warp = (d, a) => { let i = 0, X = 0; return d.replace(/-?\d*\.?\d+/g, (t, o, s) => { const v = +t; if (i++ % 2 === 0) { X = v; const y = +s.slice(o + t.length).match(/-?\d*\.?\d+/)[0]; return ' ' + bend(v, y, a)[0].toFixed(2); } return ' ' + bend(X, v, a)[1].toFixed(2); }); };
const bend = (x, y, a) => { const w = Math.max(0, Math.min(1, (-29 - x) / 24)) ** .8 * a, dx = x - PIV[0], dy = y - PIV[1]; return [PIV[0] + dx * Math.cos(w) - dy * Math.sin(w), PIV[1] + dx * Math.sin(w) + dy * Math.cos(w)]; };
export const CAP_BENDS = [-.42, -.2, 0, .22, .45, .7, .95, 1.2], CAPE = [-.8, -.4, 0, .4, .8, 1.2, 1.6], PILLOW = [-1, -.5, 0, .5, 1], WAVES = 6;
export const LOOKS = ['sleepy', 'wide', 'shut', 'yawn', 'ouch'];
const COAT = 'M-16-54C-25-40-34-22-35-8C-29-2-22-8-16-3C-10 2-5-6 1-3C7 1 12-6 18-3C24 0 29-4 35-9C33-24 25-40 16-54Z';
export const nod = {
  foot(c) { part(c, 'M-8-7C-8-13 5-13 9-8C13-4 11 1 6 1H-5C-9 1-9-4-8-7Z', { f:'#463a56', l:SL, s:[['M-12-3H14V3H-12Z', '#312840'], [el(1, -8, 4, 1.8, .2), '#66587a']] }); },
  coat(c) { part(c, COAT, { f:'#a899bb', l:L, w:2.6, s:[[shift(COAT, 3, 1.5), '#84759a'],
      ['M14-60C21-40 22-18 12 4H46V-60Z', '#665a7e'], // Schatten rechts
      ['M-9-46C-13-32-17-18-19-5C-16-3-12-4-10-4C-9-18-8-32-5-46Z', '#74668a'], ['M4-44C5-30 4-16 2-3L9-4C11-18 10-32 8-44Z', '#74668a'], // Falten im Umhang
      ['M-9-40C-13-28-16-16-18-5M5-40C6-28 5-16 3-4M18-38C22-27 24-17 25-6', '#54486c', 1.7],
      ['M-40-14C-14-5 14-5 40-14', '#d6c6dc', 3.2], ['M-26-33L-13-30L-15-17L-29-20Z', '#b07f5e'], ['M-26-33L-13-30L-15-17L-29-20Z', S, 1.5]] }); },
  // sway: +1 weht nach hinten (links), der Saum schwingt am weitesten
  cape(c, sway) { bendy(c, -58, -58, 116, 64, nod.coat, { dx:y => -sway * 13 * Math.max(0, (y + 50) / 50) ** 1.7 }); },
  face(c, look = 'sleepy') { part(c, 'M-29-62C-32-42-17-33 0-33S32-42 29-62C25-80-25-80-29-62Z', { f:SH, l:SL, s:[['M10-80C24-60 20-42 6-26H42V-80Z', '#1f182b']] });
    for (const x of [-6, 15]) { if (look === 'shut' || look === 'yawn') { ink(c, `M${x - 7}-55Q${x}-49.500 ${x + 7}-55`, '#ffdf8e', 2.8); continue; } if (look === 'ouch') { const s = x < 0 ? 1 : -1; ink(c, `M${x - 5 * s}-59L${x + 4 * s}-54.500L${x - 5 * s}-50`, '#ffdf8e', 2.8); continue; }
      const w = look === 'wide', y = w ? -55 : -53.5, g = c.createRadialGradient(x, y, 3, x, y, w ? 17 : 14); g.addColorStop(0, 'rgba(255,205,110,.42)'); g.addColorStop(1, 'rgba(255,190,100,0)'); c.save(); c.clip(new Path2D('M-29-62C-32-42-17-33 0-33S32-42 29-62C25-80-25-80-29-62Z')); c.fillStyle = g; c.fillRect(x - 18, y - 18, 36, 36); c.restore();
      c.save(); c.beginPath(); c.rect(x - 14, w ? -75 : -56, 28, 40); c.clip(); c.fillStyle = '#ffdf8e'; c.fill(el(x, y, w ? 7.4 : 6.8, w ? 9 : 7.8)); c.fillStyle = '#fffbea'; c.fill(el(x + 1.8, w ? y - 3 : y, 2.6, 2.4)); c.restore(); if (!w) ink(c, `M${x - 7.5}-55.500Q${x}-57.500 ${x + 7.5}-55.500`, '#0f0a16', 2.8); }
    if (look === 'yawn') part(c, el(4.5, -43.5, 5.6, 6.4), { f:'#8a4f58', l:'#0f0a16', w:2.2, s:[[el(4.5, -39, 5, 3.4), '#d98a86']] }); },
  scarf(c) { part(c, 'M-22-45C-10-37 14-37 25-45C31-40 30-29 23-27C8-20-10-21-23-27C-30-31-28-41-22-45Z', { f:'#e2a55c', l:'#5e3b18', s:[[shift('M-22-45C-10-37 14-37 25-45C31-40 30-29 23-27C8-20-10-21-23-27C-30-31-28-41-22-45Z', 0, 2.6), '#d08f45'], ['M-30-33C-8-23 12-23 32-35V-14H-30Z', '#a96b2e'], ['M-13-45L-15-22M2-42V-19M16-43L19-24', '#f2dfb4', 3.6]] }); },
  scarfEnd(c, phase = 0) { // Ursprung = Knoten im Nacken. Eine Welle läuft durch den Stoff.
    bendy(c, -54, -20, 64, 44, q => part(q, 'M5-7C-8-9-26-7-43-1C-41 4-40 9-38 14C-24 8-11 7 4 7Z', { f:'#d08f45', l:'#5e3b18', s:[['M-50 16C-30 3-12 1 6 1V16Z', '#a96b2e'], ['M-34-9L-29 16M-21-10L-17 14M-8-10L-6 10', '#f2dfb4', 3.8]] }), { dy:x => Math.sin(phase / WAVES * 6.2832 + x * .13) * 4.2 * Math.max(0, (4 - x) / 46) ** 1.1 }); },
  cap(c, a = 0) { const w = d => warp(d, a), body = w('M33-72C37-92 30-110 12-116C-8-123-33-119-47-103C-57-92-61-79-61-66L-52-64C-51-74-46-82-37-86C-35-81-34-76-32-72C-12-66 14-66 33-72Z'); c.save(); c.translate(0, -5);
    part(c, body, { f:H, l:L, w:2.6, s:[[shift(body, 2.6, 3.2), F], ['M17-122C29-102 28-82 15-60L50-60L50-122Z', D], [w('M-37-86C-28-92-22-98-20-106C-34-104-48-92-56-60L-42-60Z'), D], [w('M-44-101C-47-95-49-89-50-82'), '#66547f', 2], ['M-12-114C-17-104-19-96-18-88', '#68557f', 2], [el(-5, -110, 11, 3.4, -.08), '#b9a6cf']] });
    ink(c, w('M-37-86C-29-90-24-95-21-101'), L, 2.4); ink(c, 'M22-84C17-87 12-86 9-82M-24-76C-21-82-20-85-20-88', D, 2.4); part(c, 'M5-106L20-101L16-87L1-92Z', { f:'#9ca071', l:S, w:1.8 });
    const B = 'M-33-79C-39-78-40-66-34-64C-12-58 14-58 35-64C41-66 40-78 34-79C13-73-12-73-33-79Z'; part(c, B, { f:'#e2d3bd', l:'#4a3830', w:2.6, s:[[shift(B, 0, 2.6), '#cdbba3'], ['M-41-68C-12-61 13-61 42-70V-50H-41Z', '#a8957e'], ['M-27-77L-28-63M-17-75L-18-61M-6-74V-60M5-74V-60M16-75L17-61M26-77L28-63', '#b7a48c', 1.6]] });
    const [px, py] = bend(-57, -58, a); part(c, cloud(px, py, 9, 9, 8, .14), { f:'#eadfe9', l:L, w:2.4, s:[[el(px + 3, py + 4, 8, 7), '#bba9bd']] }); c.restore(); },
  hand(c) { part(c, el(0, 0, 8.4, 7.8), { f:'#463a56', l:SL, s:[[el(4, 5, 7, 6), '#312840'], [el(-3, -3.5, 3, 1.7, -.4), '#6b5d80']] }); } };
// Kissen. Ursprung = Griff an der linken Ecke. Stoff und Muster hängen vom Material ab.
export const FABRIC = { plain:['#f6eedd', '#a9bcd0', '#5b4a44', 'stripe'], Fluff:['#dfccd2', '#b397a3', '#54414a', 'puff'], Sock:['#c96d58', '#ecd9b8', '#54241f', 'band'], Wool:['#a5b376', '#73824a', '#3f4a2c', 'knit'], Feather:['#f4e7c4', '#cfb67f', '#5e4a32', 'feather'], Button:['#c99a62', '#7e532c', '#4e2f1c', 'button'] };
export function pillow(c, mat = 'plain') { const [f, m, l, k] = FABRIC[mat] || FABRIC.plain, P = { stripe:[['M14-30C18-10 18 12 14 32M32-30C36-10 36 12 32 32M50-30C54-10 54 12 50 32', m, 5]], band:[['M-8-12C20-18 46-18 74-12M-8 9C20 15 46 15 74 9', m, 7]], knit:[-14, 0, 14].map(y => [`M-6 ${y}l8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6`, m, 2.6]), puff:[[12, -9], [31, 10], [50, -8], [16, 16], [56, 16], [33, -17]].map(([x, y]) => [el(x, y, 5, 3.6), m]), feather:[['M12-14q8 8 2 18M34-8q9 8 2 20M54-16q8 8 2 18', m, 2.6]], button:[[15, -8], [33, 8], [51, -8]].map(([x, y]) => [el(x, y, 5, 5), m]) }[k];
  part(c, 'M-5-23C0-27 5-24 11-25C27-31 45-31 58-26C66-28 72-23 69-16C73-5 73 8 70 18C73 25 66 30 59 28C44 33 26 33 11 28C4 30-4 26-1 19C-4 7-4-6-3-15C-6-18-7-21-5-23Z', { f, l, w:2.6, s:[...P, ['M-10 16C18 8 44 10 62-26H84V40H-10Z', 'rgba(90,60,84,.24)'], [el(16, -14, 9, 3.2, .1), 'rgba(255,255,255,.6)']] }); ink(c, 'M4-15C7-12 9-10 10-8M61-16C58-13 57-11 56-9M4 18C7 15 8 13 9 11M61 18C58 15 57 13 56 11', l + '99', 1.8); }
// Kissen im Schwung: das freie Ende hängt der Bewegung hinterher
export const pillowBent = (c, mat, b) => bendy(c, -14, -40, 92, 82, q => pillow(q, mat), { dy:x => -b * 13 * Math.max(0, x / 70) ** 1.8 });
