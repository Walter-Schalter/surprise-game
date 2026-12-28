// Bilder zu den Dachboden-Flicken aus attic.js. Ursprung = Boden oder Tresen, Mitte.
import { part, ink, el, P } from '../art/pen.js'; import { pillowFlat } from '../art/loft.js'; import { drawCoin } from './bits.js';
const O = '#4a2f26';
// Trinkgeldglas auf dem Tresen: füllt sich mit jedem Verkauf. full 0..1
export function jarBack(c) { part(c, 'M-20-46C-25-42-26-36-26-28V-7C-26 1 26 1 26-7V-28C26-36 25-42 20-46Z', { f:'#6f8794', l:'#26343d', w:3 }); }
export function jarFront(c) { c.save(); c.globalAlpha = .17; part(c, 'M-20-46C-25-42-26-36-26-28V-7C-26 1 26 1 26-7V-28C26-36 25-42 20-46Z', { f:'#cfe6ea' }); c.restore(); ink(c, 'M-20-46C-25-42-26-36-26-28V-7C-26 1 26 1 26-7V-28C26-36 25-42 20-46', '#26343d', 3); ink(c, 'M-19-33V-13', 'rgba(255,255,255,.75)', 3.4);
  part(c, 'M-22-51Q0-46 22-51V-45Q0-40-22-45Z', { f:'#a9c5cc', l:'#26343d', w:2.4 }); part(c, 'M0-38C-11-45-8-53-3-52Q-1-51 0-49Q1-51 3-52C8-53 11-45 0-38Z', { f:'#cf5f56', l:'#5b2020', w:1.7 }); }
export const jarCoins = (c, put, full) => { const n = Math.ceil(Math.min(1, full) * 16); for (let i = 0; i < n; i++) put(-16.5 + (i * 3 % 4) * 10.5 + (i / 4 | 0) % 2 * 2, -10 - (i / 4 | 0) * 8 - (i * 7 % 3)); };
// Kissen aus Goldfaden: dasselbe Kissen, golden überzogen, mit hellem Rand
export function goldFlat(c, name) { pillowFlat(c, name); c.save(); c.globalCompositeOperation = 'source-atop'; const g = c.createLinearGradient(0, -22, 0, 12); g.addColorStop(0, 'rgba(255,232,150,.82)'); g.addColorStop(.5, 'rgba(240,180,62,.72)'); g.addColorStop(1, 'rgba(176,104,28,.74)'); c.fillStyle = g; c.fillRect(-50, -40, 100, 60); c.restore(); }
export const glint = c => part(c, 'M0-9Q1.500-1.500 9 0Q1.500 1.500 0 9Q-1.500 1.500-9 0Q-1.500-1.500 0-9Z', { f:'#fff6cf' });
// Verlorener Wink: ein kleiner Stapel auf den Dielen
export function find(c) { c.fillStyle = 'rgba(8,4,12,.42)'; c.fill(el(0, 3, 19, 5)); for (const [x, y] of [[-7, -5], [8, -5], [1, -12]]) { c.save(); c.translate(x, y); c.scale(.82, .82); drawCoin(c); c.restore(); } }
// Rucksack des Helfers: wird mit jeder Stufe praller. Steht hinter dem Rücken, f = Blickrichtung
export function backpack(c, lvl) { const h = 40 + lvl * 4, w = 25 + lvl * 2.5; c.save(); c.translate(-25, -8); part(c, `M${-w * .72} 0C${-w - 3} ${-h * .3} ${-w} ${-h}-2 ${-h}H10V2Q-6 5 ${-w * .72} 0Z`, { f:'#a5563f', l:'#4a1c1c', w:2.6, s:[[`M${-w - 6} ${-h * .32}Q-8 ${-h * .2} 12 ${-h * .3}V8H${-w - 6}Z`, '#86402f']] }); part(c, `M${-w * .8} ${-h * .74}Q${-w * .6} ${-h - 3} 0 ${-h - 1}H11V${-h * .62}Q-8 ${-h * .5} ${-w * .8} ${-h * .74}Z`, { f:'#dfa94e', l:'#4a1c1c', w:2.4 });
  ink(c, `M${-w * .42} ${-h * .66}V${-h * .4}`, '#4a1c1c', 5.5); ink(c, `M${-w * .42} ${-h * .66}V${-h * .4}`, '#f0dfbd', 2.6); part(c, `M${-w * .9} ${-h - 1}q${w * .45} -11 ${w + 4} -4q3 6-3 10q${-w * .5} -5 ${-w} 3q-6-3-1-9Z`, { f:'#7f97bd', l:'#2f3c57', w:2.2, s:[[`M${-w * .5} ${-h - 16}l5 22M-6 ${-h - 16}l4 22`, '#cfdcec', 2.4]] }); c.restore(); }
// Pantoffeln: sitzen über Nods Füßen
export const slipper = c => part(c, 'M-12-2C-13-8-9-9-6-8C-4-13 7-15 12-8C16-4 14 3 8 3H-8C-12 3-12 0-12-2Z', { f:'#cf7f72', l:'#4a1c1c', w:2, s:[['M-14 0H18V5H-14Z', '#9c4f48'], ['M-7-8Q-5-4-9-1', '#f0dfbd', 2.4], [el(8, -10, 4, 3.4), '#f6ecd6']] });
