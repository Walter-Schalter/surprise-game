// Kleine Bilder für Menüs: Münze und Kissen.
import { icon } from '../art/sprites.js'; import { pillow, FABRIC } from '../art/nod.js'; import { FRETS, bead } from '../art/frets.js'; import { part, el, ink } from '../art/pen.js'; import { RECIPES, MATERIALS } from '../core/data.js';
// Beutestück eines Materials. Gibt es das Bild noch nicht, steht dort ein ruhiger Stoffrest
const KIND = Object.fromEntries(MATERIALS.map(m => [m[0], m[3]])), scrap = c => { part(c, 'M-10-7Q0-10 10-7Q8 0 10 8Q0 6-10 8Q-8 0-10-7Z', { f:'#d9c6a4', l:'#6b4a45', w:2, s:[['M2-12H14V12H-2Z', '#bda681']] }); c.setLineDash([3, 3]); ink(c, 'M-6-4Q0-6 6-4M-6 4Q0 2 6 4', '#8a5230', 1.400); c.setLineDash([]); };
export const drawLoot = m => m === 'bead' ? bead : FRETS[KIND[m]]?.loot || scrap;
export const lootIcon = (m, px = 26) => m === 'bead' ? icon(bead, -11, -11, 22, 22, px) : icon(drawLoot(m), -14, -13, 28, 26, px);
const fabric = m => FABRIC[m] || FABRIC.plain;
export const drawCoin = c => { c.fillStyle = '#5e3b18'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.fillStyle = '#e8b64c'; c.beginPath(); c.arc(0, 0, 9.6, 0, 7); c.fill(); c.strokeStyle = '#a56f28'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(0, 5, 5, 0); c.stroke(); };
export const coin = (px = 24) => icon(drawCoin, -13, -13, 26, 26, px);
export const pillowIcon = (mat, px = 74) => icon(c => pillow(c, mat), -10, -34, 86, 70, px);
// Kissen eines Rezepts, Ursprung in der Mitte. Das zweite Rezept eines Materials ist größer und trägt Quasten.
export const matOf = need => Object.keys(need).at(-1);
export function drawRecipe(c, name) { const i = RECIPES.findIndex(r => r[1] === name), m = matOf(RECIPES[i][2]), big = i % 2; c.save(); c.scale(big ? 1 : .84, big ? 1 : .84); c.translate(-33, -2); if (big) for (const [x, y] of [[-6, -20], [72, -22], [-3, 24], [72, 26]]) part(c, el(x, y, 6), { f:fabric(m)[1], l:fabric(m)[2], w:2.200 }); pillow(c, m); c.restore(); }
export const recipeIcon = (name, px = 46) => icon(c => drawRecipe(c, name), -48, -36, 96, 72, px);
// Ein Kissen aus mehreren Materialien: schräge Bahnen, mit Garn verbunden
export function drawMix(c, mats) { const n = mats.length; if (n < 2) return pillow(c, mats[0] || 'plain'); mats.forEach((m, i) => { const a = -10 + 86 / n * i, b = a + 86 / n; c.save(); c.beginPath(); c.moveTo(i ? a + 5 : -20, -40); c.lineTo(i < n - 1 ? b + 5 : 90, -40); c.lineTo(i < n - 1 ? b - 5 : 90, 42); c.lineTo(i ? a - 5 : -20, 42); c.clip(); pillow(c, m); c.restore(); }); for (let i = 1; i < n; i++) { const x = -10 + 86 / n * i; c.strokeStyle = '#33202a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 3.500, -25); c.lineTo(x - 3.500, 27); c.stroke(); c.strokeStyle = '#fff3d6'; c.lineWidth = 3; c.setLineDash([5, 6]); c.stroke(); c.setLineDash([]); } }
export const mixIcon = (mats, px = 44) => icon(c => drawMix(c, mats), -10, -34, 86, 70, px);
