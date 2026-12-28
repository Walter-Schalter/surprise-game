// Welt 2: Frets, Pfützen, Mischung, Kissen-Wirkungen, Flicken bis Ebene 50 und Fundstücke. node --test game/test/fight-world2.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, hurt, BOX, ROYAL, RARE } from '../fight/night.js'; import { derive, BUILT } from '../core/stats.js'; import { QUILT, MATERIALS, KEEPSAKES, RARITY, WORLDS } from '../core/data.js';
import { kill, hitChest, worth, drop } from '../fight/hit.js'; import { mix, KINDS, INFO } from '../fight/frets.js'; import { puddles, mired, worldOf } from '../fight/world2.js'; import { roll, odd, KEEP_BUILT } from '../fight/keepsakes.js'; import { SWEET } from '../fight/snooze.js';

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, ...o }); N.foes = []; N.puddles = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.ev.length = 0; return N; };
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); N.ev.pop(); return e; };
const free = (N, k, x, y) => { const e = dummy(N, x, y, 1e9, k); Object.assign(e, { stun:0, cd:0 }); N.nerve = 1; N.maxBusy = 9; return e; };
const swing = N => { N.nod.cd = 0; const ev = run(N, .15); N.nod.cd = 1e9; return ev; };

test('Welt 2 ist gebaut: zehn Frets mit Werten, höchstens die sechs neuesten plus eine alte', () => {
  assert.equal(WORLDS, 2); assert.deepEqual(KINDS, MATERIALS.map(m => m[3])); for (const k of KINDS) assert.ok(INFO[k] && INFO[k].mat === MATERIALS[KINDS.indexOf(k)][0], k);
  assert.equal(mix(1).length, 1); assert.equal(mix(26).length, 6); const a = mix(46, () => 0), b = mix(46, () => .99);
  assert.equal(a.length, 7); assert.equal(a.at(-1)[0], 'waxbee'); assert.equal(a[0][0], 'bunny'); assert.equal(b[0][0], 'down'); assert.deepEqual(a.slice(1).map(x => x[0]), ['down', 'button', 'towelin', 'popper', 'lavendling', 'corky', 'waxbee'].slice(-6)); });

test('Pfützen: 2 bis 4 ab Ebene 26, nie vor dem Loch oder unter Nod, bremsen Nod und Frets', () => {
  for (let seed = 1; seed <= 60; seed++) { const N = createNight({ stats:derive({}), seed, floor:30 }); assert.ok(N.puddles.length >= 2 && N.puddles.length <= 4, 'Anzahl ' + N.puddles.length);
    for (const p of N.puddles) { assert.ok(!(Math.abs(p.x - 640) < 140 && p.y < 320), 'vor dem Loch'); assert.ok(Math.hypot(p.x - N.nod.x, (p.y - N.nod.y) * 1.3) > p.r + 40, 'unter Nod'); } }
  assert.equal(createNight({ stats:derive({}), seed:1, floor:25 }).puddles.length, 0); assert.equal(puddles(night(), 51, 640, 520).length, 0); assert.equal(worldOf(50), 1);
  const walk = wet => { const N = night(); if (wet) N.puddles = [{ x:700, y:520, r:400 }]; run(N, .6, { x:1, y:0 }); return N.nod.x - 640; }; assert.ok(walk(true) < walk(false) * .7);
  const creep = wet => { const N = night(); const e = free(N, 'towelin', 200, 690); e.cd = 99; if (wet) N.puddles = [{ x:200, y:690, r:400 }]; const at = [e.x, e.y]; run(N, .7); return Math.hypot(e.x - at[0], e.y - at[1]); }; assert.ok(creep(true) < creep(false) * .8); });

const attack = (k, dist, secs = 2.4) => { const N = night({}, { floor:30 }); N.puddles = []; N.nod.cd = 1e9; const e = free(N, k, N.nod.x + dist, N.nod.y); N.left = 99; const ev = run(N, secs); return { N, e, ev }; };
test('Towelin schleudert im Bogen und trifft', () => { const { ev } = attack('towelin', 150); assert.ok(of(ev, 'tell').length && of(ev, 'rush').length); assert.ok(of(ev, 'ouch').length >= 1); });
test('Popper springt, ist in der Luft harmlos und trifft mit dem Landering', () => {
  const N = night({}, { floor:31 }); N.nod.cd = 1e9; const e = free(N, 'popper', N.nod.x + 200, N.nod.y); let ev = []; for (let i = 0; i < 200 && e.st !== 'rush'; i++) ev.push(...run(N, 1 / 60)); assert.equal(e.st, 'rush'); assert.ok(Math.abs(e.jx - N.nod.x) < 5);
  ev = run(N, .3); assert.ok(e.air > 0 && e.air < 1); assert.equal(of(ev, 'ouch').length, 0); ev = run(N, .5); assert.equal(of(ev, 'land').length, 1); assert.equal(of(ev, 'ouch').length, 1);
  const O = night({}, { floor:31 }); O.nod.cd = 1e9; const f = free(O, 'popper', O.nod.x + 200, O.nod.y); for (let i = 0; i < 200 && f.st !== 'rush'; i++) run(O, 1 / 60); const hit = of(run(O, 1, { x:-1, y:0 }), 'ouch').length; assert.equal(hit, 0, 'wer wegläuft, dem passiert nichts'); });
test('Lavendling hält Abstand und bläst eine Wolke, die bremst, aber keinen Schlaf kostet', () => {
  const { N, ev } = attack('lavendling', 220); assert.equal(of(ev, 'puff').length, 1); assert.equal(of(ev, 'ouch').length, 0); assert.ok(N.clouds.length === 1 && Math.abs(N.clouds[0].x - N.nod.x) < 120, JSON.stringify(N.clouds));
  const slow = night(); slow.clouds = [{ x:700, y:520, vx:0, vy:0, r:400, t:9 }]; run(slow, .6, { x:1, y:0 }); const fast = night(); run(fast, .6, { x:1, y:0 }); assert.ok(slow.nod.x - 640 < (fast.nod.x - 640) * .7);
  const near = night(); near.nod.cd = 1e9; const e = free(near, 'lavendling', near.nod.x + 90, near.nod.y); e.cd = 99; run(near, 1); assert.ok(Math.hypot(e.x - near.nod.x, e.y - near.nod.y) > 120); run(night(), 3); });
test('Corky saust gerade los und prallt höchstens zweimal ab', () => {
  const N = night({}, { floor:41 }); N.nod.cd = 1e9; const e = free(N, 'corky', 150, 520); Object.assign(e, { st:'rush', c:0, tx:-1, ty:0, bounces:0 }); run(N, .4); assert.equal(e.bounces, 1); assert.ok(e.tx > 0); Object.assign(e, { c:0, x:1225, bounces:2, tx:1 }); run(N, .1); assert.equal(e.bounces, 2); assert.ok(e.tx > 0, 'kein drittes Mal'); });
test('Waxbee kreist, sticht und hinterlässt einen Klecks, der wieder trocknet', () => {
  const { N, ev } = attack('waxbee', 140, 2); assert.ok(of(ev, 'rush').length); assert.ok(of(ev, 'wax').length >= 1); assert.ok(N.puddles.length >= 1 && N.puddles[0].t > 0); N.foes = []; run(N, 7); assert.equal(N.puddles.length, 0); });

const pair = wear => { const N = night({ w3:1 }, { wear }); N.nod.cd = 1e9; return [N, dummy(N, 720, 500, 1e9), dummy(N, 720, 545, 1e9)]; };
test('Kissen Linen: wischt Pfützen weg, Getroffene rutschen weiter', () => {
  const [N, a] = pair('Linen'); N.puddles = [{ x:720, y:520, r:60 }]; const ev = swing(N); assert.ok(of(ev, 'wipe').length); assert.ok(N.puddles.length === 0 || N.puddles[0].r < 60); assert.ok(a.skid > 0);
  const [P, b] = pair('Sock'); swing(P); const [Q, c] = pair('Linen'); swing(Q); run(P, .5); run(Q, .5); assert.ok(c.x - 720 > b.x - 720 + 20, `${c.x} ${b.x}`); });
test('Kissen Popcorn: Besiegte springen auf und treffen Nachbarn, ohne Kettenlawine', () => {
  const N = night({ w3:1 }, { wear:'Popcorn' }); N.nod.cd = 1e9; const a = dummy(N, 700, 500, 100), b = dummy(N, 760, 500, 1e9), c = dummy(N, 700, 560, 1); hurt(N, a, 200); const ev = run(N, .5); assert.equal(of(ev, 'popcorn').length, 1, 'was durch Popcorn stirbt, springt nicht noch einmal'); assert.ok(b.hp < 1e9); assert.ok(c.dead); });
test('Kissen Lavender: Getroffene werden schläfrig und langsamer', () => {
  const [N, a] = pair('Lavender'); swing(N); assert.ok(a.drowsy > 1);
  const tell = drowsy => { const M = night(); M.nod.cd = 1e9; const e = free(M, 'bunny', M.nod.x + 100, M.nod.y); Object.assign(e, { st:'tell', c:0, drowsy }); let i = 0; while (e.st === 'tell' && i < 300) { run(M, 1 / 60); i++; } return i; }; assert.ok(tell(9) > tell(0) * 1.4); });
test('Kissen Cork: Weggestoßene prallen am Rand ab und rammen weiter', () => {
  const N = night({ w3:1 }, { wear:'Cork' }); N.nod.cd = 1e9; const a = dummy(N, 1225, 500); Object.assign(a, { cork:1, fly:.5, flyDmg:7, flown:new Set([a.id]), kx:900 }); const b = dummy(N, 1140, 500); const ev = run(N, .25); assert.ok(of(ev, 'boing').length); assert.ok(a.kx < 0, 'zurück'); assert.ok(b.hp < 1e9);
  const [M, c] = pair('Cork'); swing(M); assert.ok(c.cork > 0 && c.fly > 0); });
test('Kissen Beeswax: Getroffene kleben aneinander fest', () => {
  const [N, a, b] = pair('Beeswax'); const ev = swing(N); assert.equal(of(ev, 'stick').length, 1); assert.ok(a.glue && a.glue === b.glue && a.stun > .5); run(N, .3); const d = Math.hypot(a.x - b.x, a.y - b.y); assert.ok(d < 45, 'beisammen ' + d); run(N, 2); assert.equal(a.glue, 0); });

test('n8 Royal Chests: jede Nacht wieder, härter, reicher, Wachen eilen herbei', () => {
  assert.equal(night({}, { floor:5, best:20, chests:[5] }).chest, null);
  for (const l of [1, 3]) { const N = night({ n8:l }, { floor:5, best:20, chests:[5] }); assert.equal(N.chest.max, Math.round(14 * (1 + ROYAL.hp * l))); assert.equal(N.chest.beads, 3 + l);
    N.quota = 1; kill(N, dummy(N, 100, 690, 1)); N.foes = []; const old = dummy(N, 100, 690); old.stun = 0; const ev = run(N, .1); assert.equal(of(ev, 'guard').length, 1); assert.equal(N.foes.length, 1 + ROYAL.guards + ROYAL.more * l); assert.ok(old.guard);
    const d = Math.hypot(old.x - 640, old.y - 330); old.born = 1; run(N, 1.5); assert.ok(Math.hypot(old.x - 640, old.y - 330) < d - 80, 'eilt zur Truhe');
    N.loot = []; for (let i = 0, max = N.chest.max; i < max; i++) hitChest(N); assert.equal(N.loot.filter(x => x.m === 'bead').length, 3 + l); assert.deepEqual(N.chests, [5]); } });

test('w18 Critical Fluff: WHUMP macht je Stufe 60 % mehr', () => { assert.ok(derive({ w18:1 }).whump > derive({}).whump * 1.5); assert.ok(BUILT.has('w18')); });

test('n9 Tangle: Frets verheddern sich, Schaden springt über den Faden', () => {
  const N = night({ n9:2 }); N.nod.cd = 1e9; N.tangleT = 0; const a = dummy(N, 300, 500), b = dummy(N, 360, 500), c = dummy(N, 420, 500), far = dummy(N, 1100, 500); const ev = run(N, .05); assert.equal(of(ev, 'thread').length, 1); assert.ok(of(ev, 'thread')[0].pts.length >= 2);
  const tied = [a, b, c].filter(e => e.knotT > 0); assert.ok(tied.length >= 2); assert.ok(!(far.knotT > 0)); const [x, y] = tied; const hp = y.hp; hurt(N, x, 100); assert.ok(Math.abs(hp - y.hp - 40) < 1, 'Anteil auf Stufe 2: 40 %, gemessen ' + (hp - y.hp)); });

test('s6 Overslept: ab dem 3. Snooze tragen Starke doppelt', () => {
  const got = (n, q) => { const N = night(q, { seed:9 }); N.snooze = { n, bag:{}, chests:0 }; let sum = 0; for (let i = 0; i < 600; i++) { N.loot = []; N.foes = []; const e = dummy(N, 300, 500, 1); e.strong = true; hurt(N, e, 5); sum += N.loot.filter(l => l.m === 'Fluff').reduce((a, l) => a + l.n, 0); } return sum / 600; };
  assert.ok(Math.abs(got(3, { s6:3 }) / got(3, {}) - 2) < .1); assert.ok(Math.abs(got(2, { s6:3 }) / got(2, {}) - 1) < .08); });

test('s7 Sweet Spot: beim letzten Klingeln gedrückt zählt die ganze Nacht mehr', () => {
  const press = (l, at) => { const N = night({ s1:1, s7:l }); N.bag.Fluff = 100; N.left = .001; run(N, 1 / 60); assert.equal(N.phase, 'ring'); run(N, at - 1 / 60); const ev = run(N, 1 / 60, { x:0, y:0, snooze:true }); return [N, of(ev, 'sweet')]; };
  for (const [l, pct] of [[1, 15], [2, 20], [3, 25]]) { const [N, ev] = press(l, SWEET.from + .2); assert.equal(ev[0].pct, pct); assert.equal(N.bag.Fluff, 100 + pct); assert.equal(N.phase, 'play');
    N.loot = []; let sum = 0; for (let i = 0; i < 500; i++) sum += drop(N, 300, 500, 'Fluff', 10).n; assert.ok(Math.abs(sum / 500 - 10 * 1.5 * (1 + pct / 100)) < .3); }
  const [N, ev] = press(3, .5); assert.equal(ev.length, 0); assert.equal(N.bag.Fluff, 100); assert.equal(N.phase, 'play', 'snoozen geht trotzdem'); assert.equal(press(0, 2.3)[1].length, 0); });

test('w17 Twin Pillows: im Wechsel mit eigener Füllung, schneller', () => {
  const N = night({ w3:1, w13:1, w17:1 }, { wear:'Fluff', off:'Sock' }); assert.equal(N.off, 'Sock'); const e = dummy(N, 720, 520); const seen = []; for (let i = 0; i < 4; i++) { e.x = 720; e.fly = 0; e.kx = 0; N.nod.cd = 0; const ev = run(N, .25); seen.push(of(ev, 'wrap').length ? 'S' : 'F'); } assert.ok(seen.join('') === 'SFSF' || seen.join('') === 'FSFS', seen.join('')); assert.deepEqual(N.wears, ['Fluff']);
  const count = q => { const M = night(q); const t = dummy(M, 720, 520); return of(run(M, 6, () => { t.x = 720; t.kx = 0; return still; }), 'swing').length; }; const fast = count({ w17:1 }) / count({}); assert.ok(fast > 1.2 && fast < 1.4, 'schneller: ' + fast);
  assert.equal(night({ w17:1 }).off, null, 'ohne getragenes Kissen kein zweites Material'); assert.ok(night({ w17:1 }, { wear:'Fluff', best:30 }).off); });

test('w21 Second Filling: ein zweites Material wirkt mit, und das innere Kissen stupst nach', () => {
  const N = night({ w3:1, w21:1 }, { wear:'Fluff', best:12 }); assert.equal(N.wears.length, 2); assert.notEqual(N.wears[1], 'Fluff'); const e = dummy(N, 720, 520); const ev = swing(N); const h = of(ev, 'hit').filter(x => x.id === e.id); assert.equal(h.length, 2); assert.equal(of(ev, 'inner').length, 1); assert.ok(Math.abs(h[1].dmg / h[0].dmg - .35) < .06);
  const O = night({ w21:1 }); dummy(O, 720, 520); assert.equal(of(swing(O), 'inner').length, 0, 'ohne Kissen nichts'); assert.ok(BUILT.has('w21')); });

test('w24 Aftershock: WHUMP-Opfer platzen und treffen Nachbarn', () => {
  const N = night({ w24:2 }); N.nod.cd = 1e9; const a = dummy(N, 700, 500, 100), b = dummy(N, 760, 500, 1e9); hurt(N, a, 200, { whump:true }); const ev = run(N, .3); assert.equal(of(ev, 'aftershock').length, 1); assert.ok(Math.abs((1e9 - b.hp) - 55) < .01, '' + (1e9 - b.hp));
  const c = dummy(N, 700, 500, 100); hurt(N, c, 200); assert.equal(of(run(N, .3), 'aftershock').length, 0, 'ohne WHUMP nicht'); });

test('n11 Rare Breeds: seltene Frets fliehen, greifen nie an, bringen viel und verschwinden wieder', () => {
  const N = createNight({ stats:derive({ n11:3 }), seed:4 }); let rare = 0, all = 0; N.ev.length = 0; const spawnMany = () => { N.foes = []; N.spawnT = 1; step(N, still); for (const e of N.foes) { all++; if (e.rare) rare++; } N.ev.length = 0; }; for (let i = 0; i < 3000; i++) spawnMany(); assert.ok(Math.abs(rare / all - RARE.chance * 3) < .012, rare / all);
  const M = night({ n11:1 }); M.nod.cd = 1e9; const e = free(M, 'bunny', M.nod.x + 80, M.nod.y); Object.assign(e, { rare:true, rareT:2 }); const ev = run(M, 1); assert.ok(Math.hypot(e.x - M.nod.x, e.y - M.nod.y) > 110, 'flieht'); assert.equal(of(ev, 'tell').length, 0); assert.equal(of(run(M, 1.5), 'gone').length, 1); assert.equal(M.foes.length, 0); assert.equal(M.kills, 0);
  const sum = r => { const O = night(); let s = 0; for (let i = 0; i < 200; i++) { O.loot = []; O.foes = []; const x = dummy(O, 300, 500, 1); x.rare = r; hurt(O, x, 5); s += O.loot.filter(l => l.m === 'Fluff').reduce((a, l) => a + l.n, 0); } return s; }; assert.ok(Math.abs(sum(true) / sum(false) - RARE.loot) < .7); });

test('Fundstücke: weicher Pechschutz, sicher beim 2,5-fachen, nie doppelt', () => {
  const ALL = new Set(KEEPSAKES.map(k => k.name));
  for (const [rarity, E] of Object.entries(RARITY)) { const keep = KEEPSAKES.filter(k => k.rarity !== rarity).map(k => k.name), dry = {}; let n = 0; while (!roll(keep, dry, () => .999999, 1, ALL) && n < 1e5) n++; assert.ok(n + 1 <= Math.ceil(2.5 * E) && n + 1 > 2 * E, `${rarity}: nach ${n + 1}`); assert.equal(dry[rarity], 0); }
  assert.equal(roll([...ALL], {}, () => 0, 1, ALL), null);
  let seed = 1; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; const keep = KEEPSAKES.filter(k => k.rarity !== 'Odd').map(k => k.name), dry = {}; let finds = 0, tries = 0; while (finds < 400 && tries < 1e5) { tries++; if (roll(keep, dry, rnd, 1, ALL)) finds++; } const mean = tries / finds; assert.ok(mean > 35 && mean < 65, 'im Mittel ' + mean); });

test('Fundstücke: es fällt nur, was auch wirkt', () => {
  assert.equal(KEEP_BUILT.size, 10); for (const n of KEEP_BUILT) assert.ok(KEEPSAKES.some(k => k.name === n), n); assert.ok(!KEEP_BUILT.has('Chewed Pencil') && !KEEP_BUILT.has('Unposted Letter'), 'Werkstatt-Wirkungen fehlen noch');
  const keep = [], dry = {}; for (let i = 0; i < 100000; i++) { const k = roll(keep, dry, () => 0); if (k) keep.push(k.name); } assert.deepEqual([...keep].sort(), [...KEEP_BUILT].sort()); });

test('Fundstücke in der Nacht: nur mit Lost & Found, Ereignis und N.found', () => {
  const go = q => { const N = night(q, { seed:2 }); let ev = []; for (let i = 0; i < 400; i++) { N.foes = []; N.loot = []; const e = dummy(N, 300, 500, 1); e.strong = true; hurt(N, e, 5); ev.push(...of(N.ev, 'keepsake')); N.ev.length = 0; } return [N, ev]; };
  const [a, ev] = go({ f14:1 }); assert.ok(ev.length >= 3); assert.deepEqual(a.found, ev.map(e => e.name)); assert.equal(new Set(a.found).size, a.found.length); assert.equal(go({})[1].length, 0); });

test('Odd: Lost Left Sock', () => { assert.equal(odd(['Lost Left Sock']).sockLoot, 2); const sum = keep => { const N = night({}, { keep }); let s = 0; for (let i = 0; i < 100; i++) { N.loot = []; N.foes = []; hurt(N, dummy(N, 300, 500, 1, 'sock'), 5); s += N.loot.reduce((a, l) => a + l.n, 0); } return s; }; assert.ok(Math.abs(sum(['Lost Left Sock']) / sum([]) - 2) < .15); });
test('Odd: Bent Safety Pin', () => { const N = night({}, { keep:['Bent Safety Pin'] }); dummy(N, 700, 520); assert.equal(of(swing(N), 'whump').length, 1); assert.equal(of(swing(N), 'whump').length, 0); });
test('Odd: Night-Light Stub', () => { const beads = keep => { const N = night({}, { keep, seed:8 }); let s = 0; for (let i = 0; i < 20000; i++) { N.loot = []; N.foes = []; const e = dummy(N, 300, 500, 1); e.strong = true; hurt(N, e, 5); s += N.loot.filter(l => l.m === 'bead').length; } return s; }; assert.ok(Math.abs(beads(['Night-Light Stub']) / beads([]) - 1.1) < .05); });
test('Odd: Chewed Pencil', () => { assert.equal(odd(['Chewed Pencil']).peek, 1); assert.equal(odd([]).peek, 0); });
test('Odd: Warm Pebble', () => { assert.equal(night({}, { keep:['Warm Pebble'] }).left, night().left + 3); });
test('Odd: Squeaky Duck', () => { const push = keep => { const N = night({}, { keep }); N.nod.cd = 1e9; const far = dummy(N, 900, 520); const e = free(N, 'bunny', N.nod.x, N.nod.y); Object.assign(e, { st:'rush', c:0, tx:0, ty:0 }); run(N, .5); return far.x - 900; }; assert.ok(push(['Squeaky Duck']) > 40); assert.equal(push([]), 0); });

test('alle Kampf-Flicken der Zweige W, D, S, N bis Ebene 50 sind gebaut', () => {
  assert.deepEqual(QUILT.filter(n => n.floor <= 50 && 'WDSN'.includes(n.br) && !BUILT.has(n.id)).map(n => n.id), []); });

test('eine volle Nacht in Welt 2 mit allem läuft sauber und gleich bei gleichem Startwert', () => {
  const play = () => { const q = {}; for (const n of QUILT) if (BUILT.has(n.id) && n.br !== 'T') q[n.id] = Math.min(n.max, 2); q.f14 = 1;
    const N = createNight({ stats:derive(q), seed:21, floor:36, best:45, wear:['Popcorn', 'Cork', 'Beeswax'], keep:['Squeaky Duck'] }); N.S.dmg *= 2000; let i = 0; while (N.phase !== 'over' && i < 6000) { const a = i++ / 40; step(N, { x:Math.cos(a), y:Math.sin(a * 1.4), charge:i % 200 < 70, dash:i % 150 === 0, throw:i % 210 === 0, snooze:N.phase === 'ring' && N.pt > 2.2 }); N.ev.length = 0; assert.ok(Number.isFinite(N.nod.x + N.nod.y + N.left)); for (const e of N.foes) assert.ok(Number.isFinite(e.x + e.y + e.hp), e.k); }
    return [N.floor, N.killsAll, JSON.stringify(N.bag)]; };
  const a = play(); assert.ok(a[1] > 100, String(a)); assert.deepEqual(play(), a); });
