// Das getragene Kissen: sein Material bestimmt, was ein Treffer zusätzlich tut. N.wears kann mehrere nennen.
// Stufe von First Filling (w3) macht jede Wirkung etwas stärker.
import { hurt } from './hit.js';
export const wears = w => Array.isArray(w) ? w.filter(Boolean) : w ? [w] : [];
export const has = (N, m) => N.wears.includes(m);
export const PILLOW = {
  Fluff:{ push:540, time:.45, dmg:.5, more:.25 },          // Getroffene fliegen und rammen andere
  Sock:{ slow:1, more:.4, factor:.55, gap:55, pull:330 },  // eingewickelt: kurz langsam und zu Nod gezogen
  Wool:{ time:2, share:.15, more:.1, near:150 },           // Faden: zieht zusammen, Schaden springt mit
  Feather:{ every:3, len:340, half:55, dmg:.5, more:.1, push:460 },
  Button:{ jumps:1, range:170, dmg:.5 } };
const level = N => Math.max(1, N.S.wear);

// Nach einem Schlag oder Rundumschlag, list = die Getroffenen. round = rundum (dann wird niemand herangezogen)
export function onHits(N, list, dmg, round = false) {
  if (!list.length || !N.wears.length) return;
  const n = N.nod, L = level(N);
  if (has(N, 'Fluff')) for (const e of list) { e.fly = PILLOW.Fluff.time; e.flyDmg = dmg * (PILLOW.Fluff.dmg + PILLOW.Fluff.more * L); e.flown = new Set([e.id]); }
  if (has(N, 'Sock')) for (const e of list) {
    if (e.dead) continue; const P = PILLOW.Sock; e.slow = P.slow + P.more * L; N.ev.push({ k:'wrap', x:e.x, y:e.y - 24 * e.z, id:e.id });
    if (!round && !has(N, 'Fluff')) { const dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy) || 1, v = Math.min(P.pull, Math.max(0, d - P.gap) * 7) / (e.strong ? 2.6 : 1); e.kx = dx / d * v; e.ky = dy / d * v; } }
  if (has(N, 'Wool')) knot(N, list, round);
  if (has(N, 'Button')) bounce(N, list, dmg, L); }

function knot(N, list, round) {
  const P = PILLOW.Wool, group = list.filter(e => !e.dead);
  if (group.length === 1) { const a = group[0]; let best = null, bd = P.near; for (const e of N.foes) { const d = Math.hypot(e.x - a.x, e.y - a.y); if (e !== a && !e.dead && e.born >= 1 && d < bd) { bd = d; best = e; } } if (best) group.push(best); }
  if (group.length < 2) return;
  const id = N.ids++, cx = group.reduce((s, e) => s + e.x, 0) / group.length, cy = group.reduce((s, e) => s + e.y, 0) / group.length;
  for (const e of group) { e.knot = id; e.knotT = P.time; if (!round) { const w = e.strong ? 2.6 : 1; e.kx = (cx - e.x) * 6 / w; e.ky = (cy - e.y) * 6 / w; } }
  N.ev.push({ k:'thread', id, pts:group.map(e => [e.x, e.y - 20 * e.z]) }); }

// Schaden an einem Verknoteten springt am Faden weiter. Jeder bekommt ihn höchstens einmal je Schritt:
// sonst vervielfacht ein Rundumschlag in ein großes Knäuel den Schaden mit der Zahl der Verknoteten.
export function share(N, e, dmg) {
  if (!(e.knotT > 0)) return; const part = dmg * (PILLOW.Wool.share + PILLOW.Wool.more * level(N));
  for (const o of N.foes) if (o !== e && !o.dead && o.knot === e.knot && o.knotT > 0 && o.shared !== N.t) { o.shared = N.t; hurt(N, o, part, { push:0, src:'knot' }); } }

function bounce(N, list, dmg, L) {
  const P = PILLOW.Button, seen = new Set(list.map(e => e.id)); let from = list[0]; const pts = [[from.x, from.y - 20]];
  for (let i = 0; i < P.jumps + L; i++) {
    let best = null, bd = P.range; for (const e of N.foes) { if (e.dead || e.born < .5 || seen.has(e.id)) continue; const d = Math.hypot(e.x - from.x, e.y - from.y); if (d < bd) { bd = d; best = e; } }
    if (!best) break; seen.add(best.id); pts.push([best.x, best.y - 20]); const d = bd || 1; hurt(N, best, dmg * P.dmg, { dx:(best.x - from.x) / d, dy:(best.y - from.y) / d * .5, push:220, src:'button' }); from = best; }
  if (pts.length > 1) N.ev.push({ k:'bounce', pts }); }

// Bei jedem Schlag, auch ins Leere: jeder dritte schickt mit Federkissen einen Stoß nach vorn
export function onSwing(N, dmg) {
  if (!has(N, 'Feather') || ++N.gustC % PILLOW.Feather.every) return;
  const P = PILLOW.Feather, n = N.nod;
  N.ev.push({ k:'gust', x:n.x, y:n.y - 30, f:n.f, len:P.len });
  for (const e of N.foes) { const dx = (e.x - n.x) * n.f; if (dx > 0 && dx < P.len && Math.abs(e.y - n.y) < P.half + e.z * 8) hurt(N, e, dmg * (P.dmg + P.more * level(N)), { dx:n.f, push:P.push, src:'gust' }); } }
