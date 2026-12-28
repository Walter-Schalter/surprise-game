// Traumbestellung einpacken: beide Stoffe ins Kissen, der Rest bleibt, soweit Platz ist
import test from 'node:test'; import assert from 'node:assert/strict';
import { carried, packDream } from '../home/deep.js';
const st = (wear, q) => ({ wear, q, visions:{ step:0, open:{ who:0, mats:['Cork', 'Rope'] }, done:[] } });
test('drei Taschen: ein eigener Stoff bleibt', () => { const s = st(['Fluff', 'Sock', 'Wool'], { t4:1, t9:1 }); assert.equal(carried(s), false); assert.equal(packDream(s), true); assert.deepEqual(s.wear, ['Fluff', 'Cork', 'Rope']); assert.equal(carried(s), true); });
test('zwei Taschen: genau das Traumpaar', () => { const s = st(['Cork', 'Wool'], { t4:1 }); packDream(s); assert.deepEqual(s.wear, ['Cork', 'Rope']); assert.equal(carried(s), true); });
test('ohne Bestellung oder zweite Tasche ändert sich nichts', () => { const s = st('Fluff', {}); assert.equal(packDream(s), false); assert.equal(s.wear, 'Fluff'); const n = { wear:'Fluff', q:{ t4:1 } }; assert.equal(packDream(n), false); assert.equal(carried(n), false); });
