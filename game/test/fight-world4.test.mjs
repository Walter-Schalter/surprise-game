// Welt 4: Schaukeln, neue Frets, Kissen-Wirkungen und Flicken ab Ebene 75. node --test game/test/fight-world4.test.mjs
// Die Welt ist noch nicht offen: hier wird sie vor dem Laden eingeschaltet (jede Testdatei läuft für sich).
import test from 'node:test'; import assert from 'node:assert/strict';
process.env.TTD_WORLDS = '4';
const { createNight, step, add } = await import('../fight/night.js');
const { derive, BUILT } = await import('../core/stats.js');
const { QUILT, MATERIALS, WORLDS } = await import('../core/data.js');
const { hurt, kill } = await import('../fight/hit.js');
const { INFO, KINDS, ROPE, BALLOON } = await import('../fight/frets.js');
const { swinging, SWINGS, CHUTE, HEAP, ECHO, BUBBLE, HOLD } = await import('../fight/world4.js');
const { PILLOW } = await import('../fight/pillow.js');
const { size } = await import('../fight/moves.js');
const { PACTS, PACT_LOOT, pactOf } = await import('../fight/pact.js');

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, floor:80, ...o }); N.foes = []; N.puddles = []; N.seats = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.left = 99; N.total = 99; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); N.ev.pop(); return e; };
const free = (N, k, x, y) => { const e = dummy(N, x, y, 1e9, k); Object.assign(e, { stun:0, cd:0, hx:x, hy:y }); N.nerve = 1; N.maxBusy = 9; return e; };
const swing = N => { N.nod.cd = 0; const ev = run(N, .2); N.nod.cd = 1e9; return ev; };
const lay = (N, x, dir = 1) => { N.seats = [{ x, dir, u:SWINGS.warn - .001, y:dir > 0 ? SWINGS.top : SWINGS.bottom, side:0, seen:new Set(), nod:false }]; return N.seats[0]; };

test('Welt 4 ist gebaut: zwanzig Frets mit Werten und Material, Flicken bis Ebene 100', () => {
  assert.equal(WORLDS, 4); assert.equal(KINDS.length, 20); for (const k of KINDS) assert.ok(INFO[k] && INFO[k].mat === MATERIALS[KINDS.indexOf(k)][0], k);
  for (const p of QUILT) if (p.floor > 73 && p.floor <= 100 && 'WDSN'.includes(p.br)) assert.ok(BUILT.has(p.id), p.id + ' ' + p.name); });

test('Schaukeln nur ab Ebene 76: zwei Bahnen, nie über Mauseloch und Truhe, im Takt', () => {
  assert.ok(!swinging(75) && swinging(76) && swinging(100) && !swinging(101));
  assert.equal(createNight({ stats:derive({}), floor:60 }).seats.length, 0);
  for (let seed = 1; seed <= 40; seed++) { const N = createNight({ stats:derive({}), seed, floor:80 }); assert.equal(N.seats.length, 2); for (const s of N.seats) assert.ok(Math.abs(s.x - 640) > SWINGS.half + 90, 'Bahn ' + s.x); assert.ok(N.seats[0].x < 640 && N.seats[1].x > 640); }
  const N = createNight({ stats:derive({}), seed:5, floor:80 }); N.left = 99; N.nod.inv = 1e9; const ev = []; for (let i = 0; i < 60 * SWINGS.cycle * 2; i++) { step(N, still); ev.push(...N.ev); N.ev.length = 0; } assert.ok(of(ev, 'creak').length >= 3); });

test('Schaukel: stößt Frets weit weg mit Schaden; Nod bekommt mitlaufend Schwung, sonst nur einen Schubs, nie Schaden', () => {
  const N = night(); N.nod.cd = 1e9; N.nod.x = 1100; const e = dummy(N, 310, 470, 40); lay(N, 300); const ev = run(N, 1.3); assert.ok(e.hp <= 40 * (1 - SWINGS.dmg) + .01); assert.ok(Math.hypot(e.x - 310, e.y - 470) > 40);
  assert.ok(ev.filter(x => x.k === 'hit' && x.src === 'seat').length === 1, 'jeder nur einmal');
  const S = night(); S.nod.cd = 1e9; S.nod.x = 320; S.nod.y = 500; const left = S.left; lay(S, 300); const a = run(S, 1.3); assert.equal(of(a, 'swinghit').length, 1); assert.equal(of(a, 'ouch').length, 0); assert.ok(S.nod.x > 340); assert.ok(left - S.left < 1.5, 'kein Schlafverlust');
  const M2 = night(); M2.nod.cd = 1e9; M2.nod.x = 300; M2.nod.y = 420; lay(M2, 300); const b = run(M2, 1.3, { x:0, y:1 }); assert.equal(of(b, 'swingride').length, 1); assert.ok(M2.ride > 0); });

test('Leafling: sammelt sich zu Haufen, der beim ersten Treffer auseinanderstiebt', () => {
  const N = night(); N.nod.x = 1150; N.nod.y = 650; N.nod.cd = 1e9; const L = [0, 1, 2, 3].map(i => free(N, 'leafling', 300 + i * 18, 400 + i % 2 * 14)); for (const e of L) e.cd = 999; run(N, 1.5);
  assert.ok(L.every(e => e.heap > HEAP.full), L.map(e => e.heap.toFixed(2)).join()); const spread = () => Math.max(...L.map(e => e.x)) - Math.min(...L.map(e => e.x)); const before = spread(); hurt(N, L[0], 1, {}); assert.equal(of(N.ev, 'scatter').length, 1); run(N, .4); assert.ok(spread() > before + 30, before + ' → ' + spread()); });

test('Dandel: pustet Schirmchen, die schweben, sich wegschlagen lassen und sonst treffen; wird kahler', () => {
  const N = night(); N.nod.cd = 1e9; const d = free(N, 'dandel', 400, 500); let ev = run(N, 1.4); assert.ok(of(ev, 'chute').length >= 1); assert.equal(N.chutes.length, 3); assert.equal(d.seeds, CHUTE.seeds - 1); d.cd = 999;
  const c = N.chutes[1]; assert.ok(c.h > 20); N.nod.x = c.x - 60; N.nod.y = c.y; d.x = 100; ev = swing(N); assert.ok(of(ev, 'swat').length >= 1); assert.ok(N.chutes.length < 3);
  const H = night(); H.nod.cd = 1e9; H.chutes.push({ x:H.nod.x, y:H.nod.y, h:50, own:false, tx:H.nod.x, ty:H.nod.y, dmg:0, to:0, done:false }); assert.equal(of(run(H, 1), 'ouch').length, 1); assert.equal(H.chutes.length, 0);
  d.seeds = 0; d.cd = 0; d.x = 450; assert.equal(of(run(N, 1.2), 'chute').length, 0, 'kahl pustet nicht'); });

test('Kitebat: kreist um seine Schnur, stürzt herab und wird zurückgezogen', () => {
  const N = night(); N.nod.cd = 1e9; const k = free(N, 'kitebat', 400, 450); k.cd = 999; run(N, 2); assert.ok(Math.hypot(k.x - k.hx, k.y - k.hy) < 130);
  N.nod.x = k.hx + 180; N.nod.y = k.hy; N.nod.inv = 1e9; k.cd = 0; let far = 0; const ev = []; for (let i = 0; i < 240; i++) { step(N, still); ev.push(...N.ev); N.ev.length = 0; far = Math.max(far, Math.hypot(k.x - k.hx, k.y - k.hy)); if (of(ev, 'rush').length) k.cd = 999; }
  assert.ok(of(ev, 'rush').length >= 1 && far > 120, 'Sturz ' + far); assert.ok(Math.hypot(k.x - k.hx, k.y - k.hy) < 130, 'zurückgezogen'); });

test('Ropeworm: hängt sich an den Nachbarn, schwingt mit, reißt beim WHUMP', () => {
  const N = night(); N.nod.x = 1150; N.nod.cd = 1e9; const host = dummy(N, 400, 450); const r = free(N, 'ropeworm', 470, 450); r.cd = 999; run(N, 1.5); assert.equal(r.hold, host.id); assert.ok(Math.hypot(r.x - host.x, r.y - host.y) < ROPE.hold + 25);
  hurt(N, r, 1, {}); assert.equal(r.hold, host.id, 'gewöhnlicher Treffer hält'); hurt(N, r, 1, { whump:true }); assert.equal(r.hold, 0); assert.equal(of(N.ev, 'snap').length, 1);
  run(N, 4); assert.equal(r.hold, host.id); host.dead = true; run(N, .1); assert.equal(r.hold, 0); });

test('Balloony: bläst sich auf, plumpst herab und federt zweimal', () => {
  const N = night(); N.nod.cd = 1e9; N.nod.inv = 1e9; const b = free(N, 'balloony', 440, 520); let puff = 0, air = 0; const ev = []; for (let i = 0; i < 240; i++) { step(N, still); ev.push(...N.ev); N.ev.length = 0; puff = Math.max(puff, b.puff); air = Math.max(air, b.air); if (of(ev, 'plop').length) b.cd = 999; }
  assert.ok(puff > .9 && air > BALLOON.high * .8, puff + ' ' + air); assert.deepEqual(of(ev, 'plop').map(e => e.n), [0, 1, 2]); assert.equal(b.air, 0); });

test('Kissen Leaves, Seed Down, Sailcloth, Rope, Rubber: jede Wirkung und die Werte für die Werkstatt-Karte', () => {
  for (const m of ['Leaves', 'Seed Down', 'Rope', 'Rubber']) assert.ok(PILLOW[m].dmg > 0 && PILLOW[m].more > 0, m); assert.ok(PILLOW.Sailcloth.wide > 0 && PILLOW.Sailcloth.more > 0);
  const make = wear => { const N = night({ w3:1 }, { wear }); N.nod.cd = 1e9; N.nod.f = 1; N.sure = 0; return N; };
  const L = make('Leaves'); const a = dummy(L, 700, 520); let ev = swing(L); assert.equal(of(ev, 'whirl').length, 1); ev = run(L, 1); assert.ok(ev.some(e => e.k === 'hit' && e.src === 'leaf')); assert.equal(L.whirls.length, 0); assert.ok(a.hp < 1e9);
  const D = make('Seed Down'); const weak = dummy(D, 700, 520, 1), strong = dummy(D, 1000, 520, 1e9); strong.strong = true; kill(D, weak); assert.equal(D.chutes.length, 1); assert.ok(D.chutes[0].own && D.chutes[0].to === strong.id); run(D, 1.6); assert.ok(strong.hp < 1e9);
  const S = make('Sailcloth'); const flat = size(S).reach; run(S, 2, i => ({ x:i % 60 < 30 ? 1 : -1, y:0 })); assert.ok(size(S).reach > flat * 1.3, size(S).reach); run(S, 2); assert.ok(size(S).reach < flat * 1.05);
  const R = make('Rope'); const behind = dummy(R, 570, 520); ev = [...swing(R), ...run(R, .2)]; assert.equal(of(ev, 'backswing').length, 1); assert.ok(behind.hp < 1e9);
  const G = make('Rubber'); const x = dummy(G, 700, 520), y = dummy(G, 780, 560); G.foes = [x]; swing(G); assert.ok(x.hopT > 0 || x.hop > 0); G.foes.push(y); y.x = x.x + 30; y.y = x.y; const hp = y.hp; ev = run(G, .6); assert.equal(of(ev, 'hopland').length, 1); assert.ok(y.hp < hp); assert.equal(x.hop, 0); });

test('Echo Sleeper: der Schlag kommt nach 2 s noch einmal', () => {
  const N = night({ w33:2 }); N.nod.f = 1; const e = dummy(N, 700, 520, 1000); swing(N); const once = 1000 - e.hp; e.x = 700; e.y = 520; const ev = run(N, ECHO.wait); assert.equal(of(ev, 'echo').length, 1); const all = 1000 - e.hp; assert.ok(all > once * 1.3 && all < once * 2, once + ' ' + all); });

test('Bubble Pillow: jeder vierte Treffer fängt ihn und andere in einer Blase, die platzt', () => {
  const N = night({ w35:1 }); N.nod.f = 1; const e = dummy(N, 700, 520), o = dummy(N, 735, 525); let ev = []; for (let i = 0; i < BUBBLE.every; i++) { e.x = 700; e.kx = o.kx = 0; o.x = 735; ev.push(...swing(N)); } assert.equal(of(ev, 'bubble').length, 1); assert.equal(N.bubbles[0].held.length, 2); assert.ok(e.bub && o.bub);
  const x = e.x; run(N, .5); assert.ok(e.x > x + 20, 'treibt'); ev = run(N, BUBBLE.time); assert.equal(of(ev, 'bubblepop').length, 1); assert.ok(!e.bub && !o.bub && N.bubbles.length === 0); });

test('Hold the Alarm: einmal je Nacht bleibt die Uhr stehen und die Schläge laden sich auf', () => {
  const N = night({ d21:1 }); N.nod.cd = 1e9; N.left = 1.2; let ev = run(N, .4); assert.equal(of(ev, 'hold').length, 1); const left = N.left; run(N, 3); assert.equal(N.left, left); assert.equal(N.phase, 'play');
  const e = dummy(N, 700, 520, 1e9); N.nod.f = 1; const dmg = () => { const h = e.hp; e.x = 700; N.sure = 0; swing(N); return h - e.hp; }; const first = dmg(); for (let i = 0; i < HOLD.most; i++) dmg(); assert.ok(dmg() > first * 1.6);
  ev = run(N, HOLD.secs + 2); assert.equal(of(ev, 'hold').length, 0); assert.equal(N.phase, 'over'); });

test('Night Terror Pact: nur so viele wie die Stufe, jede macht es schwerer und bringt mehr Beute', () => {
  assert.equal(PACTS.length, 5); for (const p of PACTS) assert.ok(p.name && p.text && Object.keys(p.v).length, p.id);
  assert.deepEqual(pactOf(['thick', 'short', 'thick', 'nix'], 5).list, ['thick', 'short']); assert.equal(pactOf(['thick', 'short'], 1).list.length, 1); assert.equal(pactOf(['thick'], 0).list.length, 0); assert.equal(pactOf(undefined, 5).loot, 1);
  const base = createNight({ stats:derive({ n14:5 }), seed:4, floor:80 }), hard = createNight({ stats:derive({ n14:5 }), seed:4, floor:80, pact:['thick', 'short', 'light'] });
  assert.equal(hard.hard.loot, PACT_LOOT ** 3); assert.equal(hard.left, base.left - 3); assert.ok(Math.abs(hard.foes[0].max / base.foes[0].max - 1.35) < 1e-9);
  const loot = pact => { const N = night({ n14:1 }, { pact }); kill(N, dummy(N, 500, 500, 1)); return N.loot.reduce((s, l) => s + l.n, 0); }; assert.ok(loot(['thick']) > loot(null) * 1.15); });
test('Zu zähe Frets räumt die Schaukel nicht von allein weg', () => { const N = night(); lay(N, 400); const a = dummy(N, 400, 480, 1e12); run(N, 2); assert.ok(a.hp > a.max * .99, 'nur ein paar Schläge wert'); });
