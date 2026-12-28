// Was durch die Luft fliegt: Pillow Throw (w13), Feather Burst (w9) und die Druckwelle von Thunderclap (w10).
import { M } from '../core/data.js'; import { hurt, hitChest, ARENA } from './hit.js'; import { onHits } from './pillow.js'; import { set } from './late.js'; import { hitProps } from './extras.js';
export const THROW = { range:340, out:.34, back:.3, cd:1.2, dmg:1.6, r:48, spin:19 };
export const FEATHERS = { speed:640, life:.62, r:30, dmg:.7, max:48 }; // Anzahl 4/6/8
export const CLAP = { wait:.16, radius:230, more:40, push:700, pull:220 };
const base = N => M.dmg * N.S.dmg;
const near = (o, x, y, r) => { const dx = o.x - x; return dx < r && dx > -r && Math.hypot(dx, (o.y - y) * 1.3) < r; }; // erst grob, dann genau

// Werfen: hinaus und zurück, jeder wird auf beiden Wegen einmal getroffen. Solange haut Nod nicht.
export function toss(N, I, dt) {
  const n = N.nod; n.tossCd = Math.max(0, n.tossCd - dt);
  if (N.want.toss > 0 && N.S.toss && !n.away && n.tossCd <= 0 && N.phase === 'play') {
    let x = I.x, y = I.y; if (Math.hypot(x, y) < .15) { x = n.f; y = 0; }
    const d = Math.hypot(x, y); N.want.toss = 0; n.hold = n.charge = 0; n.done = true; if (Math.abs(x) > .2) n.f = Math.sign(x);
    n.away = { x:n.x, y:n.y, r:0, t:0, back:false, sx:n.x, sy:n.y, dx:x / d, dy:y / d, seen:new Set(), chest:false };
    N.ev.push({ k:'throw', x:n.x, y:n.y - 30, dx:x / d, dy:y / d }); }
  N.want.toss -= dt;
  const a = n.away; if (!a) return;
  a.t += dt; a.r += THROW.spin * dt;
  if (!a.back) {
    const u = Math.min(1, a.t / THROW.out), k = Math.sin(u * 1.5708) * THROW.range;
    a.x = Math.max(ARENA.x0, Math.min(ARENA.x1, a.sx + a.dx * k)); a.y = Math.max(ARENA.y0, Math.min(ARENA.y1, a.sy + a.dy * k));
    if (u >= 1) { a.back = true; a.t = 0; a.bx = a.x; a.by = a.y; a.seen = new Set(); a.chest = false; } }
  else { const u = Math.min(1, a.t / THROW.back), k = u * u; a.x = a.bx + (n.x - a.bx) * k; a.y = a.by + (n.y - a.by) * k; }
  const got = [], dmg = base(N) * THROW.dmg, dir = a.back ? -1 : 1;
  for (const e of N.foes) if (!e.dead && !a.seen.has(e.id) && near(e, a.x, a.y, THROW.r + e.z * 8)) { if (hurt(N, e, dmg * N.rnd.range(.9, 1.1), { dx:a.dx * dir, dy:a.dy * dir * .6, push:340, src:'throw' })) { a.seen.add(e.id); got.push(e); } }
  onHits(N, got, dmg / THROW.dmg, true);
  const b = N.chest; if (!a.chest && b?.on && near(b, a.x, a.y, 70)) { a.chest = true; hitChest(N, 2); }
  hitProps(N, o => near(o, a.x, a.y, 60));
  if (a.back && a.t >= THROW.back) { n.away = null; n.tossCd = THROW.cd; n.sw = .3; N.ev.push({ k:'catch', x:n.x, y:n.y - 30 }); } }

// WHUMP verschießt Federn, die durch Gegner hindurchfliegen
export function burst(N) {
  if (!N.S.fburst) return;
  const n = N.nod, count = 2 + 2 * N.S.fburst, a0 = n.f > 0 ? 0 : Math.PI;
  for (let i = 0; i < count && N.shots.length < FEATHERS.max; i++) { const a = a0 + i / count * 6.2832, x = n.x, y = n.y - 8; N.shots.push({ x, y, px:x, py:y, vx:Math.cos(a) * FEATHERS.speed, vy:Math.sin(a) * FEATHERS.speed * .8, a, t:FEATHERS.life, seen:new Set(), k:1 }); }
  N.ev.push({ k:'feathers', x:n.x, y:n.y - 30, n:count }); }

export function shots(N, dt) {
  if (!N.shots.length) return;
  const dmg = base(N) * FEATHERS.dmg;
  for (const s of N.shots) {
    s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
    for (const e of N.foes) { const dx = e.x - s.x; if (dx > 60 || dx < -60 || e.dead || s.seen.has(e.id) || !near(e, s.x, s.y, FEATHERS.r + e.z * 10)) continue; if (hurt(N, e, dmg * s.k, { dx:s.vx / FEATHERS.speed, dy:s.vy / FEATHERS.speed, push:180, src:'feather' })) s.seen.add(e.id); } }
  let k = 0; for (const s of N.shots) if (s.t > 0) N.shots[k++] = s; N.shots.length = k; } // verbrauchte Federn heraus, ohne neue Liste

// Druckwelle kurz nach dem Rundumschlag: Gegner weg, Beute her
export function clapLater(N) { if (N.S.clap) N.wave = { x:N.nod.x, y:N.nod.y, t:CLAP.wait, r:CLAP.radius + CLAP.more * N.S.clap }; }
export function clap(N, dt) {
  const w = N.wave; if (!w || (w.t -= dt) > 0) return;
  N.wave = null; const k = 1 + .1 * N.S.clap;
  for (const e of N.foes) { if (!near(e, w.x, w.y, w.r) || set(N, e)) continue; const dx = e.x - w.x, dy = e.y - w.y, d = Math.hypot(dx, dy) || 1, v = CLAP.push * k / (e.strong ? 2.6 : 1); e.kx += dx / d * v; e.ky += dy / d * v * .7; if (!e.strong && e.st !== 'rush') e.stun = Math.max(e.stun, .4); }
  for (const l of N.loot) if (near({ x:l.gx, y:l.gy }, w.x, w.y, w.r + CLAP.pull)) l.pull = true;
  N.ev.push({ k:'clap', x:w.x, y:w.y, r:w.r }); }
