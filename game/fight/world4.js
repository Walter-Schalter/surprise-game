// Welt 4 (Ebene 76–100): Zwei große Schaukeln fegen im Takt durchs Zimmer. Dazu alles, was die neuen Frets, Kissen und
// Flicken neben den Figuren tun: Schirmchen, Laubhaufen und -wirbel, Echos, Blasen. Feldnamen wie in tasks/welt-4.md.
import { M, WORLDS } from '../core/data.js'; import { hurt, ARENA } from './hit.js'; import { set } from './late.js';
export const swinging = floor => WORLDS > 3 && Math.floor((floor - 1) / 25) === 3;
// Die Schaukel nimmt dmg vom Leben, aber höchstens most Schläge: Sonst räumt sie jede Ebene frei, egal wie zäh die Frets sind
// u läuft je Schaukel in 6 s von 0 bis 1: erst liegt die Bahn sichtbar am Boden, ab warn fegt der Sitz hindurch, ab end Ruhe
export const SWINGS = { cycle:6, warn:.25, end:.45, half:65, top:262, bottom:700, reach:40, dmg:.35, most:6, push:620, boost:620, ride:1.4, fast:1.35, side:430 };
export const CHUTE = { h:90, fall:34, r:22, low:30, max:30, regrow:5, seeds:5 };
export const HEAP = { near:56, join:.9, full:.5, scatter:74, push:420 };
export const ECHO = { wait:2, dmg:.25 };                                  // w33, Anteil je Stufe
export const BUBBLE = { every:4, time:1.7, speed:80, r:56, most:5, dmg:1.4, burst:90 }; // w35
export const HOLD = { secs:8, per:.1, most:10, at:1 };                    // d21: ab der letzten Sekunde

// Bahnen links und rechts, nie über Mauseloch und Truhe in der Mitte
function lane(N, s) { s.x = N.rnd.range(s.side ? 790 : 240, s.side ? 1040 : 490); s.dir = N.rnd() < .5 ? -1 : 1; s.y = s.dir > 0 ? SWINGS.top : SWINGS.bottom; s.seen = new Set(); s.nod = false; }
export function swingset(floor, N) {
  if (!swinging(floor)) return [];
  return [0, 1].map(side => { const s = { x:0, dir:1, u:side * .5, y:0, side, seen:null, nod:false }; lane(N, s); return s; }); }

export function sway(N, dt) {
  const P = SWINGS, n = N.nod; if (N.ride > 0) N.ride -= dt;
  for (const s of N.seats) {
    const was = s.u; s.u += dt / P.cycle; if (s.u >= 1) { s.u -= 1; lane(N, s); continue; }
    if (was < P.warn && s.u >= P.warn) { s.seen.clear(); s.nod = false; N.ev.push({ k:'creak', x:s.x, y:s.y }); }
    if (s.u < P.warn || was >= P.end) continue;
    const q = Math.min(1, (s.u - P.warn) / (P.end - P.warn)), prev = s.y; s.y = s.dir > 0 ? P.top + (P.bottom - P.top) * q : P.bottom - (P.bottom - P.top) * q;
    const lo = Math.min(prev, s.y) - P.reach, hi = Math.max(prev, s.y) + P.reach;
    for (const e of N.foes) { if (e.dead || e.born < 1 || e.y < lo || e.y > hi || Math.abs(e.x - s.x) > P.half + 14 * e.z || s.seen.has(e.id)) continue; s.seen.add(e.id); hurt(N, e, Math.min(e.max * P.dmg, M.dmg * N.S.dmg * P.most), { dx:(e.x < s.x ? -.6 : .6), dy:s.dir * .8, push:P.push, src:'seat' }); }
    // Nod: wer mitläuft, bekommt Schwung; sonst schiebt die Schaukel nur zur Seite. Schaden gibt es nie.
    if (!s.nod && n.safe <= 0 && Math.abs(n.x - s.x) < P.half && n.y > lo && n.y < hi) { s.nod = true;
      if (n.vy * s.dir > 40) { n.ky += s.dir * P.boost; N.ride = P.ride; N.ev.push({ k:'swingride', x:n.x, y:n.y }); }
      else { n.kx += (n.x < s.x ? -1 : 1) * P.side; N.ev.push({ k:'swinghit', x:n.x, y:n.y }); } } } }

// Dandel pustet drei Schirmchen Richtung (tx, ty)
export function blow(N, e, tx, ty) {
  e.seeds--; const R = N.rnd;
  for (let i = -1; i <= 1; i++) if (N.chutes.length < CHUTE.max) N.chutes.push({ x:e.x, y:e.y, h:CHUTE.h, own:false, tx:Math.max(ARENA.x0, Math.min(ARENA.x1, tx + i * 58 + R.range(-20, 20))), ty:Math.max(ARENA.y0, Math.min(ARENA.y1, ty + R.range(-40, 40))), dmg:0, to:0, done:false });
  N.ev.push({ k:'chute', x:e.x, y:e.y - 40 }); }
// Seed Down: aus dem Besiegten steigt ein eigenes Schirmchen und fällt auf den nächsten Starken (sonst den nächsten Fret)
export function seed(N, from, dmg) {
  if (N.chutes.length >= CHUTE.max) return;
  let T = null, bd = 1e9; for (const o of N.foes) { if (o === from || o.dead || o.born < .5) continue; const d = Math.hypot(o.x - from.x, o.y - from.y) - (o.strong ? 600 : 0); if (d < bd) { bd = d; T = o; } }
  if (!T) return;
  N.chutes.push({ x:from.x, y:from.y, h:CHUTE.h, own:true, tx:T.x, ty:T.y, dmg, to:T.id, done:false }); N.ev.push({ k:'chute', x:from.x, y:from.y - 40 }); }
const PUSTER = 'dandel';
// hit = Funktion, die Nod trifft (liegt in night.js)
export function chutes(N, dt, hit) {
  const L = N.chutes; if (!L.length) return; const n = N.nod;
  for (const c of L) {
    if (c.done) continue;
    c.h -= CHUTE.fall * (c.own ? 2.2 : 1) * dt;
    const T = c.own ? N.foes.find(o => o.id === c.to && !o.dead) : null; if (T) { c.tx = T.x; c.ty = T.y; }
    const k = Math.min(1, dt * (c.own ? 4 : .8)); c.x += (c.tx - c.x) * k; c.y += (c.ty - c.y) * k;
    if (!c.own && c.h < CHUTE.low && Math.hypot(c.x - n.x, (c.y - n.y) * 1.3) < CHUTE.r) { c.done = true; hit(N, { x:c.x, y:c.y, id:0, k:PUSTER }); }
    if (c.h <= 0) { c.done = true; if (c.own && T) hurt(N, T, c.dmg, { push:0, src:'seed' }); } }
  let k = 0; for (const c of L) if (!c.done) L[k++] = c; L.length = k; }
// Schirmchen lassen sich wegschlagen: test(o) sagt, ob der Angriff sie erreicht
export function swat(N, test) {
  let c = 0; for (const s of N.chutes) if (!s.own && !s.done && test(s)) { s.done = true; c++; N.ev.push({ k:'swat', x:s.x, y:s.y - s.h }); }
  return c; }

// Der erste Treffer in einen Laubhaufen lässt ihn auseinanderstieben
export function scatter(N, from) {
  for (const o of N.foes) { if (o.k !== 'leafling' || o.dead) continue; const dx = o.x - from.x, dy = o.y - from.y, d = Math.hypot(dx, dy) || 1; if (d > HEAP.scatter) continue; o.heap = 0; o.heapCd = 2.5; o.kx += dx / d * HEAP.push; o.ky += dy / d * HEAP.push * .7; }
  N.ev.push({ k:'scatter', x:from.x, y:from.y - 16 }); }

// Echo Sleeper (w33): jeder Schlag wird gemerkt und 2 s später an derselben Stelle wiederholt
export function echoes(N, dt) {
  const L = N.echoes; if (!L.length) return;
  for (const s of L) { if ((s.t -= dt) > 0) continue; N.ev.push({ k:'echo', x:s.x, y:s.y - 30, f:s.f });
    for (const e of N.foes) { const dx = (e.x - s.x) * s.f, dy = e.y - s.y; if (e.dead || dx < -30 || dx > s.reach || Math.abs(dy) > s.wide) continue; hurt(N, e, s.dmg, { dx:s.f * .9, dy:0, push:200, src:'echo' }); } }
  if (L[0].t <= 0) N.echoes = L.filter(s => s.t > 0); }

// Bubble Pillow (w35): eine Blase nimmt den Getroffenen und bis zu vier andere mit und platzt dann
export function bubble(N, e, f, dmg) {
  e.bub = true; N.bubbles.push({ x:e.x, y:e.y, vx:f * BUBBLE.speed, r:BUBBLE.r, t:BUBBLE.time, held:[{ e, ox:0, oy:0 }], dmg:dmg * BUBBLE.dmg }); N.ev.push({ k:'bubble', x:e.x, y:e.y - 20 }); }
export function bubbles(N, dt) {
  const L = N.bubbles; if (!L.length) return;
  for (const b of L) {
    b.t -= dt; b.x += b.vx * dt; if (b.x < ARENA.x0 || b.x > ARENA.x1) { b.vx = -b.vx; b.x = Math.max(ARENA.x0, Math.min(ARENA.x1, b.x)); }
    if (b.held.length < BUBBLE.most) for (const e of N.foes) { if (e.bub || e.dead || e.strong || e.par || e.born < 1 || set(N, e) || Math.abs(e.x - b.x) > b.r || Math.abs(e.y - b.y) > b.r * .8) continue; e.bub = true; const i = b.held.length; b.held.push({ e, ox:(i % 2 ? 1 : -1) * (10 + i * 3), oy:(i > 2 ? 10 : -8) }); if (b.held.length >= BUBBLE.most) break; }
    for (const h of b.held) { const e = h.e; e.x = b.x + h.ox; e.y = Math.max(ARENA.y0, Math.min(ARENA.y1, b.y + h.oy)); e.stun = Math.max(e.stun, .1); e.st = 'walk'; e.c = e.turn = 0; e.vx = e.vy = e.kx = e.ky = 0; }
    if (b.t > 0) continue;
    N.ev.push({ k:'bubblepop', x:b.x, y:b.y - 20, r:BUBBLE.burst });
    for (const h of b.held) h.e.bub = false;
    for (const o of N.foes) { if (o.dead || Math.hypot(o.x - b.x, (o.y - b.y) * 1.3) > BUBBLE.burst) continue; const d = Math.hypot(o.x - b.x, o.y - b.y) || 1; hurt(N, o, b.dmg, { dx:(o.x - b.x) / d, dy:(o.y - b.y) / d * .6, push:260, src:'bubble' }); } }
  if (L.some(b => b.t <= 0)) N.bubbles = L.filter(b => b.t > 0); }

// Hold the Alarm (d21): einmal je Nacht bleibt die Uhr in der letzten Sekunde stehen, die Schläge laden sich auf
export function hold(N, dt) {
  if (N.holdT > 0) N.holdT -= dt;
  if (!N.S.hold || N.held || N.snooze || N.left > HOLD.at || N.left <= 0 || N.chest?.on) return;
  N.held = true; N.holdT = HOLD.secs; N.holdN = 0; N.frozen += HOLD.secs; N.ev.push({ k:'hold', x:N.nod.x, y:N.nod.y - 70, secs:HOLD.secs }); }
export const charged = N => N.holdT > 0 ? 1 + HOLD.per * Math.min(HOLD.most, N.holdN++) : 1;
export const plain = N => M.dmg * N.S.dmg; // ein gewöhnlicher Schlag
