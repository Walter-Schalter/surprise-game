// Ganz selten platzt ein Fret beim letzten Schlag nicht, sondern schläft ein, und Nod kann ihn mit nach Hause nehmen.
// Ob es heute Nacht passiert, entscheidet home/ (createNight: adopt, home). Der Schläfer ist kein Gegner mehr,
// darum kann ihm nichts passieren, und er blockiert weder den Schlag noch die Falltür
import { ARENA, HOLE } from './hit.js';

export const ADOPT = { from:6, reach:70, hold:.5, yawn:.9, clear:130 };
export const cot = (adopt) => adopt ? { state:'wait', s:null, kind:null, t:0, near:0 } : null;

// Der letzte Schlag: Passt der Fret, legt er sich schlafen, statt zu platzen
export function lull(N, e) {
  const P = N.pet; if (P.state !== 'wait' || N.t < ADOPT.from || e.strong || e.gold || e.rare || e.par || e.treat || e.doomed || e.huge || e.guard || N.home.has(e.k)) return false;
  let x = Math.max(ARENA.x0 + 30, Math.min(ARENA.x1 - 30, e.x)), y = Math.max(ARENA.y0 + 20, Math.min(ARENA.y1 - 20, e.y));
  const d = Math.hypot(x - HOLE.x, (y - HOLE.y) * 1.3); if (d < ADOPT.clear) { const a = d > 1 ? Math.atan2((y - HOLE.y) * 1.3, x - HOLE.x) : 2.6; x = HOLE.x + Math.cos(a) * ADOPT.clear; y = HOLE.y + Math.sin(a) * ADOPT.clear / 1.3; } // nicht auf der Falltür
  P.s = { ...e, dead:false, x, y, px:x, py:y, hp:e.max, born:1, st:'walk', c:0, turn:0, vx:0, vy:0, kx:0, ky:0, stun:0, hit:0, sleep:1e9, blink:0, hop:0, float:0, flip:0, bub:false, ballT:0, hopT:0, heap:0, skid:0, sopped:0, hush:0, drowsy:0, glueT:0, aim:false, mark:false, mate:null, carried:false };
  P.state = 'sleep'; P.kind = e.k; e.dead = true; N.ev.push({ k:'adopt', stage:'sleep', kind:e.k, x, y }); return true; }

// Bleibt Nod kurz bei ihm, hebt er ihn auf
export function cradle(N, dt) {
  const P = N.pet; if (P?.state !== 'sleep') return;
  const s = P.s, n = N.nod; s.p += dt; if ((P.t += dt) < ADOPT.yawn) return; // erst gähnt er und setzt sich
  P.near = Math.hypot(n.x - s.x, (n.y - s.y) * 1.3) < ADOPT.reach ? P.near + dt : 0;
  if (P.near >= ADOPT.hold) { P.state = 'carry'; s.carried = true; N.adopted = P.kind; N.ev.push({ k:'adopt', stage:'take', kind:P.kind, x:s.x, y:s.y }); } }
