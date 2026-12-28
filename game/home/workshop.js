// Werkstatt-Regeln ohne Bild: nähen, verkaufen, Flicken kaufen und auftrennen.
import { QUILT, RECIPES, MATERIALS, recipePrice, cost, beadCost, open } from '../core/data.js'; import { BUILT, PATCH } from '../core/stats.js';
export const recipes = best => RECIPES.filter(r => r[0] <= best + 1).map(r => ({ floor:r[0], name:r[1], need:r[2], price:recipePrice(r), n:Object.values(r[2]).reduce((a, b) => a + b, 0) }));
// Wertvollstes Rezept je Material zuerst, dann mit dem Rest das nächste. Rest bleibt liegen.
export function sew(mats, best) { const left = { ...mats }, made = []; for (const r of recipes(best).sort((a, b) => b.price / b.n - a.price / a.n)) { let n = Infinity; for (const [m, k] of Object.entries(r.need)) n = Math.min(n, Math.floor((left[m] || 0) / k)); if (n > 0 && n < Infinity) { for (const [m, k] of Object.entries(r.need)) left[m] -= n * k; made.push({ name:r.name, need:r.need, price:r.price, n }); } } return { made, left }; }
// Kissen zum Selbsttragen: aus dem gewählten Material, kostet so viel, wie es einbringen würde
export const wearCost = (mat, best) => { const r = recipes(best).filter(r => r.need[mat]); return r.length ? Math.min(...r.map(x => x.price)) : 0; };
export const wearable = best => MATERIALS.filter(m => m[2] <= best + 1).map(m => m[0]);
export function sell(st, S) { const { made, left } = sew(st.mats, st.best); let sum = 0, n = 0; for (const m of made) { m.sum = Math.max(1, Math.round(m.n * m.price * S.value)); sum += m.sum; n += m.n; } st.mats = left; st.coins += sum; st.stats.pillows += n; st.stats.earned += sum; return { made, sum, n }; }
export const level = (st, id) => st.q[id] || 0;
export const visible = (st, n) => BUILT.has(n.id) && n.req.every(r => level(st, r) || !BUILT.has(r)) && (open(n, st.best) || n.floor <= st.best + 3);
export function status(st, id) { const n = PATCH[id], l = level(st, id), full = l >= n.max, ready = open(n, st.best) && n.req.every(r => level(st, r) || !BUILT.has(r)), c = full ? 0 : cost(n, l), b = full ? 0 : beadCost(n, l); return { n, l, full, ready, c, b, can:!full && ready && st.coins >= c && st.beads >= b }; }
export function buy(st, id) { const s = status(st, id); if (!s.can) return false; st.coins -= s.c; st.beads -= s.b; const p = st.paid[id] ??= [0, 0]; p[0] += s.c; p[1] += s.b; st.q[id] = s.l + 1; return true; }
// Auftrennen gibt genau das Bezahlte zurück. Geht nur, wenn kein anderer gekaufter Flicken daran hängt.
export const holds = (st, id) => QUILT.filter(n => level(st, n.id) && n.req.includes(id)).map(n => n.name);
export function undo(st, id) { if (!level(st, id) || holds(st, id).length) return false; const p = st.paid[id] || [0, 0]; st.coins += p[0]; st.beads += p[1]; delete st.q[id]; delete st.paid[id]; return true; }
const U = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 'Ud', 'Dd']; // kurze Zahlen
export const short = x => { x = Math.floor(x); if (x < 1000) return String(x); const i = Math.min(U.length - 1, Math.floor(Math.log10(x) / 3 + 1e-9)), v = x / 1000 ** i; return (v >= 100 ? Math.floor(v) : v >= 10 ? Math.floor(v * 10) / 10 : Math.floor(v * 100) / 100).toString().replace('.', ',') + U[i]; };
