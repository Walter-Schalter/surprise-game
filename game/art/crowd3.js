// Gangarten der Frets aus Welt 3, Aufbau wie in crowd2.js. DRAW liest zusätzlich Felder des Frets: soak, hide, map.
const PI = 3.1416, sin = Math.sin, cos = Math.cos, abs = Math.abs, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const out = u => 1 - (1 - u) ** 3, pop = u => u < 1 ? 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2 : 1; // pop federt leicht über
export const MOVE = {
  // quatscht bei jedem Schritt platt, drückt sich beim Ausholen zusammen
  spongle(m, st, u, wind, mv, p) { const h = sin(p * 6); if (st === 'walk') { m.sy = 1 - abs(h) * .09 * mv + sin(p * 2.6) * .015; m.rot = h * .07 * mv; m.w = h * 4 * mv; } else if (st === 'tell') { m.sy = 1 - wind * .3 + sin(p * 40) * .02 * u; m.rot = -.08 * wind; } else if (st === 'rush') { m.air = sin(u * PI) * 24; m.sy = 1.2 - u * .3; m.rot = .24 - u * .3; } else { m.sy = .8 + u * .2 + sin(p * 12) * .05 * (1 - u); m.rot = sin(p * 9) * .06 * (1 - u); } },
  // trippelt sehr schnell, neigt sich zum Strich
  chalkie(m, st, u, wind, mv, p) { const h = sin(p * 13); if (st === 'walk') { m.rot = (.12 + h * .07) * mv; m.air = abs(h) * 3 * mv; m.w = h * 5 * mv; m.sy = 1 + sin(p * 2.8) * .012; } else if (st === 'tell') { m.rot = -.34 * wind; m.sy = 1 - wind * .08; m.shake = sin(p * 58) * u * 1.4; } else if (st === 'rush') { m.rot = .52 * (1 - u * .8); m.air = 3 + abs(sin(u * 22)) * 4; m.sy = 1.05; } else { m.rot = sin(p * 12) * .22 * (1 - u); m.sy = .94 + u * .06; } },
  // segelt knapp über dem Boden und schlägt nur ab und zu mit den gefalteten Flügeln
  paperduck(m, st, u, wind, mv, p) { m.w = -1.5; m.part = sin(p * 4) > .35 ? sin(p * 26) * .7 : .12 + sin(p * 3) * .1; if (st === 'walk') { m.air = 11 + sin(p * 2.2) * 6; m.rot = cos(p * 2.2) * .1 * mv; } else if (st === 'tell') { m.air = 11 + wind * 20; m.rot = -.3 * wind; m.part = .8 * wind + sin(p * 40) * .12; } else if (st === 'rush') { m.air = 24 * (1 - u) + 6; m.rot = .22 + sin(u * 11) * .2; m.part = -.45; m.sy = .96; } else if (st === 'rest') { m.air = Math.max(0, 1 - u * 4) * 9; m.part = -.1; m.sy = .94 + u * .06; m.w = 0; } else { m.air = 3; m.part = sin(p * 34) * .5; } },
  // kriecht in langen Zügen; part = wie weit der Kopf draußen ist
  satchel(m, st, u, wind, mv, p) { const h = sin(p * 3); m.part = 1; if (st === 'walk') { m.sy = 1 - h * .035 * mv; m.rot = h * .03 * mv; m.part = 1 + h * .05 * mv; } else if (st === 'tell') { m.part = 1 - wind * .75; m.sy = 1 - wind * .08; m.rot = -.07 * wind; m.shake = sin(p * 55) * u; } else if (st === 'rush') { m.part = 1.18; m.rot = .07; m.air = sin(u * PI) * 6; m.sy = .95; } else { m.part = .5 + u * .5; m.rot = sin(p * 10) * .07 * (1 - u); m.sy = .95 + u * .05; } },
  // läuft seitwärts, die Scheren winken im Takt
  atlas(m, st, u, wind, mv, p) { const h = sin(p * 10); m.part = sin(p * 5) * .1; if (st === 'walk') { m.w = h * 5 * mv; m.air = abs(h) * 2 * mv; m.rot = h * .035 * mv; m.sy = 1 + sin(p * 2.6) * .015; } else if (st === 'tell') { m.sy = 1 - wind * .16; m.part = -.75 * wind + sin(p * 36) * .1 * u; m.shake = sin(p * 58) * u * 1.3; } else if (st === 'rush') { m.w = sin(u * 40) * 5; m.rot = .1; m.part = .5; m.sy = .97; } else { m.part = .3 * (1 - u); m.sy = .92 + u * .08; m.rot = sin(p * 10) * .08 * (1 - u); } } };
// Geklappte Karte: 0 zu, 1 offen. Aufklappen und Zufallen dauern je einen Augenblick (e.map zählt 2,5 s herunter)
export const chart = e => e.map > 0 ? pop(cl((2.5 - e.map) * 4)) * cl(e.map * 6) : 0;
// Zurückgezogene Schnecke: 0 draußen, 1 ganz drin (e.hide zählt 1,8 s herunter)
export const tucked = e => e.hide > 0 ? out(cl((1.8 - e.hide) * 7)) * cl(e.hide * 5) : 0;
export const DRAW = {
  spongle(D, S, T, m, face, e) { const q = cl(e.soak || 0), fat = q > .5; D(fat ? S.soaked : T.body, 0, 0, fat ? .92 + q * .1 : 1 + q * .12, fat ? .94 + q * .06 : 1); if (e.strong) D(T.boss, 0, fat ? -4 : 0); if (face) D(face, 0, 0); },
  chalkie(D, S, T, m, face, e) { D(T.body, 0, 0); if (face) D(face, 0, 0); if (e.strong) D(T.boss, 0, 0); },
  paperduck(D, S, T, m, face, e) { if (e.flip > 0) { D(T.foot, -6, 0); D(T.foot, 8, 0); } D(T.body, 0, 0); if (face) D(face, 0, 0); if (e.strong) D(T.boss, 0, 0); D(S.fold, -4, -24, 1, 1 - abs(m.part) * .15, m.part); },
  satchel(D, S, T, m, face, e) { const q = Math.max(0, m.part * (1 - tucked(e))), x = -17 * (1 - q); D(S.slug, 0, 0, .72 + q * .28, .6 + q * .4); if (q > .08) { D(S.neck, x, 2 * (1 - q), 1, .7 + q * .3); if (face) D(face, x, 10 * (1 - q)); } D(T.body, 0, 0); if (e.strong) D(T.boss, 0, 0); },
  atlas(D, S, T, m, face, e) { const q = chart(e); D(S.claw, -24, -15, -1, 1, .1 - m.part - q * .7); D(S.claw, 24, -15, 1, 1, -.1 + m.part + q * .7); D(T.body, 0, 0); if (face) D(face, 0, 0); if (e.strong) D(T.boss, 0, 0); if (q > .02) D(S.chart, 0, -44 - q * 10, .3 + q * .7, q); } };
