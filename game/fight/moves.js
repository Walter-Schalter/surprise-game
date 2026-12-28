// Nods Können: Schlag, Rundumschlag (Big Windup) und Rutscher (Blanket Dash).
import { coil, sweep, fort, morph } from './world5.js'; import { mirror, flood } from './rules.js'; import { set } from './late.js'; import { FEATHERS } from './air.js';
import { M, MATERIALS } from '../core/data.js'; import { hurt, hitChest } from './hit.js'; import { onHits, onSwing, has, level, PILLOW } from './pillow.js'; import { hitProps, yawn, string, YAWN } from './extras.js'; import { burst, clapLater } from './air.js'; import { wipe, brush } from './world2.js'; import { bubble, charged, BUBBLE, ECHO } from './world4.js';
export const SWING = { hit:.11, active:.3 }; // Schlag trifft nach 0,11 s
// Der Kegel vor Nod: Er füllt sich, schlägt von selbst, und genau er ist die Trefferfläche. Der Boden ist schräg gesehen (flat)
export const CONE = { range:220, half:.48, flat:1.3, most:1.45, body:14 };
export function cone(N) { const z = size(N), n = N.nod; return { x:n.x, y:n.y, ux:n.ux, uy:n.uy, r:CONE.range * Math.sqrt(N.area) * (1 + (z.reach - 1) * .5), half:Math.min(CONE.most, CONE.half * z.wide) }; }
export function inCone(c, x, y, body = CONE.body) {
  const dx = x - c.x, dy = (y - c.y) * CONE.flat, d = Math.hypot(dx, dy); if (d > c.r + body) return false; if (d <= body) return true;
  return Math.abs(Math.atan2(c.ux * dy - c.uy * dx, c.ux * dx + c.uy * dy)) <= c.half + Math.asin(body / d); }
export const WINDUP = { time:.7, hold:.15, radius:150, dmg:2.2, push:760, slow:.6 }; // hold: ab da ruht der normale Schlag
export const DASH = { time:.18, speed:920, cd:1.4, safe:.3 };
// Trefferhalt: kurz je Treffer, aber aus einem Vorrat, der nur langsam nachfüllt. So steht nie mehr als ein Achtel der Zeit still.
export const SLIDE = { r:50, dmg:1.2 };                 // d8
export const TWIN = { speed:1.35 };                     // w17: das zweite Kissen schlägt im Wechsel mit
export const INNER = { dmg:.35 };                       // w21: das innere Kissen stupst nach
export const BODY = { reach:2.3, wide:1.7, dmg:1.8, slow:.55, push:1.4 };  // w25 Body Pillow: lang, langsam, fegt breit
export const PUFF = { full:24, grow:.25, r:200, dmg:2.5, push:700 };       // w29 Pufferfish: so viele Treffer, dann platzt es
export const CHOIR = { every:1.2, window:.15 };                            // s9 Snore Choir: Schläge im Takt sind WHUMPs
// Wie groß der Schlag gerade ist (1 = gewöhnlich)
export function size(N) {
  const k = (1 + N.puff / PUFF.full * PUFF.grow) * (1 + N.grip * (PILLOW.Leather.wide + PILLOW.Leather.more * level(N))) * (N.sail ? 1 + N.sail * (PILLOW.Sailcloth.wide + PILLOW.Sailcloth.more * level(N)) : 1), body = N.S.body || N.form === 'body'; // w42: auch als Verwandlung, ohne die Nachteile
  return { reach:(body ? BODY.reach : 1) * k, wide:(body ? BODY.wide : 1) * k }; }
const onBeat = N => !!N.S.choir && (N.choirT < CHOIR.window || N.choirT > CHOIR.every - CHOIR.window);
export const STOP = { smack:.035, whump:.085, spin:.11, bank:.13, refill:.12, min:.02 };
export const HITS = { push:360, keep:2, beat:3, heavy:1.4, more:.02, miles:[5, 10, 25, 50, 100, 200, 500] }; // keep: so lange hält eine Serie; jeder dritte Treffer sitzt satter

// Zeit zwischen zwei Schlägen
export const period = N => 1 / (M.aspd * N.S.aspd * (N.S.twin || N.form === 'twin' ? TWIN.speed : 1) * (N.S.body ? BODY.slow : 1));

// Zählt Treffer zur Serie und hält das Bild ganz kurz an
export function landed(N, c, stop) {
  if (!c) return;
  const was = N.combo; N.combo += c; N.comboTop = Math.max(N.comboTop || 0, N.combo); N.comboT = HITS.keep; freeze(N, stop);
  for (const m of HITS.miles) if (was < m && N.combo >= m) N.ev.push({ k:'combo', n:m, x:N.nod.x, y:N.nod.y - 80 });
  if (N.S.yawn && Math.floor(was / YAWN.every) < Math.floor(N.combo / YAWN.every)) yawn(N); }
export function freeze(N, s) { const t = Math.min(s, N.bank); if (t >= STOP.min && t > N.stop) { N.bank -= t - Math.max(0, N.stop); N.stop = t; } }

function damage(N, factor = 1) { const r = N.rnd(), crit = N.sure > 0 || r < N.S.crit || onBeat(N); return { crit, dmg:M.dmg * N.S.dmg * (crit ? N.S.whump : 1) * factor * charged(N) }; }

// w21: das Kissen im Kissen trifft jeden noch einmal mit
function inner(N, got, dmg) { if (!N.S.second || !N.wears.length || !got.length) return; for (const e of got) hurt(N, e, dmg * INNER.dmg, { push:0, src:'inner' }); N.ev.push({ k:'inner', x:N.nod.x, y:N.nod.y - 30, n:got.length }); }

export function strike(N) {
  // w17: jeder zweite Schlag kommt aus dem zweiten Kissen, mit dessen Füllung
  const own = N.wears; if (N.S.twin && N.nod.hand && N.off) N.wears = [N.off];
  swung(N); N.wears = own; }
function swung(N) {
  const n = N.nod, k = cone(N), reach = k.r, wide = k.r * Math.sin(k.half) / CONE.flat, inside = (o, body) => inCone(k, o.x, o.y, body), { crit, dmg } = damage(N, N.S.body ? BODY.dmg : 1), got = []; let c = 0;
  // Schlagrhythmus: in einer Serie landet jeder dritte Schlag schwerer (mehr Rückstoß und Trefferhalt, gleicher Schaden)
  const heavy = N.comboT > 0 && (N.beat + 1) % HITS.beat === 0, kick = (heavy ? HITS.heavy : 1) * (N.S.body || N.form === 'body' ? BODY.push : 1);
  for (const e of N.foes) {
    if (!inside(e, CONE.body * e.z)) continue;
    const dx = e.x - n.x, dy = e.y - n.y, d = Math.hypot(dx, dy) || 1;
    if (hurt(N, e, dmg * N.rnd.range(.9, 1.1), { dx:dx / d * .9, dy:dy / d * .7, push:(crit ? 620 : has(N, 'Fluff') ? PILLOW.Fluff.push : has(N, 'Cork') ? 420 : HITS.push) * kick, whump:crit })) { c++; got.push(e); } }
  onHits(N, got, dmg); onSwing(N, dmg); inner(N, got, dmg);
  if (N.tw.mirror) mirror(N, k, dmg);
  if (N.tw.feathers) flood(N, FEATHERS.speed, FEATHERS.life, FEATHERS.max);
  if (has(N, 'Springs')) coil(N, got, dmg);
  if (crit) sweep(N, s => inside(s, s.r * .5));
  fort(N, dmg, got.length);
  if (has(N, 'Leather')) N.grip = got.length ? Math.min(PILLOW.Leather.most, N.grip + 1) : 0;
  if (has(N, 'Canvas') && Math.hypot(n.vx, n.vy) > PILLOW.Canvas.min) wave(N, dmg);
  inflate(N, got.length, dmg);
  if (N.S.echo) N.echoes.push({ t:ECHO.wait, x:n.x, y:n.y, f:n.f, reach, wide, dmg:dmg * ECHO.dmg * N.S.echo });
  if (N.S.bubble && got.length && ++N.bubbleN % BUBBLE.every === 0) { const e = got.find(e => !e.dead && !e.strong && !e.bub && !e.par && !set(N, e)); if (e) bubble(N, e, n.f, dmg); }
  if (got.length) N.sail = 0;
  if (has(N, 'Linen')) { wipe(N, n.x + n.f * 60, n.y, 60); brush(N, n.x + n.f * 80, n.y, 110); } // Linen wischt auch ohne Treffer
  const b = N.chest; if (b?.on && inside(b, 40) && hitChest(N)) c++;
  c += hitProps(N, o => inside(o, 24));
  if (c && crit) whumped(N);
  if (c) { N.beat = N.comboT > 0 ? N.beat + 1 : 1; landed(N, c, (crit ? STOP.whump : STOP.smack) + (heavy ? HITS.more : 0)); N.ev.push({ k:crit ? 'whump' : 'smack', x:n.x + n.ux * 80, y:n.y + n.uy * 60 - 30, n:heavy ? c + 2 : c, heavy }); } else N.ev.push({ k:'miss', x:n.x + n.ux * 80, y:n.y + n.uy * 60 - 30 }); }

// Nach jedem gelandeten WHUMP: Cold Side verbraucht sich, Federn fliegen
function whumped(N) { if (N.sure > 0) N.sure--; if (N.S.lining && N.wears.length) N.reline = true; if (N.S.forms) morph(N); burst(N); }
// w32 Loose Lining: bei jedem WHUMP wechselt das Material im Kissen
export function reline(N) {
  if (!N.reline) return; N.reline = false; if (!N.wears.length) return;
  const all = MATERIALS.filter(m => m[2] <= N.best + 1).map(m => m[0]); let i = all.indexOf(N.wears[0]), next; do next = all[++i % all.length]; while (all.length > N.wears.length && N.wears.includes(next));
  N.wears = [next, ...N.wears.slice(1)]; N.grip = 0; N.ev.push({ k:'lining', m:next, x:N.nod.x, y:N.nod.y - 60 }); }
// Canvas: eine Welle läuft vor Nod her
function wave(N, dmg) {
  const P = PILLOW.Canvas, n = N.nod; N.ev.push({ k:'wave', x:n.x, y:n.y, f:n.f, len:P.len });
  for (const e of N.foes) { const dx = (e.x - n.x) * n.f; if (dx > 0 && dx < P.len && Math.abs(e.y - n.y) < P.half + e.z * 8) hurt(N, e, dmg * (P.dmg + P.more * level(N)), { dx:n.f, push:P.push, src:'wave' }); } }
// w29 Pufferfish Pillow: bläht sich mit jedem Treffer auf und platzt dann
function inflate(N, hits, dmg) {
  if (!N.S.puffer && N.form !== 'puffer' || !hits) return; N.puff += hits; if (N.puff < PUFF.full) return;
  N.puff = 0; const n = N.nod; N.ev.push({ k:'pufferburst', x:n.x, y:n.y - 30, r:PUFF.r });
  for (const e of N.foes) { const dx = e.x - n.x, dy = e.y - n.y, d = Math.hypot(dx, dy) || 1; if (Math.hypot(dx, dy * 1.3) < PUFF.r) hurt(N, e, dmg * PUFF.dmg, { dx:dx / d, dy:dy / d * .7, push:PUFF.push, src:'puffer' }); } }

// Big Windup: Taste halten lädt auf, Loslassen schlägt rundum
export function windup(N, I, dt) {
  const n = N.nod;
  if (N.S.windup && I.charge && !n.away) {
    if (!n.hold) N.ev.push({ k:'charge', x:n.x, y:n.y, full:false });
    n.hold += dt; const was = n.charge; n.charge = Math.min(1, n.hold / WINDUP.time);
    if (was < 1 && n.charge >= 1) N.ev.push({ k:'charge', x:n.x, y:n.y, full:true });
  } else if (n.hold) { if (n.charge >= 1) spin(N); n.hold = n.charge = 0; } }

export function spin(N) {
  const n = N.nod, r = WINDUP.radius * Math.sqrt(N.area), { crit, dmg } = damage(N, WINDUP.dmg), got = []; let c = 0;
  for (const e of N.foes) {
    const dx = e.x - n.x, dy = e.y - n.y; if (Math.hypot(dx, dy * 1.3) > r + e.z * 16) continue;
    const d = Math.hypot(dx, dy) || 1;
    if (hurt(N, e, dmg * N.rnd.range(.9, 1.1), { dx:dx / d, dy:dy / d * .7, push:WINDUP.push, whump:crit, stun:.6, src:'spin' })) { c++; got.push(e); } }
  onHits(N, got, dmg / WINDUP.dmg, true); inner(N, got, dmg); inflate(N, got.length, dmg / WINDUP.dmg);
  if (has(N, 'Linen')) { wipe(N, n.x, n.y, r); brush(N, n.x, n.y, r); }
  const b = N.chest; if (b?.on && Math.hypot(b.x - n.x, (b.y - n.y) * 1.3) < r + 40 && hitChest(N, 3)) c++;
  c += hitProps(N, o => Math.hypot(o.x - n.x, (o.y - n.y) * 1.3) < r + 20);
  if (crit) sweep(N, s => Math.hypot(s.x - n.x, (s.y - n.y) * 1.3) < r + s.r * .5);
  fort(N, dmg / WINDUP.dmg, got.length);
  if (N.odd.moon) for (const l of N.loot) l.pull = true; // Tin Moon: alle Beute kommt angeflogen
  n.sw = 0; n.done = true; n.cd = n.per = period(N); clapLater(N); if (c && crit) whumped(N);
  N.ev.push({ k:'spin', x:n.x, y:n.y, r, n:c }); landed(N, c, STOP.spin); }

// Blanket Dash: kurzer Rutscher durch Gegner hindurch, dabei nicht treffbar
export function dash(N, I, dt) {
  const n = N.nod;
  n.dashCd = Math.max(0, n.dashCd - dt); n.safe = Math.max(0, n.safe - dt);
  if (N.want.dash > 0 && N.S.dash && n.dashCd <= 0 && N.phase === 'play') {
    let x = I.x, y = I.y; if (Math.hypot(x, y) < .15) { x = n.vx; y = n.vy; if (Math.hypot(x, y) < 20) { x = n.f; y = 0; } }
    const d = Math.hypot(x, y) || 1; n.ddx = x / d; n.ddy = y / d; n.dashT = DASH.time; n.dashCd = DASH.cd; n.safe = DASH.safe; N.want.dash = 0; n.slid = new Set();
    if (Math.abs(n.ddx) > .2) n.f = Math.sign(n.ddx);
    if (N.odd.kite) n.from = { x:n.x, y:n.y };
    N.ev.push({ k:'dash', x:n.x, y:n.y, dx:n.ddx, dy:n.ddy }); }
  N.want.dash -= dt;
  if (n.dashT > 0) { n.dashT = Math.max(0, n.dashT - dt); n.x += n.ddx * DASH.speed * dt; n.y += n.ddy * DASH.speed * .86 * dt; if (!n.dashT) { n.vx = n.ddx * 200; n.vy = n.ddy * 172; if (n.from) { string(N, n.from.x, n.from.y, n.x, n.y); n.from = null; } } }
  if (n.dashT > 0 && N.S.slide) slide(N);
  n.dash = n.dashT / DASH.time; }

// Sliding Smack: der Rutscher trifft alles auf dem Weg, jeden einmal
function slide(N) {
  const n = N.nod, dmg = M.dmg * N.S.dmg * SLIDE.dmg, got = [];
  for (const e of N.foes) { if (e.dead || n.slid.has(e.id) || Math.hypot(e.x - n.x, (e.y - n.y) * 1.3) > SLIDE.r + e.z * 12) continue; const side = (e.x - n.x) * -n.ddy + (e.y - n.y) * n.ddx < 0 ? -1 : 1; if (hurt(N, e, dmg * N.rnd.range(.9, 1.1), { dx:-n.ddy * side * .7 + n.ddx * .5, dy:n.ddx * side * .7 + n.ddy * .5, push:420, src:'slide' })) { n.slid.add(e.id); got.push(e); } }
  onHits(N, got, dmg / SLIDE.dmg, true);
  const b = N.chest; if (b?.on && !n.slid.has('chest') && Math.hypot(b.x - n.x, (b.y - n.y) * 1.3) < 70) { n.slid.add('chest'); hitChest(N); }
  landed(N, got.length + hitProps(N, o => Math.hypot(o.x - n.x, (o.y - n.y) * 1.3) < 60), STOP.smack); }
