// Fundstücke, die in der Werkstatt wirken: Chewed Pencil und Unposted Letter
import test from 'node:test'; import assert from 'node:assert/strict'; import { fresh } from '../core/state.js'; import { sell, offer, tidy } from '../home/workshop.js'; import { tuned, letter, TENFOLD } from '../home/trade.js'; import { KEEP_BUILT } from '../fight/keepsakes.js';
const loot = { Fluff:4000, Wool:4000, Sock:4000 }, state = keep => Object.assign(fresh(), { best:12, mats:{ ...loot }, q:{ t6:1 }, keep });

test('Chewed Pencil: der gezeigte Preis ist genau der, der gezahlt wird', () => { assert.ok(KEEP_BUILT.has('Chewed Pencil')); const st = state({ 'Chewed Pencil':1 }), S = tuned(st); sell(st, S, () => .4); const w = { ...st.wishes[0] }, shown = offer(st, S, w); assert.ok(shown > 0); for (const m in loot) st.mats[m] = 1e9; const r = sell(st, S, () => .4), m = r.made.find(m => m.who === w.who); assert.equal(m.name, w.name); assert.equal(m.sum, shown); });

test('Unposted Letter: jeder zehnte Kunde zahlt das Vierfache, gezählt über die Nächte', () => { assert.ok(KEEP_BUILT.has('Unposted Letter')); const a = state({}), b = state({ 'Unposted Letter':1 }); let count = 0, lucky = 0;
  for (let i = 0; i < 40; i++) { for (const st of [a, b]) st.mats = { ...loot }; const x = sell(a, tuned(a), () => .4), y = sell(b, tuned(b), () => .4); assert.equal(x.base, y.base); assert.deepEqual(a.mats, b.mats); let extra = 0; y.made.forEach((m, j) => { count++; const want = count % TENFOLD.every === 0; assert.equal(!!m.tenfold, want); assert.equal(m.sum, x.made[j].sum * (want ? TENFOLD.pay : 1)); if (want) { lucky++; extra += x.made[j].sum * (TENFOLD.pay - 1); } }); assert.equal(y.sum, x.sum + extra); }
  assert.ok(lucky >= 4); assert.equal(b.coins, b.stats.earned); });

test('Unposted Letter: ohne das Fundstück zählt nichts, der besondere Kunde bleibt auf der Rechnung sichtbar', () => { const st = state({}), made = [...Array(12)].map((_, i) => ({ name:'x' + i, need:{}, price:1, n:1, sum:100 - i })); assert.deepEqual(letter(st, made), { lucky:[], extra:0 }); assert.equal(st.queue, undefined); made[11].tenfold = true; assert.ok(tidy(made).includes(made[11])); });
