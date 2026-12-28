// Aus den gekauften Flicken werden hier die echten Spielwerte. Einzige Stelle, an der das passiert.
import { QUILT, M, WORLDS, LAYOUT } from './data.js';
export const PATCH = Object.fromEntries(QUILT.map(n => [n.id, n]));
// Nur gebaute Flicken erscheinen auf der Decke. Wer einen Flicken baut, trägt ihn hier ein.
export const BUILT = new Set('w1 w2 w3 w4 w5 d1 d2 d3 d4 t1 t2 f1 f2 f4 n1 n4 t3 t6 n0 n30 n31'.split(' '));
QUILT.forEach(n => { if (n.mark === 'Z' && /^(Firmer Stuffing|Quick Wrists|Long Pillowcase|Deeper Breath|Slipper Skates|Fluffier Frets|Neat Stitches|Restless Night)/.test(n.name)) BUILT.add(n.id); });
't4 t7 t8 t9 t11 t13'.split(' ').forEach(id => BUILT.add(id)); // Werkstatt, Aufgabe 04 Teil 2
't15 t17 f14 f16 f19'.split(' ').forEach(id => BUILT.add(id)); // Werkstatt, Aufgabe 04 Teil 3; f12, f13 und f17 erst mit ihrer Wirkung im Kampf
// Kampf-Flicken (Aufgabe 03)
'w6 d5 f3 n2 f5 n3 w8 w9 w10 d8 d6 n5 d9 n7 f8 w13 w16 d10 f11 d11 d12 f7'.split(' ').forEach(id => BUILT.add(id));
'n8 w18 n9 w17 w21 w24 n11 f12 f13 f17'.split(' ').forEach(id => BUILT.add(id)); // Welt 2
'n33 n34 t40 t41 t42 d30 f30 f31 f32 t30 t31 t32 t33 t34 t35 t36 t37 t38 t39'.split(' ').forEach(id => BUILT.add(id)); // Dachboden ab Ebene 26 (home/attic.js)
if (WORLDS > 2) 't43 t44 f33 n35 f34 w44 t45 d31 f35 n36 w45 t46 d32 t47 f36'.split(' ').forEach(id => BUILT.add(id)); // Welt 3, Dachboden
if (WORLDS > 4) 't48 f37 n37 t49 w46 f38 d33 t50 f39 t51 w47 f40 t52 d34 n38'.split(' ').forEach(id => BUILT.add(id)); // Welt 5, Dachboden
if (WORLDS > 2) 't19'.split(' ').forEach(id => BUILT.add(id)); // Welt 3, Werkstatt
if (WORLDS > 2) 'w25 w27 w29 w32 d15 d16 s9 n12'.split(' ').forEach(id => BUILT.add(id)); // Welt 3, erst wenn sie offen ist
if (WORLDS > 3) 't21 t22 t24 f23'.split(' ').forEach(id => BUILT.add(id)); // Welt 4, Werkstatt
if (WORLDS > 3) 'w33 w35 d21 n14'.split(' ').forEach(id => BUILT.add(id)); // Welt 4, Kampf
if (WORLDS > 4) 'w39 n16 d22 w41 w42'.split(' ').forEach(id => BUILT.add(id)); // Welt 5, Kampf
// Volle Reihen (t22, t24): alle gebauten Flicken einer Reihe sind aufgenäht. rowsOf(q) = [{ ids, full }]
let ROWS = null; export function rowsOf(q) { if (!ROWS) { const R = {}; for (const n of QUILT) { const r = LAYOUT[n.id].row; if (r && BUILT.has(n.id)) (R[r] ??= []).push(n.id); } ROWS = Object.values(R); } return ROWS.map(ids => ({ ids, full:ids.every(id => q[id]) })); }
export const ROW = .02;
// Zahl-Flicken wirken wie in den Daten. Diese hier wirken im Spiel anders als im Modell:
const REAL = { f1:(s, l) => { s.pick *= 1.22 ** l; }, w18:(s, l) => { s.whump *= 1 + .6 * l; }, n4:(s, l) => { s.thin *= .91 ** l; } };
export function derive(q = {}) {
  const s = { dmg:1, aspd:1, area:1, move:1, fluff:1, value:1, spawn:1, bead:1, craft:1, keep:1, time:0, ftime:0, safe:0, pick:1, whump:3, thin:1, quota:1, has:{} };
  for (const n of QUILT) { const l = q[n.id]; if (!l) continue; s.has[n.id] = l; if (REAL[n.id]) REAL[n.id](s, l); else if (n.mark === 'Z') for (const e of n.sim) e.op === 'x' ? s[e.key] *= (1 + e.v) ** l : s[e.key] += e.v * l; }
  // Kampf-Flicken: neue Fähigkeiten
  s.windup = q.w6 || 0; s.dash = q.d5 || 0;
  s.lucky = q.f3 || 0; s.big = q.n2 || 0; s.storm = q.f5 || 0; s.bunch = q.n3 || 0; s.tap = q.w8 || 0;
  s.fburst = q.w9 || 0; s.clap = q.w10 || 0; s.slide = q.d8 || 0; s.wind = q.d6 || 0; s.parade = q.n5 || 0; s.shortcut = q.d9 || 0; s.rip = q.n7 || 0; s.ball = q.f8 || 0;
  s.toss = q.w13 || 0; s.yawn = q.w16 || 0; s.sheep = q.d10 || 0; s.buttons = q.f11 || 0; s.glide = q.d11 || 0; s.shield = q.d12 || 0; s.keen = q.f7 || 0;
  // Kampf-Flicken Welt 2
  s.royal = q.n8 || 0; s.tangle = q.n9 || 0; s.twin = q.w17 || 0; s.second = q.w21 || 0; s.after = q.w24 || 0; s.rare = q.n11 || 0;
  s.string = q.f12 || 0; s.gold = q.f13 || 0; s.split = q.f17 || 0; // f12, f13, f17 (gleiche Namen wie in der Werkstatt)
  // Kampf-Flicken Welt 3
  s.body = q.w25 || 0; s.meteor = q.w27 || 0; s.puffer = q.w29 || 0; s.lining = q.w32 || 0; s.express = q.d15 || 0; s.mote = q.d16 || 0; s.choir = q.s9 || 0; s.crowd = q.n12 || 0;
  // Kampf-Flicken Welt 4
  s.echo = q.w33 || 0; s.bubble = q.w35 || 0; s.hold = q.d21 || 0; s.pact = q.n14 || 0;
  s.third = q.w39 || 0; s.unravel = q.n16 || 0; s.architect = q.d22 || 0; s.fort = q.w41 || 0; s.forms = q.w42 || 0;
  // Das Zimmer fasst höchstens das Doppelte. Was darüber hinaus nachdrängt, macht jeden Fret wertvoller
  s.fluff *= Math.max(1, s.spawn / 2) ** .5;
  // Spielgefühl-Flicken: benannte Werte für Kampf und Werkstatt
  s.crit = .08 * (q.w2 || 0) + .02 * ((q.w44 || 0) + (q.w46 || 0)); s.whump *= 1 + .3 * (q.w47 || 0); s.pick *= 1.15 ** (q.w45 || 0); s.time += (q.d31 || 0) + (q.d33 || 0); s.ftime += .3 * ((q.d32 || 0) + (q.d34 || 0)); s.wear = q.w3 || 0; s.safe = Math.min(.8, s.safe);
  s.night = Math.min(M.maxNight, M.sleep + s.time); s.over = Math.max(0, M.sleep + s.time - M.maxNight);
  s.knot = q.t3 || 0; s.regulars = (q.t6 || 0) + (q.t40 || 0); s.yield = 1 + .08 * (q.t2 || 0); // Werkstatt
  s.pockets = 1 + (q.t4 ? 1 : 0) + (q.t9 ? 1 : 0); s.mill = q.t7 || 0; s.paws = q.t8 || 0; s.window = q.t11 || 0; s.bulk = q.t13 || 0;
  s.night2 = q.t15 || 0; s.master = q.t17 || 0; s.finds = q.f14 || 0; s.luck = s.keep * 1.05 ** (q.f16 || 0); s.string = q.f12 || 0; s.gold = q.f13 || 0; s.split = q.f17 || 0; // Werkstatt und Fundstücke bis Ebene 50
  s.rack = q.t19 || 0; // Werkstatt Welt 3: zweites Prachtkissen
  // Dachboden ab Ebene 26: Regeln in home/attic.js und home/loft-sim.js
  s.grab = 1 + (q.t30 || 0); s.tips = q.t31 || 0; s.needle = 1 + (q.t32 || 0); s.book = q.t33 || 0; s.load = 3 + 2 * (q.t34 || 0); s.golds = q.t35 || 0; s.bears = 1 + (q.t36 || 0); s.porter = q.t37 || 0; s.pedal = 1 + .25 * (q.t41 || 0); s.bell = 1 + .25 * (q.t42 || 0); s.rush = 1 + (q.t38 || 0); s.sorts = q.t39 || 0;
  s.change = 2 * (q.f30 || 0); s.tea = q.f31 || 0; s.friends = q.f32 || 0; s.jobs = (q.n33 || 0) + (q.n38 || 0); s.fetch = q.n34 || 0; s.soles = 1 + .12 * (q.d30 || 0);
  s.market = .25 * (q.t43 || 0); s.marketAt = 5 - (q.t48 || 0); s.ribbon = .1 * (q.t44 || 0); s.pig = .04 * ((q.f33 || 0) + (q.f37 || 0)); s.poster = q.n35 || 0; s.streak = .01 * (q.f34 || 0) + .005 * (q.f39 || 0); s.bird = .04 * (q.t45 || 0); s.treats = .01 * (q.f35 || 0); s.crooked = q.n36 || 0; s.touch = .02 * (q.t46 || 0); s.cards = .01 * (q.t47 || 0); s.pearls = .25 * (q.f36 || 0);
  s.bounty = .2 * (q.n37 || 0); s.royalty = .3 * (q.t49 || 0); s.shine = .5 * (q.f38 || 0); s.scissors = .01 * (q.t50 || 0); s.spoon = .03 * (q.t51 || 0); s.oldies = q.f40 || 0; s.rainbow = .01 * (q.t52 || 0);
  // Welt 4: Reihen-Bonus. q.t24 = 1 heißt Vorderseite, 2 heißt umgedreht
  s.favs = q.t21 || 0; s.shelf = q.f23 || 0; s.row = ROW * ((q.t22 || 0) + (q.t24 ? 1 : 0)); if (s.row) { const k = 1 + s.row * rowsOf(q).filter(r => r.full).length; if (q.t24 === 2) s.dmg *= k * k; else { s.fluff *= k; s.value *= k; } }
  return s; }
