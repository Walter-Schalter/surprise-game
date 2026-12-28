// Gemeinsames Handwerkszeug aller Frets: Füße, Flicken, Nähte, Augen.
import { part, ink, el } from './pen.js';
export const foot = (col, l) => c => part(c, 'M-6-5C-6-9 5-9 6.500-4C7 0 4 1 0 1S-6-1-6-5Z', { f:col, l, w:2.2 });
export const ALL = 'M-90-120H90V20H-90Z';
export const deep = s => [ALL, `rgba(84,20,40,${s * .034})`];
export const patch = (c, x, y, w, h, r, col, st = '#ecdcbd') => { c.save(); c.translate(x, y); c.rotate(r); part(c, `M${-w / 2} ${-h / 2}L${w / 2} ${-h / 2 + 1}L${w / 2 - 1} ${h / 2}L${-w / 2 + 1} ${h / 2 - 1}Z`, { f:col, l:st, w:1.7 }); c.restore(); };
export const seam = (c, x, y, len, r, col) => { c.save(); c.translate(x, y); c.rotate(r); let d = `M${-len / 2} 0H${len / 2}`; for (let i = 0; i < 4; i++) d += `M${-len / 2 + len * (i + .5) / 4} -3V3`; ink(c, d, col, 1.7); c.restore(); };
export const FACES = ['open', 'shut', 'mad', 'ouch'];
// Augenpaar: offen, zu, entschlossen (holt aus), zusammengekniffen (getroffen)
export function gaze(c, x, y, gap, r, look, col = '#2b1d22') { for (const s of [-1, 1]) { const ex = x + s * gap; if (look === 'shut') { ink(c, `M${ex - r * 1.2} ${y}Q${ex} ${y + r * 1.1} ${ex + r * 1.2} ${y}`, col, 2.2); continue; } if (look === 'ouch') { ink(c, `M${ex + s * r} ${y - r * 1.1}L${ex - s * r * .9} ${y}L${ex + s * r} ${y + r * 1.1}`, col, 2.2); continue; }
    const ox = ex + s * r * 1.5, oy = y - r * 1.55, ix = ex - s * r * 1.35, iy = y - r * .5; c.save(); if (look === 'mad') { c.beginPath(); c.moveTo(ox + s * r, oy - r * .37); c.lineTo(ix, iy); c.lineTo(ix, y + r * 4); c.lineTo(ox + s * r, y + r * 4); c.clip(); }
    c.fillStyle = col; c.fill(el(ex, y, r, r * 1.28)); c.fillStyle = 'rgba(255,250,240,.9)'; c.fill(el(ex + r * .3, y - r * .4, r * .34)); c.restore(); if (look === 'mad') ink(c, `M${ox} ${oy}L${ix} ${iy}`, col, 2.4); } }
