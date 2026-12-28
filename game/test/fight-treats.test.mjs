// Überraschungen der Nacht: wann welche kommt, was sie zahlt und dass ohne Nachtnummer alles bleibt wie es war
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step } from '../fight/night.js'; import { pickTreat, treatOf, running, moonlit, TREAT, TREATS } from '../fight/treats.js';
import { derive } from '../core/stats.js'; import { rng } from '../core/rng.js'; import { think } from './bot.mjs';

const night = (over = {}) => createNight({ stats:derive({ w1:3 }), floor:2, best:2, seed:1, ...over });
const loot = N => Object.values(N.bag).reduce((a, b) => a + b, 0);
function play(N, until = () => false, seen = []) { const o = { react:.22, push:true }; while (N.phase !== 'over' && N.t < 90 && !until(N)) { step(N, think(N, o)); for (const e of N.ev) seen.push({ ...e, t:N.t }); N.ev.length = 0; } return seen; }

test('Nacht 1 und 2 nie, die ersten drei fest, danach rund 35 % und nie zweimal dieselbe', () => {
  for (const n of [0, 1, 2, 4, 6, 7]) assert.equal(pickTreat(n, null, () => 0), null, 'Nacht ' + n);
  assert.deepEqual([3, 5, 8].map(n => pickTreat(n, null, () => .99)), ['gold', 'moon', 'giant']);
  const R = rng(7), count = {}; let last = null, got = 0; const M = 20000;
  for (let n = 9; n < 9 + M; n++) { const k = pickTreat(n, last, R); if (!k) continue; assert.notEqual(k, last); last = k; got++; count[k] = (count[k] || 0) + 1; }
  assert.ok(Math.abs(got / M - TREAT.p) < .02, 'Anteil ' + got / M);
  for (const k of TREATS) assert.ok(Math.abs(count[k] / got - .2) < .025, k + ' ' + count[k] / got); });

test('ohne Nachtnummer passiert nichts, und die Nacht läuft Zug für Zug wie vorher', () => {
  const a = night(), b = night({ nights:4 }); assert.equal(a.treat, null); assert.equal(b.treat, null);
  play(a); play(b); assert.equal(a.t, b.t); assert.equal(a.killsAll, b.killsAll); assert.equal(loot(a), loot(b)); });

test('sie kommt genau einmal, nach 5 bis 12 s Spielzeit, ohne Zeit zu schenken', () => {
  for (const kind of TREATS) for (let seed = 1; seed <= 6; seed++) {
    const N = night({ seed, nights:3 }); N.treat.kind = kind; const o = { react:.22, push:true }, came = [];
    while (N.phase !== 'over' && N.t < 90) { const left = N.left; step(N, think(N, o)); for (const e of N.ev) if (e.k === 'treat') { came.push({ kind:e.kind, t:N.t }); assert.ok(N.left <= left, kind + ' schenkt Zeit'); } N.ev.length = 0; }
    assert.equal(came.length, 1, kind); assert.equal(came[0].kind, kind); assert.ok(came[0].t >= 4.9 && came[0].t <= 14, kind + ' kam bei ' + came[0].t); } });

test('gleicher Startwert, gleiche Überraschung', () => {
  for (const nights of [3, 5, 8, 20, 21, 22, 23]) assert.equal(treatOf(5, nights, null)?.kind, treatOf(5, nights, null)?.kind);
  const a = night({ nights:8 }), b = night({ nights:8 }); play(a); play(b); assert.equal(loot(a), loot(b)); assert.equal(a.t, b.t); });

test('Goldener Ausreißer: genau drei Treffer, jeder wirft Beute ab, sonst entwischt er', () => {
  const N = night({ nights:3 }); play(N, N => N.foes.some(e => e.treat === 'gold'));
  const e = N.foes.find(e => e.treat === 'gold'); assert.equal(e.hp, 3); assert.ok(e.gold && e.pot > 0);
  const seen = play(night({ nights:3 })); assert.ok(seen.some(e => e.k === 'treatDone' && e.kind === 'gold'), 'der Bot erwischt ihn');
  const M = night({ nights:3 }); play(M, M => M.foes.some(e => e.treat === 'gold')); const g = M.foes.find(e => e.treat === 'gold'); g.life = .1; g.born = 1; g.x = M.nod.x < 640 ? 1090 : 190;
  const gone = []; for (let i = 0; i < 30; i++) { step(M, { x:0, y:0 }); gone.push(...M.ev.splice(0)); } assert.ok(gone.some(e => e.k === 'gone')); assert.equal(M.treat.done, false); });

test('Mondstrahl: im Licht gibt es das Doppelte, nach 8 s ist er weg', () => {
  const N = night({ nights:5 }); play(N, N => N.moon); assert.ok(moonlit(N, N.moon.x, N.moon.y)); assert.ok(!moonlit(N, N.moon.x + TREAT.moon.r + 1, N.moon.y));
  const t = N.t, seen = play(N, N => !N.moon); assert.ok(seen.some(e => e.k === 'moonpop')); if (N.phase !== 'over') assert.ok(N.t - t <= TREAT.moon.time + 2); assert.equal(running(N), null); });

test('Riese: stampft nur mit Vorwarnung, trifft nur im Kreis und zerfällt in viele Kleine', () => {
  const seen = []; for (let seed = 1; seed <= 8; seed++) { const N = night({ seed, nights:8 }); play(N, () => false, seen);
    const all = seen.splice(0), warn = all.filter(e => e.k === 'stompWarn'), hit = all.filter(e => e.k === 'stomp');
    for (const h of hit) assert.ok(warn.some(w => h.t - w.t >= TREAT.giant.tell - .05 && h.t - w.t < TREAT.giant.tell + 1), 'angekündigt'); }
  const N = night({ nights:8 }); play(N, N => N.foes.some(e => e.treat === 'giant')); const g = N.foes.find(e => e.treat === 'giant'); assert.ok(g.z > 2 && g.hp > 3 * N.foes.find(e => !e.treat && !e.strong).max);
  play(N, N => N.foes.some(e => e.treat === 'kid')); assert.ok(N.foes.filter(e => e.treat === 'kid').length > 4); assert.ok(N.treat.done);
  // Wer außerhalb steht, verliert nichts
  const M = night({ nights:8 }); play(M, M => M.foes.some(e => e.stomp > 0)); const s = M.foes.find(e => e.stomp > 0); M.foes = [s]; M.nod.x = s.x < 640 ? 1090 : 190; const left = M.left; let bumped = false;
  while (s.stomp > 0) { step(M, { x:0, y:0 }); bumped ||= M.ev.some(e => e.k === 'ouch'); M.ev.length = 0; } assert.equal(bumped, false); assert.ok(left - M.left < TREAT.giant.tell + .1); });

test('Riese: wer ihn umhaut, hat bis zum Morgen Riesenglück und lohnt sich damit auf jeder Ebene', () => {
  const N = night({ nights:8 }); assert.equal(N.luck, 1); play(N, N => N.treat.done); assert.equal(N.luck, 1 + TREAT.giant.luck); assert.equal(running(N), 1);
  // Spielstand, wie ihn der Bot nach sechs Minuten erspielt hat, auf drei Ebenen
  const stats = derive({ w1:4, d1:4, t1:5, f1:4, w2:3, w3:3, w4:4, n0:2, w5:1, f2:1 });
  for (const floor of [1, 3, 5]) { let a = 0, b = 0; for (let seed = 1; seed <= 60; seed++) { const x = night({ seed, floor, best:floor, stats, nights:8 }), y = night({ seed, floor, best:floor, stats }); play(x); play(y); a += loot(x); b += loot(y); } assert.ok(a > b * 1.08, 'Ebene ' + floor + ': ' + (a / b).toFixed(2)); } });

test('Beuteregen und Parade zahlen ohne Flicken', () => {
  for (const kind of ['rain', 'parade']) { let more = 0; for (let seed = 1; seed <= 30; seed++) { const a = night({ seed, nights:3 }), b = night({ seed }); a.treat.kind = kind; assert.equal(a.S.parade || 0, 0); play(a); play(b); more += loot(a) - loot(b); } assert.ok(more > 0, kind + ' ' + more); } });

test('die höchste Trefferserie der Nacht wird mitgezählt', () => {
  const N = night(); let top = 0; while (N.phase !== 'over') { step(N, think(N, { react:.22, push:true })); top = Math.max(top, N.combo); N.ev.length = 0; } assert.ok(N.comboTop >= top && top > 3); });

test('wer mit laufender Jagd hinabsteigt, nimmt sie mit auf die nächste Ebene', () => {
  for (const [nights, kind] of [[3, 'gold'], [8, 'giant']]) { const N = night({ nights }); play(N, N => N.foes.some(e => e.treat === kind)); const e = N.foes.find(e => e.treat === kind), hp = e.hp, pot = e.pot, floor = N.floor;
    N.open = true; N.nod.x = 640; N.nod.y = 455; e.x = 200; for (let i = 0; i < 600 && N.floor === floor; i++) { N.nod.x = 640; N.nod.y = 455; step(N, { x:0, y:0 }); N.ev.length = 0; }
    assert.ok(N.floor > floor, kind + ': nicht abgestiegen'); assert.ok(N.foes.includes(e), kind + ' fehlt'); assert.equal(e.hp, hp); assert.equal(e.pot, pot); } });

const pet = (seed, over = {}) => night({ seed, adopt:true, nights:9, ...over });

test('Adoption: nur wenn home/ es will, dann ohne Überraschung; ein normaler Fret schläft ein, frühestens nach 6 s', () => {
  assert.equal(night({ nights:8 }).pet, null); const a = pet(1, { nights:8 }); assert.equal(a.treat, null);
  for (let seed = 1; seed <= 6; seed++) { const N = pet(seed), seen = play(N), got = seen.filter(e => e.k === 'adopt');
    assert.deepEqual(got.map(e => e.stage), ['sleep', 'take'], 'Startwert ' + seed); assert.ok(got[0].t >= 6); assert.equal(N.adopted, got[0].kind); assert.equal(N.pet.state, 'carry'); assert.ok(!N.foes.includes(N.pet.s)); } });

test('Adoption: wer schon bei Nod wohnt, kommt nicht noch einmal; liegen lassen kostet nichts', () => {
  const all = night(); const kinds = new Set(); play(all, () => false).forEach(e => e.kind && e.k === 'pop' && kinds.add(e.kind));
  const N = pet(1, { home:[...kinds] }); play(N); assert.equal(N.adopted, null); assert.equal(N.pet.state, 'wait');
  const M = pet(2); play(M, M => M.pet.state === 'sleep'); const s = M.pet.s, left = M.left; M.nod.x = s.x < 640 ? 1090 : 190;
  for (let i = 0; i < 60; i++) { step(M, { x:0, y:0 }); M.ev.length = 0; } assert.equal(M.adopted, null); assert.ok(left - M.left < 1.1); });

test('Adoption: der Schläfer zählt als besiegt und kann nicht mehr getroffen werden', () => {
  const N = pet(3); let kills = 0; play(N, N => { if (N.pet.state !== 'sleep') kills = N.killsAll; return N.pet.state === 'sleep'; }); assert.ok(N.killsAll > kills); assert.ok(!N.foes.includes(N.pet.s)); });

test('Adoption: er fährt mit durch die Falltür', () => {
  const N = pet(4); play(N, N => N.pet.state === 'carry'); assert.equal(N.pet.state, 'carry'); const floor = N.floor, kind = N.adopted;
  N.open = true; for (let i = 0; i < 600 && N.floor === floor; i++) { N.nod.x = 640; N.nod.y = 455; step(N, { x:0, y:0 }); N.ev.length = 0; }
  assert.ok(N.floor > floor); assert.equal(N.pet.state, 'carry'); assert.equal(N.adopted, kind); });
