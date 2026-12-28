// Der Dachboden als Regelwerk, ohne Bild: Nod läuft, näht, trägt und verkauft. Was er noch nicht verkauft hat, steht in st.loft und überlebt ein Neuladen.
import { sell } from './workshop.js';
import { RECIPES } from '../core/data.js';
export const WORLD = { w:2200, h:720, floor:600, x0:150, x1:2070 };
// Mitten der Stationen. art/loft.js zeichnet sie an genau diesen Stellen
export const SPOTS = { stall:300, junk:640, bench:930, sewer:1190, quilt:1560, bed:1960 };
export const LOFT = { v:460, acc:3400, reach:{ stall:150, bench:95, sewer:115, quilt:150, bed:140 }, first:.24, last:.045, speedup:.93, most:48, self:.5, lean:.16 };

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
  return { st, x, vx:0, f:-1, held:0, wait:0, gap:LOFT.first, spot:null, bend:0, bendV:0, walk:0, goal:null, self:LOFT.self, helper, ev:[] }; }
export const pieces = L => L.st.loft?.pieces || [];
export const count = (L, s) => pieces(L).reduce((a, p) => a + (p.s === s), 0);
export const near = L => { let best = null, bd = 1e9; for (const k in LOFT.reach) { const d = Math.abs(L.x - SPOTS[k]); if (d < LOFT.reach[k] && d < bd) { bd = d; best = k; } } return best; };
// Was der Knopf an dieser Stelle gerade tut. null = nichts zu tun
export function action(L, k = near(L)) { return k === 'sewer' ? count(L, 0) ? 'sew' : null : k === 'bench' ? count(L, 1) ? 'take' : null : k === 'stall' ? count(L, 2) ? 'sell' : null : k === 'quilt' ? 'quilt' : k === 'bed' ? 'bed' : null; }
// Wohin als Nächstes: erst nähen, dann holen, dann verkaufen
export function next(L, rich) { return count(L, 2) && !count(L, 0) && !count(L, 1) ? 'stall' : count(L, 0) ? 'sewer' : count(L, 1) ? 'bench' : count(L, 2) ? 'stall' : rich ? 'quilt' : 'bed'; }

function act(L, a) {
  const P = pieces(L);
  if (a === 'sew') { const p = P.find(p => p.s === 0); p.s = 1; L.ev.push({ k:'sew', p }); }
  if (a === 'take') { const p = P.find(p => p.s === 1); p.s = 2; L.ev.push({ k:'take', p }); }
  if (a === 'sell') { const i = P.findLastIndex(p => p.s === 2), p = P[i]; P.splice(i, 1); L.st.coins += p.sum; L.ev.push({ k:'sell', p, last:!P.length }); } }

// I: x -1..1 laufen, hold Knopf gedrückt, tap Knopf gerade gedrückt
export function step(L, I, dt) {
  let ix = Math.abs(I.x) > .15 ? Math.max(-1, Math.min(1, I.x)) : 0; if (ix) L.goal = null; else if (L.goal !== null) { const d = L.goal - L.x; if (Math.abs(d) < 10) L.goal = null; else ix = Math.max(-1, Math.min(1, d / 60)); }
  const want = ix * LOFT.v, dv = want - L.vx, was = L.vx; L.vx += Math.sign(dv) * Math.min(Math.abs(dv), LOFT.acc * dt); L.x += L.vx * dt; if (L.x < WORLD.x0 || L.x > WORLD.x1) { L.x = Math.max(WORLD.x0, Math.min(WORLD.x1, L.x)); L.vx = 0; } if (Math.abs(L.vx) > 20) L.f = Math.sign(L.vx); L.walk = Math.abs(L.vx) > 20 ? L.walk + Math.abs(L.vx) * dt : 0;
  // Der Turm hängt beim Loslaufen zurück und schwingt nach
  L.bendV += (-L.bend * 60 - L.bendV * 5.5 - (L.vx - was) / dt * .012 * LOFT.lean * 10 - L.vx * .02) * dt; L.bend += L.bendV * dt; L.bend = Math.max(-1.4, Math.min(1.4, L.bend));
  L.spot = near(L); const a = action(L);
  if ((a === 'quilt' || a === 'bed') && I.tap) L.ev.push({ k:a });
  if (I.hold && (a === 'sew' || a === 'take' || a === 'sell')) { L.busy = a; L.held += dt; if ((L.wait -= dt) <= 0) { act(L, a); L.wait = L.gap; L.gap = Math.max(LOFT.last, L.gap * LOFT.speedup); } } else { L.busy = null; L.held = 0; L.wait = 0; L.gap = LOFT.first; }
  // Ein Helfer näht von selbst weiter
  if (L.helper && L.busy !== 'sew' && count(L, 0) && (L.self -= dt * L.helper) <= 0) { L.self = LOFT.self; act(L, 'sew'); } }
