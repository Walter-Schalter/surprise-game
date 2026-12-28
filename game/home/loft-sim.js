// Der Dachboden als Regelwerk, ohne Bild. Nod wirft Stoff ein, holt die Kissen und trägt sie zum Stand. Die Maschine näht allein, die Kunden kaufen allein, auch während er an der Decke steht.
// Zustand s eines Stücks: 0 Stoff, 3 in der Maschine, 1 auf der Bank, 2 auf Nods Kopf, 4 auf dem Tresen. Alles steht in st.loft und überlebt ein Neuladen.
import { sell } from './workshop.js';
import { RECIPES } from '../core/data.js';
export const WORLD = { w:2200, h:720, floor:600, x0:150, x1:2070 };
// Mitten der Stationen. art/loft.js zeichnet sie an genau diesen Stellen
export const SPOTS = { stall:300, junk:640, bench:930, sewer:1190, quilt:1560, bed:1960 };
export const LOFT = { v:460, acc:3400, reach:{ stall:150, bench:95, sewer:115, quilt:150, bed:140 }, first:.2, last:.04, speedup:.9, most:48, lean:.16, sew:[1.4, 11], buy:[1.5, 11] };

// Die Beute der Nacht wird zu Ware: gerechnet wird wie bisher in sell(), die Winks gibt es aber erst am Stand
export function stock(st, S, rnd) {
  const r = sell(st, S, rnd); st.coins -= r.sum; const L = r.made.filter(m => m.n > 0), all = L.reduce((a, m) => a + m.n, 0), old = st.loft?.pieces || [], out = [];
  for (const m of L) { const k = Math.max(1, Math.min(m.n, all <= LOFT.most ? m.n : Math.round(LOFT.most * m.n / all))); let n = m.n, sum = m.sum; for (let i = k; i > 0; i--) { const a = Math.round(n / i), b = i === 1 ? sum : Math.round(sum * a / n); out.push({ name:m.name, n:a, sum:b, s:0 }); n -= a; sum -= b; } }
  // Was nicht an einem Kissen hängt (Geschenke, Großauftrag), kommt mit dem letzten Stück. Ohne Kissen gibt es das sofort
  const rest = r.sum - out.reduce((a, p) => a + p.sum, 0); if (rest) { if (out.length) out.at(-1).sum += rest; else st.coins += rest; }
  st.loft = { pieces:[...old, ...out].sort((a, b) => rank(a.name) - rank(b.name)) }; return r; }
const rank = name => RECIPES.findIndex(r => r[1] === name);

export function createLoft(st, { x = SPOTS.bed - 120, helper = 0 } = {}) {
  const P = st.loft?.pieces || []; for (const p of P) if (p.s === 2) p.s = 1;
  return { st, x, vx:0, f:-1, held:0, wait:0, gap:LOFT.first, spot:null, bend:0, bendV:0, walk:0, goal:null, sewT:0, buyT:.6, sewN:1, buyN:1, helper, ev:[] }; }
export const pieces = L => L.st.loft?.pieces || [];
export const count = (L, s) => pieces(L).reduce((a, p) => a + (p.s === s), 0);
export const near = L => { let best = null, bd = 1e9; for (const k in LOFT.reach) { const d = Math.abs(L.x - SPOTS[k]); if (d < LOFT.reach[k] && d < bd) { bd = d; best = k; } } return best; };
// Was der Knopf an dieser Stelle gerade tut. null = nichts zu tun
export function action(L, k = near(L)) { return k === 'sewer' ? count(L, 0) ? 'sew' : null : k === 'bench' ? count(L, 1) ? 'take' : null : k === 'stall' ? count(L, 2) ? 'put' : null : k === 'quilt' ? 'quilt' : k === 'bed' ? 'bed' : null; }
// Wohin als Nächstes: einwerfen, Kissen holen, zum Stand, dann einkaufen oder schlafen
export function next(L, rich) { const c = count(L, 2), m = count(L, 3); return count(L, 0) ? 'sewer' : c && (!m && !count(L, 1) || c >= 12) ? 'stall' : count(L, 1) || m ? 'bench' : rich || count(L, 4) ? 'quilt' : 'bed'; }

const mv = (L, from, to, k) => { const p = pieces(L).find(p => p.s === from); if (!p) return; p.s = to; L.ev.push({ k, p }); };
function act(L, a) { if (a === 'sew') { mv(L, 0, 3, 'load'); L.sewN = Math.max(count(L, 3), L.sewN); } if (a === 'take') mv(L, 1, 2, 'take'); if (a === 'put') { mv(L, 2, 4, 'put'); L.buyN = Math.max(count(L, 4), L.buyN); } }
const buy = L => { const P = pieces(L), i = P.findIndex(p => p.s === 4), p = P[i]; P.splice(i, 1); L.st.coins += p.sum; L.ev.push({ k:'sell', p, last:!P.length }); };
// Je mehr ansteht, desto flotter: ein voller Stapel dauert nie länger als rund 11 Sekunden
const pace = ([slow, all], n) => Math.min(slow, all / Math.max(1, n));
export function auto(L, dt) {
  if (count(L, 3)) { if ((L.sewT += dt * (1 + L.helper)) >= pace(LOFT.sew, L.sewN)) { L.sewT = 0; mv(L, 3, 1, 'made'); } } else { L.sewT = 0; L.sewN = 1; }
  if (count(L, 4)) { if ((L.buyT += dt) >= pace(LOFT.buy, L.buyN)) { L.buyT = 0; buy(L); } } else { L.buyT = LOFT.buy[0] - .5; L.buyN = 1; } }
// Schlafen gehen: Maschine und Kunden machen fertig. Liefert, was dabei noch verdient wurde
export function settle(st) { let sum = 0; const P = st.loft?.pieces || []; for (const p of P) { if (p.s === 4) sum += p.sum; if (p.s === 3 || p.s === 2) p.s = 1; } if (P.length) st.loft.pieces = P.filter(p => p.s !== 4); st.coins += sum; return sum; }

// I: x -1..1 laufen, hold Knopf gedrückt, tap Knopf gerade gedrückt
export function step(L, I, dt) {
  let ix = Math.abs(I.x) > .15 ? Math.max(-1, Math.min(1, I.x)) : 0; if (ix) L.goal = null; else if (L.goal !== null) { const d = L.goal - L.x; if (Math.abs(d) < 10) L.goal = null; else ix = Math.max(-1, Math.min(1, d / 60)); }
  const want = ix * LOFT.v, dv = want - L.vx, was = L.vx; L.vx += Math.sign(dv) * Math.min(Math.abs(dv), LOFT.acc * dt); L.x += L.vx * dt; if (L.x < WORLD.x0 || L.x > WORLD.x1) { L.x = Math.max(WORLD.x0, Math.min(WORLD.x1, L.x)); L.vx = 0; } if (Math.abs(L.vx) > 20) L.f = Math.sign(L.vx); L.walk = Math.abs(L.vx) > 20 ? L.walk + Math.abs(L.vx) * dt : 0;
  // Der Turm hängt beim Loslaufen zurück und schwingt nach
  L.bendV += (-L.bend * 60 - L.bendV * 5.5 - (L.vx - was) / dt * .012 * LOFT.lean * 10 - L.vx * .02) * dt; L.bend += L.bendV * dt; L.bend = Math.max(-1.4, Math.min(1.4, L.bend));
  L.spot = near(L); const a = action(L);
  if ((a === 'quilt' || a === 'bed') && I.tap) L.ev.push({ k:a });
  if (I.hold && (a === 'sew' || a === 'take' || a === 'put')) { L.busy = a; L.held += dt; if ((L.wait -= dt) <= 0) { act(L, a); L.wait = L.gap; L.gap = Math.max(LOFT.last, L.gap * LOFT.speedup); } } else { L.busy = null; L.held = 0; L.wait = 0; L.gap = LOFT.first; }
  auto(L, dt); }
