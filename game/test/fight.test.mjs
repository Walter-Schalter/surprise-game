// Kampf: je Flicken und Wirkung ein Test. node --test game/test/fight.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, hurt, spawn, spawnGroup } from '../fight/night.js'; import { derive } from '../core/stats.js'; import { M } from '../core/data.js';

// Leeres Zimmer ohne Nachschub, damit jeder Test nur seine eigenen Frets hat
const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, ...o }); N.foes = []; N.spawnT = -1e9; N.ev.length = 0; return N; };
// Puppe: steht still, greift nicht an
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); return e; };
const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
// Ein Fret, der Nod in diesem Schritt erwischt
const biter = N => { const e = dummy(N, N.nod.x, N.nod.y); Object.assign(e, { stun:0, st:'rush', c:0, tx:0, ty:0 }); return e; };

test('w6 Big Windup: 0,7 s halten, Loslassen trifft rundum', () => {
  const N = night({ w6:1 }); const hits = [[-120, 0], [120, 0], [0, -90], [0, 90]].map(([x, y]) => dummy(N, 640 + x, 520 + y)); const far = dummy(N, 960, 520);
  const a = run(N, .35, { x:0, y:0, charge:true }); assert.ok(N.nod.charge > .4 && N.nod.charge < .6); assert.equal(of(a, 'charge').length, 1);
  const b = run(N, .4, { x:0, y:0, charge:true }); assert.equal(N.nod.charge, 1); assert.equal(of(b, 'charge')[0].full, true); assert.equal(of([...a, ...b], 'spin').length, 0);
  const before = hits.map(e => e.hp); const c = run(N, .05); const [spin] = of(c, 'spin'); assert.ok(spin && spin.r > 140 && Number.isFinite(spin.x + spin.y));
  hits.forEach((e, i) => assert.ok(before[i] - e.hp > M.dmg * 2.5, 'Treffer ' + i)); assert.equal(far.hp, 1e9); assert.equal(N.nod.charge, 0); });

test('w6: zu früh losgelassen oder nicht gekauft passiert nichts', () => {
  const N = night({ w6:1 }); assert.equal(of([...run(N, .4, { x:0, y:0, charge:true }), ...run(N, .2)], 'spin').length, 0); assert.equal(N.nod.charge, 0);
  const O = night(); assert.equal(of([...run(O, 1, { x:0, y:0, charge:true }), ...run(O, .2)], 'spin').length, 0); assert.equal(O.nod.charge, 0); });

test('d5 Blanket Dash: kurzer Rutscher, unverwundbar, 1,4 s Pause', () => {
  const N = night({ d5:1 }); const x = N.nod.x; const a = run(N, 1 / 60, { x:1, y:0, dash:true }); assert.equal(of(a, 'dash').length, 1); assert.ok(N.nod.dash > 0 && N.nod.dashCd > 1.3);
  biter(N); const b = run(N, .25, { x:1, y:0 }); assert.equal(of(b, 'ouch').length, 0, 'im Rutscher nicht treffbar'); assert.equal(N.nod.dash, 0); assert.ok(N.nod.x - x > 150, 'weit genug: ' + (N.nod.x - x));
  assert.equal(of(run(N, .5, { x:1, y:0, dash:true }), 'dash').length, 0, 'noch in der Pause'); run(N, 1); assert.equal(of(run(N, 1 / 60, { x:-1, y:0, dash:true }), 'dash').length, 1);
  const O = night(); assert.equal(of(run(O, .1, { x:1, y:0, dash:true }), 'dash').length, 0); });

test('d5: ein Druck im Trefferhalt geht nicht verloren', () => { const N = night({ d5:1 }); N.stop = .1; assert.equal(of(run(N, 1 / 60, { x:1, y:0, dash:true }), 'dash').length, 1); });

const ring = (N) => { N.left = .001; return run(N, 1 / 60); };

test('s1 Snooze: es klingelt 3 s, ohne Antwort endet die Nacht normal', () => {
  const N = night({ s1:1 }); N.bag.Fluff = 40; const a = ring(N); assert.equal(N.phase, 'ring'); assert.equal(of(a, 'ring')[0].n, 1); assert.equal(of(a, 'alarm').length, 1);
  run(N, 2.9); assert.equal(N.phase, 'ring'); const b = run(N, .2); assert.equal(N.phase, 'over'); assert.equal(of(b, 'alarm')[0].late, true); assert.equal(N.bag.Fluff, 40); assert.equal(N.snooze, null);
  const O = night(); ring(O); assert.equal(O.phase, 'over'); });

test('s1 Snooze: 5 s dranhängen, Beute 1,5-fach, überstanden bleibt alles', () => {
  const N = night({ s1:1 }); N.bag.Fluff = 40; ring(N); const a = run(N, 1 / 60, { x:0, y:0, snooze:true }); assert.equal(of(a, 'snooze').length, 1); assert.equal(N.phase, 'play'); assert.equal(N.snooze.n, 1); assert.equal(N.left, 5);
  const got = 100; N.nod.cd = 1e9; for (let i = 0; i < got; i++) dummy(N, N.nod.x + 60, N.nod.y, 1); run(N, 2.5); assert.ok(N.snooze.left < 2.6 && N.snooze.left > 2);
  for (const e of [...N.foes]) hurt(N, e, 10); const dropped = N.loot.reduce((a, l) => a + l.n, 0); assert.ok(dropped > got * 1.35 && dropped < got * 1.65, `1,5-fach: ${dropped} von ${got}`); run(N, 1.5); const loot = N.snooze.bag.Fluff; assert.ok(loot > 0);
  const b = run(N, 2); assert.equal(N.phase, 'over'); assert.equal(of(b, 'snoozeWon').length, 1); assert.equal(N.bag.Fluff, 40 + loot); });

test('s1 Snooze: ein Treffer weckt, Snooze-Beute weg und ein Viertel der Nacht dazu', () => {
  const N = night({ s1:1 }); N.bag.Fluff = 40; N.beads = 4; ring(N); run(N, 1 / 60, { x:0, y:0, snooze:true }); N.bag.Fluff += 9; N.snooze.bag.Fluff = 9; N.beads += 1; N.snooze.bag.bead = 1;
  biter(N); const a = run(N, .05); assert.equal(N.phase, 'over'); assert.equal(N.bag.Fluff, 30); assert.equal(N.beads, 3); assert.equal(of(a, 'snoozeLost')[0].bag.Fluff, 19); assert.equal(N.loot.length, 0); });

test('s1 Snooze: nur einmal je Nacht', () => { const N = night({ s1:1 }); ring(N); run(N, 1 / 60, { x:0, y:0, snooze:true }); run(N, 5.2); assert.equal(N.phase, 'over'); });

test('s1: im Snooze bringt das Mauseloch keine Zeit', () => { const N = night({ s1:1 }); ring(N); run(N, 1 / 60, { x:0, y:0, snooze:true }); N.open = true; N.nod.x = 640; N.nod.y = 200; const f = N.floor; run(N, 1.4); assert.equal(N.floor, f + 1); assert.ok(N.left < 5, 'left ' + N.left); });

test('s3 Warm Side: ein Snooze dauert je Stufe 1 s länger', () => { const N = night({ s1:1, s3:2 }); ring(N); run(N, 1 / 60, { x:0, y:0, snooze:true }); assert.equal(N.left, 7); });

test('f3 Lucky Button: selten fällt ein einziges Stück mit zehnfacher Beute', () => {
  const N = night({ f3:3 }); let lucky = 0; const kills = 3000;
  for (let i = 0; i < kills; i++) { N.loot = []; const e = dummy(N, 300, 500, 1); hurt(N, e, 5); const ev = N.ev.splice(0); if (of(ev, 'lucky').length) { lucky++; assert.equal(N.loot.length, 1); assert.equal(N.loot[0].n, 10); assert.equal(N.loot[0].lucky, true); } }
  assert.ok(lucky > kills * .015 && lucky < kills * .05, String(lucky));
  const O = night(); for (let i = 0; i < 500; i++) { hurt(O, dummy(O, 300, 500, 1), 5); } assert.equal(of(O.ev, 'lucky').length, 0); });

test('n2 Big Frets: Starke kommen öfter und bringen eher Mondperlen', () => {
  const count = q => { const N = night(q, { floor:6 }); let s = 0; for (let i = 0; i < 3000; i++) { s += spawn(N).strong; N.foes.length = 0; N.ev.length = 0; } return s; };
  assert.ok(count({}) <= 1); const c = count({ n2:3 }); assert.ok(c > 50 && c < 140, String(c));
  const beads = q => { const N = night(q); let b = 0; for (let i = 0; i < 2000; i++) { N.loot = []; const e = dummy(N, 300, 500, 1); e.strong = true; hurt(N, e, 5); b += N.loot.filter(l => l.m === 'bead').length; N.ev.length = 0; N.foes = []; } return b / 2000; };
  assert.ok(beads({ n2:3 }) > beads({}) * 1.4); });

test('f5 Fluff Storm: alle 40 Besiegten regnet es 3 s Beute', () => {
  const N = night({ f5:1 }); N.nod.cd = 1e9; const kill40 = () => { for (let i = 0; i < 39; i++) hurt(N, dummy(N, 100, 690, 1), 5); assert.equal(of(N.ev, 'storm').length, 0); hurt(N, dummy(N, 100, 690, 1), 5); assert.equal(of(N.ev, 'storm').length, 1); };
  kill40(); N.ev.length = 0; N.loot = []; N.foes = []; N.open = false; N.quota = 1e9;
  run(N, 3.2); const rained = N.loot.filter(l => l.rain).length + Object.values(N.bag).reduce((a, b) => a + b, 0); assert.ok(rained >= 8 && rained <= 10, String(rained)); assert.ok(N.storm <= 0); });

test('n3 Bunched Up: Gegner kommen im Knäuel und Nod schlägt etwas breiter', () => {
  const N = night({ n3:1 }); spawnGroup(N); assert.equal(N.foes.length, 3); const [a, ...rest] = N.foes; for (const e of rest) { assert.equal(e.k, a.k); assert.ok(Math.hypot(e.x - a.x, e.y - a.y) < 80); }
  assert.ok(N.area > night().area); const O = night(); spawnGroup(O); assert.equal(O.foes.length, 1); });

test('w8 Double Tap: jeder 5./4./3. Schlag trifft zweimal', () => {
  for (const [lvl, every] of [[1, 5], [2, 4], [3, 3]]) { const N = night({ w8:lvl }); const e = dummy(N, 700, 520); const ev = [];
    for (let i = 0; i < 60 * 12; i++) { e.x = 700; e.kx = e.ky = 0; e.y = 520; N.nod.x = 640; N.nod.y = 520; step(N, still); ev.push(...N.ev.splice(0)); N.left = 20; }
    const swings = of(ev, 'swing').filter(s => !s.double).length, doubles = of(ev, 'double').length, hits = of(ev, 'hit').length; assert.equal(doubles, Math.floor(swings / every), `Stufe ${lvl}: ${doubles} von ${swings}`); assert.ok(Math.abs(hits - swings - doubles) <= 1); } });
