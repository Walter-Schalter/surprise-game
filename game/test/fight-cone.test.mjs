import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, HOLE, ARENA } from '../fight/night.js'; import { derive } from '../core/stats.js'; import { cone, inCone } from '../fight/moves.js'; import { WARN } from '../fight/frets.js';

const night = (q = {}, floor = 1) => { const N = createNight({ stats:derive(q), seed:3, floor, best:floor - 1, chests:[] }); N.foes = []; N.spawnT = -1e9; N.ev.length = 0; N.nod.x = 640; N.nod.y = 560; return N; };
const dummy = (N, x, y, o = {}) => { const e = add(N, 'bunny', x, y); Object.assign(e, { born:1, stun:1e9, hp:1e9, max:1e9, ...o }); return e; };
const run = (N, secs, I = { x:0, y:0 }) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };

test('Kegel: trifft nur vor Nod, in jeder Laufrichtung, und merkt sich die letzte', () => {
  for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const N = night(); N.nod.cd = 1e9; run(N, .5, { x, y }); const n = N.nod; n.x = 640; n.y = 470;
    const front = dummy(N, n.x + x * 120, n.y + y * 90), back = dummy(N, n.x - x * 120, n.y - y * 90), side = dummy(N, n.x + y * 140, n.y + x * 110);
    n.cd = 0; run(N, .3); assert.ok(front.hp < 1e9, `vorn ${x},${y}`); assert.equal(back.hp, 1e9, 'hinten'); assert.equal(side.hp, 1e9, 'seitlich'); } });

test('Kegel: schlägt von selbst alle 1,3 s, auch ins Leere', () => {
  const swings = run(night(), 10).filter(e => e.k === 'swing').length; assert.ok(swings >= 7 && swings <= 9, String(swings)); });

test('Weißer Rand: genau die Frets im Kegel sind markiert; Flicken für Fläche vergrößern ihn', () => {
  const N = night(), a = dummy(N, 760, 560), b = dummy(N, 520, 560), c = dummy(N, 900, 560); N.nod.cd = 1e9; run(N, .1); assert.deepEqual([a.aim, b.aim, c.aim], [true, false, false]);
  const small = cone(night()), big = cone(night({ w5:3 })); assert.ok(big.r > small.r, big.r + ' ' + small.r); assert.ok(inCone(small, small.x + 190, small.y) && !inCone(small, small.x + 240, small.y)); });

test('Luke: liegt mitten im Raum, erst nach kurzem Draufstehen geht es hinunter', () => {
  assert.ok(Math.abs(HOLE.x - (ARENA.x0 + ARENA.x1) / 2) < 1 && Math.abs(HOLE.y - (ARENA.y0 + ARENA.y1) / 2) < 30);
  const N = night(); N.open = true; const n = N.nod; n.x = HOLE.x - 200; n.y = HOLE.y; let ev = run(N, .2, { x:1, y:0 }); assert.equal(N.phase, 'play');
  n.x = HOLE.x; n.y = HOLE.y; n.vx = n.vy = 0; ev = run(N, .3); assert.equal(N.phase, 'play', 'noch nicht'); ev = run(N, .3); assert.ok(ev.some(e => e.k === 'down'));
  const P = night(); P.open = true; P.nod.x = HOLE.x - 120; P.nod.y = HOLE.y; assert.ok(!run(P, 1.5, { x:1, y:0 }).some(e => e.k === 'down'), 'nur drüberlaufen zählt nicht'); });

test('Ganzer Raum quer in höchstens 4 s', () => { assert.ok((ARENA.x1 - ARENA.x0) / 235 <= 4); });

test('Bis Ebene 10 kommt jeder Angriff mit mindestens 1 s Ansage, höchstens drei zugleich', () => {
  assert.equal(WARN.min, 1);
  for (let floor = 1; floor <= 10; floor++) { const N = createNight({ stats:derive({}), seed:floor, floor, best:floor - 1, chests:[] }); assert.ok(N.maxBusy <= 3); const since = new Map(); N.left = N.total = 1e9;
    for (let i = 0; i < 1500; i++) { N.nod.cd = 1e9; N.nod.inv = 1; step(N, { x:Math.sin(i / 90), y:Math.cos(i / 70) }); N.ev.length = 0; let busy = 0;
      for (const e of N.foes) { if (e.st === 'tell') { busy++; if (!since.has(e.id)) since.set(e.id, i); } else if (e.st === 'rush') { busy++; if (since.has(e.id)) { assert.ok((i - since.get(e.id)) / 60 >= .98, `Ebene ${floor} ${e.k} ${(i - since.get(e.id)) / 60}`); since.delete(e.id); } } else since.delete(e.id); }
      assert.ok(busy <= 3, 'Ebene ' + floor + ': ' + busy); } } });

test('Berühren schadet nicht: nur ein angekündigter Angriff kostet Zeit', () => {
  const N = night(); N.nod.cd = 1e9; const e = dummy(N, N.nod.x + 4, N.nod.y, { stun:0, cd:1e9 }); const ev = run(N, 3, () => { e.x = N.nod.x; e.y = N.nod.y; return { x:0, y:0 }; }); assert.ok(!ev.some(v => v.k === 'ouch'));
  Object.assign(e, { st:'rush', c:0, tx:0, ty:0 }); N.nod.inv = 0; const hit = run(N, .05).find(v => v.k === 'ouch'); assert.ok(hit && hit.from, 'Verursacher'); assert.ok(e.blink > 0, 'blinkt'); });

test('Menge: locker gefüllt, erste Nacht gemächlich, nötige Besiegte nach Festlegung', () => {
  const at = (floor, o = {}) => createNight({ stats:derive({}), seed:3, floor, best:floor - 1, ...o }); for (const f of [1, 2, 4, 10, 30]) assert.ok(at(f).foes.length >= 11 && at(f).foes.length <= 36, f + ': ' + at(f).foes.length); const n = at(1, { first:true }).foes.length; assert.ok(n >= 12 && n <= 14, String(n));
  assert.deepEqual([1, 2, 3, 4, 5, 6, 30].map(f => at(f).quota), [16, 24, 30, 36, 42, 45, 60]); const s = derive({}); s.quota = .5; assert.ok(createNight({ stats:s, floor:5, best:4 }).quota < at(5).quota * .6); });

test('Erste Nacht: die Uhr wartet auf den ersten Besiegten, Ebene 1 und 2 greifen nicht an, drei Schläge je Fret', () => {
  const N = createNight({ stats:derive({}), seed:3, first:true }), left = N.left; N.nod.cd = 1e9; run(N, 4); assert.equal(N.left, left); assert.ok(!N.foes.some(e => e.st !== 'walk'));
  N.killsAll = 1; run(N, 1); assert.ok(N.left < left);
  for (const floor of [1, 2]) { const M = createNight({ stats:derive({}), seed:5, floor, best:floor - 1 }); M.nod.cd = 1e9; assert.ok(!run(M, 8).some(e => e.k === 'ouch')); assert.ok(M.foes.every(e => e.st === 'walk')); }
  const H = night(), e = dummy(H, 740, 560, { hp:22, max:22 }); let swings = 0; while (!e.dead && swings < 9) { H.nod.cd = 0; e.x = 740; e.kx = 0; run(H, .2); H.nod.cd = 1e9; swings++; } assert.equal(swings, 3); });

test('Zielen: I.ax und I.ay drehen den Kegel unabhängig von der Laufrichtung', () => {
  const N = night(); run(N, .5, { x:1, y:0, ax:0, ay:-1 }); assert.ok(N.nod.uy < -.99 && N.nod.x > 640); run(N, .5, { x:-1, y:0, ax:0, ay:0 }); assert.ok(N.nod.ux < -.99, 'ohne Ziel gilt die Laufrichtung'); });

test('Verteilung: die Frets bleiben locker im Raum, nicht in Haufen am Rand', () => {
  let edge = 0, all = 0; for (let seed = 1; seed <= 8; seed++) { const N = createNight({ stats:derive({}), seed, floor:4, best:3 }); N.nod.cd = 1e9; run(N, 12); for (const e of N.foes) { all++; if (e.x < ARENA.x0 + 30 || e.x > ARENA.x1 - 30 || e.y < ARENA.y0 + 22 || e.y > ARENA.y1 - 22) edge++; } }
  assert.ok(edge / all < .04, (edge / all).toFixed(3)); }); // vorher 7 %
