// Funde aus dem Prüfbericht (tasks/check.md): F2 Truhe, F9 früher Anfang, F11 Ausholen
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, BOX } from '../fight/night.js'; import { derive } from '../core/stats.js'; import { hitChest, kill } from '../fight/hit.js';

const still = { x:0, y:0 };
const run = (N, secs, I = still) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { step(N, I); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const quiet = (o = {}) => { const N = createNight({ stats:derive({}), seed:5, ...o }); N.foes = []; N.spawnT = -1e9; N.ev.length = 0; return N; };

test('F2: die Truhe hält die Uhr höchstens 12 s an, ohne Nachschub, nie unter 0', () => {
  const N = createNight({ stats:derive({}), seed:5, floor:5 }); N.nod.cd = 1e9; N.foes = []; N.ev.length = 0; N.quota = 1; kill(N, add(N, 'bunny', 100, 690)); assert.equal(N.chest.on, true); N.foes = []; N.loot = []; N.ev.length = 0; N.nod.inv = 1e9;
  const left = N.left; const a = run(N, BOX.rest - .5); assert.equal(N.left, left, 'Uhr ruht'); assert.equal(a.filter(e => e.k === 'spawn').length, 0, 'kein Nachschub'); assert.equal(N.foes.length, 0);
  run(N, 2); assert.ok(N.left < left - 1, 'danach läuft sie'); const b = run(N, left + 1); assert.equal(N.phase, 'over'); assert.ok(b.some(e => e.k === 'alarm')); assert.equal(N.left, 0);
  const O = createNight({ stats:derive({}), seed:5, floor:5 }); O.chest.on = true; O.left = .5; const e = add(O, 'bunny', O.nod.x, O.nod.y); Object.assign(e, { born:1, st:'rush', tx:0, ty:0 }); run(O, 1 / 60); assert.equal(O.left, 0); assert.equal(O.phase, 'over', 'ein Treffer ins Leere beendet die Nacht sofort'); });

test('F9: Starke ab Ebene 2, kleine Truhe auf Ebene 3 mit 8 Treffern und 1 Perle', () => {
  assert.equal(createNight({ stats:derive({}), seed:1, floor:1 }).strongAt, -1); assert.ok(createNight({ stats:derive({}), seed:1, floor:2 }).strongAt >= 0);
  const N = quiet({ floor:3 }); assert.equal(N.chest.max, 8); assert.equal(N.chest.small, true); N.chest.on = true; for (let i = 0; i < 8; i++) hitChest(N);
  assert.equal(N.chest, null); assert.equal(N.open, true); assert.equal(N.loot.filter(l => l.m === 'bead').length, 1); assert.deepEqual(N.chests, [3]);
  assert.equal(quiet({ floor:3, best:3 }).chest, null); assert.equal(quiet({ floor:3, chests:[3] }).chest, null);
  const B = quiet({ floor:5 }); assert.equal(B.chest.max, 14); B.chest.on = true; for (let i = 0; i < 14; i++) hitChest(B); assert.equal(B.loot.filter(l => l.m === 'bead').length, 3); });

test('F11: auf den Ebenen 1 bis 4 dauert das Ausholen länger', () => {
  const tell = floor => { const N = quiet({ floor }); N.chest = null; N.nod.cd = 1e9; const e = add(N, 'bunny', N.nod.x + 100, N.nod.y); Object.assign(e, { born:1, st:'tell', c:0 }); let i = 0; while (e.st === 'tell' && i < 300) { step(N, still); i++; } return i / 60; };
  const t = [1, 2, 4, 5, 9].map(tell); assert.ok(t[0] > t[1] && t[1] > t[2] && t[2] > t[3], t.join()); assert.ok(t[0] / t[3] > 1.4 && t[0] / t[3] < 1.55); assert.equal(t[3], t[4]); });
