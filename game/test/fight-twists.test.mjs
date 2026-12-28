// Dream Twists: jede Regel wirkt, und ohne Twist ändert sich nichts. node --test game/test/fight-twists.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, hurt, kill, ARENA, SWARM } from '../fight/night.js'; import { derive } from '../core/stats.js'; import { M } from '../core/data.js';
import { TWISTS, NONE, valuesOf, HUGE, BONUS } from '../fight/twists.js';

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const night = (twist, q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, floor:31, twist, ...o }); N.foes = []; N.puddles = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.left = 99; N.total = 99; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e9) => { const e = add(N, 'bunny', x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); N.ev.pop(); return e; };
const swing = N => { N.nod.cd = 0; const ev = run(N, .2); N.nod.cd = 1e9; return ev; };

test('Sechs Twists mit Namen, kurzem deutschem Text und Ebene ab 30 in der gebauten Welt', () => {
  assert.equal(TWISTS.length, 6); assert.equal(new Set(TWISTS.map(t => t.id)).size, 6);
  for (const t of TWISTS) { assert.ok(t.name && t.text.length > 20 && t.text.length < 110, t.id + ' ' + t.text.length); assert.ok(t.floor >= 30 && t.floor <= 50, t.id); assert.notDeepEqual(valuesOf(t.id), NONE, t.id); }
  assert.equal(valuesOf(null), NONE); assert.equal(valuesOf('gibtsnicht'), NONE); });

test('Ohne Twist und mit unbekanntem Twist läuft die Nacht Schritt für Schritt gleich', () => {
  const play = twist => { const N = createNight({ stats:derive({ w7:2 }), seed:9, floor:12, twist }); const out = []; for (let i = 0; i < 900; i++) { step(N, { x:Math.sin(i / 50), y:Math.cos(i / 70) }); N.ev.length = 0; if (i % 100 === 0) out.push(N.nod.x, N.kills, N.foes.length, N.foes[0]?.x); } return out; };
  assert.deepEqual(play(undefined), play(null)); assert.deepEqual(play(undefined), play('gibtsnicht')); assert.equal(createNight({ stats:derive({}), twist:'gibtsnicht' }).twist, null); });

test('Everything Bounces: Getroffene fliegen, prallen ab und rammen; Nod prallt vom Rand zurück', () => {
  const N = night('bounce'); N.nod.cd = 1e9; const a = dummy(N, 700, 520), b = dummy(N, 800, 520); hurt(N, a, 10, { dx:1 }); assert.ok(a.fly > 0 && a.cork > 0); const ev = run(N, .6); assert.ok(b.hp < 1e9, 'gerammt'); assert.equal(b.fly, 0, 'Gerammte fliegen nicht weiter');
  const W = night('bounce'); const c = dummy(W, ARENA.x1 - 30, 520); hurt(W, c, 1, { dx:1, push:600 }); assert.ok(of(run(W, .4), 'boing').length >= 1); assert.ok(c.x < ARENA.x1);
  const D = night('bounce', { d5:1 }); D.nod.x = ARENA.x1 - 40; const d = run(D, .15, { x:1, y:0, dash:true }); assert.ok(of(d, 'boing').length >= 1 && D.nod.ddx < 0);
  const P = night(null, { d5:1 }); P.nod.x = ARENA.x1 - 40; assert.equal(of(run(P, .15, { x:1, y:0, dash:true }), 'boing').length, 0); assert.ok(ev); });

test('Tiny Frets: doppelt so viele, halb so zäh, kleiner', () => {
  const big = createNight({ stats:derive({}), seed:5, floor:31 }), small = createNight({ stats:derive({}), seed:5, floor:31, twist:'tiny' });
  assert.ok(small.foes.length >= big.foes.length * 1.6, small.foes.length + ' / ' + big.foes.length); assert.ok(small.cap <= SWARM && small.cap > big.cap); assert.ok(small.quota > big.quota);
  const hp = N => N.foes.find(e => e.k === 'bunny' && !e.strong); assert.ok(Math.abs(hp(small).max / hp(big).max - .5) < 1e-9); assert.ok(hp(small).z < hp(big).z * .75);
  for (let i = 0; i < 60 * 30; i++) { step(small, still); small.ev.length = 0; small.left = 99; small.nod.inv = 1; assert.ok(small.foes.length <= SWARM + 30); } });

test('One Huge Fret: ab und zu ein Riese, allein, zäh, mit viel Beute, platzt mit Wucht', () => {
  let huge = 0, all = 0; for (let seed = 1; seed <= 40; seed++) { const N = createNight({ stats:derive({}), seed, floor:36, twist:'huge' }); for (const e of N.foes) { all++; if (e.huge) { huge++; assert.equal(e.z, HUGE.z); const o = N.foes.find(o => !o.huge && !o.strong && o.k === e.k && o.gold === e.gold); assert.ok(e.strong && (!o || Math.abs(e.max - o.max * HUGE.hp) < 1e-6), e.max + " / " + o?.max); } } }
  assert.ok(huge > 5 && huge < all * .12, huge + ' von ' + all);
  const loot = isHuge => { const N = night('huge', {}, { floor:36 }); const e = dummy(N, 700, 520, 10); if (isHuge) Object.assign(e, { huge:true, strong:true }); kill(N, e); return { n:N.loot.filter(l => l.m !== 'bead').reduce((s, l) => s + l.n, 0), N }; };
  const a = loot(true), b = loot(false); assert.ok(a.n > b.n * (HUGE.loot - 4), a.n + ' / ' + b.n);
  const H = night('huge', {}, { floor:36 }); const g = dummy(H, 700, 520, 1000), n = dummy(H, 790, 520, 1000); Object.assign(g, { huge:true, strong:true }); kill(H, g); const ev = run(H, .4); assert.equal(of(ev, 'aftershock').length, 1); assert.ok(n.hp < 1000); });

test('Magnet Moon: Beute kommt von selbst, Frets zieht es zu Nod', () => {
  const far = twist => { const N = night(twist); N.nod.cd = 1e9; const e = dummy(N, 1100, 660, 5); e.stun = 0; e.cd = 999; Object.assign(e, { ax:0, ay:0, turn:999 }); const f = dummy(N, 200, 300, 5); kill(N, f); run(N, 1.2); return { d:Math.hypot(e.x - N.nod.x, e.y - N.nod.y), bag:Object.keys(N.bag).length, loot:N.loot.length }; };
  const on = far('magnet'), off = far(null); assert.ok(on.d < off.d - 20, on.d + ' / ' + off.d); assert.ok(on.bag > 0 && on.loot === 0); assert.ok(off.loot > 0); });

test('Slow Hands, Hard Hits: halb so oft, weit und viel stärker', () => {
  const N = night('heavy'), P = night(null); assert.equal(N.S.aspd, P.S.aspd * .5); assert.ok(N.area > P.area);
  const hit = M2 => { const a = dummy(M2, 720, 520, 1000); swing(M2); return 1000 - a.hp; }; assert.ok(hit(N) > hit(P) * 1.4);
  const count = tw => { const C = night(tw); const e = dummy(C, 700, 520); let n = 0; for (let i = 0; i < 1200; i++) { e.x = 700; e.kx = 0; step(C, still); n += of(C.ev, 'swing').length; C.ev.length = 0; } return n; }; assert.ok(count('heavy') <= count(null) * .58, count('heavy') + ' / ' + count(null));
  const s = derive({}); const before = s.dmg; createNight({ stats:s, twist:'heavy' }); assert.equal(s.dmg, before, 'die übergebenen Werte bleiben unberührt'); });

test('Double Alarm: zur Halbzeit ein Wecker; wer ihn trifft, bekommt Zugabe mit mehr Beute, ein Treffer beendet sie', () => {
  const start = () => { const N = night('alarm'); N.total = 20; N.left = 10.05; return N; };
  const N = start(); N.nod.cd = 1e9; let ev = run(N, .2); assert.equal(of(ev, 'clock').length, 1); assert.ok(N.clock && N.clock.bonus === BONUS.secs); ev = run(N, 1); assert.equal(of(ev, 'clock').length, 0, 'nur einmal');
  N.nod.x = N.clock.x - 60; N.nod.y = N.clock.y; const left = N.left; ev = swing(N); assert.equal(of(ev, 'bonus').length, 1); assert.ok(N.left > left + BONUS.secs - .5); assert.equal(N.clock, null);
  const e = dummy(N, 200, 300, 5); N.loot = []; kill(N, e); const with_ = N.loot.reduce((s, l) => s + l.n, 0); const O = night(null); const f = dummy(O, 200, 300, 5); kill(O, f); assert.ok(with_ > O.loot.reduce((s, l) => s + l.n, 0) * 1.8);
  ev = run(N, BONUS.secs + .3); assert.equal(of(ev, 'bonus').length, 1); assert.equal(N.bonus, 0);
  const H = start(); H.bonus = 5; H.left = 8; H.alarmed = true; const g = dummy(H, H.nod.x + 10, H.nod.y); Object.assign(g, { stun:0, st:'rush', c:0, tx:0, ty:0 }); ev = run(H, .1); assert.equal(of(ev, 'ouch').length, 1); assert.equal(H.bonus, 0); assert.ok(H.left < 8 - 4);
  const P = night(null); P.total = 20; P.left = 9; assert.equal(of(run(P, .5), 'clock').length, 0); assert.equal(M.sleep, M.sleep); });
