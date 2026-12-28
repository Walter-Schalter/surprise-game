// Fairness und Abwechslung je Ebene. node --test game/test/fight-fair.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add } from '../fight/night.js'; import { derive } from '../core/stats.js'; import { hpAt } from '../core/data.js'; import { think } from './bot.mjs';
import { pick, SPECIAL, SPECIALS } from '../fight/special.js'; import { hurt } from '../fight/hit.js'; import { rng } from '../core/rng.js';

// Jeder Treffer wird mit der Warnung davor verglichen
function play(b0, floors, nights) { const out = { hits:0, rushes:0, none:0, off:0, minWarn:Infinity };
  for (let seed = 1; seed <= nights; seed++) { const floor = floors[seed % floors.length], N = createNight({ stats:derive({}), seed, floor, best:floor - 1 }), b = { ...b0 }, tells = new Map(); N.S.dmg *= hpAt(floor) / hpAt(1);
    while (N.phase !== 'over' && N.t < 90) { step(N, think(N, b));
      for (const e of N.ev) { if (e.k === 'tell') { const f = N.foes.find(o => o.id === e.id); tells.set(e.id, { t:N.t, on:f.x >= 0 && f.x <= 1280 && f.y >= 0 && f.y <= 720 }); } if (e.k === 'rush') out.rushes++;
          if (e.k === 'ouch') { out.hits++; const w = tells.get(e.id); if (!w) out.none++; else { out.minWarn = Math.min(out.minWarn, N.t - w.t); if (!w.on) out.off++; } } }
      N.ev.length = 0; } }
  return out; }

test('kein Treffer ohne sichtbare Warnung, und Ausweichen mit 0,35 s Reaktionszeit lohnt sich', () => {
  const floors = [2, 8, 13, 23, 33, 43], quick = play({ react:.05, eyes:.35, push:true }, floors, 18), stubborn = play({ react:.35, push:true, careless:true }, floors, 18);
  for (const r of [quick, stubborn]) { assert.ok(r.hits > 20); assert.equal(r.none, 0, 'Treffer ohne Warnung'); assert.equal(r.off, 0, 'Warnung außerhalb des Bildes'); assert.ok(r.minWarn >= .6, 'kürzeste Warnung ' + r.minWarn); }
  assert.ok(quick.hits / quick.rushes < .6 * stubborn.hits / stubborn.rushes, `${quick.hits}/${quick.rushes} gegen ${stubborn.hits}/${stubborn.rushes}`); });

test('Besonderheiten: ab Ebene 4, nie zweimal hintereinander, nie auf Truhen-Ebenen, etwa jede dritte', () => {
  const R = rng(9); let last = null, n = 0, all = 0; const names = new Set();
  for (let i = 0; i < 6000; i++) { const f = i % 50 + 1, plain = f !== 3 && f % 5 !== 0, s = pick(f, last, plain, R); if (s) { n++; names.add(s); assert.ok(f >= SPECIAL.from && plain && !last, `Ebene ${f}`); } if (f >= 4) all++; last = s; }
  assert.ok(n / all > .25 && n / all < .4, '' + n / all); assert.deepEqual([...names].sort(), [...SPECIALS].sort()); });

const still = { x:0, y:0 };
const find = name => { for (let seed = 1; seed < 500; seed++) { const N = createNight({ stats:derive({}), seed, floor:7, best:6 }); if (N.special === name) return N; } assert.fail('nie gefunden: ' + name); };
const run = (N, secs) => { const ev = []; for (let i = 0; i < Math.round(secs * 60); i++) { N.left = 30; N.nod.inv = 1; step(N, still); ev.push(...N.ev); N.ev.length = 0; } return ev; };
const said = N => N.ev.filter(e => e.k === 'special').map(e => e.name);

test('Huddle: dichte Knäuel', () => { const N = find('Huddle'); assert.deepEqual(said(N), ['Huddle']); const packs = {}; for (const e of N.foes) if (e.pack) packs[e.pack] = (packs[e.pack] || 0) + 1; assert.ok(Object.values(packs).every(c => c === SPECIAL.huddle.size - 1), JSON.stringify(packs)); assert.ok(Object.keys(packs).length >= 1); });
test('Parade: der Zug kommt aus der Wand, bleibt im Zimmer und verschwindet drüben', () => { const N = find('Parade'); assert.deepEqual(said(N), ['Parade']); N.nod.cd = 1e9; const ev = run(N, 1 + SPECIAL.parade.at + SPECIAL.parade.step * 6); assert.equal(ev.filter(e => e.k === 'parade').length, 1); assert.ok(N.foes.filter(e => e.par).length >= 5);
  for (let i = 0; i < 60; i++) { run(N, .5); for (const e of N.foes) assert.ok(e.x >= 40 && e.x <= 1240, '' + e.x); } assert.equal(N.foes.filter(e => e.par).length, 0); assert.equal(N.file, null); });
test('Golden Lint: ein goldener Fret mit zehnfacher Beute', () => { const N = find('Golden Lint'); const g = N.foes.filter(e => e.gold); assert.equal(g.length, 1); assert.equal(g[0].worth, SPECIAL.gold.loot); assert.equal(g[0].strong, false); });
test('Quiet Night: höchstens einer greift an, alle lassen mehr fallen', () => { const N = find('Quiet Night'); assert.equal(N.maxBusy, 1); N.nod.cd = 1e9; let most = 0; for (let i = 0; i < 40; i++) { run(N, .25); most = Math.max(most, N.foes.filter(e => e.st === 'tell' || e.st === 'rush').length); } assert.equal(most, 1);
  const sum = special => { const M = find('Quiet Night'); M.special = special; let s = 0; for (let i = 0; i < 100; i++) { M.foes = []; M.loot = []; const e = add(M, 'bunny', 300, 500); e.born = 1; e.strong = true; hurt(M, e, 1e12); s += M.loot.filter(l => l.m === 'Fluff').reduce((a, l) => a + l.n, 0); } return s; };
  assert.ok(Math.abs(sum('Quiet Night') / sum(null) - SPECIAL.quiet.loot) < .05); });
