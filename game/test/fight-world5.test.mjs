// Welt 5: Zahnräder, neue Frets, Kissen-Wirkungen und Flicken ab Ebene 100. node --test game/test/fight-world5.test.mjs
// Die Welt ist noch nicht offen: hier wird sie vor dem Laden eingeschaltet (jede Testdatei läuft für sich).
import test from 'node:test'; import assert from 'node:assert/strict';
process.env.TTD_WORLDS = '5';
const { createNight, step, add } = await import('../fight/night.js');
const { derive, BUILT } = await import('../core/stats.js');
const { QUILT, MATERIALS, WORLDS, M: DATA, hpAt } = await import('../core/data.js');
const { hurt, kill, CHEST, HOLE } = await import('../fight/hit.js');
const { INFO, KINDS } = await import('../fight/frets.js');
const W = await import('../fight/world5.js');
const { PILLOW, onHits } = await import('../fight/pillow.js');
const { size } = await import('../fight/moves.js');

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, typeof I === 'function' ? I(i) : I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const of = (ev, k) => ev.filter(e => e.k === k);
const night = (q = {}, o = {}) => { const N = createNight({ stats:derive(q), seed:3, floor:105, best:125, ...o }); N.foes = []; N.puddles = []; N.gears = []; N.spawnT = -1e9; N.paradeAt = 1e9; N.sheepT = 0; N.file = null; N.chest = null; N.quota = 1e9; N.left = N.total = 1e9; N.nod.cd = 1e9; N.ev.length = 0; Object.assign(N.nod, { x:640, y:520, px:640, py:520 }); return N; };
const dummy = (N, x, y, hp = 1e9, k = 'bunny') => { const e = add(N, k, x, y); Object.assign(e, { born:1, stun:1e9, hp, max:hp, f:1 }); N.ev.pop(); return e; };
const free = (N, k, x, y) => { const e = dummy(N, x, y, 1e9, k); Object.assign(e, { stun:0, cd:1e9 }); N.nerve = 1; N.maxBusy = 9; return e; };
const swing = N => { N.nod.cd = 0; const ev = run(N, .2); N.nod.cd = 1e9; return ev; };
const wear = m => night({}, { wear:m });
const near = (N, k = 'bunny', hp) => dummy(N, N.nod.x + 60 * N.nod.f, N.nod.y, hp, k);

test('Welt 5 ist gebaut: 25 Frets mit Werten und Material, Flicken W, D, S, N bis Ebene 125', () => {
  assert.equal(WORLDS, 5); assert.equal(KINDS.length, 25); for (const k of KINDS) assert.ok(INFO[k] && INFO[k].mat === MATERIALS[KINDS.indexOf(k)][0], k);
  for (const m of ['Springs', 'Velvet', 'Bells', 'Silk', 'Starthread']) assert.ok(PILLOW[m].dmg > 0 && PILLOW[m].more > 0, m);
  for (const p of QUILT) if (p.floor >= 100 && p.floor <= 125 && 'WDSN'.includes(p.br)) assert.ok(BUILT.has(p.id), p.id + ' ' + p.name); });

test('Zahnräder nur ab Ebene 101, Mauseloch und Truhe bleiben frei', () => {
  assert.equal(createNight({ stats:derive({}), floor:100 }).gears.length, 0); assert.equal(createNight({ stats:derive({}), floor:101 }).gears.length, 2);
  for (const g of W.gearset(101)) for (const p of [CHEST, HOLE]) assert.ok(Math.hypot(p.x - g.x, (p.y - g.y) / W.GEARS.flat) > g.r + 20); });

test('Zahnräder drehen alles darauf im Kreis, alle 4 s ein Ruck, ohne Schaden', () => {
  const N = night(); N.gears = W.gearset(105); const e = dummy(N, 420, 474), far = dummy(N, 640, 650), r0 = 90; const left = N.left;
  const ev = run(N, 8.1); assert.equal(of(ev, 'tock').length, 2); assert.equal(of(ev, 'ouch').length, 0);
  assert.ok(Math.abs(Math.hypot(e.x - 330, (e.y - 474) / W.GEARS.flat) - r0) < 1, 'bleibt auf seinem Kreis'); assert.ok(Math.hypot(e.x - 420, e.y - 474) > 50, 'fährt mit');
  assert.ok(far.x === 640 && far.y === 650); assert.ok(left - N.left > 8 && N.tock > .9); });

test('Laufen klappt auch auf dem Rad', () => {
  const N = night(); N.gears = W.gearset(105); N.nod.x = 330; N.nod.y = 474; run(N, 1.5, { x:1, y:0 }); assert.ok(N.nod.x > 560, String(N.nod.x)); });

test('Cogling rollt geradeaus, zu zweit dreht er schneller', () => {
  const N = night(); N.nod.x = 1100; N.nod.y = 650; const a = free(N, 'cogling', 300, 400); run(N, .5); const dir = Math.atan2(a.vy, a.vx); run(N, 1); assert.ok(Math.abs(Math.atan2(a.vy, a.vx) - dir) < .01);
  const alone = Math.abs(a.spin); a.spin = 0; run(N, 1); const slow = Math.abs(a.spin);
  const b = free(N, 'cogling', a.x + 30, a.y); b.ax = a.ax; b.ay = a.ay; a.spin = 0; run(N, 1); assert.ok(Math.abs(a.spin) > slow * 1.5 && alone > 0); });

test('Sootpuff: getroffen gibt es eine Rußwolke, darin zählt weniger, WHUMP pustet sie weg', () => {
  const N = night(), s = dummy(N, 500, 500, 100, 'sootpuff'), o = dummy(N, 530, 500, 100);
  hurt(N, s, 1); assert.equal(N.soots.length, 1); hurt(N, o, 10); assert.ok(Math.abs(100 - o.hp - 10 * W.SOOT.ward) < 1e-9); hurt(N, o, 10, { whump:true }); assert.ok(Math.abs(100 - o.hp - 10 * W.SOOT.ward - 10) < 1e-9);
  N.nod.x = 450; N.nod.y = 500; N.nod.f = 1; N.sure = 1; const ev = swing(N); assert.equal(of(ev, 'sootaway').length, 1);
  W.soot(N, Object.assign(s, { sootCd:0 })); run(N, W.SOOT.time + .2); assert.equal(N.soots.length, 0); });

test('Bellbug: läutet er, eilen die anderen; rechtzeitig getroffen halten sie inne', () => {
  const N = night(); N.nod.x = 1100; N.nod.y = 650; const b = free(N, 'bellbug', 400, 400), o = free(N, 'bunny', 460, 400); b.ringCd = 0;
  run(N, .2); assert.ok(b.ring > 0 && b.ring < 1); const ev = run(N, W.BELL.wind); assert.equal(of(ev, 'ding')[0].ok, false); assert.ok(o.haste > 0 && b.ring === 0);
  b.ringCd = 0; run(N, .3); o.x = b.x + 40; o.y = b.y; hurt(N, b, 1); const d = of(N.ev, 'ding'); assert.equal(d[0].ok, true); assert.ok(o.stun > 1 && o.haste === 0 && b.ring === 0); });

test('Clockmoth springt im Takt 60 Punkte und steht dazwischen still', () => {
  const N = night(); N.nod.x = 1000; N.nod.y = 500; const e = free(N, 'clockmoth', 300, 500); run(N, .5);
  const at = []; let flits = 0; for (let i = 0; i < 240; i++) { step(N, still); for (const v of N.ev) if (v.k === 'flit') { flits++; assert.ok(Math.abs(Math.hypot(v.x2 - v.x, v.y2 - v.y) - 60) < 14); } N.ev.length = 0; at.push([e.x, e.y, e.tick]); }
  assert.ok(flits >= 3 && flits <= 4, String(flits)); const still_ = at.filter((p, i) => i && Math.abs(p[0] - at[i - 1][0]) < .5).length; assert.ok(still_ > 180, String(still_)); assert.ok(at.every(p => p[2] >= 0 && p[2] < 1)); });

test('Dawnling flieht, zieht Licht, und darin läuft Nod schneller', () => {
  const N = night(); N.nod.x = 500; N.nod.y = 500; const e = free(N, 'dawnling', 600, 500); run(N, 2); assert.ok(e.x > 700, String(e.x)); assert.ok(N.trails.length > 5);
  const go = lit => { const M = night(); M.nod.x = 300; M.nod.y = 500; if (lit) for (let x = 300; x < 700; x += 20) M.trails.push({ x, y:500, t:9 }); run(M, 1, { x:1, y:0 }); return M.nod.x - 300; };
  assert.ok(go(true) > go(false) * 1.25); });

test('Springs: jeder vierte Schlag trifft doppelt', () => {
  const N = wear('Springs'), e = near(N); const hits = []; for (let i = 0; i < 4; i++) { const was = e.hp; e.x = N.nod.x + 60; e.kx = 0; N.nod.cd = 0; const ev = run(N, .3); N.nod.cd = 1e9; hits.push(was - e.hp); assert.equal(of(ev, 'twang').length, i === 3 ? 1 : 0); assert.equal(N.coil, (i + 1) % 4); }
  assert.ok(hits[3] > hits[0] * 1.5); });

test('Velvet dämpft: langsamer und empfindlicher', () => {
  const N = wear('Velvet'), e = near(N); onHits(N, [e], 10); assert.ok(e.hush > 1); hurt(N, e, 100); assert.ok(1e9 - e.hp > 105); });

test('Bells: ein Besiegter läutet und trifft die nächsten zwei, ohne Kette', () => {
  const N = wear('Bells'), a = dummy(N, 400, 500, 1), b = dummy(N, 450, 500, 1), c = dummy(N, 480, 500, 1e9), d = dummy(N, 500, 500, 1e9);
  kill(N, a); const ev = run(N, .5); assert.equal(of(ev, 'chime').length, 2); assert.ok(!N.foes.includes(b)); assert.ok(c.hp < 1e9 && d.hp === 1e9); });

test('Silk: ein Faden verbindet drei', () => {
  const N = wear('Silk'), a = dummy(N, 400, 500), b = dummy(N, 470, 500), c = dummy(N, 540, 500), d = dummy(N, 900, 650);
  onHits(N, [a], 10); const s = of(N.ev, 'silk')[0]; assert.equal(s.pts.length, 6); assert.ok(b.hp < 1e9 && c.hp < 1e9 && d.hp === 1e9); });

test('Starthread: fünf Sterne, eine Sternschnuppe', () => {
  const N = wear('Starthread'), t = dummy(N, 500, 500); for (let i = 0; i < 4; i++) kill(N, dummy(N, 500 + i, 520, 1)); assert.equal(N.stars, 4);
  kill(N, dummy(N, 505, 520, 1)); const ev = run(N, .1); assert.equal(of(ev, 'starfall').length, 1); assert.equal(N.stars, 0); assert.ok(t.hp < 1e9);
  for (let i = 0; i < 9; i++) kill(N, dummy(N, 500 + i, 520, 1)); assert.equal(of(run(N, .3), 'starfall').length, 0, 'kurze Pause'); assert.equal(of(run(N, W.STARS.cool), 'starfall').length, 1); });

test('Third Filling: drei Kissen ineinander', () => {
  assert.equal(night({ w21:1, w39:1 }, { wear:'Silk' }).wears.length, 3); assert.equal(night({ w21:1 }, { wear:'Silk' }).wears.length, 2);
  assert.equal(new Set(night({ w21:1, w39:1 }, { wear:'Silk' }).wears).size, 3); });

test('Unravel: beim hundertsten Besiegten hängen alle am selben Faden', () => {
  const N = night({ n16:1 }), a = dummy(N, 300, 320), b = dummy(N, 900, 660); N.nod.y = 500; N.unravelN = 99; kill(N, dummy(N, 500, 500, 1));
  const ev = run(N, 1.2); assert.equal(of(ev, 'unravel').length, 1); assert.ok(a.y > 440 && b.y < 560, a.y + ' ' + b.y); assert.equal(a.knot, b.knot); });

test('Dream Architect: Umgebung und Frets wählen, nur mit Flicken und nur Bekanntes', () => {
  const dream = { world:3, frets:['bunny', 'cogling', 'nix', 'sock'] };
  assert.equal(night({}, { dream }).plan, null);
  const N = createNight({ stats:derive({ d22:2 }), floor:105, best:125, dream }); assert.deepEqual(N.plan, { world:3, frets:['bunny', 'cogling'] });
  assert.equal(N.env, 55); assert.equal(N.gears.length, 0); assert.ok(N.isles.length > 0); assert.ok(N.foes.every(e => e.k === 'bunny' || e.k === 'cogling'));
  assert.equal(W.dreamOf({ world:5 }, 1, 30), null); });

test('Pillow Fort steht, wächst und schlägt mit', () => {
  const N = night({ w41:1 }); N.fort = W.fortAt(300, 500); const far = dummy(N, 340, 500); near(N); let ev = [];
  for (let i = 0; i < 12; i++) { N.foes[1].x = N.nod.x + 60; N.foes[1].kx = 0; far.x = 340; far.kx = 0; ev = ev.concat(swing(N)); }
  assert.ok(far.hp < 1e9); assert.ok(of(ev, 'fort').length > 0 && of(ev, 'fortgrow').length === 1); assert.equal(N.fort.h, 2);
  assert.ok(createNight({ stats:derive({ w41:1 }), floor:105 }).fort); assert.equal(createNight({ stats:derive({}), floor:105 }).fort, null); });

test('Every Pillow at Once: jeder WHUMP wechselt die Kissenart, die Füllung bleibt', () => {
  const N = night({ w42:1 }, { wear:'Silk' }); const forms = [], w0 = size(N).reach;
  for (let i = 0; i < 4; i++) { near(N); N.sure = 1; swing(N); forms.push(N.form); if (N.form === 'body') assert.ok(size(N).reach > w0 * 1.5); N.foes = []; }
  assert.deepEqual(forms, ['body', 'twin', 'puffer', 'plain']); assert.deepEqual(N.wears, ['Silk']); });

test('False Morning: selten beginnt die Nacht neu, höchstens einmal', () => {
  let again = 0; for (let seed = 1; seed <= 400; seed++) { const N = createNight({ stats:derive({ s10:1 }), seed, floor:105 }); N.left = .001; step(N, still); if (N.woke) { again++; assert.equal(N.phase, 'play'); assert.equal(N.left, N.S.night); N.left = .001; step(N, still); assert.equal(N.phase, 'over'); } }
  assert.ok(again > 20 && again < 65, String(again));
  const M = createNight({ stats:derive({}), floor:105 }); M.left = .001; step(M, still); assert.equal(M.phase, 'over'); });

test('Eine ganze Nacht in Welt 5 läuft durch, jedes Mal gleich', () => {
  const play = () => { const N = createNight({ stats:derive({ d5:1, w39:1, w21:1, w41:1, w42:1, n16:1 }), seed:9, floor:123, best:122, wear:'Bells' }); N.S.dmg = hpAt(123) / DATA.dmg; const ev = run(N, 14, i => ({ x:Math.sin(i / 60), y:Math.cos(i / 45) })); return [N.killsAll, N.foes.length, Math.round(N.nod.x), ev.length]; };
  const a = play(); assert.ok(a[0] > 20); assert.deepEqual(a, play()); });
