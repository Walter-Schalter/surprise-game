// Verhalten der Frets. Jeder Fret ist ein kleiner Zustand mit Uhr: st = Zustand, c = Zeit darin.
// Gemeinsam: warten → ausholen (sichtbare Warnung) → angreifen → verschnaufen. Rückgabe true = kann gerade treffen.
// Jede Art läuft, zielt und greift auf ihre eigene Weise an.
import { ARENA } from './hit.js'; import { MATERIALS } from '../core/data.js'; import { LAND, puff, wax } from './world2.js'; import { CHALK, SPONGE, chalk, wet } from './world3.js'; import { blow, HEAP, CHUTE } from './world4.js'; import { cog, soot, toll, flit, glow, COG, MOTH } from './world5.js'; import { deep, deepMix } from './deep.js'; import { LATE, AIM } from './late.js'; import { ruleWalk, BACK } from './rules.js';
export const KINDS = MATERIALS.map(m => m[3]); // nur die Frets der gebauten Welten
export const INFO = { // hp Leben, v Tempo, r Körper, near Abstand für Angriff, tell Warnzeit, rush Tempo und Dauer, rest Pause, sit Verschnaufen, n Beute, light Rückstoß
  bunny: { mat:'Fluff', hp:1, v:46, r:22, near:125, tell:.6, rush:300, len:.34, rest:2.6, sit:.45, light:1.15, n:1, hop:1 },  // hüpft in kleinen Gruppen
  sock: { mat:'Sock', hp:1.25, v:34, r:22, near:215, tell:.7, rush:470, len:.42, rest:3, sit:.8, light:1, n:1 },          // kriecht, duckt sich, springt vor
  wool: { mat:'Wool', hp:1.6, v:40, r:26, near:330, tell:.85, rush:330, len:1.15, rest:2.8, sit:.9, light:.8, n:1 },       // rollt geradeaus, hinterlässt Faden
  down: { mat:'Feather', hp:.85, v:78, r:21, near:150, tell:.6, rush:330, len:.4, rest:2.4, sit:1, light:1.25, n:1, hop:1 }, // flattert, weicht aus, landet kurz
  button: { mat:'Button', hp:2.1, v:26, r:26, near:170, tell:.75, rush:360, len:.45, rest:3.2, sit:.9, light:.65, n:1 },     // vorne gepanzert, hinten weich
  // Welt 2
  towelin: { mat:'Linen', hp:1.4, v:38, r:25, near:175, tell:.8, rush:370, len:.65, rest:2.9, sit:.9, light:.9, n:1 },       // wickelt sich ein, schleudert im Bogen
  popper: { mat:'Popcorn', hp:1, v:44, r:21, near:250, tell:.75, rush:0, len:.6, rest:2.8, sit:.7, light:1.2, n:1, hop:1 }, // zittert, springt, landet mit Ring
  lavendling: { mat:'Lavender', hp:1.15, v:46, r:22, near:270, tell:.8, rush:0, len:.2, rest:3.6, sit:.8, light:1.1, n:1 },  // weicht zurück, bläst eine Duftwolke
  corky: { mat:'Cork', hp:1.5, v:36, r:22, near:370, tell:.75, rush:540, len:.95, rest:3, sit:.9, light:1.1, n:1 },         // saust gerade los, prallt ab
  waxbee: { mat:'Beeswax', hp:.85, v:92, r:20, near:210, tell:.6, rush:430, len:.42, rest:2.4, sit:.8, light:1.3, n:1 },  // kreist, sticht herab, tropft Wachs
  // Welt 3
  spongle: { mat:'Sponge', hp:1.6, v:42, r:25, near:170, tell:.75, rush:330, len:.45, rest:3, sit:.9, light:.7, n:1 },        // saugt sich voll, wird dick und träge
  chalkie: { mat:'Chalk', hp:1, v:66, r:20, near:230, tell:.65, rush:420, len:.55, rest:2.6, sit:.7, light:1.2, n:1 },        // zieht Striche, auf denen alles schneller ist
  paperduck: { mat:'Paper', hp:.8, v:70, r:21, near:240, tell:.7, rush:360, len:.7, rest:2.8, sit:.8, light:1.35, n:1 },     // gleitet, klappt bei Treffern um
  satchel: { mat:'Leather', hp:2.2, v:24, r:27, near:165, tell:.8, rush:320, len:.5, rest:3.2, sit:1, light:.55, n:1 },      // zieht sich zurück, schiebt Kleine vor sich her
  atlas: { mat:'Canvas', hp:2, v:40, r:28, near:250, tell:.75, rush:400, len:.6, rest:3, sit:.9, light:.7, n:1 },          // läuft seitwärts, klappt seine Karte auf
  // Welt 4
  leafling: { mat:'Leaves', hp:1, v:52, r:21, near:140, tell:.65, rush:340, len:.38, rest:2.6, sit:.7, light:1.35, n:1 },   // Zickzack, sammelt sich zu Haufen
  dandel: { mat:'Seed Down', hp:1.2, v:34, r:23, near:330, tell:.85, rush:0, len:.4, rest:4, sit:1, light:1, n:1 },         // pustet Schirmchen
  kitebat: { mat:'Sailcloth', hp:1.1, v:90, r:22, near:220, tell:.8, rush:450, len:.5, rest:2.8, sit:.9, light:1.1, n:1 }, // kreist an seiner Schnur, stürzt herab
  ropeworm: { mat:'Rope', hp:1.6, v:42, r:23, near:150, tell:.7, rush:360, len:.55, rest:2.8, sit:.8, light:.85, n:1 },     // hängt sich an Nachbarn und schwingt
  balloony: { mat:'Rubber', hp:1.4, v:38, r:26, near:240, tell:.9, rush:0, len:.8, rest:3.2, sit:.9, light:1.25, n:1 },   // bläst sich auf, plumpst, federt
  // Welt 5
  cogling: { mat:'Springs', hp:1.35, v:62, r:22, near:155, tell:.7, rush:390, len:.48, rest:2.8, sit:.7, light:1, n:1 },   // rollt geradeaus, zu zweit schneller
  sootpuff: { mat:'Velvet', hp:1.1, v:46, r:22, near:130, tell:.65, rush:310, len:.38, rest:2.6, sit:.6, light:1.2, n:1, hop:1 }, // hüpft, macht Rußwolken
  bellbug: { mat:'Bells', hp:1.7, v:34, r:23, near:0, tell:.8, rush:0, len:.4, rest:3, sit:.8, light:.8, n:1 },             // läutet, greift nie selbst an
  clockmoth: { mat:'Silk', hp:1, v:60, r:21, near:165, tell:.7, rush:400, len:.38, rest:2.8, sit:.8, light:1.25, n:1 },     // springt im Takt
  dawnling: { mat:'Starthread', hp:1.5, v:82, r:22, near:0, tell:.8, rush:0, len:.4, rest:3, sit:.8, light:1.1, n:1 } };    // flieht und zieht Licht
export const BALLOON = { high:110, hops:[[.8, 110, 70], [.4, 52, 52], [.28, 24, 40]] }; // je Sprung: Dauer, Höhe, Ring beim Aufprall
export const ROPE = { near:100, hold:46, whirl:72, spin:13 };
export const KITE_BAT = { radius:80, far:260, creep:45 };
export const DUCK = { flip:.8 };
export const SATCHEL = { front:.35, hide:1.8, every:5, near:220, push:130, reach:56 };
export const ATLAS = { open:2.5, every:6, near:120, ward:.5, lane:60 };
export const ARMOR = { front:.45, back:1.5, turn:1.1 };  // Buttonbug
export const DODGE = { range:135, chance:.5, cd:2.5, push:430 }; // Downling
export const LINT = { every:.09, life:1.2, near:24, slow:.65 };  // Faden der Woolly
// Auf den ersten Ebenen dauert das Ausholen länger (Ebene 1 rund 1,5-fach, ab Ebene 5 normal), damit man das Ausweichen lernt
export const LEARN = { until:5, more:.12 };
// Gemütliche Menge: Die Frets trippeln langsam, die meisten haben es nicht auf Nod abgesehen
export const CALM = { pace:.65, hunt:.4, kinds:new Set(['bunny', 'sock', 'wool', 'down', 'button', 'towelin', 'popper', 'lavendling', 'corky', 'waxbee', 'spongle', 'chalkie', 'paperduck', 'atlas', 'leafling', 'dandel', 'kitebat', 'ropeworm', 'balloony', 'sootpuff', 'bellbug']) };
const calm = (N, e) => CALM.kinds.has(e.k) && !e.rare && !e.gold && !e.guard && !N.tw.border && !N.tw.copycat && !N.tw.backwards;
// Beim Bummeln halten sie sich vom Rand weg, sonst sammeln sie sich an den Wänden
function inward(e, a) { const x = Math.cos(a) + (e.x < ARENA.x0 + 60 ? 1 : e.x > ARENA.x1 - 60 ? -1 : 0), y = Math.sin(a) + (e.y < ARENA.y0 + 45 ? 1 : e.y > ARENA.y1 - 45 ? -1 : 0); return Math.atan2(y, x); }
// Bis Ebene 10 dauert jedes Ausholen mindestens so lange, damit man jeden Angriff kommen sieht
export const WARN = { min:1, until:10, late:.8, from:25 };
export const tellSlow = (floor, tell) => Math.max(floor <= WARN.until ? WARN.min / tell : floor > WARN.from ? WARN.late / tell : 1, 1 + LEARN.more * Math.max(0, LEARN.until - floor));
// Der neueste Fret ist am häufigsten, alte bleiben dabei.
// Ab der siebten Art mischen nur die sechs neuesten, dazu je Ebene eine zufällige alte.
export function mix(floor, rnd) { if (deep(floor)) return deepMix(floor); const all = KINDS.filter((_, i) => MATERIALS[i][2] <= floor), k = all.length > 6 ? [all[rnd() * (all.length - 6) | 0], ...all.slice(-6)] : all; return k.map((id, i) => [id, i === k.length - 1 ? 3 : i === k.length - 2 ? 2 : 1.4]); }
export const choose = (N, w) => { let s = 0; for (const x of w) s += x[1]; let r = N.rnd() * s; for (const [id, p] of w) if ((r -= p) <= 0) return id; return w[0][0]; };

// Neue Laufrichtung: dem Anführer der Gruppe nach, sonst herumstreunen oder auf Nod zu
function steer(N, e, dx, dy, d) {
  const I = INFO[e.k], R = N.rnd; e.turn = e.c + .7 + R() * 1.3;
  if (e.k === 'bunny' && !e.pack && R() < .6) { let bd = 230; for (const o of N.foes) if (o.k === 'bunny' && o.id < e.id && !o.dead) { const q = Math.hypot(o.x - e.x, o.y - e.y); if (q < bd) { bd = q; e.pack = o.id; } } }
  const lead = e.pack && N.foes.find(o => o.id === e.pack && !o.dead);
  if (lead) { const lx = lead.x - e.x, ly = lead.y - e.y, q = Math.hypot(lx, ly) || 1; if (q > 58) { e.ax = lx / q; e.ay = ly / q * .7; e.turn = e.c + .35; } else { e.ax = lead.ax; e.ay = lead.ay; e.turn = e.c + .3 + R() * .4; } return; }
  e.pack = 0;
  const near = d < I.near * 2.2 && R() < N.nerve * CALM.hunt; let a = near || e.k === 'button' && R() < .7 ? Math.atan2(dy, dx) + (R() - .5) * (e.k === 'button' ? .6 : 1.2) : R() * 6.283; if (!near && calm(N, e)) { a = inward(e, a); if (N.moon && R() < .75) a = Math.atan2((N.moon.y - e.y) * 1.4, N.moon.x - e.x) + (a % 1 - .5) * 1.2; } /* sie baden gern im Mondlicht */ e.ax = Math.cos(a); e.ay = Math.sin(a) * .7; }

function walk(N, e, dt, dx, dy, d) {
  const I = INFO[e.k]; if (e.c > e.turn && e.k !== 'cogling') steer(N, e, dx, dy, d);
  let ax = e.ax, ay = e.ay, pace = 1;
  if (e.k === 'bunny') pace = Math.max(0, Math.sin(e.p * 5)) * 1.7;                                        // Hüpfer
  else if (e.k === 'sock') { pace = .45 + Math.max(0, Math.sin(e.p * 3.2)) * 1.1; ay += Math.sin(e.p * 2.3) * .45; } // Kriechen in Schlangen
  else if (e.k === 'down') { const w = Math.sin(e.p * 9) * .9 + Math.sin(e.p * 4.1) * .5; ax += -e.ay * w; ay += e.ax * w; } // Flattern
  else if (e.k === 'towelin') pace = .6 + Math.abs(Math.sin(e.p * 4)) * .7;                                // Watscheln
  else if (e.k === 'popper') pace = Math.max(0, Math.sin(e.p * 6)) * 1.6;
  else if (e.k === 'lavendling' && d < 175) { ax = -dx / d; ay = -dy / d; pace = 1.5; }                                // hält Abstand
  else if (e.k === 'waxbee' && d < 330) { const s = e.id % 2 ? 1 : -1, pull = (d - 180) / 180; ax = -dy / d * s + dx / d * pull; ay = dx / d * s + dy / d * pull; } // kreist um Nod
  else if (e.k === 'spongle') pace = (.8 + Math.abs(Math.sin(e.p * 3)) * .4) * (1 - SPONGE.slow * e.soak);
  else if (e.k === 'paperduck') { const w = Math.sin(e.p * 2.2) * .7; ax += -e.ay * w; ay += e.ax * w; }         // weiter Gleitflug
  else if (e.k === 'satchel') { if (e.hide > 0) pace = 0; else if (e.hideCd <= 0 && d < SATCHEL.near) { e.hide = SATCHEL.hide; e.hideCd = SATCHEL.every; N.ev.push({ k:'hide', x:e.x, y:e.y - 20, id:e.id }); } else shove(N, e, dt); }
  else if (e.k === 'atlas') { ax = d < I.near * 2.2 ? Math.sign(dx) : Math.sign(e.ax) || 1; ay = Math.abs(dy) > ATLAS.lane * .6 ? Math.sign(dy) * .22 : 0; // immer seitwärts
    if (e.mapCd <= 0 && d < 320) { e.map = ATLAS.open; e.mapCd = ATLAS.every; N.ev.push({ k:'map', x:e.x, y:e.y - 30, id:e.id }); } }
  else if (e.k === 'leafling') { const w = Math.sin(e.p * 4) > 0 ? .85 : -.85; ax += -e.ay * w; ay += e.ax * w; gather(N, e, dt); if (e.heap > HEAP.full) { ax = e.tx; ay = e.ty; pace = .35; } }
  else if (e.k === 'dandel') { if (d < 210) { ax = -dx / d; ay = -dy / d; } if (e.seeds < CHUTE.seeds && (e.regrow += dt) >= CHUTE.regrow) { e.regrow = 0; e.seeds++; } }
  else if (e.k === 'kitebat') { if (d > KITE_BAT.far) { e.hx += dx / d * KITE_BAT.creep * dt; e.hy += dy / d * KITE_BAT.creep * dt; }
    const a = e.p * 1.7 + e.id, tx = e.hx + Math.cos(a) * KITE_BAT.radius - e.x, ty = e.hy + Math.sin(a) * KITE_BAT.radius * .6 - e.y, q = Math.hypot(tx, ty) || 1; ax = tx / q; ay = ty / q; pace = Math.min(2.2, q / 40); }
  else if (e.k === 'ropeworm') { const m = mate(N, e, dt); if (m) { const a = e.p * 3.2 + e.id, tx = m.x + Math.cos(a) * ROPE.hold - e.x, ty = m.y + Math.sin(a) * ROPE.hold * .6 - e.y; e.vx += (tx * 7 - e.vx) * 8 * dt; e.vy += (ty * 7 - e.vy) * 8 * dt; ax = ay = 0; pace = 0; } }
  else if (e.k === 'balloony') pace = .7 + Math.abs(Math.sin(e.p * 2.4)) * .5;
  else if (e.k === 'cogling') { pace = cog(N, e, dt); ax = e.ax; ay = e.ay; }
  else if (e.k === 'sootpuff') pace = Math.max(0, Math.sin(e.p * 5)) * 1.7;
  else if (e.k === 'bellbug') { if (toll(N, e, dt)) return; }                                               // steht zum Läuten still
  else if (e.k === 'clockmoth') { if (!e.rare && !e.gold && (N.tw.border || N.tw.copycat || N.tw.backwards && d < BACK.flee)) { ruleWalk(N, e, ax, ay, 1, dx, dy, d); flit(N, e, dt, N.wx, N.wy, 0, true); } else flit(N, e, dt, dx, dy, d); }
  else if (e.k === 'dawnling') { if (d < 340) { const w = Math.sin(e.p * 2.2) * .7; ax = -dx / d - dy / d * w + (e.x < 130 ? 1.2 : e.x > 1150 ? -1.2 : 0); ay = -dy / d + dx / d * w + (e.y < 300 ? 1 : e.y > 640 ? -1 : 0); } glow(N, e, dt); }
  if (N.tw.border || N.tw.backwards || N.tw.copycat) { pace = ruleWalk(N, e, ax, ay, pace, dx, dy, d); ax = N.wx; ay = N.wy; } // Traumregeln, die das Laufen ändern
  // n11: seltene Frets laufen weg und verschwinden nach einer Weile wieder
  if (e.rare || e.gold) { if (d < 260) { ax = -dx / d; ay = -dy / d; } pace = 1.5; }
  // Goldener Ausreißer: flitzt vor Nod davon und biegt vor der Wand ab, statt in der Ecke zu hängen
  if (e.treat === 'gold') { const wx = e.x < ARENA.x0 + 100 ? 1 : e.x > ARENA.x1 - 100 ? -1 : 0, wy = e.y < ARENA.y0 + 70 ? 1 : e.y > ARENA.y1 - 70 ? -1 : 0, x = ax + wx * 1.5, y = ay + wy * 1.5, q = Math.hypot(x, y) || 1; ax = x / q; ay = y / q; pace = d < 190 ? 2.4 : 1.6; }
  // n8: Wachen eilen zur Truhe
  if (e.guard && N.chest?.on) { const cx = N.chest.x - e.x, cy = N.chest.y - e.y, q = Math.hypot(cx, cy); if (q > 150) { ax = cx / q; ay = cy / q; pace = 2.2; } else e.guard = false; }
  if (!(e.k === 'ropeworm' && e.hold) && e.k !== 'clockmoth') { const slow = calm(N, e); if (slow && N.moon) pace *= 1.35; if (slow) { if (e.x < ARENA.x0 + 46 && ax < 0 || e.x > ARENA.x1 - 46 && ax > 0) { ax = -ax; e.ax = -e.ax; } if (e.y < ARENA.y0 + 36 && ay < 0 || e.y > ARENA.y1 - 36 && ay > 0) { ay = -ay; e.ay = -e.ay; } } /* an der Wand kehren sie um */ const v = I.v * pace * (slow ? CALM.pace : 1); e.vx += (ax * v - e.vx) * 6 * dt; e.vy += (ay * v - e.vy) * 6 * dt; }
  if (e.k === 'button') { if (e.faceT <= 0 && Math.abs(dx) > 8 && Math.sign(dx) !== e.f) { e.f = Math.sign(dx); e.faceT = ARMOR.turn; } } // dreht sich träge
  else if (Math.abs(e.vx) > 6) e.f = Math.sign(e.vx);
  // Downling: weicht dem Ausholen aus
  if (e.k === 'down' && e.dodge <= 0 && N.nod.sw < .05 && d < DODGE.range) { e.dodge = DODGE.cd; if (N.rnd() < DODGE.chance) { const s = N.rnd() < .5 ? -1 : 1; e.kx += (-dx / d * .6 - dy / d * s) * DODGE.push; e.ky += (-dy / d * .6 + dx / d * s) * DODGE.push * .7; N.ev.push({ k:'flutter', x:e.x, y:e.y - 20, id:e.id }); } }
  e.cd -= dt; if (e.cd <= 0 && !e.rare && !e.gold && !(e.hide > 0) && !(e.heap > HEAP.full) && (e.k !== 'dandel' || e.seeds > 0) && d < I.near * (1 + LATE.reach * N.press) && (e.k !== 'atlas' || Math.abs(dy) < ATLAS.lane) && N.busy < N.maxBusy) { N.busy++; e.st = 'tell'; e.curve = 0; e.c = 0; e.f = Math.sign(dx) || 1; e.faceT = ARMOR.turn; N.ev.push({ k:'tell', x:e.x, y:e.y, id:e.id }); } }

// Leaflings, die nah beieinander sind, rücken zu einem Haufen zusammen (nur alle paar Schritte nachgesehen)
function gather(N, e, dt) {
  if ((e.heapCd -= dt) <= 0) { e.heapCd = .25; let c = 0, x = 0, y = 0; for (const o of N.foes) { if (o === e || o.k !== 'leafling' || o.dead) continue; const qx = o.x - e.x, qy = o.y - e.y; if (qx < HEAP.near && qx > -HEAP.near && qy < HEAP.near && qy > -HEAP.near) { c++; x += qx; y += qy; } }
    e.crowd = c; if (c) { const q = Math.hypot(x, y) || 1; e.tx = x / q; e.ty = y / q * .7; } }
  e.heap = e.crowd >= 2 ? Math.min(1, e.heap + dt * HEAP.join) : Math.max(0, e.heap - dt * 2); }
// Ropeworm: der Nachbar, an dem er hängt. Ist keiner mehr da, sucht er ab und zu einen neuen.
function mate(N, e, dt) {
  if (e.mate && (e.mate.dead || e.mate.bub)) { e.mate = null; e.hold = 0; }
  if (!e.mate && (e.holdCd -= dt) <= 0) { e.holdCd = 1; let bd = ROPE.near; for (const o of N.foes) { if (o === e || o.dead || o.k === 'ropeworm' || o.par || o.born < 1) continue; const d = Math.hypot(o.x - e.x, o.y - e.y); if (d < bd) { bd = d; e.mate = o; e.hold = o.id; } } }
  return e.mate; }

// Satchel Snail schiebt Kleinere vor sich her
function shove(N, e, dt) { for (const o of N.foes) { const ahead = (o.x - e.x) * e.f; if (!(ahead > 0 && ahead < SATCHEL.reach) || o === e || o.dead || o.strong || o.par || o.k === 'satchel' || o.st === 'rush') continue; if (Math.abs(o.y - e.y) < 26) { o.x += e.f * SATCHEL.push * dt; o.x = Math.max(ARENA.x0 + 2, Math.min(ARENA.x1 - 2, o.x)); } } }

// Spät im Spiel reicht der Satz bis zu Nod: erst schneller, dann auch länger. Steht schon beim Zielen fest, damit die Vorwarnung es zeigen kann.
function stretch(N, e, d) {
  const need = e.k !== 'corky' && e.k !== 'wool' ? Math.max(1, d * AIM.past / (INFO[e.k].rush * INFO[e.k].len * AIM.mean)) : 1;
  e.boost = Math.min(need, 1 + (LATE.far - 1) * N.press); e.long = Math.min(need / e.boost, 1 + (LATE.long - 1) * N.press); }

function launch(N, e, d) {
  e.st = 'rush'; e.c = 0; e.lintT = 0; e.bounced = false;
  if (N.press) d = Math.hypot(e.jx - e.x, e.jy - e.y); // Länge wie beim Festlegen der Richtung, sonst wäre der Pfeil kürzer als der Satz
  e.leap = Math.max(100, Math.min(270 * (1 + (LATE.far - 1) * N.press), d + 45)) / INFO.sock.len; // Sockling landet kurz hinter Nod
  e.bounces = 0; e.air = 0; e.sx = e.x; e.sy = e.y;
  if (e.k === 'lavendling') puff(N, e.x + e.tx * 20, e.y - 6, e.tx, e.ty);
  if (e.k === 'dandel') blow(N, e, e.jx, e.jy);
  e.hops = 0;
  N.ev.push({ k:'rush', x:e.x, y:e.y, kind:e.k }); }

// true = kann in diesem Schritt treffen
function rush(N, e, dt) {
  const I = INFO[e.k];
  if (e.k === 'popper') { // Flugbahn zum Landepunkt; in der Luft trifft er niemanden
    e.air = Math.min(1, e.c / I.len); e.x = e.sx + (e.jx - e.sx) * e.air; e.y = e.sy + (e.jy - e.sy) * e.air; e.vx = e.vy = 0;
    if (e.c >= I.len) { e.st = 'rest'; e.c = 0; e.air = 0; e.boom = LAND.r; N.ev.push({ k:'land', x:e.x, y:e.y, r:LAND.r }); }
    return false; }
  if (e.k === 'balloony') return bounce(N, e);
  if (e.k === 'ropeworm' && e.mate && !e.mate.dead) { // wirbelt am Seil um den Nachbarn
    const a = e.c * ROPE.spin + e.id; e.x = e.mate.x + Math.cos(a) * ROPE.whirl; e.y = e.mate.y + Math.sin(a) * ROPE.whirl * .7; e.vx = e.vy = 0; if (e.c >= I.len) { e.st = 'rest'; e.c = 0; } return true; }
  if (e.k === 'lavendling' || e.k === 'dandel') { e.vx *= .8; e.vy *= .8; if (e.c >= I.len) { e.st = 'rest'; e.c = 0; } return false; } const len = I.len * e.long; let v = I.rush * e.boost * Math.min(1, (len - e.c) / len * 1.8 + .2);
  if (e.k === 'sock') v = e.leap;                                   // ein Satz mit festem Ziel
  else if (e.k === 'down' || e.k === 'towelin') { const a = e.curve / e.long * dt, x = e.tx; e.tx = x * Math.cos(a) - e.ty * Math.sin(a); e.ty = x * Math.sin(a) + e.ty * Math.cos(a); } // Bogenflug
  else if (e.k === 'wool') {                                        // rollt geradeaus, prallt einmal ab
    if (!e.bounced && (e.x <= ARENA.x0 + 2 && e.tx < 0 || e.x >= ARENA.x1 - 2 && e.tx > 0)) { e.tx = -e.tx; e.bounced = true; e.f = -e.f; } else if (!e.bounced && (e.y <= ARENA.y0 + 2 && e.ty < 0 || e.y >= ARENA.y1 - 2 && e.ty > 0)) { e.ty = -e.ty; e.bounced = true; }
    if ((e.lintT -= dt) <= 0) { e.lintT = LINT.every; N.lint.push({ x:e.x, y:e.y, t:LINT.life }); N.ev.push({ k:'dust', x:e.x, y:e.y - 2 }); } }
  else if (e.k === 'paperduck') { const a = Math.cos(e.c * 8) * 2.6 * dt, x = e.tx; e.tx = x * Math.cos(a) - e.ty * Math.sin(a); e.ty = x * Math.sin(a) + e.ty * Math.cos(a); } // Schlängelflug
  else if (e.k === 'spongle') v *= 1 - SPONGE.slow * e.soak * .6;
  else if (e.k === 'corky' && e.bounces < 1) { if (e.x <= ARENA.x0 + 2 && e.tx < 0 || e.x >= ARENA.x1 - 2 && e.tx > 0) { e.tx = -e.tx; e.f = -e.f; e.bounces++; N.ev.push({ k:'dust', x:e.x, y:e.y }); } else if (e.y <= ARENA.y0 + 2 && e.ty < 0 || e.y >= ARENA.y1 - 2 && e.ty > 0) { e.ty = -e.ty; e.bounces++; N.ev.push({ k:'dust', x:e.x, y:e.y }); } }
  e.vx = e.tx * v; e.vy = e.ty * v;
  if (e.c >= len) { e.st = 'rest'; e.c = 0; if (e.k === 'sock') { e.vx = e.vy = 0; N.ev.push({ k:'dust', x:e.x, y:e.y }); } else if (e.k === 'waxbee') wax(N, e.x, e.y); }
  return true; }

// Balloony: ein hoher Plumpser zum Ziel, dann federt er zweimal nach
function bounce(N, e) {
  const [len, high, r] = BALLOON.hops[e.hops], u = Math.min(1, e.c / len);
  e.x = e.sx + (e.jx - e.sx) * u; e.y = e.sy + (e.jy - e.sy) * u; e.air = Math.sin(u * Math.PI) * high; e.vx = e.vy = 0;
  if (u >= 1) { e.air = 0; e.boom = r; N.ev.push({ k:'plop', x:e.x, y:e.y, n:e.hops }); e.c = 0; e.sx = e.x; e.sy = e.y;
    if (++e.hops >= BALLOON.hops.length) { e.st = 'rest'; e.hops = 0; e.puff = 0; } else { e.jx = Math.max(ARENA.x0 + 2, Math.min(ARENA.x1 - 2, e.x + (e.jx - N.nod.x) * .2 + e.tx * 40)); e.jy = Math.max(ARENA.y0 + 2, Math.min(ARENA.y1 - 2, e.y + e.ty * 30)); } }
  return false; }

export function act(N, e, dt) {
  const I = INFO[e.k], nod = N.nod, dx = nod.x - e.x, dy = nod.y - e.y, d = Math.hypot(dx, dy) || 1; e.c += dt; e.dodge -= dt; e.faceT -= dt;
  if (e.k === 'cogling') { if (e.whirr > 0) e.whirr -= dt; e.spin += dt * COG.spin * (e.whirr > 0 ? COG.fast * 1.6 : 1) * (e.id % 2 ? 1 : -1); }
  else if (e.k === 'sootpuff') e.sootCd -= dt;
  else if (e.k === 'clockmoth') { const t = N.t / MOTH.beat % 1; e.jump = t < e.tick; e.tick = t; }
  if (e.k === 'spongle') { e.soak = Math.min(1, e.soak + dt / SPONGE.fill * (wet(N, e.x, e.y) ? SPONGE.wet : 1)); e.z = (e.strong ? 1.4 : 1) * (1 + SPONGE.big * e.soak); }
  else if (e.k === 'satchel') { e.hide -= dt; e.hideCd -= dt; }
  else if (e.k === 'atlas') { e.map -= dt; e.mapCd -= dt; }
  else if (e.k === 'chalkie' && Math.hypot(e.vx, e.vy) > 30 && (e.chalkT -= dt) <= 0) { e.chalkT = CHALK.every; chalk(N, e.x, e.y); }
  if (e.stun > 0) { e.stun -= dt; e.vx *= .86; e.vy *= .86; return false; }
  if (e.st === 'walk') { walk(N, e, dt, dx, dy, d); return false; }
  if (e.k === 'balloony' && e.st !== 'rush') e.puff = e.st === 'tell' ? Math.min(1, e.c / I.tell) : Math.max(0, e.puff - dt * 2);
  if (e.st === 'tell') { e.c -= dt * (1 - 1 / tellSlow(N.floor, I.tell)); e.vx *= .8; e.vy *= .8; if (!e.curve) { /* Richtung steht ab dem „!“ fest */ e.tx = dx / d; e.ty = dy / d; e.f = Math.sign(dx) || 1; e.jx = nod.x; e.jy = nod.y; if (!e.curve) e.curve = (N.rnd() < .5 ? -1 : 1) * (e.k === 'towelin' ? 3.4 : 2.4); if (e.k === 'down' || e.k === 'towelin') { const a = -e.curve * I.len * .45, x = e.tx; e.tx = x * Math.cos(a) - e.ty * Math.sin(a); e.ty = x * Math.sin(a) + e.ty * Math.cos(a); } if (e.k === 'atlas') { e.tx = Math.sign(dx) || 1; e.ty = 0; } if (N.press) stretch(N, e, d); } if (e.c >= I.tell) launch(N, e, d); return false; }
  if (e.st === 'rush') return rush(N, e, dt);
  e.vx *= .85; e.vy *= .85; if (e.c > I.sit) { e.st = 'walk'; e.c = e.turn = 0; e.cd = I.rest * (.7 + N.rnd() * .6) / N.nerve * (1 - LATE.rest * N.press); } return false; }

// Faden: verblasst mit der Zeit, wer darüber läuft, wird langsamer
export function lint(N, dt) {
  for (const l of N.lint) { const was = l.t; l.t -= dt; if (was > .6 && l.t <= .6) N.ev.push({ k:'dust', x:l.x, y:l.y - 2 }); }
  if (N.lint.length && N.lint[0].t <= 0) N.lint = N.lint.filter(l => l.t > 0); }
export const snagged = N => N.lint.some(l => Math.abs(l.x - N.nod.x) < LINT.near && Math.abs(l.y - N.nod.y) < LINT.near * .7);
