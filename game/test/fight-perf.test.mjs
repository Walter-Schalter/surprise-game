// Regel-Schritt im vollsten Zimmer: 90 Frets, Snowball und Federn zugleich, im Mittel unter 1 ms
import test from 'node:test'; import assert from 'node:assert/strict';
import { createNight, step, add, ARENA } from '../fight/night.js'; import { derive, BUILT } from '../core/stats.js'; import { QUILT, M, hpAt } from '../core/data.js';

export function crowded(steps = 3600, floor = 70, wear = ['Fluff', 'Wool', 'Button']) {
  const q = {}; for (const n of QUILT) if (BUILT.has(n.id) && n.br !== 'T') q[n.id] = Math.min(n.max, 3);
  const N = createNight({ stats:derive(q), seed:11, floor, best:floor - 1, wear }); N.S.crit = 1; N.S.dmg = hpAt(floor) / (M.dmg * N.S.whump * 2.5); N.ballN = 400; N.paraded = true; // etwa drei Treffer je Fret
  const times = []; let foes = 0, feathers = 0, ball = 0, pops = 0;
  for (let i = 0; i < steps; i++) {
    N.left = 30; N.quota = 1e9; N.spawnT = -1e9; while (N.foes.length < 90) { const e = add(N, N.mix[i + N.foes.length & 1 ? N.mix.length - 1 : N.foes.length % N.mix.length][0], ARENA.x0 + 40 + N.rnd() * 1100, ARENA.y0 + 20 + N.rnd() * 420); if (i % 2) e.born = 1; }
    const a = i / 50, I = { x:Math.cos(a), y:Math.sin(a), charge:i % 130 < 60, dash:i % 90 === 0, throw:i % 170 === 0 };
    const t = performance.now(); step(N, I); times.push(performance.now() - t);
    foes = Math.max(foes, N.foes.length); feathers = Math.max(feathers, N.shots.length); ball = Math.max(ball, N.ball?.r || 0); for (const e of N.ev) if (e.k === 'pop') pops++; N.ev.length = 0; }
  times.sort((a, b) => a - b);
  return { mean:times.reduce((a, b) => a + b, 0) / steps, p99:times[steps * .99 | 0], max:times.at(-1), foes, feathers, ball, pops }; }

test('90 Frets, Snowball und Federn zugleich: Regel-Schritt unter 1 ms', () => {
  const r = crowded(); assert.ok(r.foes >= 90 && r.feathers >= 8 && r.ball >= 50 && r.pops > 300, JSON.stringify(r)); assert.ok(r.mean < 1, `im Mittel ${r.mean.toFixed(3)} ms`); });

test('Welt 2: 90 neue Frets mit Pfützen, Popcorn, Cork und Beeswax unter 1 ms', () => {
  const r = crowded(3600, 40, ['Popcorn', 'Cork', 'Beeswax']); assert.ok(r.foes >= 90 && r.pops > 300, JSON.stringify(r)); assert.ok(r.mean < 1, `im Mittel ${r.mean.toFixed(3)} ms`); });
