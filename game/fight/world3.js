// Welt 3 (Ebene 51–75): Die Flut hebt und senkt sich, außerhalb der Inseln steht man knöcheltief. Wasser schadet nie.
// Dazu die Kreidestriche der Chalkie, die alle schneller machen, und der Spritzring der Spongle.
import { ARENA, HOLE } from './hit.js'; import { WORLDS } from '../core/data.js';
export const TIDE = { cycle:16, warn:6, up:8, rise:1.2, fall:14.8, slow:.7, drift:55 }; // Sekunden im Zyklus: ab warn Ansage, ab up steigt es, ab fall sinkt es
export const ISLES = { min:3, max:4, r:[95, 135], hole:70, chest:105 };
export const CHALK = { every:.09, life:3, near:22, fast:1.3, max:240 };
export const SPONGE = { fill:6, wet:3, big:.3, slow:.45, r:110, push:420, soak:1.2, dmg:.9 };
export const flooded = floor => WORLDS > 2 && Math.floor((floor - 1) / 25) === 2;

// Inseln der Ebene: verteilt, ohne einander zu verdecken. Die erste liegt unter Nods Startplatz (sx, sy).
export function isles(N, floor, sx, sy) {
  if (!flooded(floor)) return [];
  const R = N.rnd, n = ISLES.min + (R() * (ISLES.max - ISLES.min + 1) | 0), out = [{ x:sx, y:sy, r:R.range(...ISLES.r) }];
  for (let i = 0; i < 120 && out.length < n; i++) { const r = R.range(...ISLES.r), x = R.range(ARENA.x0 + r, ARENA.x1 - r), y = R.range(ARENA.y0 + r * .5, ARENA.y1 - r * .4);
    if (out.some(p => Math.hypot(p.x - x, (p.y - y) * 1.3) < p.r + r + 30)) continue; out.push({ x, y, r }); }
  return out; }

// Stand der Flut zur Zeit u im Zyklus, 0 = trocken, 1 = Hochwasser
export function level(u) {
  if (u < TIDE.up) return 0; if (u < TIDE.up + TIDE.rise) return (u - TIDE.up) / TIDE.rise; if (u < TIDE.fall) return 1; return Math.max(0, 1 - (u - TIDE.fall) / (TIDE.cycle - TIDE.fall)); }
export function tide(N, dt) {
  if (!N.isles.length) return;
  const was = N.tideT % TIDE.cycle; N.tideT += dt; const u = N.tideT % TIDE.cycle; N.tide = level(u);
  if (was < TIDE.warn && u >= TIDE.warn) N.ev.push({ k:'tidewarn', secs:TIDE.up - TIDE.warn });
  if (was < TIDE.up && u >= TIDE.up) N.ev.push({ k:'tide', up:true }); if (was < TIDE.fall && u >= TIDE.fall) N.ev.push({ k:'tide', up:false }); }
// Steht (x, y) im Wasser? Inseln, Mauseloch und Truhe bleiben trocken.
export function wet(N, x, y) {
  if (!(N.tide > .5) || dry(x, y, HOLE.x, HOLE.y, ISLES.hole) || N.chest && dry(x, y, N.chest.x, N.chest.y, ISLES.chest)) return false;
  for (let i = 0; i < N.isles.length; i++) { const p = N.isles[i]; if (dry(x, y, p.x, p.y, p.r)) return false; }
  return true; }
const dry = (x, y, px, py, r) => { const dx = x - px; return dx < r && dx > -r && Math.hypot(dx, (y - py) * 1.3) < r; };
// Bei Flut treibt liegende Beute sachte zu Nod
export function drift(N, dt) {
  if (!(N.tide > .5)) return; const n = N.nod;
  for (const l of N.loot) { if (l.fly || l.a < (l.dur || .36) || !wet(N, l.gx, l.gy)) continue; const dx = n.x - l.gx, dy = n.y - l.gy, d = Math.hypot(dx, dy) || 1; l.gx += dx / d * TIDE.drift * dt; l.gy += dy / d * TIDE.drift * dt; l.x = l.gx; l.y = l.gy; } }

// Kreidestriche: verblassen nach einer Weile, auf ihnen geht alles schneller
// Damit nicht jeder Fret jeden Strich prüft, merkt sich eine grobe Karte (32×24), wo überhaupt welche liegen können.
const MW = 41, MH = 31, cx = x => { const c = x / 32 | 0; return c < 0 ? 0 : c >= MW ? MW - 1 : c; }, cy = y => { const r = y / 24 | 0; return r < 0 ? 0 : r >= MH ? MH - 1 : r; };
function mark(map, c) { const x1 = cx(c.x + CHALK.near), y1 = cy(c.y + CHALK.near * .7); for (let y = cy(c.y - CHALK.near * .7); y <= y1; y++) for (let x = cx(c.x - CHALK.near); x <= x1; x++) map[y * MW + x] = 1; }
export const chalkMap = () => new Uint8Array(MW * MH);
export function chalk(N, x, y) { const c = { x, y, t:CHALK.life }; N.chalk.push(c); if (N.chalk.length > CHALK.max) N.chalk.shift(); mark(N.chalkMap, c); }
export function fade(N, dt) {
  const L = N.chalk; if (!L.length) return; let k = 0; for (let i = 0; i < L.length; i++) { const c = L[i]; c.t -= dt; if (c.t > 0) L[k++] = c; }
  if (k < L.length) { L.length = k; N.chalkMap.fill(0); for (const c of L) mark(N.chalkMap, c); } }
export function onChalk(N, x, y) {
  const L = N.chalk; if (!L.length || !N.chalkMap[cy(y) * MW + cx(x)]) return false;
  for (let i = 0; i < L.length; i++) { const c = L[i], dx = c.x - x, dy = c.y - y; if (dx < CHALK.near && dx > -CHALK.near && dy < CHALK.near * .7 && dy > -CHALK.near * .7) return true; }
  return false; }

// Eine volle Spongle spritzt beim Platzen: schiebt Frets weg und macht Nod kurz nass (langsam), ohne Schaden
export function splash(N, e) {
  const r = SPONGE.r * (.6 + .4 * e.soak), n = N.nod;
  for (const o of N.foes) { if (o === e || o.dead) continue; const dx = o.x - e.x, dy = o.y - e.y, d = Math.hypot(dx, dy * 1.3); if (d > r) continue; o.kx += dx / (d || 1) * SPONGE.push; o.ky += dy / (d || 1) * SPONGE.push * .7; }
  if (Math.hypot(n.x - e.x, (n.y - e.y) * 1.3) < r) N.soaked = SPONGE.soak;
  N.pops.push({ x:e.x, y:e.y, t:.08, r, dmg:e.max * SPONGE.dmg * e.soak, src:'sponge' }); // je voller, desto mehr trifft es die Nachbarn
  N.ev.push({ k:'splash', x:e.x, y:e.y - 10, r }); }
