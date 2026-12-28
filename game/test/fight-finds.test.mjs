// „Rare“-Fundstücke und die Flicken Bead String, Golden Lint, Avalanche. node --test game/test/fight-finds.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add } from '../fight/night.js'; import { derive, BUILT } from '../core/stats.js';
import { hurt, drop, STRING, GOLD } from '../fight/hit.js'; import { STORM } from '../fight/hit.js'; import { KITE, SPLIT } from '../fight/extras.js'; import { rare } from '../fight/keepsakes.js';

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, ...o }); N.foes = []; N.puddles = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); N.ev.pop(); return e; };

test('Rare: ohne Fundstück keine Wirkung', () => { assert.deepEqual(rare([]), { marble:0, umbrella:0, whistle:0, moon:0, kite:0 }); });

test('Marble of Marbles: Knöpfe rollen weiter und werfen Frets um', () => {
  const go = keep => { const N = night({}, { keep }); N.nod.cd = 1e9; const l = drop(N, 200, 600, 'Button', 5); Object.assign(l, { gx:220, gy:600 }); if (l.vx !== undefined) { l.vx = 300; l.vy = 0; } const e = dummy(N, 290, 600); const ev = run(N, 1.6); return [l, e, ev]; };
  const [l, e] = go(['Marble of Marbles']); assert.ok(e.hp < 1e9, 'getroffen'); assert.ok(l.gx > 300, 'gerollt ' + l.gx); assert.equal(l.vx, undefined, 'bleibt wieder liegen');
  const [m, f] = go([]); assert.equal(f.hp, 1e9); assert.ok(m.gx < 230);
  const M = night({}, { keep:['Marble of Marbles'] }); for (let i = 0; i < 30; i++) drop(M, 300, 500, 'Button', 1); assert.equal(M.loot.filter(x => x.vx !== undefined).length, 8, 'höchstens acht rollen zugleich'); assert.equal(drop(M, 300, 500, 'Fluff', 1).vx, undefined); });

test('Borrowed Umbrella: Beute-Regen dauert doppelt so lang', () => {
  const go = keep => { const N = night({ f5:1 }, { keep }); N.nod.cd = 1e9; N.stormK = 39; hurt(N, dummy(N, 100, 690, 1), 5); N.loot = []; const secs = N.storm; let pieces = 0; const seen = new Set(); for (let i = 0; i < 600; i++) { step(N, still); N.ev.length = 0; for (const l of N.loot) if (l.rain && !seen.has(l)) { seen.add(l); pieces++; } } return [secs, pieces]; };
  const [a, p] = go([]), [b, q] = go(['Borrowed Umbrella']); assert.ok(a > 0); assert.equal(b, a * 2); assert.ok(q >= p * 2 - 1 && q <= p * 2 + 1, `${p} ${q}`); assert.ok(a === STORM.time); });

test('Half a Whistle: das Schaf kommt immer zu zweit', () => {
  const go = keep => { const N = night({ d10:1 }, { keep }); N.nod.cd = 1e9; N.sheepT = .1; return of(run(N, 12), 'sheep').length; };
  assert.equal(go([]), 1); assert.equal(go(['Half a Whistle']), 2); });

test('Tin Moon: nach dem Rundumschlag fliegt alle Beute heran', () => {
  const go = keep => { const N = night({ w6:1 }, { keep }); const l = drop(N, 100, 200, 'Fluff', 5); run(N, .6); run(N, 1.4, { x:0, y:0, charge:true }); run(N, 1.2); return [N, l]; };
  const [N] = go(['Tin Moon']); assert.ok(N.bag.Fluff >= 5, 'eingesammelt'); const [M] = go([]); assert.ok(!M.bag.Fluff); });

test('Tangled Kite: der Rutscher hinterlässt eine Schnur, an der Frets hängen bleiben', () => {
  const go = keep => { const N = night({ d5:1 }, { keep }); N.nod.cd = 1e9; const x = N.nod.x; const ev = run(N, .4, i => ({ x:1, y:0, dash:i === 0 })); N.nod.x = 200; const e = dummy(N, x + 60, N.nod.y - 0); e.stun = 0; e.cd = 99; const later = run(N, .1); return [N, e, ev.concat(later)]; };
  const [N, e, ev] = go(['Tangled Kite']); assert.equal(of(ev, 'thread').length, 1); assert.equal(of(ev, 'snag').length, 1); assert.ok(e.stun > 1); assert.equal(N.strings.length, 1); assert.equal(of(run(N, 1), 'snag').length, 0, 'jeder nur einmal'); run(N, KITE.time); assert.equal(N.strings.length, 0);
  const [M, f] = go([]); assert.equal(M.strings.length, 0); assert.equal(f.stun, 0); });

test('f12 Bead String: beim dritten Starken der Nacht sind so viele Perlen sicher wie die Stufe', () => {
  for (const L of [1, 3]) { const N = night({ f12:L }); N.S.bead = 0; const beads = () => N.loot.filter(l => l.m === 'bead').length; const kill = () => { const e = dummy(N, 300, 500, 1); e.strong = true; hurt(N, e, 5); };
    kill(); kill(); assert.equal(beads(), 0); kill(); assert.equal(beads(), L); assert.equal(of(N.ev, 'string').length, 1); for (let i = 0; i < 6; i++) kill(); assert.equal(beads(), L, 'einmal je Nacht'); }
  const M = night({}); M.S.bead = 0; for (let i = 0; i < STRING + 2; i++) { const e = dummy(M, 300, 500, 1); e.strong = true; hurt(M, e, 5); } assert.equal(M.loot.filter(l => l.m === 'bead').length, 0); assert.ok(BUILT.has('f12')); });

test('f13 Golden Lint: 1 von 200 je Stufe ist golden, flieht und platzt in viel Beute', () => {
  const N = createNight({ stats:derive({ f13:3 }), seed:4 }); let gold = 0, all = 0; for (let i = 0; i < 30000; i++) { N.foes = []; N.spawnT = 1; N.left = N.total = 100; step(N, still); for (const e of N.foes) { all++; if (e.gold) gold++; } N.ev.length = 0; } assert.ok(Math.abs(gold / all - GOLD.chance * 3) < .004, gold / all);
  const M = night({ f13:1 }); M.nod.cd = 1e9; const e = dummy(M, M.nod.x + 80, M.nod.y); Object.assign(e, { gold:true, stun:0, cd:0 }); M.nerve = 1; M.maxBusy = 9; const ev = run(M, 1); assert.ok(Math.hypot(e.x - M.nod.x, e.y - M.nod.y) > 110, 'flieht'); assert.equal(of(ev, 'tell').length, 0); run(M, 20); assert.equal(M.foes.length, 1, 'bleibt, bis man ihn hat');
  const sum = g => { const O = night(); let s = 0; for (let i = 0; i < 100; i++) { O.loot = []; O.foes = []; const x = dummy(O, 300, 500, 1); x.gold = g; hurt(O, x, 5); s += O.loot.filter(l => l.m === 'Fluff').reduce((a, l) => a + l.n, 0); } return s; }; assert.ok(Math.abs(sum(true) / sum(false) - GOLD.loot) < 1.5); assert.ok(BUILT.has('f13')); });

test('f17 Avalanche: der Beuteball teilt sich, je Stufe ein Ball mehr, jeder rollt und trifft', () => {
  for (const L of [1, 2]) { const N = night({ f8:1, f17:L }); N.nod.cd = 1e9; N.ballN = SPLIT.at - 1; N.ball = { x:640, y:520, px:640, py:520, r:20, rot:0 }; run(N, .05); assert.equal(N.balls.length, 0); N.ballN = SPLIT.at; const ev = run(N, .05); assert.equal(of(ev, 'split').length, 1); assert.equal(N.balls.length, 1 + L); assert.equal(N.balls[0], N.ball);
    const at = [N.balls[1].x, N.balls[1].y]; run(N, .5); assert.ok(Math.hypot(N.balls[1].x - at[0], N.balls[1].y - at[1]) > 40, 'rollt'); const b = N.balls[1], e = dummy(N, b.x, b.y); run(N, .02); assert.ok(e.hp < 1e9, 'trifft');
    for (let i = 0; i < 600; i++) { step(N, still); N.ev.length = 0; for (const o of N.balls.slice(1)) assert.ok(o.x > 0 && o.x < 1280 && o.y > 0 && o.y < 720); } assert.equal(N.balls.length, 1 + L); }
  const M = night({ f8:1 }); M.ballN = 50; M.ball = { x:640, y:520, px:640, py:520, r:20, rot:0 }; run(M, .1); assert.equal(M.balls.length, 0); assert.ok(BUILT.has('f17')); });
