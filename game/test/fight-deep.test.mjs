// Deep Nights ab Ebene 126: gemischte Welten, Traumregeln, Stärke ohne Sprung. node --test game/test/fight-deep.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
process.env.TTD_WORLDS = '5';
const { createNight, step, add } = await import('../fight/night.js');
const { derive } = await import('../core/stats.js');
const { MATERIALS, hpAt, quotaAt, capAt, M } = await import('../core/data.js');
const { hurt } = await import('../fight/hit.js');
const { mix, INFO } = await import('../fight/frets.js');
const { TWISTS } = await import('../fight/twists.js');
const D = await import('../fight/deep.js');
const R = await import('../fight/rules.js');

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const worldOf = kind => Math.floor(MATERIALS.findIndex(m => m[3] === kind) / 5) + 1;
// die erste Gruppe, die eine Regel anbietet
const floorFor = id => { for (let f = 126; f < 900; f += 5) if (R.offers(f).includes(id)) return f; throw new Error('nie angeboten: ' + id); };
const night = (id, o = {}) => { const floor = id ? floorFor(id) : 130; const N = createNight({ stats:derive({}), seed:3, floor, best:floor - 1, rule:id, ...o }); N.foes = []; N.puddles = []; N.seats = []; N.gears = []; N.isles = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.quota = 1e9; N.left = N.total = 1e9; N.nod.cd = 1e9; N.goldT = 1e9; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e300, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, sleep:0, nap:false, hp, max:hp, f:1 }); N.ev.pop(); return e; };
const free = (N, x, y, k = 'bunny') => { const e = dummy(N, x, y, 1e300, k); Object.assign(e, { stun:0, cd:1e9, turn:1e9, ax:0, ay:0 }); return e; };
const swing = N => { N.nod.cd = 0; const ev = run(N, .2); N.nod.cd = 1e9; return ev; };

test('Paare: je Fünfergruppe zwei Welten, nie zweimal dasselbe hintereinander, jede Welt führt', () => {
  const key = f => D.worldsAt(f).slice().sort().join(); for (let f = 126; f < 1200; f += 5) { const [a, b] = D.worldsAt(f); assert.ok(a !== b && a >= 1 && a <= 5 && b >= 1 && b <= 5); assert.notEqual(key(f), key(f + 5)); assert.deepEqual(D.worldsAt(f), D.worldsAt(f + 4)); }
  assert.equal(new Set(D.PAIRS.map(p => p[0])).size, 5); });

test('Mischung: höchstens sieben Arten aus beiden Welten, das Zimmer von der ersten', () => {
  for (let f = 126; f <= 400; f += 3) { const m = mix(f, () => .5), [a, b] = D.worldsAt(f); assert.equal(m.length, 7); assert.equal(new Set(m.map(x => x[0])).size, 7);
    assert.deepEqual([...new Set(m.map(x => worldOf(x[0])))], [a, b]); assert.equal(Math.floor((D.envAt(f) - 1) / 25) + 1, a); assert.equal((D.envAt(f) - 1) % 5, (f - 1) % 5); }
  for (let f = 1; f <= 125; f++) assert.equal(D.envAt(f), f);
  const N = createNight({ stats:derive({}), floor:131, best:130 }); assert.equal(N.env, D.envAt(131)); const kinds = new Set(mix(131, () => .5).map(x => x[0])); assert.ok(N.foes.every(e => kinds.has(e.k))); });

test('Weltregel nur von der ersten Welt', () => {
  for (let f = 126; f <= 226; f += 5) { const N = createNight({ stats:derive({}), floor:f, best:f - 1 }), a = D.worldsAt(f)[0];
    assert.equal(N.gears.length > 0, a === 5, 'E' + f); assert.equal(N.seats.length > 0, a === 4, 'E' + f); assert.equal(N.isles.length > 0, a === 3, 'E' + f); assert.ok(a === 2 || !N.puddles.length, 'E' + f); } });

test('Vorschläge: drei verschiedene je Gruppe, fest aus der Ebene; jede Regel kommt vor', () => {
  assert.deepEqual(R.offers(125), []); assert.equal(R.RULES.length, TWISTS.length + 8);
  const seen = new Set(); for (let f = 126; f < 700; f += 5) { const o = R.offers(f); assert.equal(new Set(o).size, 3); assert.deepEqual(o, R.offers(f + 4)); o.forEach(id => seen.add(id)); }
  assert.equal(seen.size, R.RULES.length);
  for (const r of R.RULES) assert.ok(r.name && r.text && r.v.loot > 0, r.id); });

test('Die Regel ersetzt den Twist, gilt für die ganze Gruppe und endet mit ihr', () => {
  const f = floorFor('heavy'), start = D.groupStart(f), stats = derive({}), N = createNight({ stats, floor:start, best:start - 1, twist:'tiny', rule:'heavy' });
  assert.equal(N.rule, 'heavy'); assert.equal(N.twist, 'heavy'); assert.ok(!N.tw.swarm || N.tw.swarm === 1); assert.ok(N.S.aspd < stats.aspd); assert.equal(of(N.ev, 'rule').length, 1);
  const other = R.RULES.find(r => !R.offers(f).includes(r.id)).id; assert.equal(createNight({ stats, floor:start, rule:other }).rule, null);
  assert.equal(createNight({ stats, floor:120, rule:'heavy' }).rule, null);
  const down = n => { n.foes = []; n.open = true; n.nod.x = 640; n.nod.y = 455; n.left = 1e9; return run(n, 1.6); };
  for (let i = 1; i < 5; i++) { down(N); assert.equal(N.floor, start + i); assert.equal(N.rule, 'heavy'); }
  down(N); assert.equal(N.floor, start + 5); assert.equal(N.rule, null); assert.equal(N.twist, 'tiny'); assert.ok(Math.abs(N.S.aspd - stats.aspd) < 1e-9 && Math.abs(N.S.dmg - stats.dmg) < 1e-9);
  const M2 = createNight({ stats, floor:start, rule:{ [start]:'heavy' } }); assert.equal(M2.rule, 'heavy'); });

test('Mirror Nod: das Spiegelbild trifft auf der anderen Seite', () => {
  const N = night('mirror'); N.nod.x = 300; N.nod.y = 500; N.nod.f = 1; const near = dummy(N, 360, 500), far = dummy(N, 920, 500); const ev = swing(N);
  assert.equal(of(ev, 'echo').length, 1); assert.ok(of(ev, 'hit').some(e => e.id === near.id)); assert.ok(of(ev, 'hit').some(e => e.id === far.id && e.src === 'mirror')); });

test('Border Patrol: die Frets laufen im Kreis am Rand', () => {
  const N = night('border'); N.nod.x = 640; N.nod.y = 470; const e = free(N, 640, 420); run(N, 12); const edge = () => Math.min(e.y - 262, 686 - e.y, e.x - 176, 1104 - e.x); assert.ok(edge() < 150, String(edge()));
  const at = [e.x, e.y]; run(N, 2); assert.ok(Math.hypot(e.x - at[0], e.y - at[1]) > 50); assert.ok(edge() < 150); });

test('Backwards Day: Frets fliehen, Treffer ziehen sie heran', () => {
  const N = night('backwards'); N.nod.x = 500; N.nod.y = 500; const e = free(N, 620, 500); run(N, 1); assert.ok(Math.hypot(e.x - 500, e.y - 500) > 135);
  const d = dummy(N, 700, 450); hurt(N, d, 1, { dx:1, src:'swing' }); assert.ok(d.kx < 0); const o = dummy(N, 700, 550); hurt(N, o, 1, { dx:1, src:'wave' }); assert.ok(o.kx < 0 && o.ky < 0); });

test('Copycats: Frets laufen wie Nod', () => {
  const N = night('copycats'); N.nod.x = 300; N.nod.y = 600; const e = free(N, 700, 350); run(N, .8, { x:0, y:-1 }); assert.ok(e.y < 340, String(e.y)); const y = e.y; run(N, 1); assert.ok(Math.abs(e.y - y) < 40); });

test('Feather Flood: jeder Schlag schickt drei Federn', () => {
  const N = night('feathers'); N.nod.x = 200; N.nod.y = 500; N.nod.f = 1; dummy(N, 260, 500); const far = dummy(N, 520, 500); const ev = swing(N).concat(run(N, .6)); assert.equal(of(ev, 'feathers')[0].n, 3); assert.ok(of(ev, 'hit').some(h => h.id === far.id && h.src === 'feather')); });

test('Silent Night: Frets schlafen, der Treffer zählt doppelt und weckt die Nachbarn', () => {
  const N = night('silent'); const a = add(N, 'bunny', 400, 500), b = add(N, 'bunny', 450, 500), far = add(N, 'bunny', 900, 500); for (const e of [a, b, far]) Object.assign(e, { born:1, hp:100, max:100 });
  assert.ok(a.nap && a.sleep > 0); const x = a.x; run(N, 2); assert.ok(Math.abs(a.x - x) < 20); hurt(N, a, 10); assert.equal(a.hp, 80); assert.ok(!a.nap && !b.nap && far.nap); hurt(N, b, 10); assert.equal(b.hp, 90);
  run(N, 30); assert.ok(far.sleep > 0 && far.stun > 0, 'schläft, bis man sie weckt'); hurt(N, far, 1); assert.ok(far.sleep <= 0); });

test('Low Gravity: Getroffene schweben und treiben weit, Nod gleitet', () => {
  const N = night('lowgrav'), e = dummy(N, 500, 500); hurt(N, e, 1, { dx:1 }); run(N, .5); assert.ok(e.hop > 40); run(N, 1); assert.equal(e.hop, 0); assert.ok(e.x > 535, String(e.x));
  N.nod.x = 300; run(N, .5, { x:1, y:0 }); const at = N.nod.x; run(N, .4); assert.ok(N.nod.x - at > 25, String(N.nod.x - at)); });

test('Golden Hour: immer wieder werden Frets golden', () => {
  const N = night('golden'); for (let i = 0; i < 10; i++) dummy(N, 200 + i * 60, 400); N.goldT = 0; const ev = run(N, .1); assert.equal(of(ev, 'gold').length, R.GOLDEN.count); assert.equal(N.foes.filter(e => e.gold).length, 4); });

test('Kein Sprung bei 125 → 126: Leben, Fretzahl und Beute wachsen weiter', () => {
  assert.ok(hpAt(126) / hpAt(125) > 1.2 && hpAt(126) / hpAt(125) < 1.5); assert.equal(quotaAt(126), quotaAt(125)); assert.equal(capAt(126), capAt(125)); assert.ok(Math.abs(M.lootG ** 125 / M.lootG ** 124 - 1.1) < 1e-9);
  const mean = f => { const m = mix(f, () => .5); return m.reduce((s, [k, w]) => s + INFO[k].hp * w, 0) / m.reduce((s, x) => s + x[1], 0); };
  for (let f = 126; f < 230; f += 5) assert.ok(mean(f) / mean(125) > .75 && mean(f) / mean(125) < 1.35, f + ' ' + mean(f) / mean(125)); });

test('Ebenen 126 bis 1000: alles bleibt endlich, das Feld gedeckelt', () => {
  for (let f = 126; f <= 1000; f += f < 141 ? 5 : 97) for (const rule of [null, R.offers(f)[f % 3]]) {
    const N = createNight({ stats:derive({ d5:1 }), seed:f, floor:f, best:f - 1, rule }); N.S.dmg = 2 * hpAt(f) / M.dmg; N.left = N.total = 30; let top = 0;
    for (let i = 0; i < 600 && N.phase !== 'over'; i++) { step(N, { x:Math.sin(i / 50), y:Math.cos(i / 37) }); N.ev.length = 0; top = Math.max(top, N.foes.length); }
    assert.ok(N.killsAll > 0, f + ' ' + rule); assert.ok(top <= 200, f + ' ' + rule + ' ' + top);
    for (const v of [N.nod.x, N.nod.y, N.left, N.quota, ...Object.values(N.bag), ...N.foes.flatMap(e => [e.x, e.y, e.hp, e.max]), ...N.loot.map(l => l.n)]) assert.ok(Number.isFinite(v), f + ' ' + rule + ' ' + v); } });
