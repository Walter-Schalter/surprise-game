// Der Dachboden als Regelwerk, ohne Bild. Nod wirft Stoff ein, holt die Kissen und trägt sie zum Stand. Die Maschine näht allein, die Kunden kaufen allein, auch während er an der Decke steht.
// Zustand s eines Stücks: 0 Stoff, 3 in der Maschine, 1 auf der Bank, 2 auf Nods Kopf, 4 auf dem Tresen, 5 auf eigenen Beinen unterwegs (Fehlnaht), 6 beim Helfer. who = für diesen Stammkunden. Alles steht in st.loft und überlebt ein Neuladen.
import { sell, showpiece, knotHit, KNOT, guests } from './workshop.js'; import { give } from './trade.js';
import { RECIPES } from '../core/data.js'; import { derive } from '../core/stats.js'; import { boost, has } from './grow.js'; import { report, yields } from './quests.js'; import { fulfil, ATTIC } from './attic.js'; import { ODD, oddToday } from './rare.js';
export const WORLD = { w:2200, h:720, floor:600, x0:235, x1:2070 };
// Mitten der Stationen. art/loft.js zeichnet sie an genau diesen Stellen
export const SPOTS = { stall:300, junk:640, bench:930, sewer:1190, quilt:1560, bed:1960 };
export const LOFT = { v:460, acc:3400, reach:{ stall:150, bench:95, sewer:115, quilt:150, bed:140 }, first:.2, last:.04, speedup:.9, most:48, lean:.16, sew:[.9, 8], buy:[1.5, 11] };

// Die Beute der Nacht wird zu Ware: gerechnet wird wie bisher in sell(), die Winks gibt es aber erst am Stand
export function stock(st, S, rnd = Math.random) {
  const r = sell(st, { ...S, choose:true }, rnd); yields(st, r.made, r.sum); st.coins -= r.sum; const L = r.made.filter(m => m.n > 0), all = L.reduce((a, m) => a + m.n, 0), old = st.loft?.pieces || [], out = [];
  for (const m of L) { const k = Math.max(1, Math.min(m.n, all <= LOFT.most ? m.n : Math.round(LOFT.most * m.n / all))); let n = m.n, sum = m.sum; for (let i = k; i > 0; i--) { const a = Math.round(n / i), b = i === 1 ? sum : Math.round(sum * a / n); const p = { name:m.name, n:a, sum:b, s:0 }; if (m.who !== undefined) { p.who = m.who; if (i === 1 && m.full) { p.full = true; if (m.bead) p.bead = m.bead; } } out.push(p); n -= a; sum -= b; } }
  // Was nicht an einem Kissen hängt (Geschenke, Großauftrag), kommt mit dem letzten Stück. Ohne Kissen gibt es das sofort
  const E = r.attic, rest = r.sum - E.sum - out.reduce((a, p) => a + p.sum, 0); if (rest) { if (out.length) out.at(-1).sum += rest; else st.coins += rest; }
  const plain = out.filter(p => p.who === undefined), fair = plain.length ? plain : out, G = Math.min(S.golds || 0, fair.length); for (let i = 0; i < G; i++) { const p = fair[Math.floor((i + .5) * fair.length / G)]; p.gold = true; p.sum += E.gold * (i ? 1 : 1 + S.golds - G); }
  // Prachtkissen (Perfect Knot, t3): Sobald die Maschine es ausspuckt, läuft der Ring. Das zweite (Showpiece Rack, t19) wird ein Geschenk
  const best = showpiece(r, S), more = best && S.rack ? showpiece(r, S, best.n) : null; for (const [k, i] of [[best, 0], [more, 1]]) { const p = k && out.find(p => p.name === k.name && !p.knot); if (p) p.knot = i ? { extra:k.extra, who:Math.min(guests(st.best) - 1, Math.floor(rnd() * guests(st.best))) } : { extra:k.extra }; }
  // Trinkgeld wartet im Glas, verlorene Winks liegen auf dem Boden. Ohne Ware gibt es beides sofort
  const jar = (st.loft?.jar || 0) + (out.length ? E.tips : 0), finds = out.length && E.coins ? Array.from({ length:S.change }, (_, i) => ({ x:Math.round(440 + (i + .15 + rnd() * .7) * 1420 / S.change), sum:E.coins })) : []; if (E.pearl && out.length) finds.push({ x:Math.round(500 + rnd() * 1300), bead:1, sum:0 }); if (!out.length) { st.coins += E.sum; st.beads += E.pearl; }
  if (plain.length > 2 && oddToday(st, rnd)) { const p = plain[plain.length >> 1]; p.odd = Math.max(1, Math.round(r.sum * (ODD.share + .1 * (S.crooked || 0)))); }
  st.loft = { pieces:[...old, ...out].sort((a, b) => (b.who !== undefined) - (a.who !== undefined) || rank(a.name) - rank(b.name)) }; if (jar) st.loft.jar = jar; if (finds.length) st.loft.finds = finds; if (out.length) { if (E.bird) st.loft.bird = { n:ATTIC.birds, sum:E.bird }; if (E.royal) st.loft.royal = E.royal; if (E.pig) st.loft.pig = E.pig; } return r; }
const rank = name => RECIPES.findIndex(r => r[1] === name);

// Was gerade unterwegs ist, liegt beim nächsten Mal wieder auf der Bank
export const home = P => { for (const p of P) if (p.s === 2 || p.s === 5 || p.s === 6) p.s = 1; };
const REST = [SPOTS.bench - 60, SPOTS.bench - 170]; // hier warten die Helfer
export function createLoft(st, { x = SPOTS.bed - 120, helper = 0 } = {}) {
  const S = derive(st.q);
  const P = st.loft?.pieces || []; home(P);
  return { st, x, vx:0, f:-1, held:0, wait:0, gap:LOFT.first, spot:null, bend:0, bendV:0, walk:0, goal:null, all:Math.max(1, P.length), knots:P.filter(p => p.knot && p.s !== 0 && p.s !== 3).map(p => ({ p, t:-.8 })), sewT:0, buyT:.6, sewN:1, buyN:1, helper, sew:boost(st, 'sew') * S.pedal, buy:boost(st, 'buy') * S.bell, v:LOFT.v * boost(st, 'walk') * S.soles, grab:S.grab, needle:S.needle, rush:S.rush, load:S.load, odd:null, bears:has(st, 'bear') ? REST.slice(0, S.bears).map((x, i) => ({ i, x, f:-1, walk:0, wait:i * .1, home:true })) : [], ev:[] }; }
export const pieces = L => L.st.loft?.pieces || [];
export const count = (L, s) => pieces(L).reduce((a, p) => a + (p.s === s), 0);
export const near = L => { let best = null, bd = 1e9; for (const k in LOFT.reach) { const d = Math.abs(L.x - SPOTS[k]); if (d < LOFT.reach[k] && d < bd) { bd = d; best = k; } } return best; };
// Was der Knopf an dieser Stelle gerade tut. null = nichts zu tun
export function action(L, k = near(L)) { return k === 'sewer' ? count(L, 0) ? 'sew' : null : k === 'bench' ? count(L, 1) ? 'take' : null : k === 'stall' ? count(L, 2) ? 'put' : L.st.asks?.length ? 'ask' : null : k === 'quilt' ? 'quilt' : k === 'bed' ? 'bed' : null; }
// Wohin als Nächstes: einwerfen, Kissen holen, zum Stand, dann einkaufen oder schlafen
export function next(L, rich) { const c = count(L, 2), m = count(L, 3); return count(L, 0) ? 'sewer' : c && (!m && !count(L, 1) || c >= 12) ? 'stall' : count(L, 1) || m ? 'bench' : L.st.asks?.length && !L.shy ? 'stall' : rich || count(L, 4) ? 'quilt' : 'bed'; }

const mv = (L, from, to, k, by) => { const p = pieces(L).find(p => p.s === from && (from !== 6 || (p.by || 0) === by)); if (!p) return; p.s = to; if (to === 6) p.by = by; else delete p.by; L.ev.push({ k, p }); };
export const carried = (L, i) => pieces(L).filter(p => p.s === 6 && (p.by || 0) === i);
// Armful (t30): mehrere auf einmal
function act(L, a) { for (let i = 0; i < L.grab; i++) grab(L, a); }
function grab(L, a) { if (a === 'sew') { mv(L, 0, 3, 'load'); L.sewN = Math.max(count(L, 3), L.sewN); } if (a === 'take') mv(L, 1, 2, 'take'); if (a === 'put') { mv(L, 2, 4, 'put'); L.buyN = Math.max(count(L, 4), L.buyN); } }
const buy = L => { const P = pieces(L), i = P.findIndex(p => p.s === 4), p = P[i]; P.splice(i, 1); L.st.coins += p.sum; const F = L.st.loft, B = F.bird, bird = B ? B.sum : 0, royal = F.royal || 0; if (B && !--B.n) delete F.bird; if (royal) delete F.royal; if (bird + royal) cash(L.st, bird + royal);
  const beads = p.full ? fulfil(L.st, p.who, p.bead) : 0; report(L.st, 'earn', p.sum); L.ev.push({ k:'sell', p, beads, bird, royal, extra:bird + royal, last:!P.length }); if (!P.length) { const n = tips(L.st); if (n) L.ev.push({ k:'tips', n }); } };
const cash = (st, n) => { st.coins += n; report(st, 'earn', n); return n; };
// Alles verkauft: Das Trinkgeldglas wird ausgekippt
const tips = st => { const n = st.loft?.jar || 0; if (n) { delete st.loft.jar; cash(st, n); } return n; };
// Je mehr ansteht, desto flotter: ein voller Stapel dauert nie länger als rund 11 Sekunden
const pace = ([slow, all], n) => Math.min(slow, all / Math.max(1, n));
function sewn(L) { const p = pieces(L).find(p => p.s === 3); report(L.st, 'sew', p.n, p.name); if (p.odd && !L.odd && !L.away) { p.s = 5; L.odd = { p, x:SPOTS.sewer + 90, f:1, t:0, walk:0, v:0 }; L.ev.push({ k:'odd', p }); } else mv(L, 3, 1, 'made'); if (p.knot) L.knots.push({ p, t:-.8 }); }
// Der Knoten: Wer genau trifft, bekommt den Preis noch einmal, beim Geschenk legt der Kunde später das Dreifache hin. Daneben kostet nichts
export function tie(L, late) { const K = L.knots[0]; if (!K || K.t < 0) return; L.knots.shift(); const k = K.p.knot, won = !late && knotHit(K.t); delete K.p.knot; if (won && k.who !== undefined) give(L.st, { name:K.p.name, extra:k.extra }, k.who); else if (won) { cash(L.st, k.extra); L.st.stats.earned += k.extra; } L.ev.push({ k:'tie', won, late:!!late, n:k.extra, who:k.who, name:K.p.name, u:K.t / KNOT.period % 1 }); }
export function auto(L, dt) {
  if (count(L, 3)) { if ((L.sewT += dt * (L.sew + L.helper)) >= pace(LOFT.sew, L.sewN)) { L.sewT = 0; for (let i = 0; i < L.needle && count(L, 3); i++) sewn(L); } } else { L.sewT = 0; L.sewN = 1; }
  if (count(L, 4)) { if ((L.buyT += dt * L.buy) >= pace(LOFT.buy, L.buyN)) { L.buyT = 0; for (let i = count(L, 4) >= ATTIC.full ? L.rush : 1; i > 0 && count(L, 4); i--) buy(L); } } else { L.buyT = LOFT.buy[0] - .5; L.buyN = 1; } }
// Schlafen gehen: Maschine und Kunden machen fertig. Liefert, was dabei noch verdient wurde
export function settle(st) { let sum = 0; const P = st.loft?.pieces || []; if (st.q.t37) for (const p of P) { if (p.s === 0 || p.s === 3) report(st, 'sew', p.n, p.name); p.s = 4; } for (const p of P) if (p.s === 4) { sum += p.sum; if (p.full) fulfil(st, p.who, p.bead); } else if (p.s === 3) { report(st, 'sew', p.n, p.name); p.s = 1; } home(P); report(st, 'earn', sum); if (P.length) st.loft.pieces = P.filter(p => p.s !== 4); st.coins += sum; for (const f of st.loft?.finds || []) { sum += cash(st, f.sum); st.beads += f.bead || 0; } if (st.loft) { const { bird, royal = 0, pig = 0 } = st.loft; sum += cash(st, (bird ? bird.n * bird.sum : 0) + royal + pig); for (const k of ['finds', 'bird', 'royal', 'pig']) delete st.loft[k]; } return st.loft?.pieces?.length ? sum : sum + tips(st); }

// Einen verlorenen Wink aufheben. Auch die Mitbewohner können das (Fetch!, n34)
export function pick(L, i) { const f = L.st.loft.finds.splice(i, 1)[0]; cash(L.st, f.sum); L.st.beads += f.bead || 0; L.ev.push({ k:'find', x:f.x, n:f.sum, bead:f.bead }); }
// Piggy Bank (f33): Ist es voll, genügt Vorbeilaufen
export const PIG = 1488;

// I: x -1..1 laufen, hold Knopf gedrückt, tap Knopf gerade gedrückt
export function step(L, I, dt) {
  let ix = Math.abs(I.x) > .15 ? Math.max(-1, Math.min(1, I.x)) : 0; if (ix) L.goal = null; else if (L.goal !== null) { const d = L.goal - L.x; if (Math.abs(d) < 10) L.goal = null; else ix = Math.max(-1, Math.min(1, d / 60)); }
  const want = ix * L.v, dv = want - L.vx, was = L.vx; L.vx += Math.sign(dv) * Math.min(Math.abs(dv), LOFT.acc * dt); L.x += L.vx * dt; if (L.x < WORLD.x0 || L.x > WORLD.x1) { L.x = Math.max(WORLD.x0, Math.min(WORLD.x1, L.x)); L.vx = 0; } if (Math.abs(L.vx) > 20) L.f = Math.sign(L.vx); L.walk = Math.abs(L.vx) > 20 ? L.walk + Math.abs(L.vx) * dt : 0;
  // Der Turm hängt beim Loslaufen zurück und schwingt nach
  L.bendV += (-L.bend * 60 - L.bendV * 5.5 - (L.vx - was) / dt * .012 * LOFT.lean * 10 - L.vx * .02) * dt; L.bend += L.bendV * dt; L.bend = Math.max(-1.4, Math.min(1.4, L.bend));
  L.spot = near(L); const a = action(L);
  const K = L.knots[0]; if (K) { K.t += dt; if (I.tap) tie(L); else if (K.t > KNOT.period * 5) tie(L, true); }
  if (!K && (a === 'quilt' || a === 'bed' || a === 'ask') && I.tap) L.ev.push({ k:a });
  if (I.hold && (a === 'sew' || a === 'take' || a === 'put')) { L.busy = a; L.held += dt; if ((L.wait -= dt) <= 0) { act(L, a); L.wait = L.gap; L.gap = Math.max(LOFT.last, L.gap * LOFT.speedup); } } else { L.busy = null; L.held = 0; L.wait = 0; L.gap = LOFT.first; }
  // Verlorene Winks: drüberlaufen genügt
  const F = L.st.loft?.finds; if (F) for (let i = F.length; i--;) if (Math.abs(F[i].x - L.x) < 36) pick(L, i);
  const Y = L.st.loft; if (Y?.pig && Math.abs(L.x - PIG) < 60) { const n = Y.pig; delete Y.pig; cash(L.st, n); L.ev.push({ k:'pig', n }); }
  if (L.odd) run(L, dt); for (const b of L.bears) carry(L, b, dt); auto(L, dt); }
// Fehlnaht: Das Kissen rennt von Nod weg, schlägt Haken und wird langsam müde. Entwischt es, legt es sich brav auf die Bank
function run(L, dt) { const o = L.odd, d = o.x - L.x; o.t += dt; const lo = WORLD.x0 + 240, hi = WORLD.x1 - 20; if (o.x <= lo) o.f = 1; else if (o.x >= hi) o.f = -1; else if (Math.abs(d) < 170 && Math.sign(d) !== o.f && o.t > (o.turn || 0)) { o.f = Math.sign(d) || 1; o.turn = o.t + 1.1; } const tired = Math.max(.45, 1 - o.t / ODD.time * .6), pant = o.t % 3.4 > 2.7 ? .15 : 1; o.v = o.t < .8 ? 0 : ODD.v * tired * pant; o.x = Math.max(lo, Math.min(hi, o.x + o.f * o.v * dt)); o.walk += o.v * dt;
  if (o.t > 2.4 && Math.abs(o.x - L.x) < ODD.catch) { o.p.s = 2; const n = o.p.odd; o.p.sum += n; delete o.p.odd; L.odd = null; L.ev.push({ k:'caught', p:o.p, n, x:o.x }); } else if (o.t > ODD.time) { o.p.s = 1; delete o.p.odd; L.odd = null; L.ev.push({ k:'fled', p:o.p, x:o.x }); } }
// Der Helfer: holt fertige Kissen von der Bank, bringt sie zum Stand und wartet dann wieder an der Bank
function carry(L, b, dt) { const n = carried(L, b.i).length, more = count(L, 1) && n < L.load, busy = n || more, sell = n && !(more && b.at === 'bench'), to = sell ? SPOTS.stall + 255 + b.i * 62 : busy ? SPOTS.bench - 60 - b.i * 62 : REST[b.i], d = to - b.x; b.home = !busy; b.wait -= dt;
  if (Math.abs(d) > 6) { b.at = null; b.f = Math.sign(d); b.going = true; const s = Math.min(Math.abs(d), (190 + 20 * L.load) * dt); b.x += b.f * s; b.walk += s; return; } b.going = false; b.at = sell ? 'stall' : 'bench'; if (b.wait > 0) return;
  if (b.at === 'bench' && more) { mv(L, 1, 6, 'lift', b.i); b.wait = .16; } else if (b.at === 'stall' && n) { mv(L, 6, 4, 'drop', b.i); L.buyN = Math.max(count(L, 4), L.buyN); b.wait = .12; } }
