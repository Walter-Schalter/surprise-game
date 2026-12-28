// Kleine Bilder für Menüs: Münze und Kissen.
import { icon } from '../art/sprites.js'; import { pillow, FABRIC } from '../art/nod.js'; import { part, el } from '../art/pen.js'; import { RECIPES } from '../core/data.js';
export const drawCoin = c => { c.fillStyle = '#5e3b18'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.fillStyle = '#e8b64c'; c.beginPath(); c.arc(0, 0, 9.6, 0, 7); c.fill(); c.strokeStyle = '#a56f28'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(0, 5, 5, 0); c.stroke(); };
export const coin = (px = 24) => icon(drawCoin, -13, -13, 26, 26, px);
export const pillowIcon = (mat, px = 74) => icon(c => pillow(c, mat), -10, -34, 86, 70, px);
// Kissen eines Rezepts, Ursprung in der Mitte. Das zweite Rezept eines Materials ist größer und trägt Quasten.
export const matOf = need => Object.keys(need).at(-1);
export function drawRecipe(c, name) { const i = RECIPES.findIndex(r => r[1] === name), m = matOf(RECIPES[i][2]), big = i % 2; c.save(); c.scale(big ? 1 : .84, big ? 1 : .84); c.translate(-33, -2); if (big) for (const [x, y] of [[-6, -20], [72, -22], [-3, 24], [72, 26]]) part(c, el(x, y, 6), { f:FABRIC[m][1], l:FABRIC[m][2], w:2.200 }); pillow(c, m); c.restore(); }
export const recipeIcon = (name, px = 46) => icon(c => drawRecipe(c, name), -48, -36, 96, 72, px);
