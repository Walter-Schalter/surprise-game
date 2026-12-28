// Spät im Spiel: die vier Verbesserungen aus der Durchsicht und die Gefahr auf hohen Ebenen. node --test game/test/fight-late.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
process.env.TTD_WORLDS = '5';
const { createNight, step, add } = await import('../fight/night.js');
const { derive } = await import('../core/stats.js');
const { hurt } = await import('../fight/hit.js');

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const night = (wear, floor = 30, q = {}) => { const N = createNight({ stats:derive({ w3:1, ...q }), seed:3, floor, best:125, wear }); N.foes = []; N.puddles = []; N.seats = []; N.gears = []; N.isles = []; N.loot = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.quota = 1e9; N.left = N.total = 1e9; N.nod.cd = 1e9; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, k = 'bunny', hp = 1e6) => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, sleep:0, hp, max:hp, f:1 }); N.ev.pop(); return e; };

test('Cogling: ein getroffener, verzahnter schickt den Partner als Kreisel durch die Menge', () => {
  const N = night(null, 101), a = dummy(N, 500, 500, 'cogling'), b = dummy(N, 530, 500, 'cogling'); a.stun = b.stun = 0; a.cd = b.cd = 1e9; run(N, .1); a.stun = b.stun = 1e9; assert.equal(a.gear, b); assert.equal(b.gear, a);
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

const { press, LATE } = await import('../fight/late.js');
const { INFO } = await import('../fight/frets.js');
const free = (N, x, y, k = 'bunny', hp = 1e14) => { const e = dummy(N, x, y, k, hp); Object.assign(e, { stun:0, cd:0, turn:1e9, ax:0, ay:0 }); return e; };

test('Gefahr: bis Ebene 40 nichts, danach wächst sie bis Ebene 90', () => {
  for (let f = 1; f <= 40; f++) assert.equal(press(f), 0); assert.ok(press(41) > 0 && press(60) < 1); assert.equal(press(90), 1); assert.equal(press(400), 1);
  const early = night(null, 30), late = night(null, 100); assert.equal(late.maxBusy, early.maxBusy + LATE.busy);
  const tells = (N, d) => { N.nod.x = 200; N.nod.y = 500; free(N, 200 + d, 500); run(N, .05); return N.foes[0].st === 'tell'; }; assert.equal(tells(night(null, 30), 270), false); assert.equal(tells(night(null, 100), 270), true); });

test('Gefahr: wer ausholt, ist entschlossen – kein Schieben, kein Abbruch; ein tödlicher Treffer wirkt nach dem Anlauf', () => {
  const N = night(null, 100), e = free(N, 400, 500); N.nod.x = 200; N.nod.y = 500; run(N, .1); assert.equal(e.st, 'tell'); const x = e.x;
  hurt(N, e, 1e30, { dx:1, src:'spin', stun:1 }); assert.ok(!e.dead && e.hp > 0); assert.equal(e.st, 'tell'); assert.equal(e.kx, 0); assert.ok(N.ev.some(v => v.k === 'ward'));
  assert.equal(N.kills, 1); const ev = run(N, (INFO.bunny.tell + INFO.bunny.len * LATE.long) + .1); assert.ok(e.dead); assert.equal(N.kills, 1); assert.equal(N.killsAll, 1); assert.ok(ev.some(v => v.k === 'pop'));
  const s = free(N, 400, 600); run(N, .1); hurt(N, s, 1, { src:'swing' }); run(N, 2.6); assert.ok(!s.dead); // wer nicht genug abbekam, bleibt
  const low = night(null, 30), o = free(low, 300, 500); low.nod.x = 200; low.nod.y = 500; run(low, .1); o.st = 'tell'; hurt(low, o, 1e30); assert.ok(o.dead); });

test('Gefahr: die Vorwarnung bleibt voll, und der Satz reicht bis zu Nod', () => {
  const N = night(null, 100); N.nod.x = 200; N.nod.y = 500; const e = free(N, 470, 500); let t = 0, seen = 0, hit = 0;
  for (; t < 3 && !hit; t += 1 / 60) { step(N, still); if (!seen && e.st === 'tell') seen = t; if (N.ev.some(v => v.k === 'ouch')) hit = t; N.ev.length = 0; }
  assert.ok(hit, 'kein Treffer'); assert.ok(hit - seen >= INFO.bunny.tell, String(hit - seen)); });

const { most, CROWD, MOST, SWARM } = await import('../fight/night.js');
const { ruleValues } = await import('../fight/rules.js');
test('Full House: wirklich mehr Frets zugleich im Zimmer, auch mit Restless Night und Overcrowded', () => {
  for (const extra of [{}, { n12:1 }]) { const q = { n1:4, n6:4, n10:4, n13:4, n15:4, n14:3, ...extra }, plain = createNight({ stats:derive(q), floor:99, best:98 }), full = createNight({ stats:derive(q), floor:99, best:98, pact:['crowd'] });
    assert.ok(most(full) >= most(plain) * 1.15, most(full) + ' ' + most(plain)); assert.ok(most(full) <= MOST); } });

test('Eine Gewimmel-Regel bringt nie weniger Frets als ohne sie', () => {
  const max = { n1:4, n6:4, n10:4, n13:4, n15:4 };
  for (const q of [{}, max, { n12:1 }, { ...max, n12:1 }]) for (const floor of [30, 64, 99]) { const stats = derive(q), plain = most(createNight({ stats, floor, best:floor - 1 }));
    for (const twist of ['tiny']) assert.ok(most(createNight({ stats, floor, best:floor - 1, twist })) >= plain, twist + ' ' + floor); } });

test('False Morning: die neue Nacht bringt auch die Einmal-Kräfte zurück', () => {
  const N = night(null, 101); N.S = { ...N.S, falsemorn:100 }; N.held = N.alarmed = true; N.left = .01; const ev = run(N, .1); assert.ok(ev.some(e => e.k === 'falsemorning')); assert.ok(N.left > N.total - .2); assert.ok(!N.held && !N.alarmed); });

test('Clockmoths machen bei den Lauf-Regeln mit', () => {
  const hop = (rule, x, y) => { const N = night(null, 30); N.tw = ruleValues(rule); N.nod.x = 560; N.nod.y = 470; const e = dummy(N, x, y, 'clockmoth'); Object.assign(e, { stun:0, cd:1e9 }); run(N, 1.2); return { dx:e.x - x, dy:e.y - y }; };
  const away = hop('backwards', 660, 470); assert.ok(away.dx > 40 && Math.abs(away.dy) < 30, JSON.stringify(away)); // flieht geradewegs, statt seitlich auszuweichen
  const lane = hop('border', 640, 292); assert.ok(lane.dx > 40 && Math.abs(lane.dy) < 45, JSON.stringify(lane)); });        // oben am Rand entlang
