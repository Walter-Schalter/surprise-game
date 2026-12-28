// Verhalten der Frets. Jeder Fret ist ein kleiner Zustand mit Uhr: st = Zustand, c = Zeit darin.
// Gemeinsam: warten → ausholen (sichtbare Warnung) → angreifen → verschnaufen. Rückgabe true = kann gerade treffen.
import { MATERIALS } from '../core/data.js';
export const KINDS = ['bunny', 'sock', 'wool', 'down', 'button'];
export const INFO = { // hp Leben, v Tempo, r Körper, near Abstand für Angriff, tell Warnzeit, rush Tempo und Dauer, rest Pause, n Beute
  bunny: { mat:'Fluff', hp:1, v:46, r:22, near:125, tell:.6, rush:300, len:.34, rest:2.6, n:1, hop:1 },
  sock: { mat:'Sock', hp:1.25, v:34, r:22, near:215, tell:.7, rush:470, len:.42, rest:3, n:1 },
  wool: { mat:'Wool', hp:1.6, v:40, r:26, near:330, tell:.85, rush:330, len:1.15, rest:2.8, n:1 },
  down: { mat:'Feather', hp:.85, v:78, r:21, near:150, tell:.6, rush:330, len:.4, rest:2.4, n:1, hop:1 },
  button: { mat:'Button', hp:2.1, v:26, r:26, near:170, tell:.75, rush:360, len:.45, rest:3.2, n:1 } };
// Der neueste Fret ist am häufigsten, alte bleiben dabei.
export function mix(floor) { const k = KINDS.filter((_, i) => MATERIALS[i][2] <= floor); return k.map((id, i) => [id, i === k.length - 1 ? 3 : i === k.length - 2 ? 2 : 1.4]); }
export const choose = (N, w) => { let s = 0; for (const x of w) s += x[1]; let r = N.rnd() * s; for (const [id, p] of w) if ((r -= p) <= 0) return id; return w[0][0]; };
export function act(N, e, dt) { const I = INFO[e.k], nod = N.nod, dx = nod.x - e.x, dy = nod.y - e.y, d = Math.hypot(dx, dy) || 1; e.c += dt;
  if (e.stun > 0) { e.stun -= dt; e.vx *= .86; e.vy *= .86; return false; }
  if (e.st === 'walk') { if (e.c > e.turn) { e.turn = e.c + .7 + N.rnd() * 1.3; const near = d < I.near * 2.2 && N.rnd() < N.nerve, a = near ? Math.atan2(dy, dx) + (N.rnd() - .5) * 1.2 : N.rnd() * 6.283; e.ax = Math.cos(a); e.ay = Math.sin(a) * .7; }
    const pace = I.hop ? Math.max(0, Math.sin(e.p * 5)) * 1.7 : 1; e.vx += (e.ax * I.v * pace - e.vx) * 6 * dt; e.vy += (e.ay * I.v * pace - e.vy) * 6 * dt; if (Math.abs(e.vx) > 6) e.f = Math.sign(e.vx);
    e.cd -= dt; if (e.cd <= 0 && d < I.near && N.busy < N.maxBusy) { e.st = 'tell'; e.c = 0; e.f = Math.sign(dx) || 1; N.ev.push({ k:'tell', x:e.x, y:e.y, id:e.id }); } return false; }
  if (e.st === 'tell') { e.vx *= .8; e.vy *= .8; if (e.c < I.tell * .75) { e.tx = dx / d; e.ty = dy / d; e.f = Math.sign(dx) || 1; } if (e.c >= I.tell) { e.st = 'rush'; e.c = 0; N.ev.push({ k:'rush', x:e.x, y:e.y, kind:e.k }); } return false; }
  if (e.st === 'rush') { const v = I.rush * Math.min(1, (I.len - e.c) / I.len * 1.8 + .2); e.vx = e.tx * v; e.vy = e.ty * v; if (e.c >= I.len) { e.st = 'rest'; e.c = 0; } return true; }
  e.vx *= .85; e.vy *= .85; if (e.c > .55) { e.st = 'walk'; e.c = e.turn = 0; e.cd = I.rest * (.7 + N.rnd() * .6) / N.nerve; } return false; }
