// Jedes Rezept aller Welten lässt sich nähen: Die Stoffe gibt es, und sie sind auf der Ebene schon zu finden
import test from 'node:test'; import assert from 'node:assert/strict'; import * as D from '../core/data.js';
test('alle Rezepte nennen bekannte Stoffe, die es bis dahin schon gibt', () => { const at = new Map(D.ALL_MATERIALS.map(m => [m[0], m[2]]));
  let last = 0; for (const [floor, name, need] of D.RECIPES) { assert.ok(floor > last, name); last = floor; for (const m in need) { assert.ok(at.has(m), `${name}: ${m}`); assert.ok(at.get(m) <= floor, `${name}: ${m} erst ab ${at.get(m)}`); } } });
