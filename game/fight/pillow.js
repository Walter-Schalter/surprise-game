// Das getragene Kissen: sein Material bestimmt, was ein Treffer zusätzlich tut. N.wears kann mehrere nennen.
// Stufe von First Filling (w3) macht jede Wirkung etwas stärker.
import { hurt } from './hit.js'; import { set } from './late.js'; import { wipe } from './world2.js'; import { seed, plain } from './world4.js'; import { silk, knell, sparkle } from './world5.js';
export const wears = w => Array.isArray(w) ? w.filter(Boolean) : w ? [w] : [];
export const has = (N, m) => N.wears.includes(m);
export const PILLOW = {
  Fluff:{ push:540, time:.45, dmg:.5, more:.25 },          // Getroffene fliegen und rammen andere
  Sock:{ slow:1, more:.4, factor:.55, gap:55, pull:330 },  // eingewickelt: kurz langsam und zu Nod gezogen
  Wool:{ time:2, share:.15, more:.1, near:150 },           // Faden: zieht zusammen, Schaden springt mit
  Feather:{ every:3, len:340, half:55, dmg:.5, more:.1, push:460 },
  Button:{ jumps:1, range:170, dmg:.5 },
  // Welt 2
  Linen:{ skid:.5, more:.12, push:1.35 },                  // wischt Pfützen weg, Getroffene rutschen weiter
  Popcorn:{ wait:.18, r:86, dmg:.2, more:.1 },             // Besiegte springen auf und treffen Nachbarn
  Lavender:{ time:1.4, more:.4, factor:.6 },               // schläfrig: langsamer, holen später aus
  Cork:{ time:.7, fly:.45, dmg:.25, more:.1, push:1.3 },   // prallen ab und rammen weiter
  Beeswax:{ time:1, more:.25 },                            // kleben aneinander fest
  // Welt 3
  Sponge:{ time:4, r:80, dmg:.4, more:.12 },               // saugen sich voll, der nächste Treffer spritzt auf Nachbarn
  Chalk:{ at:3, dmg:1.2, more:.3 },                        // der dritte Strich platzt
  Paper:{ speed:520, range:320, dmg:.3, more:.1 },         // Besiegte flattern als Flieger zum nächsten Fret
  Leather:{ wide:.12, more:.03, most:3 },                  // jeder Treffer macht den nächsten Schlag breiter
  Canvas:{ len:220, half:64, dmg:.3, more:.1, push:520, min:60 }, // Schlag im Laufen schiebt eine Welle
  // Welt 4
  Leaves:{ time:.9, r:70, every:.3, dmg:.12, more:.05, most:4 },  // Laubkreis, der kurz weiter trifft
  'Seed Down':{ dmg:.5, more:.2 },                                // Besiegte lassen Schirmchen steigen, die auf Starke fallen
  Sailcloth:{ fill:1.6, wide:.35, more:.08 },                     // je länger Nod läuft, desto weiter der nächste Schlag
  Rope:{ wait:.16, dmg:.3, more:.08 },                            // zweiter leichter Treffer in Gegenrichtung
  Rubber:{ time:.45, high:46, r:62, dmg:.22, more:.07 },          // Weggestoßene hüpfen und treffen, wo sie landen
  // Welt 5
  Springs:{ dmg:.8, more:.1 },                                    // jeder vierte Schlag trifft doppelt
  Velvet:{ time:1.6, factor:.6, dmg:.12, more:.04, r:84, ring:.45, most:4 }, // gedämpft: langsamer und empfindlicher, ein WHUMP darauf macht einen Ring
  Bells:{ dmg:.35, more:.1 },                                     // Besiegte läuten und treffen zwei
  Silk:{ dmg:.4, more:.1 },                                       // ein Faden trägt den Schaden zu zwei weiteren
  Starthread:{ dmg:1.4, more:.3 } };                              // fünf Sterne, eine Sternschnuppe
export const AFTER = { wait:.12, r:70, more:15, dmg:.25, plus:.15 }; // w24 Aftershock, je Stufe
export const level = N => Math.max(1, N.S.wear);

// Nach einem Schlag oder Rundumschlag, list = die Getroffenen. round = rundum (dann wird niemand herangezogen)
export function onHits(N, list, dmg, round = false) {
  if (!list.length || !N.wears.length) return;
  const n = N.nod, L = level(N);
  if (has(N, 'Fluff')) for (const e of list) { e.fly = PILLOW.Fluff.time; e.flyDmg = dmg * (PILLOW.Fluff.dmg + PILLOW.Fluff.more * L); e.flown = new Set([e.id]); }
  if (has(N, 'Sock')) for (const e of list) {
    if (e.dead) continue; const P = PILLOW.Sock; e.slow = P.slow + P.more * L; N.ev.push({ k:'wrap', x:e.x, y:e.y - 24 * e.z, id:e.id });
    if (!round && !has(N, 'Fluff')) { const dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy) || 1, v = Math.min(P.pull, Math.max(0, d - P.gap) * 7) / (e.strong ? 2.6 : 1); e.kx = dx / d * v; e.ky = dy / d * v; } }
  if (has(N, 'Linen')) for (const e of list) { const P = PILLOW.Linen; e.skid = P.skid + P.more * L; e.kx *= P.push; e.ky *= P.push; wipe(N, e.x, e.y, 26); }
  if (has(N, 'Lavender')) for (const e of list) e.drowsy = PILLOW.Lavender.time + PILLOW.Lavender.more * L;
  if (has(N, 'Cork')) for (const e of list) { const P = PILLOW.Cork; e.cork = P.time; e.fly = Math.max(e.fly, P.fly); e.flyDmg = Math.max(e.flyDmg || 0, dmg * (P.dmg + P.more * L)); e.flown = new Set([e.id]); e.kx *= P.push; e.ky *= P.push; }
  if (has(N, 'Beeswax')) stick(N, list, L);
  if (has(N, 'Sponge')) { const P = PILLOW.Sponge; for (const e of list) if (e.sopped > 0) { e.sopped = 0; N.pops.push({ x:e.x, y:e.y, t:0, r:P.r, dmg:dmg * (P.dmg + P.more * L), src:'sponge' }); } else e.sopped = P.time; }
  if (has(N, 'Chalk')) { const P = PILLOW.Chalk; for (const e of list) if (!e.dead && ++e.strokes >= P.at) { e.strokes = 0; N.ev.push({ k:'chalkburst', x:e.x, y:e.y - 24 * e.z }); hurt(N, e, dmg * (P.dmg + P.more * L), { push:0, src:'chalk' }); } }
  if (has(N, 'Leaves')) whirl(N, list, dmg, L);
  if (has(N, 'Rubber')) { const P = PILLOW.Rubber; for (const e of list) if (!e.dead && !e.strong && !(e.hopT > 0)) { e.hopT = P.time; e.hopDmg = dmg * (P.dmg + P.more * L); } }
  if (has(N, 'Velvet')) for (const e of list) e.hush = PILLOW.Velvet.time + .2 * L;
  if (has(N, 'Silk')) silk(N, list, dmg, L);
  if (has(N, 'Wool')) knot(N, list, round);
  if (has(N, 'Button')) bounce(N, list, dmg, L); }

function knot(N, list, round) {
  const P = PILLOW.Wool, group = list.filter(e => !e.dead);
  if (group.length === 1) { const a = group[0]; let best = null, bd = P.near; for (const e of N.foes) { const d = Math.hypot(e.x - a.x, e.y - a.y); if (e !== a && !e.dead && e.born >= 1 && d < bd) { bd = d; best = e; } } if (best) group.push(best); }
  if (group.length < 2) return;
  const id = N.ids++, cx = group.reduce((s, e) => s + e.x, 0) / group.length, cy = group.reduce((s, e) => s + e.y, 0) / group.length;
  for (const e of group) { e.tangle = false; e.knot = id; e.knotT = P.time; if (!round) { const w = e.strong ? 2.6 : 1; e.kx = (cx - e.x) * 6 / w; e.ky = (cy - e.y) * 6 / w; } }
  N.ev.push({ k:'thread', id, pts:group.map(e => [e.x, e.y - 20 * e.z]) }); }

// Schaden an einem Verknoteten springt am Faden weiter. Jeder bekommt ihn höchstens einmal je Schritt:
// sonst vervielfacht ein Rundumschlag in ein großes Knäuel den Schaden mit der Zahl der Verknoteten.
export function share(N, e, dmg) {
  if (!(e.knotT > 0)) return; const part = dmg * (e.tangle ? .2 + .1 * N.S.tangle : PILLOW.Wool.share + PILLOW.Wool.more * level(N));
  for (const o of N.foes) if (o !== e && !o.dead && o.knot === e.knot && o.knotT > 0 && o.shared !== N.t) { o.shared = N.t; hurt(N, o, part, { push:0, src:'knot' }); } }

function bounce(N, list, dmg, L) {
  const P = PILLOW.Button, seen = new Set(list.map(e => e.id)); let from = list[0]; const pts = [[from.x, from.y - 20]];
  for (let i = 0; i < P.jumps + L; i++) {
    let best = null, bd = P.range; for (const e of N.foes) { if (e.dead || e.born < .5 || seen.has(e.id)) continue; const d = Math.hypot(e.x - from.x, e.y - from.y); if (d < bd) { bd = d; best = e; } }
    if (!best) break; seen.add(best.id); pts.push([best.x, best.y - 20]); const d = bd || 1; hurt(N, best, dmg * P.dmg, { dx:(best.x - from.x) / d, dy:(best.y - from.y) / d * .5, push:220, src:'button' }); from = best; }
  if (pts.length > 1) N.ev.push({ k:'bounce', pts }); }

// Bei jedem Schlag, auch ins Leere: jeder dritte schickt mit Federkissen einen Stoß nach vorn
export function onSwing(N, dmg) {
  if (has(N, 'Rope')) { const P = PILLOW.Rope, n = N.nod; N.back = { t:P.wait, x:n.x, y:n.y, f:-n.f, dmg:dmg * (P.dmg + P.more * level(N)) }; }
  if (!has(N, 'Feather') || ++N.gustC % PILLOW.Feather.every) return;
  const P = PILLOW.Feather, n = N.nod;
  N.ev.push({ k:'gust', x:n.x, y:n.y - 30, f:n.f, len:P.len });
  for (const e of N.foes) { const dx = (e.x - n.x) * n.f; if (dx > 0 && dx < P.len && Math.abs(e.y - n.y) < P.half + e.z * 8) hurt(N, e, dmg * (P.dmg + P.more * level(N)), { dx:n.f, push:P.push, src:'gust' }); } }


// Beeswax: die Getroffenen kleben zu einem Klumpen zusammen
function stick(N, list, L) {
  const group = list.filter(e => !e.dead);
  if (group.length === 1) { const a = group[0]; let best = null, bd = 150; for (const e of N.foes) { const d = Math.hypot(e.x - a.x, e.y - a.y); if (e !== a && !e.dead && e.born >= 1 && d < bd) { bd = d; best = e; } } if (best) group.push(best); }
  if (group.length < 2) return;
  const id = N.ids++, cx = group.reduce((s, e) => s + e.x, 0) / group.length, cy = group.reduce((s, e) => s + e.y, 0) / group.length, t = PILLOW.Beeswax.time + PILLOW.Beeswax.more * L;
  for (const e of group) { e.glue = id; e.glueT = t; const w = e.strong ? 2.6 : 1; e.kx = (cx - e.x) * 6 / w; e.ky = (cy - e.y) * 6 / w; if (!e.strong && e.st !== 'rush' && !set(N, e)) { e.stun = Math.max(e.stun, t); e.st = 'walk'; e.c = e.turn = 0; } }
  N.ev.push({ k:'stick', id, pts:group.map(e => [e.x, e.y - 20 * e.z]) }); }

// Beim Besiegen: Popcorn springt auf, Aftershock platzt. Was dadurch stirbt, platzt nicht noch einmal.
export function burstAt(N, e, src, whump) {
  if (has(N, 'Paper') && src !== 'paper') plane(N, e);
  if (has(N, 'Seed Down') && src !== 'seed') { const P = PILLOW['Seed Down']; seed(N, e, plain(N) * (P.dmg + P.more * level(N))); }
  if (has(N, 'Bells') && src !== 'bell') { const P = PILLOW.Bells; knell(N, e, plain(N) * (P.dmg + P.more * level(N))); }
  if (has(N, 'Starthread') && src !== 'star') { const P = PILLOW.Starthread; sparkle(N, e, plain(N) * (P.dmg + P.more * level(N))); }
  if (src === 'popcorn' || src === 'after') return;
  if (has(N, 'Popcorn')) { const P = PILLOW.Popcorn; N.pops.push({ x:e.x, y:e.y, t:P.wait, r:P.r, dmg:e.max * (P.dmg + P.more * level(N)), src:'popcorn' }); }
  if (whump && N.S.after) N.pops.push({ x:e.x, y:e.y, t:AFTER.wait, r:AFTER.r + AFTER.more * N.S.after, dmg:e.max * (AFTER.dmg + AFTER.plus * N.S.after), src:'after' }); }
// Velvet: WHUMP auf einen Gedämpften lässt einen weichen Ring los, der die Nachbarn trifft
export function hushRing(N, e, dmg) {
  const P = PILLOW.Velvet; e.hush = 0; let c = 0; for (const p of N.pops) if (p.src === 'hush') c++;
  if (c < P.most) N.pops.push({ x:e.x, y:e.y, t:.05, r:P.r, dmg:dmg * P.ring, src:'hush' }); }
export function pops(N, dt) {
  if (!N.pops.length) return;
  for (const p of N.pops) { if ((p.t -= dt) > 0) continue; p.done = true; N.ev.push({ k:{ after:'aftershock', popcorn:'popcorn', sponge:'squirt', hop:'hopland', hush:'aftershock' }[p.src], x:p.x, y:p.y - 20, r:p.r });
    for (const o of N.foes) { if (o.dead || Math.hypot(o.x - p.x, (o.y - p.y) * 1.3) > p.r + o.z * 10) continue; const d = Math.hypot(o.x - p.x, o.y - p.y) || 1; hurt(N, o, p.dmg, { dx:(o.x - p.x) / d, dy:(o.y - p.y) / d * .6, push:260, src:p.src }); } }
  N.pops = N.pops.filter(p => !p.done); }

// Leaves: an der Stelle der Getroffenen dreht sich kurz ein Laubkreis
function whirl(N, list, dmg, L) {
  const P = PILLOW.Leaves; if (N.whirls.length >= P.most) return;
  let x = 0, y = 0; for (const e of list) { x += e.x; y += e.y; } x /= list.length; y /= list.length;
  N.whirls.push({ x, y, r:P.r, t:P.time, tick:P.every, dmg:dmg * (P.dmg + P.more * L) }); N.ev.push({ k:'whirl', x, y:y - 16, r:P.r }); }
export function whirls(N, dt) {
  if (!N.whirls.length) return;
  for (const w of N.whirls) { w.t -= dt; if ((w.tick -= dt) > 0) continue; w.tick += PILLOW.Leaves.every;
    for (const e of N.foes) { const dx = e.x - w.x; if (e.dead || dx > w.r || dx < -w.r || Math.hypot(dx, (e.y - w.y) * 1.3) > w.r) continue; hurt(N, e, w.dmg, { push:0, src:'leaf' }); } }
  if (N.whirls.some(w => w.t <= 0)) N.whirls = N.whirls.filter(w => w.t > 0); }
// Rope: das Kissen schwingt nach und trifft leicht hinter Nod
export function backswing(N, dt) {
  const b = N.back; if (!b || (b.t -= dt) > 0) return; N.back = null;
  const reach = 180 * Math.sqrt(N.area), wide = 62 * Math.sqrt(N.area); N.ev.push({ k:'backswing', x:b.x, y:b.y - 30, f:b.f });
  for (const e of N.foes) { const dx = (e.x - b.x) * b.f; if (e.dead || dx < -10 || dx > reach + e.z * 16 || Math.abs(e.y - b.y) > wide + e.z * 8) continue; hurt(N, e, b.dmg, { dx:b.f, push:240, src:'rope' }); } }
// Rubber: wer weggestoßen wurde, hüpft und trifft beim Landen die Umstehenden
export function hopping(N, e, dt) {
  const P = PILLOW.Rubber; e.hopT -= dt; if (e.hopT > 0) { e.hop = Math.sin((1 - e.hopT / P.time) * Math.PI) * P.high; return; }
  e.hop = 0; N.pops.push({ x:e.x, y:e.y, t:0, r:P.r, dmg:e.hopDmg, src:'hop' }); }
// Sailcloth: Laufen füllt das Segel, Stehen lässt es wieder sinken
export function sailing(N, dt) {
  if (!has(N, 'Sailcloth')) { N.sail = 0; return; }
  const n = N.nod; N.sail = Math.hypot(n.vx, n.vy) > 110 ? Math.min(1, N.sail + dt / PILLOW.Sailcloth.fill) : Math.max(0, N.sail - dt * .7); }

// Paper: aus dem Besiegten wird ein Flieger zum nächsten Fret
function plane(N, from) {
  const P = PILLOW.Paper; let best = null, bd = P.range; for (const o of N.foes) { const d = Math.hypot(o.x - from.x, o.y - from.y); if (o !== from && !o.dead && o.born >= .5 && d < bd) { bd = d; best = o; } }
  if (!best) return; N.planes.push({ x:from.x, y:from.y - 20, px:from.x, py:from.y - 20, to:best.id, tx:best.x, ty:best.y, dmg:from.max * (P.dmg + P.more * level(N)) }); N.ev.push({ k:'plane', x:from.x, y:from.y - 20 }); }
export function planes(N, dt) {
  if (!N.planes.length) return;
  for (const p of N.planes) { const t = N.foes.find(o => o.id === p.to && !o.dead); if (t) { p.tx = t.x; p.ty = t.y - 20 * t.z; }
    p.px = p.x; p.py = p.y; const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy) || 1, v = PILLOW.Paper.speed * dt;
    if (d <= v) { p.done = true; if (t) hurt(N, t, p.dmg, { dx:dx / d, dy:dy / d * .5, push:240, src:'paper' }); } else { p.x += dx / d * v; p.y += dy / d * v; } }
  N.planes = N.planes.filter(p => !p.done); }
