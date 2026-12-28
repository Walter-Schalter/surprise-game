// Welt 5 (Ebene 101–125): Zwei Zahnräder im Dachboden drehen alles im Kreis, alle 4 s ein Ruck. Dazu alles, was die neuen
// Frets, Kissen und Flicken neben den Figuren tun: Ruß, Glocken, Lichtspuren, Sternschnuppen, Faden, Burg.
// Feldnamen wie in tasks/welt-5.md.
import { MATERIALS, WORLDS } from '../core/data.js'; import { hurt, hitChest, ARENA } from './hit.js'; import { PILLOW, level, has } from './pillow.js'; import { set } from './late.js';
export const roofed = floor => WORLDS > 4 && Math.floor((floor - 1) / 25) === 4;
// Zahnräder: flach gesehen (Höhe 0,77 × r). turn = Bogenmaß je Sekunde, beim Ruck in jerkTime noch jerk dazu
export const GEARS = { x:[330, 950], y:474, r:150, flat:.77, turn:.2, beat:4, jerk:.3, jerkTime:.22 };
export const COG = { near:46, spin:8, fast:1.55, hold:1.2 };
export const TOP = { speed:620, time:.7, dmg:.7 }; // der Partner eines getroffenen Zahnrads schießt als Kreisel davon
export const SOOT = { r:62, time:3, ward:.55, most:10, cd:2.5 };
export const BELL = { every:5, wind:1.2, r:150, haste:2.5, fast:1.4, pause:1.4 };
export const MOTH = { beat:1, hop:60, steps:8, keep:175 };
export const TRAIL = { every:.12, time:2.5, near:30, fast:1.35, most:90 };
export const TWICE = { wait:.1 };                                       // Springs: der zweite Treffer
export const CHIME = { most:2, range:170, wait:.12, queue:12 };         // Bells
export const SILK = { more:2, range:200 };                              // Silk: erster Treffer plus zwei
export const STARS = { need:5, cool:1.5, r:100 };
export const UNRAVEL = { need:100, less:15, time:1.2, hold:1 };                  // n16
export const FORT = { r:90, grow:18, every:10, most:5, dmg:.2, more:.05 }; // w41
export const FORMS = ['plain', 'body', 'twin', 'puffer'];               // w42
export const FALSE = { chance:.1 };                                     // s10
export const DREAM = { frets:3 };                                       // d22

// d22 Dream Architect: eigene Nacht aus Umgebung (Welt 1..5) und bis zu drei Fret-Arten. Die Regel ist der Dream Twist (`twist`).
export function dreamOf(dream, lvl, best) {
  if (!dream || !lvl) return null;
  const top = Math.min(WORLDS, Math.floor(best / 25) + 1), world = Number.isInteger(dream.world) && dream.world >= 1 && dream.world <= top ? dream.world : 0;
  const known = MATERIALS.filter(m => m[2] <= best + 1).map(m => m[3]);
  const frets = (dream.frets || []).filter((k, i, a) => known.includes(k) && a.indexOf(k) === i).slice(0, Math.min(DREAM.frets, lvl)); // je Stufe eine Art
  return world || frets.length ? { world, frets } : null; }

export const gearset = floor => roofed(floor) ? GEARS.x.map((x, i) => ({ x, y:GEARS.y, r:GEARS.r, a:0, dir:i ? -1 : 1 })) : [];
// Alles, was auf einem Rad steht, fährt mit: Nod, Frets und liegende Beute. Kein Schaden, Laufen klappt immer.
export function turn(N, dt) {
  const G = GEARS; if (N.gearT > 0) N.gearT -= dt;
  N.tock -= dt / G.beat; if (N.tock <= 0) { N.tock += 1; N.gearT = G.jerkTime; N.ev.push({ k:'tock' }); }
  const w = (G.turn + (N.gearT > 0 ? G.jerk / G.jerkTime : 0)) * dt, [L, R] = N.gears, c = Math.cos(w), sn = Math.sin(w), r = G.r, r2 = r * r, F = G.flat;
  L.a = (L.a + w * L.dir) % (Math.PI * 2); R.a = (R.a + w * R.dir) % (Math.PI * 2);
  // Die Räder berühren sich nicht: die Bildmitte entscheidet, welches überhaupt in Frage kommt. Ausgeschrieben, weil es oft läuft.
  const n = N.nod; { const g = n.x < 640 ? L : R, dx = n.x - g.x, dy = (n.y - g.y) / F; if (dx * dx + dy * dy <= r2) { const s = sn * g.dir; n.x = g.x + dx * c - dy * s; n.y = g.y + (dx * s + dy * c) * F; } }
  for (const e of N.foes) { const g = e.x < 640 ? L : R, dx = e.x - g.x; if (dx > r || dx < -r) continue; const dy = (e.y - g.y) / F; if (dx * dx + dy * dy > r2) continue; const s = sn * g.dir; e.x = g.x + dx * c - dy * s; e.y = g.y + (dx * s + dy * c) * F; }
  // Beute: Liegeplatz mitdrehen, der Start nur, solange sie noch fliegt (danach rechnet collect x und y aus dem Liegeplatz)
  for (const l of N.loot) { if (l.fly) continue; const g = l.gx < 640 ? L : R, dx = l.gx - g.x; if (dx > r || dx < -r) continue; const dy = (l.gy - g.y) / F; if (dx * dx + dy * dy > r2) continue; const s = sn * g.dir; l.gx = g.x + dx * c - dy * s; l.gy = g.y + (dx * s + dy * c) * F;
    if (l.a < (l.dur || .36)) { const ax = l.sx - g.x, ay = (l.sy - g.y) / F; l.sx = g.x + ax * c - ay * s; l.sy = g.y + (ax * s + ay * c) * F; } } }

// Cogling: rollt geradeaus. Berühren sich zwei, drehen sie sich gegenseitig schneller. Rückgabe = Tempofaktor
export function cog(N, e, dt) {
  if (!e.ax && !e.ay) { const a = N.rnd() * 6.283; e.ax = Math.cos(a); e.ay = Math.sin(a) * .7; }
  if ((e.gearCd -= dt) <= 0) { e.gearCd = .2; for (const o of N.foes) if (o !== e && o.k === 'cogling' && !o.dead && Math.abs(o.x - e.x) < COG.near && Math.abs(o.y - e.y) < COG.near) { e.whirr = o.whirr = COG.hold; e.gear = o; o.gear = e; break; } }
  return e.whirr > 0 ? COG.fast : 1; }

// Verzahnt und getroffen: der Partner fliegt in Schlagrichtung als Kreisel durch die Menge und rammt, wen er streift
export function top(N, e, dmg, dx, dy) {
  const o = e.gear; e.gear = null; if (o.dead || o.gear !== e || set(N, o)) return; o.gear = null;
  const d = Math.hypot(dx, dy) || 1, w = TOP.speed * (o.strong ? .5 : 1); e.whirr = 0; e.gearCd = o.gearCd = 1;
  o.kx = dx / d * w; o.ky = dy / d * w * .7; o.whirr = o.skid = o.fly = TOP.time; o.flyDmg = dmg * TOP.dmg; o.flown = new Set([o.id, e.id]);
  o.stun = Math.max(o.stun, TOP.time); o.st = 'walk'; o.c = o.turn = 0; N.ev.push({ k:'boing', x:o.x, y:o.y - 20 }); }

// Sootpuff: Rußwolke, in der Frets weniger einstecken. WHUMP pustet sie weg.
export function soot(N, e) {
  if (e.sootCd > 0 || N.soots.length >= SOOT.most) return;
  e.sootCd = SOOT.cd; N.soots.push({ x:e.x, y:e.y, r:SOOT.r, t:SOOT.time }); N.ev.push({ k:'soot', x:e.x, y:e.y - 18 }); }
export const sooted = (N, e) => N.soots.some(s => Math.hypot(e.x - s.x, (e.y - s.y) * 1.3) < s.r);
export function sweep(N, test) { if (!N.soots.length) return; N.soots = N.soots.filter(s => { if (!test(s)) return true; N.ev.push({ k:'sootaway', x:s.x, y:s.y - 18 }); return false; }); }

// Bellbug: läutet mit Vorwarnung. ok = jemand hat ihn rechtzeitig getroffen, dann halten die anderen inne statt zu eilen
export function ding(N, e, ok) {
  e.ring = 0; e.ringCd = BELL.every;
  for (const o of N.foes) { if (o === e || o.dead || Math.hypot(o.x - e.x, (o.y - e.y) * 1.3) > BELL.r) continue;
    if (!ok) o.haste = BELL.haste; else { o.haste = 0; if (o.st !== 'rush' && !set(N, o)) { o.stun = Math.max(o.stun, BELL.pause); o.st = 'walk'; o.c = o.turn = 0; } } }
  N.ev.push({ k:'ding', x:e.x, y:e.y - 24, r:BELL.r, ok }); }
export function toll(N, e, dt) { // läuft beim Gehen: erst warten, dann ausholen (e.ring 0..1), dann läuten
  if (e.ring > 0) { e.ring += dt / BELL.wind; e.vx *= .8; e.vy *= .8; if (e.ring >= 1) ding(N, e, false); return true; }
  if ((e.ringCd -= dt) <= 0) e.ring = .001;
  return false; }

// Clockmoth: springt im Takt 60 Punkte weiter, dazwischen steht sie still
export function flit(N, e, dt, dx, dy, d, ruled = false) { // ruled: (dx, dy) ist schon die Richtung der Traumregel
  if (e.flit > 0) { e.flit--; e.vx = e.fvx; e.vy = e.fvy; return; }
  e.vx = e.vy = 0; if (!e.jump) return;
  let a = Math.atan2(dy, dx) + (N.rnd() - .5) * (ruled ? .3 : 1.8); if (!ruled && (d < MOTH.keep || e.rare || e.gold)) a += (e.id % 2 ? 1 : -1) * 1.8;
  const far = MOTH.hop * (ruled ? Math.min(1, Math.hypot(dx, dy)) : 1); // Copycats: steht Nod, hüpft sie kaum
  const cx = Math.max(ARENA.x0, Math.min(ARENA.x1, e.x + Math.cos(a) * far)), cy = Math.max(ARENA.y0, Math.min(ARENA.y1, e.y + Math.sin(a) * far * .8));
  e.flit = MOTH.steps; e.fvx = (cx - e.x) / (MOTH.steps * dt); e.fvy = (cy - e.y) / (MOTH.steps * dt); e.f = Math.sign(cx - e.x) || e.f;
  N.ev.push({ k:'flit', x:e.x, y:e.y - 20, x2:cx, y2:cy - 20 }); }

// Dawnling: zieht beim Flüchten einen Lichtfaden, in dem Nod schneller läuft
export function glow(N, e, dt) {
  if ((e.trailCd -= dt) > 0 || Math.abs(e.vx) + Math.abs(e.vy) < 25) return;
  e.trailCd = TRAIL.every; if (N.trails.length >= TRAIL.most) N.trails.shift(); N.trails.push({ x:e.x, y:e.y, t:TRAIL.time }); }
export function lit(N) { const n = N.nod; for (const t of N.trails) if (Math.abs(t.x - n.x) < TRAIL.near && Math.abs(t.y - n.y) < TRAIL.near * .7) return true; return false; }

// Springs: der vierte Schlag trifft doppelt. N.coil zählt 0..3
export function coil(N, got, dmg) {
  if (N.coil < 3) { N.coil++; return; }
  N.coil = 0; const P = PILLOW.Springs; N.ev.push({ k:'twang', x:N.nod.x + N.nod.f * 50, y:N.nod.y - 30 });
  if (got.length) N.twice = { t:TWICE.wait, list:got, dmg:dmg * (P.dmg + P.more * level(N)) }; }

// Silk: ein Faden verbindet den Getroffenen mit zwei weiteren, der Schaden springt mit
export function silk(N, list, dmg, L) {
  const P = PILLOW.Silk, seen = new Set([list[0].id]); let from = list[0]; const pts = [from.x, from.y - 20], next = [];
  for (let i = 0; i < SILK.more; i++) {
    let best = null, bd = SILK.range; for (const e of N.foes) { if (e.dead || e.born < .5 || seen.has(e.id)) continue; const d = Math.hypot(e.x - from.x, e.y - from.y); if (d < bd) { bd = d; best = e; } }
    if (!best) break; seen.add(best.id); next.push(best); pts.push(best.x, best.y - 20); from = best; }
  if (!next.length) return;
  N.ev.push({ k:'silk', pts });
  for (const e of next) hurt(N, e, dmg * (P.dmg + P.more * L), { push:0, src:'silk' }); }

// Bells: jeder Besiegte läutet leise und trifft die nächsten zwei (deren Ende läutet nicht weiter)
export function knell(N, e, dmg) { if (N.chimes.length < CHIME.queue) N.chimes.push({ t:CHIME.wait, x:e.x, y:e.y, dmg }); }

// n16 Unravel: ein Faden reißt quer durchs Bild, alle Frets hängen daran und teilen den Schaden
function unravel(N) {
  const y = Math.max(300, Math.min(640, N.nod.y)), id = N.ids++; N.unravelDue = false;
  for (const e of N.foes) { if (e.dead || e.par || e.born < 1) continue; e.knot = id; e.knotT = UNRAVEL.time; e.tangle = false; const w = e.strong ? 2.6 : 1; e.ky = (y - e.y) * 8 / w; if (!e.strong && e.st !== 'rush' && !set(N, e)) { e.stun = Math.max(e.stun, UNRAVEL.hold); e.st = 'walk'; e.c = e.turn = 0; } }
  N.ev.push({ k:'unravel', x:640, y }); }

// w41 Pillow Fort: steht, wo die Ebene beginnt, wächst mit den Treffern und schlägt bei jedem Schlag mit
export const fortAt = (x, y) => ({ x, y, h:1, n:0, r:FORT.r });
export function fort(N, dmg, hits) {
  const b = N.fort; if (!b) return;
  if (hits && ++b.n >= FORT.every && b.h < FORT.most) { b.n = 0; b.h++; b.r = FORT.r + FORT.grow * (b.h - 1); N.ev.push({ k:'fortgrow', x:b.x, y:b.y, h:b.h }); }
  let c = 0; for (const e of N.foes) { const dx = e.x - b.x, dy = e.y - b.y; if (e.dead || Math.hypot(dx, dy * 1.3) > b.r) continue; const d = Math.hypot(dx, dy) || 1; if (hurt(N, e, dmg * (FORT.dmg + FORT.more * b.h), { dx:dx / d, dy:dy / d * .6, push:200, src:'fort' })) c++; }
  if (c) N.ev.push({ k:'fort', x:b.x, y:b.y, r:b.r, h:b.h }); }

// w42 Every Pillow at Once: jeder WHUMP wechselt die Art des Kissens, die Füllung bleibt
export function morph(N) { N.form = FORMS[(FORMS.indexOf(N.form) + 1) % FORMS.length]; N.ev.push({ k:'form', form:N.form, x:N.nod.x, y:N.nod.y - 60 }); }

// Verblassen und alles, was zeitversetzt trifft
const fade = (list, dt) => { let k = 0; for (const s of list) if ((s.t -= dt) > 0) list[k++] = s; list.length = k; };
export function later(N, dt) {
  if (N.soots.length) fade(N.soots, dt);
  if (N.trails.length) fade(N.trails, dt);
  const t = N.twice; if (t && (t.t -= dt) <= 0) { N.twice = null; for (const e of t.list) if (!e.dead) hurt(N, e, t.dmg, { dx:N.nod.f, push:220, src:'twang' }); }
  if (N.chimes.length) { const due = N.chimes.filter(c => (c.t -= dt) <= 0); if (due.length) { N.chimes = N.chimes.filter(c => c.t > 0);
      for (const c of due) { let a = null, b = null, ad = CHIME.range, bd = CHIME.range;
        for (const e of N.foes) { if (e.dead || e.born < .5) continue; const d = Math.hypot(e.x - c.x, e.y - c.y); if (d < ad) { b = a; bd = ad; a = e; ad = d; } else if (d < bd) { b = e; bd = d; } }
        for (const e of [a, b]) if (e) { N.ev.push({ k:'chime', x:c.x, y:c.y - 20, x2:e.x, y2:e.y - 20 }); hurt(N, e, c.dmg, { push:0, src:'bell' }); } } } }
  if (N.starCd > 0) N.starCd -= dt;
  if (N.starDue && N.starCd <= 0 && has(N, 'Starthread')) star(N);
  if (N.unravelDue) unravel(N); }

// Starthread: jeder Besiegte hinterlässt einen Stern (N.stars 0..4), nach fünf fällt eine Sternschnuppe
export function sparkle(N, e, dmg) { N.starAt = { x:e.x, y:e.y, dmg }; if (N.stars < STARS.need - 1) N.stars++; else N.starDue = true; }
function star(N) {
  const s = N.starAt, big = N.foes.find(e => !e.dead && e.strong && e.born >= 1), x = big ? big.x : s.x, y = big ? big.y : s.y;
  N.starDue = false; N.stars = 0; N.starCd = STARS.cool; N.ev.push({ k:'starfall', x, y, r:STARS.r });
  for (const e of N.foes) { const dx = e.x - x, dy = e.y - y; if (e.dead || Math.hypot(dx, dy * 1.3) > STARS.r + e.z * 10) continue; const d = Math.hypot(dx, dy) || 1; hurt(N, e, s.dmg, { dx:dx / d, dy:dy / d * .6, push:300, src:'star' }); }
  const b = N.chest; if (b?.on && Math.hypot(b.x - x, (b.y - y) * 1.3) < STARS.r) hitChest(N); }
