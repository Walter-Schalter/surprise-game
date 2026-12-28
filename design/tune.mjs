// Eicht Leben und Grundpreise, damit das Modell „normal“ die Zielzeiten trifft. node design/tune.mjs (rund eine Minute)
import fs from 'node:fs'; import { PRICE, HP, nice, M } from './data.mjs'; import { play } from './sim.mjs';
const GOAL = { 5:.17, 10:.36, 15:.8, 20:1.45, 25:2.3, 35:4, 45:6, 55:8.2, 65:10.6, 75:13.2, 85:16, 95:19, 105:22.5, 115:26, 125:30 }; // Stunden bis zu dieser Ebene
const LIM = [+(process.argv[2] || 1.6)];
const want = f => 1.2 + f / 125 * 4, A = Object.keys(GOAL).map(Number); for (const T of [PRICE, HP]) for (const k in T) delete T[k]; PRICE[0] = 15; HP[1] = 7; let p = 0;
for (const f of A) { const d = f - (p || 1); PRICE[f] = PRICE[p] * (p ? 1.5 : 1.7) ** (f - p); let slope;
  for (let k = 0; k < 4; k++) { let lo = 1.12, hi = LIM[0], r; for (let i = 0; i < 9; i++) { slope = Math.sqrt(lo * hi); HP[f] = HP[p || 1] * slope ** d; r = play({ hours:GOAL[f] * 1.02, until:f }); r.st.best >= f && r.t / 3600 < GOAL[f] ? lo = slope : hi = slope; } HP[f] = HP[p || 1] * lo ** d; r = play({ hours:GOAL[f] * 1.1, until:f }); slope = lo; const I = r.income[f]; if (I) PRICE[f] = Math.max(PRICE[p] * 1.5, Math.sqrt(PRICE[f] * want(f) * I)); }
  console.log(f, 'Leben ×' + slope.toFixed(2), 'Preis ×' + ((PRICE[f] / PRICE[p]) ** (1 / (f - p))).toFixed(2)); p = f; }
for (const f in PRICE) PRICE[f] = nice(PRICE[f]); for (const f in HP) HP[f] = nice(HP[f]); const F = process.argv[3] || new URL('../game/core/data.js', import.meta.url), J = x => JSON.stringify(x);
fs.writeFileSync(F, fs.readFileSync(F, 'utf8').replace(/export const PRICE = .*;/, `export const PRICE = ${J(PRICE)};`).replace(/export const HP = .*;/, `export const HP = ${J(HP)};`));
