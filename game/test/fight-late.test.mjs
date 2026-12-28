// Spät im Spiel: die vier Verbesserungen aus der Durchsicht und die Gefahr auf hohen Ebenen. node --test game/test/fight-late.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
process.env.TTD_WORLDS = '5';
const { createNight, step, add } = await import('../fight/night.js');
const { derive } = await import('../core/stats.js');
const { hurt } = await import('../fight/hit.js');

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const night = (wear, floor = 30, q = {}) => { const N = createNight({ stats:derive({ w3:1, ...q }), seed:3, floor, best:125, wear }); N.foes = []; N.puddles = []; N.seats = []; N.gears = []; N.isles = []; N.loot = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.quota = 1e9; N.left = N.total = 1e9; N.nod.cd = 1e9; N.ev.length = 0; return N; };
const dummy = (N, x, y, k = 'bunny', hp = 1e6) => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, sleep:0, hp, max:hp, f:1 }); N.ev.pop(); return e; };

test('Cogling: ein getroffener, verzahnter schickt den Partner als Kreisel durch die Menge', () => {
  const N = night(null, 101), a = dummy(N, 500, 500, 'cogling'), b = dummy(N, 530, 500, 'cogling'); a.stun = b.stun = 0; run(N, .1); a.stun = b.stun = 1e9; assert.equal(a.gear, b); assert.equal(b.gear, a);
  const far = dummy(N, 700, 500), x = b.x; hurt(N, a, 100, { dx:1 }); assert.equal(a.gear, null); assert.equal(b.gear, null); const ev = run(N, .8); assert.ok(b.x - x > 150, String(b.x - x)); assert.ok(far.hp < 1e6);
  assert.ok(ev.some(e => e.k === 'hit' && e.src === 'fly' && e.id === far.id)); hurt(N, a, 100, { dx:1 }); assert.ok(!(b.fly > 0)); });

test('Spongle: beim Platzen trifft er die Nachbarn, je voller, desto mehr', () => {
  const lost = soak => { const N = night(null, 51); const s = dummy(N, 500, 500, 'spongle', 1000), o = dummy(N, 560, 500, 'bunny', 5000); s.soak = soak; hurt(N, s, 2000); run(N, .3); return 5000 - o.hp; };
  assert.equal(lost(.1), 0); assert.ok(lost(.5) > 300); assert.ok(lost(1) > lost(.5) * 1.7); });

test('Velvet: WHUMP auf Gedämpfte lässt einen Ring los, ein gewöhnlicher Schlag nicht', () => {
  const N = night('Velvet'), a = dummy(N, 500, 500), o = dummy(N, 560, 500); hurt(N, a, 100, { whump:true }); run(N, .2); assert.equal(o.hp, 1e6); a.hush = 1; hurt(N, a, 100); run(N, .2); assert.equal(o.hp, 1e6);
  a.hush = 1; hurt(N, a, 100, { whump:true }); const ev = run(N, .2); assert.ok(o.hp < 1e6); assert.ok(ev.some(e => e.k === 'aftershock')); });

test('Linen: Kissen und rutschende Frets kehren liegende Beute zu Nod', () => {
  const lie = (N, x, y) => { const l = { m:'Fluff', n:1, x, y, sx:x, sy:y, gx:x, gy:y, a:1, fly:0 }; N.loot.push(l); return l; };
  for (const [wear, ok] of [['Linen', true], ['Fluff', false]]) { const N = night(wear); N.nod.x = 200; N.nod.y = 500; N.nod.f = 1; dummy(N, 270, 500); const near = lie(N, 360, 500), e = dummy(N, 900, 400), by = lie(N, 930, 400); e.skid = 1; N.nod.cd = 0; run(N, .4); N.nod.cd = 1e9;
    assert.equal(!!(near.pull || near.end), ok, wear); assert.equal(!!(by.pull || by.end), ok, wear); } });
