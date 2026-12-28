// Flicken bis Ebene 24: je einer mit eigenem Test. node --test game/test/fight2.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, hurt } from '../fight/night.js'; import { derive, BUILT, PATCH } from '../core/stats.js'; import { QUILT, M } from '../core/data.js'; import { starts } from '../fight/starts.js'; import { worth } from '../fight/hit.js'; import { think } from './bot.mjs';

const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, ...o }); N.foes = []; N.spawnT = -1e9; N.paradeAt = q.n5 ? 0 : 1e9; N.sheepT = q.d10 ? N.sheepT : 0; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); return e; };
const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const biter = N => { const e = dummy(N, N.nod.x, N.nod.y); Object.assign(e, { stun:0, st:'rush', c:0, tx:0, ty:0 }); return e; };
const press = (b, x = 0, y = 0) => ({ x, y, [b]:true });
const ring = N => { N.left = .001; return run(N, 1 / 60); };
const snooze = N => run(N, 1 / 60, press('snooze'));

test('alle Kampf-Flicken bis Ebene 24 sind gebaut', () => {
  const missing = QUILT.filter(n => n.floor <= 24 && n.br !== 'T' && !BUILT.has(n.id)).map(n => n.id + ' ' + n.name);
  assert.deepEqual(missing, []); });

test('w9 Feather Burst: WHUMP verschießt 4/6/8 Federn, die durch Gegner fliegen', () => {
  for (const [l, n] of [[1, 4], [2, 6], [3, 8]]) { const N = night({ w9:l }); N.S.crit = 1; dummy(N, 700, 520); const ev = run(N, .15); assert.equal(of(ev, 'feathers')[0].n, n); }
  const N = night({ w9:1 }); N.S.crit = 1; dummy(N, 700, 520); const a = dummy(N, 830, 520), b = dummy(N, 940, 520); run(N, .15); N.nod.cd = 1e9; run(N, .8); assert.ok(a.hp < 1e9 && b.hp < 1e9, 'durch den ersten hindurch zum zweiten'); assert.equal(N.shots.length, 0);
  const O = night({ w9:1 }); dummy(O, 700, 520); assert.equal(of(run(O, .15), 'feathers').length, 0, 'ohne WHUMP keine Federn'); });

test('w10 Thunderclap: Druckwelle schiebt Gegner weg und holt Beute', () => {
  const N = night({ w6:1, w10:1 }); const far = dummy(N, 640 + 250, 520); N.nod.cd = 1e9; const l = { m:'Fluff', n:3, x:300, y:520, sx:300, sy:520, gx:300, gy:520, a:1, fly:0, r:0, px:300, py:520 }; N.loot.push(l);
  run(N, .8, { x:0, y:0, charge:true }); const ev = run(N, .8); assert.equal(of(ev, 'spin').length, 1); assert.equal(of(ev, 'clap').length, 1); assert.ok(far.x > 920, 'weggeschoben ' + far.x); assert.equal(far.hp, 1e9, 'ohne Schaden'); assert.equal(N.bag.Fluff, 3); });

test('d8 Sliding Smack: der Rutscher trifft alles auf dem Weg, jeden einmal', () => {
  const N = night({ d5:1, d8:1 }); N.nod.cd = 1e9; const a = dummy(N, 710, 520), b = dummy(N, 780, 530), c = dummy(N, 640, 300); const ev = run(N, .3, i => i ? still : press('dash', 1));
  assert.equal(of(ev, 'hit').filter(e => e.src === 'slide').length, 2); assert.ok(a.hp < 1e9 && b.hp < 1e9); assert.equal(c.hp, 1e9);
  const O = night({ d5:1 }); O.nod.cd = 1e9; const d = dummy(O, 710, 520); run(O, .3, i => i ? still : press('dash', 1)); assert.equal(d.hp, 1e9); });

test('s2 Five More Minutes: bis zu 2/3/4-mal, Beute 1,5 / 2 / 2,5 / 3-fach', () => {
  for (const l of [1, 2, 3]) { const N = night({ s1:1, s2:l }); let got = 0;
    for (;;) { ring(N); if (N.phase !== 'ring') break; snooze(N); got++; } assert.equal(got, l + 1, 'Stufe ' + l); }
  const N = night({ s1:1, s2:3 }); for (const want of [1.5, 2, 2.5, 3]) { ring(N); snooze(N); N.loot = []; for (let i = 0; i < 400; i++) hurt(N, dummy(N, 100, 690, 1), 5); const sum = N.loot.reduce((a, x) => a + x.n, 0) / 400; assert.ok(Math.abs(sum - want) < .12, `${want}-fach, gemessen ${sum}`); N.open = false; }
  const O = night({ s1:1, s2:1 }); ring(O); const ev = snooze(O); O.bag.Fluff = 8; O.snooze.bag.Fluff = 8; const b = ring(O); assert.equal(of(b, 'ring')[0].n, 2); const c = run(O, 3.1); assert.equal(O.phase, 'over'); assert.equal(of(c, 'snoozeWon').length, 1); assert.equal(O.bag.Fluff, 8); });

test('d6 Second Wind: in den letzten 5 s ist Nod schneller und die Musik erfährt es', () => {
  const walk = (q, left) => { const N = night(q); N.left = left; const ev = run(N, .5, { x:1, y:0 }); return [N.nod.x - 640, of(ev, 'wind')]; };
  const [slow] = walk({ d6:3 }, 20), [fast, ev] = walk({ d6:3 }, 4); assert.ok(fast > slow * 1.2); assert.equal(ev[0].on, true); assert.equal(walk({ d5:1 }, 4)[1].length, 0); });

test('w13 Pillow Throw: fliegt hinaus und zurück, trifft zweimal, solange haut Nod nicht', () => {
  const N = night({ w13:1 }); const e = dummy(N, 860, 520); const near = dummy(N, 690, 520); N.nod.cd = 0;
  const a = run(N, .1, i => i ? still : press('throw', 1)); assert.equal(of(a, 'throw').length, 1); assert.ok(N.nod.away && Number.isFinite(N.nod.away.x + N.nod.away.y + N.nod.away.r));
  e.kx = e.ky = 0; const b = run(N, .3, () => { e.x = 860; return still; }); const c = run(N, .4); const all = [...a, ...b, ...c];
  assert.equal(of(all, 'catch').length, 1); assert.equal(N.nod.away, null); assert.equal(all.filter(h => h.k === 'hit' && h.id === e.id && h.src === 'throw').length, 2); assert.equal(of([...a, ...b], 'swing').length, 0, 'ohne Kissen kein Schlag');
  assert.equal(of(run(N, .1, i => i ? still : press('throw', 1)), 'throw').length, 0, 'kurze Pause'); });

test('s4 Alarm Punch: im Snooze steht ein Wecker, wer ihn trifft, löst einen Stoß aus', () => {
  const N = night({ s1:1, s4:1 }); ring(N); const a = snooze(N); assert.equal(of(a, 'clock').length, 1); const c = N.clock; assert.ok(c);
  const e = dummy(N, c.x + 150, c.y); N.nod.x = c.x - 60; N.nod.y = c.y; N.nod.cd = 0; const b = run(N, .3); assert.equal(of(b, 'punch').length, 1); assert.equal(N.clock, null); assert.ok(e.hp < 1e9);
  const O = night({ s1:1 }); ring(O); snooze(O); assert.equal(O.clock, null); });

test('w16 Combo Yawn: ab 15 Treffern ohne Pause schlafen Gegner ringsum ein', () => {
  const N = night({ w16:1 }); N.combo = 14; N.comboT = 9; dummy(N, 700, 520); const other = add(N, 'bunny', 560, 560); Object.assign(other, { born:1, hp:1e9, max:1e9, st:'tell', c:0, tx:1, ty:0 });
  const ev = run(N, .2); assert.equal(of(ev, 'yawn').length, 1); assert.ok(other.sleep > 1 && other.stun > 1); assert.equal(other.st, 'walk'); });

test('s5 Cold Side: jeder Snooze lädt das nächste WHUMP sicher auf', () => {
  const N = night({ s1:1, s5:2 }); ring(N); snooze(N); assert.equal(N.sure, 2); const e = dummy(N, 700, 520); const ev = run(N, 2.3, () => { e.x = 700; e.y = 520; e.kx = 0; return still; });
  assert.equal(of(ev, 'whump').length, 2); assert.equal(N.sure, 0); });

test('d10 Counting Sheep: ein Schaf hüpft durchs Bild, ein Treffer gibt Schlaf', () => {
  const N = night({ d10:2 }); const a = run(N, 1.6); assert.equal(of(a, 'sheep').length, 1); const s = N.sheep; assert.ok(s); N.nod.x = s.x + s.f * 40; N.nod.y = s.y; N.nod.cd = 0; const left = N.left;
  const b = run(N, .4); assert.equal(of(b, 'sheepHit').length, 1); assert.equal(of(b, 'sheepHit')[0].secs, 1.5); assert.ok(N.left > left + 1); assert.equal(N.sheep, null); assert.equal(of(run(N, 5), 'sheep').length, 0, 'eins je Ebene');
  const O = night({ d10:1 }); O.nod.cd = 1e9; run(O, 10); assert.equal(O.sheep, null, 'läuft wieder hinaus'); });

test('f11 Lucky Button II: Knöpfe fallen 25 % je Stufe öfter', () => {
  const count = q => { const N = night(q); let c = 0; for (let i = 0; i < 20000; i++) { N.loot = []; N.foes = []; hurt(N, dummy(N, 300, 500, 1), 5); c += of(N.ev, 'lucky').length; N.ev.length = 0; } return c; };
  const a = count({ f3:1 }), b = count({ f3:1, f11:4 }); assert.ok(b / a > 1.6 && b / a < 2.5, `${a} → ${b}`);
  assert.ok(Math.abs(worth(night({ f11:4 }), 100) - worth(night(), 100)) < 1e-9, 'sonst keine zusätzliche Beute'); });

test('d11 Sleepwalk: nach 3 s ohne Treffer gleitet Nod und zieht Schlaftrunkene mit', () => {
  const N = night({ d11:1 }); N.nod.cd = 1e9; const e = dummy(N, 780, 520); const a = run(N, 2.8); assert.equal(of(a, 'glide').length, 0); assert.equal(e.x, 780); const b = run(N, .5); assert.equal(of(b, 'glide')[0].on, true); assert.equal(N.nod.glide, true); assert.ok(e.x < 765, 'mitgezogen ' + e.x);
  biter(N); const c = run(N, .05); assert.equal(of(c, 'glide')[0].on, false); });

test('d12 Snore Shield: alle 12/10/8 s verpufft ein Treffer als Stoß', () => {
  for (const [l, every] of [[1, 12], [3, 8]]) { const N = night({ d12:l }); N.nod.cd = 1e9; const near = dummy(N, 700, 540); run(N, .1); assert.equal(N.nod.shield, true); biter(N); const left = N.left; const a = run(N, .05); assert.equal(of(a, 'snore').length, 1); assert.equal(of(a, 'ouch').length, 0); assert.ok(left - N.left < .1); run(N, .3); assert.ok(near.x > 720);
    N.foes = []; N.left = 60; run(N, every - 1.5); assert.equal(N.nod.shield, false); biter(N); assert.equal(of(run(N, .05), 'ouch').length, 1); N.foes = []; run(N, 1.5); assert.equal(N.nod.shield, true); } });

test('f7 Keen Nose: das gewählte Material fällt 25 % je Stufe öfter', () => {
  const sum = (q, nose) => { const N = night(q, { floor:6, best:6, nose }); let s = 0; for (let i = 0; i < 3000; i++) { N.loot = []; N.foes = []; hurt(N, dummy(N, 300, 500, 1, 'sock'), 5); s += N.loot.reduce((a, l) => a + l.n, 0); N.ev.length = 0; } return s; };
  const a = sum({}, 'Sock'); assert.ok(Math.abs(sum({ f7:2 }, 'Sock') / a - 1.5) < .08); assert.ok(Math.abs(sum({ f7:2 }, 'Fluff') / a - 1) < .05); assert.equal(night({ f7:1 }, { best:11 }).nose, 'Wool'); });

test('n5 Fret Parade: einmal je Nacht marschiert ein bunter Zug durch, greift nicht an und lohnt sich', () => {
  const N = night({ n5:1 }, { floor:11, best:15 }); N.nod.cd = 1e9; N.nod.y = 250; const a = run(N, .05); assert.equal(of(a, 'parade').length, 1); const par = N.foes.filter(e => e.par); assert.equal(par.length, 22); assert.ok(new Set(par.map(e => e.k)).size >= 3);
  const e = par[0]; N.loot = []; hurt(N, e, 1e9); assert.ok(N.loot.reduce((s, l) => s + l.n, 0) >= 4, 'doppelte Beute');
  const b = run(N, 8); N.left = 20; run(N, 12); assert.equal(of(b, 'tell').length, 0); assert.equal(N.foes.filter(f => f.par).length, 0, 'wieder draußen'); assert.equal(of(run(N, 1), 'parade').length, 0); });

test('d9 Shortcut Hole: welche Start-Ebenen gibt es', () => {
  assert.deepEqual(starts(0), [1]); assert.deepEqual(starts(14), [1, 6, 11]); assert.deepEqual(starts(14, { d9:1 }), [1, 6, 11]); assert.deepEqual(starts(19, { d9:1 }), [1, 6, 11, 16]); assert.deepEqual(starts(18, { d9:1 }), [1, 6, 11, 15, 16]); assert.deepEqual(starts(18, { d9:2 }), [1, 6, 11, 16]); assert.deepEqual(starts(22, { d9:2 }), [1, 6, 11, 16, 20, 21]); });

test('n7 Loose Threads: ein markierter Fret reißt beim Platzen seine Nachbarn mit', () => {
  const N = night({ n7:1 }); N.nod.cd = 1e9; const a = dummy(N, 300, 500, 50), b = dummy(N, 380, 500, 50), far = dummy(N, 900, 500, 50); const ev = run(N, 1.2); assert.equal(of(ev, 'mark').length, 1); const marked = [a, b, far].find(e => e.mark); assert.ok(marked);
  a.mark = b.mark = far.mark = false; a.mark = true; a.x = 300; b.x = 380; a.y = b.y = 500; hurt(N, a, 100); assert.equal(of(N.ev, 'rip').length, 1); assert.ok(b.dead); assert.ok(!far.dead); });

test('f8 Snowball: die Beute rollt als Ball hinter Nod her, wächst und überrollt Gegner', () => {
  const N = night({ f8:1 }); N.nod.cd = 1e9; const drop = () => N.loot.push({ m:'Fluff', n:1, x:640, y:520, sx:640, sy:520, gx:N.nod.x, gy:N.nod.y, a:1, fly:0, r:0, px:640, py:520 });
  for (let i = 0; i < 6; i++) drop(); const a = run(N, .6); assert.equal(of(a, 'ball').length, 1); const r = N.ball.r; for (let i = 0; i < 80; i++) drop(); run(N, .6); assert.ok(N.ball.r > r + 10);
  const e = dummy(N, N.nod.x + 120, N.nod.y); run(N, 1.5, { x:1, y:0 }); run(N, .8, { x:-1, y:0 }); assert.ok(e.hp < 1e9, 'überrollt'); });

test('der Automat wirft und snoozt mehrmals', () => {
  const N = night({ w13:1 }); dummy(N, 830, 520); dummy(N, 900, 520); const b = { react:.2 }; const I = think(N, b); assert.equal(I.throw, true); assert.ok(I.x > .99);
  const O = night({ s1:1, s2:3 }); const c = { react:.2 }; let got = 0; ring(O); for (let i = 0; i < 6000 && O.phase !== 'over'; i++) { O.foes = []; step(O, think(O, c)); got += of(O.ev, 'snooze').length; O.ev.length = 0; } assert.equal(got, 4); });

test('Wollfaden: ein Rundumschlag ins Knäuel vervielfacht den Schaden nicht', () => {
  const N = night({ w6:1 }, { wear:'Wool' }); N.nod.cd = 1e9; const pack = Array.from({ length:20 }, (_, i) => dummy(N, 600 + i * 4, 520));
  for (const e of pack) { e.knot = 7; e.knotT = 9; } run(N, .8, { x:0, y:0, charge:true }); const ev = run(N, .1);
  const hits = of(ev, 'hit'), spin = hits.filter(h => h.src === 'spin'); assert.equal(spin.length, 20); assert.ok(hits.length <= 40, `${hits.length} Treffer`);
  for (const e of pack) assert.ok(1e9 - e.hp < spin[0].dmg * 1.6, 'höchstens ein Mitschaden je Fret'); });
