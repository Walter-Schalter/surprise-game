// Welt 2 (Ebene 26–50): klebrige Pfützen bremsen alle, auch die Frets. Dazu Duftwolken (Lavendling) und Wachskleckse (Waxbee).
import { ARENA, HOLE } from './hit.js'; import { WORLDS } from '../core/data.js';
export const worldOf = floor => Math.floor((floor - 1) / 25); // 0 = Welt 1
export const PUDDLE = { min:2, max:3, r:[44, 66], slow:.6 }; // im kleinen Zimmer bleibt genug trockener Boden
export const CLOUD = { speed:200, fly:.55, r:60, life:2.2, slow:.6 };
export const LAND = { r:60 };                                  // Popper: so weit reicht der Ring beim Landen
export const WAX = { r:30, life:5, max:6 };
const inside = (p, x, y) => { const dx = x - p.x; return dx < p.r && dx > -p.r && Math.hypot(dx, (y - p.y) * 1.3) < p.r; };
export const mired = (N, x, y) => N.puddles.some(p => inside(p, x, y));
export const fogged = N => N.clouds.some(c => inside(c, N.nod.x, N.nod.y));

// Pfützen der Ebene: nie vor dem Mauseloch oder unter Nods Startplatz (sx, sy)
export function puddles(N, floor, sx, sy) {
  const out = []; if (WORLDS < 2 || worldOf(floor) !== 1) return out; // mit geschlossener Welt 2 keine unsichtbaren Pfützen
  const R = N.rnd, n = PUDDLE.min + (R() * (PUDDLE.max - PUDDLE.min + 1) | 0);
  for (let i = 0; i < 80 && out.length < n; i++) { const r = R.range(...PUDDLE.r), x = R.range(ARENA.x0 + r, ARENA.x1 - r), y = R.range(ARENA.y0 + 16 + r * .6, ARENA.y1 - r * .4);
    if (Math.hypot(x - HOLE.x, (y - HOLE.y) * 1.3) < r + 60) continue; if (Math.hypot(x - sx, (y - sy) * 1.3) < r + 90) continue; if (out.some(p => Math.hypot(p.x - x, (p.y - y) * 1.3) < p.r + r)) continue;
    out.push({ x, y, r }); }
  return out; }

// Ein Klecks, der von selbst wieder eintrocknet
export function wax(N, x, y) { if (N.puddles.filter(p => p.t).length >= WAX.max) return; N.puddles.push({ x, y, r:WAX.r, t:WAX.life }); N.ev.push({ k:'wax', x, y }); }
export function puff(N, x, y, tx, ty) { N.clouds.push({ x, y, vx:tx * CLOUD.speed, vy:ty * CLOUD.speed, r:24, t:CLOUD.life }); N.ev.push({ k:'puff', x, y, dx:tx, dy:ty }); }

// Wolken treiben ein Stück und lösen sich auf, Kleckse trocknen
export function weather(N, dt) {
  for (const c of N.clouds) { c.t -= dt; c.r = Math.min(CLOUD.r, c.r + dt * 120); if (CLOUD.life - c.t < CLOUD.fly) { c.x += c.vx * dt; c.y += c.vy * dt; } }
  if (N.clouds.length && N.clouds[0].t <= 0) N.clouds = N.clouds.filter(c => c.t > 0);
  let dried = false; for (const p of N.puddles) if (p.t !== undefined && (p.t -= dt) <= 0) dried = true; if (dried) N.puddles = N.puddles.filter(p => p.t === undefined || p.t > 0); }

// Linen kehrt liegende Beute mit auf: sie fliegt zu Nod
export function brush(N, x, y, r) { for (const l of N.loot) if (!l.fly && !l.pull && l.gx - x < r && x - l.gx < r && l.gy - y < r && y - l.gy < r) l.pull = true; }
// Linen wischt Pfützen weg: jeder Treffer nimmt ein Stück, kleine Reste verschwinden
export function wipe(N, x, y, r) {
  let hit = false; for (const p of N.puddles) if (Math.hypot(p.x - x, (p.y - y) * 1.3) < r + p.r * .6) { p.r -= 28; hit = true; N.ev.push({ k:'wipe', x:p.x, y:p.y, r:Math.max(0, p.r) }); }
  if (hit) N.puddles = N.puddles.filter(p => p.r >= 28); }
