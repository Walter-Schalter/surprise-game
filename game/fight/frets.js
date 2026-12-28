// Verhalten der Frets. Jeder Fret ist ein kleiner Zustand mit Uhr: st = Zustand, c = Zeit darin.
// Gemeinsam: warten → ausholen (sichtbare Warnung) → angreifen → verschnaufen. Rückgabe true = kann gerade treffen.
// Jede Art läuft, zielt und greift auf ihre eigene Weise an.
import { MATERIALS } from '../core/data.js';
export const KINDS = ['bunny', 'sock', 'wool', 'down', 'button'];
export const INFO = { // hp Leben, v Tempo, r Körper, near Abstand für Angriff, tell Warnzeit, rush Tempo und Dauer, rest Pause, sit Verschnaufen, n Beute, light Rückstoß
  bunny: { mat:'Fluff', hp:1, v:46, r:22, near:125, tell:.6, rush:300, len:.34, rest:2.6, sit:.45, light:1.15, n:1, hop:1 },  // hüpft in kleinen Gruppen
  sock: { mat:'Sock', hp:1.25, v:34, r:22, near:215, tell:.7, rush:470, len:.42, rest:3, sit:.8, light:1, n:1 },          // kriecht, duckt sich, springt vor
  wool: { mat:'Wool', hp:1.6, v:40, r:26, near:330, tell:.85, rush:330, len:1.15, rest:2.8, sit:.9, light:.8, n:1 },       // rollt geradeaus, hinterlässt Faden
  down: { mat:'Feather', hp:.85, v:78, r:21, near:150, tell:.6, rush:330, len:.4, rest:2.4, sit:1, light:1.25, n:1, hop:1 }, // flattert, weicht aus, landet kurz
  button: { mat:'Button', hp:2.1, v:26, r:26, near:170, tell:.75, rush:360, len:.45, rest:3.2, sit:.9, light:.65, n:1 } };  // vorne gepanzert, hinten weich
export const ARMOR = { front:.45, back:1.5, turn:1.1 };  // Buttonbug
export const DODGE = { range:135, chance:.5, cd:2.5, push:430 }; // Downling
export const LINT = { every:.09, life:1.2, near:24, slow:.65 };  // Faden der Woolly
// Auf den ersten Ebenen dauert das Ausholen länger (Ebene 1 rund 1,5-fach, ab Ebene 5 normal), damit man das Ausweichen lernt
export const LEARN = { until:5, more:.12 };
// Der neueste Fret ist am häufigsten, alte bleiben dabei.
export function mix(floor) { const k = KINDS.filter((_, i) => MATERIALS[i][2] <= floor); return k.map((id, i) => [id, i === k.length - 1 ? 3 : i === k.length - 2 ? 2 : 1.4]); }
export const choose = (N, w) => { let s = 0; for (const x of w) s += x[1]; let r = N.rnd() * s; for (const [id, p] of w) if ((r -= p) <= 0) return id; return w[0][0]; };

// Neue Laufrichtung: dem Anführer der Gruppe nach, sonst herumstreunen oder auf Nod zu
function steer(N, e, dx, dy, d) {
  const I = INFO[e.k], R = N.rnd; e.turn = e.c + .7 + R() * 1.3;
  if (e.k === 'bunny' && !e.pack && R() < .6) { let bd = 230; for (const o of N.foes) if (o.k === 'bunny' && o.id < e.id && !o.dead) { const q = Math.hypot(o.x - e.x, o.y - e.y); if (q < bd) { bd = q; e.pack = o.id; } } }
  const lead = e.pack && N.foes.find(o => o.id === e.pack && !o.dead);
  if (lead) { const lx = lead.x - e.x, ly = lead.y - e.y, q = Math.hypot(lx, ly) || 1; if (q > 58) { e.ax = lx / q; e.ay = ly / q * .7; e.turn = e.c + .35; } else { e.ax = lead.ax; e.ay = lead.ay; e.turn = e.c + .3 + R() * .4; } return; }
  e.pack = 0;
  const near = d < I.near * 2.2 && R() < N.nerve, a = near || e.k === 'button' && R() < .7 ? Math.atan2(dy, dx) + (R() - .5) * (e.k === 'button' ? .6 : 1.2) : R() * 6.283; e.ax = Math.cos(a); e.ay = Math.sin(a) * .7; }

function walk(N, e, dt, dx, dy, d) {
  const I = INFO[e.k]; if (e.c > e.turn) steer(N, e, dx, dy, d);
  let ax = e.ax, ay = e.ay, pace = 1;
  if (e.k === 'bunny') pace = Math.max(0, Math.sin(e.p * 5)) * 1.7;                                        // Hüpfer
  else if (e.k === 'sock') { pace = .45 + Math.max(0, Math.sin(e.p * 3.2)) * 1.1; ay += Math.sin(e.p * 2.3) * .45; } // Kriechen in Schlangen
  else if (e.k === 'down') { const w = Math.sin(e.p * 9) * .9 + Math.sin(e.p * 4.1) * .5; ax += -e.ay * w; ay += e.ax * w; } // Flattern
  e.vx += (ax * I.v * pace - e.vx) * 6 * dt; e.vy += (ay * I.v * pace - e.vy) * 6 * dt;
  if (e.k === 'button') { if (e.faceT <= 0 && Math.abs(dx) > 8 && Math.sign(dx) !== e.f) { e.f = Math.sign(dx); e.faceT = ARMOR.turn; } } // dreht sich träge
  else if (Math.abs(e.vx) > 6) e.f = Math.sign(e.vx);
  // Downling: weicht dem Ausholen aus
  if (e.k === 'down' && e.dodge <= 0 && N.nod.sw < .05 && d < DODGE.range) { e.dodge = DODGE.cd; if (N.rnd() < DODGE.chance) { const s = N.rnd() < .5 ? -1 : 1; e.kx += (-dx / d * .6 - dy / d * s) * DODGE.push; e.ky += (-dy / d * .6 + dx / d * s) * DODGE.push * .7; N.ev.push({ k:'flutter', x:e.x, y:e.y - 20, id:e.id }); } }
  e.cd -= dt; if (e.cd <= 0 && d < I.near && N.busy < N.maxBusy) { e.st = 'tell'; e.c = 0; e.f = Math.sign(dx) || 1; e.faceT = ARMOR.turn; N.ev.push({ k:'tell', x:e.x, y:e.y, id:e.id }); } }

function launch(N, e, d) {
  e.st = 'rush'; e.c = 0; e.lintT = 0; e.bounced = false;
  e.leap = Math.max(100, Math.min(270, d + 45)) / INFO.sock.len; // Sockling landet kurz hinter Nod
  N.ev.push({ k:'rush', x:e.x, y:e.y, kind:e.k }); }

function rush(N, e, dt) {
  const I = INFO[e.k]; let v = I.rush * Math.min(1, (I.len - e.c) / I.len * 1.8 + .2);
  if (e.k === 'sock') v = e.leap;                                   // ein Satz mit festem Ziel
  else if (e.k === 'down') { const a = e.curve * dt, x = e.tx; e.tx = x * Math.cos(a) - e.ty * Math.sin(a); e.ty = x * Math.sin(a) + e.ty * Math.cos(a); } // Bogenflug
  else if (e.k === 'wool') {                                        // rollt geradeaus, prallt einmal ab
    if (!e.bounced && (e.x <= 48 && e.tx < 0 || e.x >= 1232 && e.tx > 0)) { e.tx = -e.tx; e.bounced = true; e.f = -e.f; } else if (!e.bounced && (e.y <= 240 && e.ty < 0 || e.y >= 698 && e.ty > 0)) { e.ty = -e.ty; e.bounced = true; }
    if ((e.lintT -= dt) <= 0) { e.lintT = LINT.every; N.lint.push({ x:e.x, y:e.y, t:LINT.life }); N.ev.push({ k:'dust', x:e.x, y:e.y - 2 }); } }
  e.vx = e.tx * v; e.vy = e.ty * v;
  if (e.c >= I.len) { e.st = 'rest'; e.c = 0; if (e.k === 'sock') { e.vx = e.vy = 0; N.ev.push({ k:'dust', x:e.x, y:e.y }); } } }

export function act(N, e, dt) {
  const I = INFO[e.k], nod = N.nod, dx = nod.x - e.x, dy = nod.y - e.y, d = Math.hypot(dx, dy) || 1; e.c += dt; e.dodge -= dt; e.faceT -= dt;
  if (e.stun > 0) { e.stun -= dt; e.vx *= .86; e.vy *= .86; return false; }
  if (e.st === 'walk') { walk(N, e, dt, dx, dy, d); return false; }
  if (e.st === 'tell') { e.c -= dt * (1 - 1 / (1 + LEARN.more * Math.max(0, LEARN.until - N.floor))); e.vx *= .8; e.vy *= .8; if (e.c < I.tell * .75) { e.tx = dx / d; e.ty = dy / d; e.f = Math.sign(dx) || 1; e.curve = (N.rnd() < .5 ? -1 : 1) * 2.4; if (e.k === 'down') { const a = -e.curve * I.len * .45, x = e.tx; e.tx = x * Math.cos(a) - e.ty * Math.sin(a); e.ty = x * Math.sin(a) + e.ty * Math.cos(a); } } if (e.c >= I.tell) launch(N, e, d); return false; }
  if (e.st === 'rush') { rush(N, e, dt); return true; }
  e.vx *= .85; e.vy *= .85; if (e.c > I.sit) { e.st = 'walk'; e.c = e.turn = 0; e.cd = I.rest * (.7 + N.rnd() * .6) / N.nerve; } return false; }

// Faden: verblasst mit der Zeit, wer darüber läuft, wird langsamer
export function lint(N, dt) {
  for (const l of N.lint) { const was = l.t; l.t -= dt; if (was > .6 && l.t <= .6) N.ev.push({ k:'dust', x:l.x, y:l.y - 2 }); }
  if (N.lint.length && N.lint[0].t <= 0) N.lint = N.lint.filter(l => l.t > 0); }
export const snagged = N => N.lint.some(l => Math.abs(l.x - N.nod.x) < LINT.near && Math.abs(l.y - N.nod.y) < LINT.near * .7);
