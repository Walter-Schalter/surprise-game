// Welt 3: Flut, neue Frets, Kissen-Wirkungen und Flicken ab Ebene 50. node --test game/test/fight-world3.test.mjs
// Die Welt ist noch nicht offen: hier wird sie vor dem Laden eingeschaltet (jede Testdatei läuft für sich).
import test from 'node:test'; import assert from 'node:assert/strict';
process.env.TTD_WORLDS = '3';
const { createNight, step, add, CROWD, EXPRESS } = await import('../fight/night.js');
const { derive, BUILT } = await import('../core/stats.js');
const { QUILT, MATERIALS, WORLDS } = await import('../core/data.js');
const { hurt, kill, drop, HOLE } = await import('../fight/hit.js');
const { INFO, KINDS, DUCK, SATCHEL, ATLAS } = await import('../fight/frets.js');
const { TIDE, ISLES, SPONGE, CHALK, isles, level, wet, chalk, onChalk, flooded } = await import('../fight/world3.js');
const { PILLOW } = await import('../fight/pillow.js');
const { size, spin, PUFF, CHOIR, BODY } = await import('../fight/moves.js');
const { starts } = await import('../fight/starts.js');
const { MOTE, METEOR, mote } = await import('../fight/extras.js');
const { DEEP } = await import('../fight/snooze.js');

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, floor:52, ...o }); N.foes = []; N.puddles = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.left = 99; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); N.ev.pop(); return e; };
const free = (N, k, x, y) => { const e = dummy(N, x, y, 1e9, k); Object.assign(e, { stun:0, cd:0 }); N.nerve = 1; N.maxBusy = 9; return e; };
const swing = N => { N.nod.cd = 0; const ev = run(N, .2); N.nod.cd = 1e9; return ev; };
const flood = N => { N.tideT = TIDE.up + TIDE.rise + .1; N.tide = 1; };

test('Welt 3 ist gebaut: fünfzehn Frets mit Werten und Material', () => {
  assert.equal(WORLDS, 3); assert.equal(KINDS.length, 15); for (const k of KINDS) assert.ok(INFO[k] && INFO[k].mat === MATERIALS[KINDS.indexOf(k)][0], k); });

test('Inseln: 3 bis 4 ab Ebene 51, eine unter Nod, nie übereinander; vorher und danach keine', () => {
  for (let seed = 1; seed <= 80; seed++) { const N = createNight({ stats:derive({}), seed, floor:51 + seed % 25 }); assert.ok(N.isles.length >= ISLES.min && N.isles.length <= ISLES.max, 'Anzahl ' + N.isles.length);
    assert.ok(Math.hypot(N.isles[0].x - N.nod.x, N.isles[0].y - N.nod.y) < 1); for (const a of N.isles) for (const b of N.isles) if (a !== b) assert.ok(Math.hypot(a.x - b.x, (a.y - b.y) * 1.3) > a.r + b.r); }
  assert.equal(createNight({ stats:derive({}), seed:1, floor:50 }).isles.length, 0); assert.ok(!flooded(76) && flooded(51) && flooded(75)); });

test('Flut: 16-s-Zyklus mit 2 s Ansage, außerhalb der Inseln langsamer, Loch und Inseln bleiben trocken', () => {
  assert.equal(TIDE.cycle, 16); assert.equal(TIDE.up - TIDE.warn, 2); assert.equal(level(0), 0); assert.equal(level(TIDE.up + TIDE.rise + 1), 1); assert.ok(level(TIDE.cycle - .1) < .2);
  const N = night(); let ev = [], at = {}; for (let i = 0; i < 16 * 60 + 5; i++) { for (const e of run(N, 1 / 60)) { ev.push(e); at[e.k + (e.up ?? '')] = N.tideT; } }
  assert.equal(of(ev, 'tidewarn').length, 1); assert.equal(of(ev, 'tide').length, 2); assert.ok(Math.abs(at.tidetrue - at.tidewarn - 2) < .1);
  flood(N); N.isles = [{ x:300, y:600, r:100 }]; assert.ok(wet(N, 900, 600)); assert.ok(!wet(N, 300, 600)); assert.ok(!wet(N, HOLE.x, HOLE.y + 30)); N.tide = 0; assert.ok(!wet(N, 900, 600));
  const walk = high => { const M = night(); M.isles = []; if (high) flood(M); run(M, .6, { x:1, y:0 }); return M.nod.x - 640; }; assert.ok(walk(true) < walk(false) * .8);
  const none = night(); none.isles = [{ x:700, y:520, r:400 }]; flood(none); run(none, .6, { x:1, y:0 }); assert.ok(Math.abs(none.nod.x - 640 - walk(false)) < 1, 'auf der Insel normal schnell'); });

test('Bei Flut treibt Beute zu Nod, Wasser kostet nie Schlaf', () => {
  const N = night(); N.isles = []; flood(N); N.nod.cd = 1e9; drop(N, 1100, 620, 'Sponge', 1); run(N, .8); const l = N.loot[0], was = Math.hypot(l.x - N.nod.x, l.y - N.nod.y); const left = N.left; const ev = run(N, 1.5);
  assert.ok(N.loot.length && Math.hypot(l.x - N.nod.x, l.y - N.nod.y) < was - 50); assert.equal(of(ev, 'ouch').length, 0); assert.ok(Math.abs(left - N.left - 1.5) < .1); });

test('Spongle saugt sich voll, wird dick und träge und spritzt beim Platzen', () => {
  const N = night(); N.nod.cd = 1e9; const e = free(N, 'spongle', 200, 650); e.cd = 99; run(N, SPONGE.fill / 2); assert.ok(e.soak > .45 && e.soak < .6); assert.ok(e.z > 1.1);
  const W = night(); W.isles = []; const w = free(W, 'spongle', 200, 650); w.cd = 99; flood(W); run(W, 2.2); assert.ok(w.soak > .9, 'im Wasser dreimal so schnell');
  const B = night(); B.nod.cd = 1e9; const s = dummy(B, B.nod.x + 60, B.nod.y, 5, 'spongle'); s.soak = 1; const o = dummy(B, s.x + 50, s.y); kill(B, s); assert.ok(of(B.ev, 'splash').length === 1 && o.kx > 0); assert.equal(B.soaked, SPONGE.soak); });

test('Chalkie zieht Striche, auf denen alle schneller sind, und die verblassen', () => {
  const N = night(); N.nod.cd = 1e9; const e = free(N, 'chalkie', 300, 600); e.cd = 99; Object.assign(e, { ax:1, ay:0, turn:99 }); run(N, 1); assert.ok(N.chalk.length > 5); assert.ok(onChalk(N, N.chalk[3].x, N.chalk[3].y));
  const walk = lines => { const M = night(); if (lines) for (let x = 600; x < 900; x += 20) { chalk(M, x, 520); M.chalk.at(-1).t = 9; } run(M, .5, { x:1, y:0 }); return M.nod.x - 640; }; assert.ok(walk(true) > walk(false) * 1.15);
  N.foes = []; run(N, CHALK.life + .1); assert.equal(N.chalk.length, 0); });

test('Paperduck klappt bei einem Treffer um und braucht kurz', () => {
  const N = night(); const e = free(N, 'paperduck', 800, 520); e.cd = 99; e.born = 1; hurt(N, e, 1); assert.ok(e.flip > 0 && e.stun >= DUCK.flip); assert.equal(of(N.ev, 'flip').length, 1); run(N, DUCK.flip + .1); assert.ok(e.stun <= 0); });

test('Satchel Snail ist zurückgezogen von vorn geschützt und schiebt Kleine vor sich her', () => {
  const N = night(); const e = dummy(N, 700, 520, 1000, 'satchel'); e.f = -1; e.hide = 1; hurt(N, e, 100, { dx:1 }); assert.ok(Math.abs(1000 - e.hp - 100 * SATCHEL.front) < 1e-6, 'vorn'); e.hp = 1000; hurt(N, e, 100, { dx:-1 }); assert.equal(e.hp, 900, 'hinten'); e.hp = 1000; hurt(N, e, 100, { dx:1, whump:true }); assert.equal(e.hp, 900, 'WHUMP');
  const P = night(); P.nod.cd = 1e9; P.nod.x = 100; const s = free(P, 'satchel', 900, 520); Object.assign(s, { f:1, hideCd:99, cd:99, ax:1, ay:0, turn:99 }); const b = dummy(P, 930, 520); run(P, .5); assert.ok(b.x > 960, 'geschoben ' + b.x);
  const H = night(); H.nod.cd = 1e9; const h = free(H, 'satchel', H.nod.x + 150, H.nod.y); h.hideCd = 0; h.cd = 99; const ev = run(H, .2); assert.equal(of(ev, 'hide').length, 1); assert.ok(h.hide > 0); });

test('Atlas Crab läuft seitwärts und schützt mit offener Karte die Nachbarn', () => {
  const N = night(); N.nod.cd = 1e9; const c = free(N, 'atlas', 250, 660); Object.assign(c, { cd:99, mapCd:99, turn:99 }); const at = [c.x, c.y]; run(N, 1); assert.ok(Math.abs(c.x - at[0]) > 10 && Math.abs(c.y - at[1]) < Math.abs(c.x - at[0]) * .4);
  const M = night(); M.nod.cd = 1e9; const a = dummy(M, 800, 520, 1000, 'atlas'), b = dummy(M, 850, 520, 1000); a.map = 9; run(M, .05); hurt(M, b, 100); assert.equal(1000 - b.hp, 100 * ATLAS.ward); assert.equal(of(M.ev, 'ward').length, 1); hurt(M, a, 100); assert.equal(1000 - a.hp, 100, 'selbst nicht geschützt'); a.map = 0; run(M, .05); b.hp = 1000; hurt(M, b, 100); assert.equal(1000 - b.hp, 100);
  const S = night(); const s = free(S, 'atlas', S.nod.x - 180, S.nod.y); s.mapCd = 99; let ev = run(S, 2); assert.ok(of(ev, 'rush').length >= 1 && of(ev, 'ouch').length >= 1); assert.ok(Math.abs(s.y - S.nod.y) < 2); });

test('Sponge-Kissen: der nächste Treffer auf einen Vollgesogenen spritzt auf Nachbarn', () => {
  const N = night({}, { wear:'Sponge' }); const a = dummy(N, 670, 520, 1000), b = dummy(N, 600, 520, 1000); // b steht hinter Nod, außer Reichweite des Schlags
  swing(N); assert.ok(a.sopped > 0); assert.equal(b.hp, 1000); a.x = 670; a.kx = 0; const ev = swing(N); assert.equal(of(ev, 'squirt').length, 1); assert.ok(b.hp < 1000); });
test('Chalk-Kissen: der dritte Strich auf einem Gegner platzt', () => {
  const N = night({}, { wear:'Chalk' }); const a = dummy(N, 720, 520, 10000); const dmg = []; for (let i = 0; i < 3; i++) { const was = a.hp; const ev = swing(N); dmg.push(was - a.hp); assert.equal(of(ev, 'chalkburst').length, i === 2 ? 1 : 0); a.x = 720; a.kx = 0; } assert.ok(dmg[2] > dmg[0] * 1.8); });
test('Paper-Kissen: aus Besiegten wird ein Flieger zum nächsten Fret, ohne Kette', () => {
  const N = night({}, { wear:'Paper' }); N.nod.cd = 1e9; const a = dummy(N, 500, 600, 10), b = dummy(N, 700, 600, 1000), c = dummy(N, 900, 600, 1000); a.max = 100; kill(N, a); assert.equal(N.planes.length, 1); const ev = run(N, 1); assert.ok(b.hp < 1000); assert.equal(c.hp, 1000); assert.equal(N.planes.length, 0); });
test('Leather-Kissen: jeder Treffer macht den nächsten Schlag breiter, höchstens dreimal, daneben ist es weg', () => {
  const N = night({}, { wear:'Leather' }); assert.equal(size(N).reach, 1); const a = dummy(N, 720, 520); for (let i = 0; i < 5; i++) { swing(N); a.x = 720; a.kx = 0; } assert.equal(N.grip, PILLOW.Leather.most); assert.ok(size(N).reach > 1.3); a.x = 100; N.foes = [dummy(N, 640 + 100, 520)]; swing(N); N.foes = []; dummy(N, 640 - 80, 520); N.nod.f = 1; swing(N); assert.ok(N.grip <= PILLOW.Leather.most); });
test('Canvas-Kissen: nur im Laufen läuft eine Welle vor dem Schlag her', () => {
  const N = night({}, { wear:'Canvas' }); dummy(N, 720, 520); assert.equal(of(swing(N), 'wave').length, 0);
  const M = night({}, { wear:'Canvas' }); dummy(M, 700, 520); const far = dummy(M, 830, 520, 1000); M.nod.cd = 0; const ev = run(M, .2, { x:1, y:0 }); assert.equal(of(ev, 'wave').length, 1); assert.ok(far.hp < 1000); });

const PATCHES = ['w25', 'w27', 'w29', 'w32', 'd15', 'd16', 's8', 's9', 'n12'];
test('Flicken ab Ebene 50: gebaut, sobald Welt 3 offen ist, und jeder ändert etwas', () => {
  for (const id of PATCHES) { const p = QUILT.find(x => x.id === id); assert.ok(p && p.floor >= 50 && p.floor <= 75, id); assert.ok(BUILT.has(id), id); assert.notDeepEqual(derive({ [id]:1 }), derive({}), id); }
  for (const p of QUILT) if ('WDSN'.includes(p.br) && p.floor >= 50 && p.floor <= 75) assert.ok(BUILT.has(p.id), 'fehlt: ' + p.id + ' ' + p.name); });

test('w25 Body Pillow: viel breiter und stärker, aber langsamer', () => {
  const N = night({ w25:1 }); assert.equal(size(N).reach, BODY.reach); const a = dummy(N, 640 + 250, 520, 1000); swing(N); assert.ok(a.hp < 1000);
  const plain = night(); const b = dummy(plain, 890, 520, 1000); swing(plain); assert.equal(b.hp, 1000);
  const count = q => { const M = night(q); dummy(M, 700, 520); return of(run(M, 4, () => { M.foes[0].x = 700; M.foes[0].kx = 0; return still; }), 'swing').length; }; assert.ok(count({ w25:1 }) < count({}) * .8); });
test('w27 Meteor Nap: auf jeder Ebene ein Einschlag kurz nach der Ankunft', () => {
  const N = createNight({ stats:derive({ w27:1 }), seed:3, floor:52 }); N.ev.length = 0; assert.equal(N.meteorT, METEOR.after); N.spawnT = -1e9; N.foes = []; const a = dummy(N, N.nod.x + 150, N.nod.y, 1e6); let ev = run(N, 1); assert.equal(of(ev, 'meteor').length, 1); assert.ok(a.hp < 1e6);
  N.open = true; N.nod.x = HOLE.x; N.nod.y = HOLE.y; ev = run(N, 2.5); assert.equal(N.floor, 53); assert.equal(of(ev, 'meteor').length, 1); });
test('w29 Pufferfish: wächst mit Treffern und platzt', () => {
  const N = night({ w29:1 }); const a = dummy(N, 720, 520); let ev = []; for (let i = 0; i < PUFF.full - 1; i++) { ev.push(...swing(N)); a.x = 720; a.kx = 0; } assert.equal(of(ev, 'pufferburst').length, 0); assert.ok(size(N).reach > 1.2); const hp = a.hp; ev = swing(N); assert.equal(of(ev, 'pufferburst').length, 1); assert.equal(N.puff, 0); assert.ok(hp - a.hp > 10, 'Platzen trifft extra'); });
test('w32 Loose Lining: nach jedem WHUMP steckt ein anderes Material im Kissen', () => {
  const N = night({ w32:1 }, { wear:'Fluff', best:60 }); const seen = new Set(['Fluff']); dummy(N, 720, 520); for (let i = 0; i < 4; i++) { N.sure = 1; N.foes[0].x = 720; N.foes[0].kx = 0; const ev = swing(N); assert.equal(of(ev, 'lining').length, 1); assert.equal(N.wears.length, 1); seen.add(N.wears[0]); } assert.equal(seen.size, 5);
  const M = night({}, { wear:'Fluff' }); dummy(M, 720, 520); M.sure = 1; swing(M); assert.equal(M.wears[0], 'Fluff'); });
test('d15 Night Express: Start näher an der neuen Ebene, übersprungene Beute zu 60 %', () => {
  assert.deepEqual(starts(57, { d9:2 }).filter(f => f > 51), [55, 56]);
  assert.ok(starts(58, { d9:2, d15:1 }).includes(57)); assert.ok(starts(58, { d9:2, d15:2 }).includes(58)); assert.ok(starts(58, { d9:2, d15:3 }).includes(59));
  const N = createNight({ stats:derive({ d15:1 }), seed:2, floor:59, best:58 }); const bag = Object.values(N.bag).reduce((a, b) => a + b, 0); assert.ok(bag > 0); assert.equal(of(N.ev, 'express').length, 1); assert.equal(of(N.ev, 'express')[0].floors, 3); assert.equal(EXPRESS, .6);
  assert.deepEqual(createNight({ stats:derive({ d15:1 }), seed:2, floor:56, best:58 }).bag, {}); assert.deepEqual(createNight({ stats:derive({}), seed:2, floor:59, best:58 }).bag, {}); });
test('d16 Time Lint: eine goldene Fluse hält die Uhr 1 s an', () => {
  const N = night({ d16:1 }); N.nod.cd = 1e9; N.moteT = 1e9; mote(N, N.nod.x, N.nod.y); const left = N.left; const ev = run(N, 2); assert.equal(of(ev, 'freeze').length, 1); assert.ok(Math.abs(left - N.left - (2 - MOTE.stop)) < .05); assert.equal(N.motes.length, 0);
  const M = night({ d16:1 }); M.nod.cd = 1e9; assert.ok(of(run(M, MOTE.every[1] + 1), 'mote').length >= 1); });
test('s8 Deep Snooze: beim vierten Snooze geht das Mauseloch auf', () => {
  const opened = q => { const N = night(q); const at = []; for (let i = 1; i <= DEEP; i++) { N.left = .01; run(N, .2); assert.equal(N.phase, 'ring'); N.foes = []; run(N, .05, { x:0, y:0, snooze:true }); at.push(N.open); } return at; };
  assert.deepEqual(opened({ s1:1, s2:3, s8:1 }), [false, false, false, true]); assert.deepEqual(opened({ s1:1, s2:3 }), [false, false, false, false]); });
test('s9 Snore Choir: Schläge im Takt sind WHUMPs', () => {
  const at = t => { const N = night({ s9:1 }); dummy(N, 720, 520); N.choirT = t; return swing(N); };
  assert.equal(of(at(CHOIR.every - .12), 'whump').length, 1); assert.equal(of(at(.4), 'whump').length, 0); assert.ok(of(run(night({ s9:1 }), 3), 'choir').length === 2); });
test('n12 Overcrowded: kein Nachschub-Limit mehr, aber eine Grenze für flüssiges Spiel', () => {
  const most = q => { const N = createNight({ stats:derive(q), seed:4, floor:66 }); N.nod.cd = 1e9; let m = 0; for (let i = 0; i < 60 * 40; i++) { step(N, still); N.ev.length = 0; N.left = 99; N.nod.inv = 1; if (N.chest) N.chest = null; m = Math.max(m, N.foes.length); } return [m, N.cap]; };
  const [a, cap] = most({}), [b] = most({ n12:1 }); assert.ok(a <= cap + 8, 'normal ' + a); assert.ok(b > cap + 15, 'mehr ' + b); assert.ok(b <= CROWD + 16); });

test('Jede neue Art greift mit sichtbarer Vorwarnung an und niemand verlässt das Bild', () => {
  for (const floor of [51, 56, 61, 66, 71, 75]) { const N = createNight({ stats:derive({ w7:3 }), seed:floor, floor }); N.nod.cd = .5; const told = new Map(); let t = 0;
    for (let i = 0; i < 60 * 30; i++) { step(N, { x:Math.sin(i / 90), y:Math.cos(i / 70) }); t += 1 / 60; for (const e of N.ev) { if (e.k === 'tell') told.set(e.id, t); if (e.k === 'ouch' && e.id !== undefined && KINDS.indexOf(e.kind) >= 10) assert.ok(t - told.get(e.id) >= .6, e.kind + ' ohne Vorwarnung'); } N.ev.length = 0; N.left = 99;
      for (const e of N.foes) assert.ok(e.x > 10 && e.x < 1270 && e.y > 190 && e.y < 730, e.k + ' ' + e.x + ' ' + e.y + (e.par ? ' Zug' : '')); } } });
