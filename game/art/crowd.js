// Bewegt die Frets. Jede Art hat ihren eigenen Gang; alles wird aus Ort, Zustand und Zeit des Frets berechnet, nichts wird gemerkt.
import { FRETS } from './frets.js'; import { INFO } from '../fight/frets.js';
const Z = .84, PI = 3.1416, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, out = u => 1 - (1 - u) ** 3;
const HOT = [0xffffff, 0xf0f6ff, 0xe0ecff, 0xd2e4ff, 0xc4dcff, 0xb8d4ff]; // wird beim Ausholen Stufe um Stufe wärmer
export const COL = { bunny:0xc3bfd2, sock:0x5f78d8, wool:0x74b0a4, down:0xc4e8f6, button:0x64a0dc }; // Wölkchen in der Farbe des Frets (BBGGRR)
export function createCrowd(G) {
  // Vor den Figuren: Ansage am Boden und Schein der Starken
  function under(N, S, t) {
    if (N.lint) for (let i = 1; i < N.lint.length; i++) { const a = N.lint[i - 1], b = N.lint[i], d = Math.hypot(b.x - a.x, b.y - a.y); if (d < 70 && d > 2) G.at(S.strand, (a.x + b.x) / 2, (a.y + b.y) / 2, d / 28, 1, Math.atan2(b.y - a.y, b.x - a.x), cl(Math.min(a.t, b.t) * 2) * .9, 0, 0, 0x7cbcae); }
    for (const e of N.foes) { if (e.strong) { const p = Math.sin(t * 3 + e.id) * .06, b = cl(e.born || 0); G.at(S.halo, e.x, e.y - 4, 1.05 + p, .5 + p * .5, 0, .75 * b, 0, .6); G.at(S.halo, e.x, e.y - 40, 1.15 + p, 1.25 + p, 0, .42 * b, 0, .8); }
      if (e.st === 'tell' && e.tx !== undefined && !(e.stun > 0)) { const I = INFO[e.k], u = cl(e.c / I.tell), L = Math.min(190, I.rush * I.len * .8) / 104, a = Math.atan2(e.ty, e.tx); G.push(e.x, e.y - 4, 1, .8); G.at(S.lane, Math.cos(a) * 20, Math.sin(a) * 20, L * (.35 + .65 * out(u)), .85 + u * .2, a, cl(u * 5) * (.42 + u * .5), u > .8 ? .35 : 0); G.pop(); } } }
  // Bilder je Art einmal heraussuchen statt in jedem Bild über den Namen
  let kit = {}, kitS = null, kitN = -1; const table = (S, n) => { kitS = S; kitN = n; kit = {}; for (const k of Object.keys(FRETS)) kit[k] = { foot:S[k + '-f'], body:S[`${k}-b${n}`], boss:S[k + '-boss'], open:S[k + '-open'], shut:S[k + '-shut'], mad:S[k + '-mad'], ouch:S[k + '-ouch'] }; };
  function fret(e, k, S, stage, t) {
    if (S !== kitS || stage !== kitN) table(S, stage); const T = kit[e.k], F = FRETS[e.k], I = INFO[e.k], K = e.k, x = lerp(e.px, e.x, k), y = lerp(e.py, e.y, k), p = e.p, stun = e.stun > 0 && e.st !== 'rush', mv = stun ? 0 : cl(Math.hypot(e.vx, e.vy) / (I.v * .8)), st = stun ? 'stun' : e.st, u = st === 'tell' ? cl(e.c / I.tell) : st === 'rush' ? cl(e.c / I.len) : st === 'rest' ? cl(e.c / (I.sit || .55)) : 0;
    const b = e.born < 1 ? cl(1 - (1 - e.born) ** 3 * 1.25) : 1, z = Z * e.z * b; let air = 0, sx = 1, sy = 1, rot = 0, part = 0, w = Math.sin(p * 11) * 3.6 * mv, roll = 0, shake = 0, look = stun || e.hit > .5 ? 'ouch' : st === 'tell' || st === 'rush' ? 'mad' : (p + e.id * .7) % 3.7 < .13 || st === 'rest' && u < .75 ? 'shut' : 'open';
    const wind = st === 'tell' ? out(cl(u * 2.2)) : 0; if (st === 'tell') shake = Math.sin(p * 60) * u * 1.1;
    if (K === 'bunny') { const h = Math.sin(p * 5), c = Math.cos(p * 5); // hoppelt: ducken, strecken, landen
      if (st === 'walk') { air = Math.max(0, h) * 15 * mv; sy = 1 + (h > 0 ? c * .1 : h * .13) * mv + Math.sin(p * 3) * .012; part = (h > 0 ? -c * .55 : h * .3) * mv; w = 0; } else if (st === 'tell') { sy = 1 - wind * .27; part = -.75 * wind; rot = -.08 * wind; } else if (st === 'rush') { air = Math.sin(u * PI) * 30; sy = 1.13 - u * .2; rot = .26 - u * .34; part = -.6 + u * .5; } else sy = 1 - (1 - u) * .16 + Math.sin(p * 9) * .025; }
    else if (K === 'sock') { const h = Math.sin(p * 3.2); // kriecht wie eine Raupe
      if (st === 'walk') { sy = 1 + (h > 0 ? -h * .15 : -h * .1) * mv + Math.sin(p * 2.4) * .015; rot = (h > 0 ? h * .16 : h * .07) * mv; w *= .3; } else if (st === 'tell') { sy = 1 - wind * .38; rot = -.2 * wind; } else if (st === 'rush') { air = Math.sin(u * PI) * 40; sy = 1.2 - u * .28; rot = .45 - u * .5; } else { sy = .82 + u * .18 + Math.sin(p * 8) * .025; rot = Math.sin(p * 4) * .05 * (1 - u); } }
    else if (K === 'wool') { roll = x / 25 * e.f; // rollt, der Faden dreht sich wirklich mit
      if (st === 'walk') { sy = 1 + Math.abs(Math.sin(p * 5.5)) * -.045 * mv; rot = Math.sin(p * 5.5) * .1 * mv; } else if (st === 'tell') { roll += u * u * 24; rot = -.16 * wind; sy = 1 - wind * .1; } else if (st === 'rush') { rot = x * e.f / 25; air = Math.abs(Math.sin(u * 14)) * 4 * (1 - u); w = 0; } else { rot = Math.sin(p * 9) * .3 * (1 - u); sy = 1 + Math.sin(p * 9) * .02; } }
    else if (K === 'down') { // flattert über dem Boden, landet nur zum Verschnaufen
      part = Math.sin(p * 24) * .95; if (st === 'walk') { air = 13 + Math.sin(p * 5) * 5; rot = .12 * mv + Math.sin(p * 9) * .05; sy = 1 + Math.sin(p * 24) * .025; } else if (st === 'tell') { air = 13 + wind * 19; rot = -.32 * wind; part = Math.sin(p * 46) * 1.15; } else if (st === 'rush') { air = 32 * (1 - u) ** 2 + 5; rot = .5 - u * .4; part = -.9; sy = .94; } else if (st === 'rest') { air = Math.max(0, 1 - u * 5) * 9; part = -.15; sy = 1 - (1 - u) * .1 + Math.sin(p * 9) * .03; } else { air = 5; part = Math.sin(p * 40) * .5; } if (air > 3) w = -2; }
    else { const h = Math.sin(p * 6.5); // kippelt von Kante zu Kante wie eine Münze
      if (st === 'walk') { rot = h * .15 * mv; air = Math.abs(h) * 2.4 * mv; w = h * 4 * mv; } else if (st === 'tell') { rot = -.36 * wind; air = 3 * wind; } else if (st === 'rush') { rot = .2 - u * .25; sy = .95; air = Math.sin(u * PI) * 7; } else { rot = Math.sin(p * 10) * .17 * (1 - u); } }
    const hq = e.hit * .24; sy = sy * (1 - hq); if (stun) rot -= .1 * Math.sin(p * 24); sx = (1 + (1 - sy) * .85) * e.f * z; rot = (rot - e.hit * .15) * e.f; const fl = e.hit > .35 ? 1 : e.hit * 1.4, tint = st === 'tell' ? HOT[Math.min(5, u * 6 | 0)] : 0xffffff, glint = st === 'tell' && u > .72 ? .35 + Math.sin(p * 50) * .25 : fl, gp = F.gap;
    G.at(S.shadow, x, y + 1, 29 / 36 * z * (1 - air * .008), 29 / 36 * z * (1 - air * .008), 0, 1 - air * .012);
    G.push(x + shake, y - air * (e.strong ? 1.15 : 1), z * e.f, z); G.at(T.foot, -gp, -Math.max(0, w) - 1, 1, 1, 0, 1, fl); G.at(T.foot, gp, -Math.max(0, -w) - 1, 1, 1, 0, 1, fl); G.pop();
    if (K === 'wool') { G.push(x + shake, y - (air + 29 * sy) * z, sx, sy * z, rot); G.push(0, 28); } else { G.push(x + shake, y - air * (e.strong ? 1.15 : 1) - 2 * z, sx, sy * z, rot); }
    const B = T.body, face = T[look];
    if (K === 'bunny') { const s = e.strong ? .66 : .3; G.at(S.ear, -11, -46, -1, 1, -s + part * .9, 1, fl, 0, tint); G.at(S.ear, 11, -46, 1, 1, s + part * .75, 1, fl, 0, tint); G.spr(B, 1, glint, 0, tint); G.spr(face, 1, fl); if (e.strong) G.spr(T.boss, 1, fl); }
    else if (K === 'wool') { G.at(S.tail, -20, -11, -1, 1 + Math.sin(p * 8) * .3, st === 'rush' ? -rot * e.f : 0, 1, fl); G.spr(S.needles, 1, fl); G.spr(B, 1, glint, 0, tint); G.at(S['yarn' + stage], 0, -28, 1, 1, st === 'rush' ? 0 : roll, 1, glint); G.spr(face, 1, fl); if (e.strong) G.spr(T.boss, 1, fl); }
    else if (K === 'button') { G.push(0, 0, 1, 1, -rot * e.f * .2); G.spr(face, 1, fl); G.pop(); G.spr(B, 1, glint, 0, tint); if (e.strong) G.spr(T.boss, 1, fl); }
    else { G.spr(B, 1, glint, 0, tint); if (K === 'down') G.at(S.wing, -5, -27, 1.05, 1 - Math.abs(part) * .18, part * -1, 1, fl, 0, tint); G.spr(face, 1, fl); if (e.strong) G.spr(T.boss, 1, fl); }
    if (e.slow > 0) G.at(S.wrap, 0, -24, .95 * (1 + Math.max(0, e.slow - 1) * .1), 1, .08, cl(e.slow * 4));
    if (K === 'wool') G.pop(); G.pop();
    const top = y - (82 + (e.strong ? 14 : 0)) * z - air; if (st === 'tell') { const q = cl(u * 7), pop = q < 1 ? q * 1.3 : 1.18 + Math.sin(p * 20) * .08; G.at(S.warn, x + e.f * 2, top - 4, pop, pop); }
    if (e.strong) { const a = t * 1.6 + e.id; for (let i = 0; i < 2; i++) { const q = a + i * PI; G.at(S.spark, x + Math.cos(q) * 34 * e.z * Z, y - 34 * e.z * Z + Math.sin(q) * 12, 1 + Math.sin(t * 7 + i * 2) * .3, undefined, 0, .9 * b, 0, .3, 0xffd2a8); } }
    if (e.strong || e.hp < e.max && e.max > 20) { const h = cl(e.hp / e.max), q = e.strong ? 1.45 : 1; G.at(S.barback, x, top + 6, q, e.strong ? 1.2 : 1, 0, .85); G.at(S.barfill, x - 18.5 * q, top + 6, h * .925 * q, e.strong ? 1 : .8, 0, 1, 0, 0, e.strong ? 0xffc890 : 0x7f98ee); } }
  // Über den Figuren: Fäden zwischen Verknoteten
  const last = new Map(); function over(N, S, t) { last.clear(); for (const e of N.foes) if (e.knotT > 0) { const a = last.get(e.knot); if (a) { const x = (a.x + e.x) / 2, y = (a.y + e.y) / 2 - 22, d = Math.hypot(e.x - a.x, e.y - a.y); if (d > 4) G.at(S.strand, x, y + Math.sin(t * 9) * 1.5, d / 29, 1.1, Math.atan2(e.y - a.y, e.x - a.x), cl(e.knotT * 3), 0, 0, 0x7cbcae); } last.set(e.knot, e); } }
  return { under, fret, over }; }
