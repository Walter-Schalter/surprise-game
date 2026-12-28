// Kleine Bilder für Menüs: Münze und Kissen.
import { icon } from '../art/sprites.js'; import { pillow } from '../art/nod.js';
export const drawCoin = c => { c.fillStyle = '#5e3b18'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.fillStyle = '#e8b64c'; c.beginPath(); c.arc(0, 0, 9.6, 0, 7); c.fill(); c.strokeStyle = '#a56f28'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(0, 5, 5, 0); c.stroke(); };
export const coin = (px = 24) => icon(drawCoin, -13, -13, 26, 26, px);
export const pillowIcon = (mat, px = 74) => icon(c => pillow(c, mat), -10, -34, 86, 70, px);
