// Was außer Nod und den Frets durchs Zimmer kommt: Schaf, Beuteball, Wecker, geworfenes Kissen, Federn, Schnarch-Blase.
// Oben die Zeichnungen fürs Sammelbild, unten die Bewegung. Ursprung stehender Dinge = Boden, Blick nach rechts.
import { part, ink, el, cloud, shift } from './pen.js';
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, PI = 3.1416, L = '#4a4058';
const WOOLLY = cloud(-3, -31, 25, 17, 11, .2, .2);
export const props = {
  sheepLeg(c) { part(c, 'M-3.500-11H3.500L3 0C3 2-3 2-3 0Z', { f:'#4f4560', l:'#241d30', w:2.2 }); },
  sheep(c) { part(c, cloud(-32, -34, 6, 5.500, 6, .2), { f:'#e4dbea', l:L, w:2.2 });
    part(c, WOOLLY, { f:'#fbf5ee', l:L, w:2.6, s:[[shift(WOOLLY, 3, 5), '#ece2ec'], ['M-40-20C-20-10 14-10 30-30V6H-40Z', '#cfc2d8'], ['M-20-36q5-6 9 0M-4-28q5-6 9 0M-13-24q5-5 9 0M-6-41q5-5 9 0', '#b9abc6', 2]] });
    part(c, 'M13-37C9-39 5-36 6-32C9-30 13-31 15-33Z', { f:'#5a4e6c', l:'#241d30', w:2 }); // Ohr
    part(c, 'M13-41C14-50 32-50 35-40C37-31 33-25 27-24C18-24 12-31 13-41Z', { f:'#6a5d7e', l:'#241d30', w:2.4, s:[['M10-32C20-24 30-26 38-34V-18H10Z', '#54486a'], [el(20, -44, 5, 2, -.3), '#83769a']] });
    ink(c, 'M19-37Q21.500-34 24-37M29-37Q31-34.500 33-37', '#fbe9c8', 2.2); part(c, el(29, -30, 1.500, 1.100), { f:'#241d30' }); part(c, cloud(20, -49, 9, 5, 7, .22), { f:'#fbf5ee', l:L, w:2.2 }); },
  // Beuteball: ein zusammengerolltes Knäuel aus allem, was herumlag. Radius 40, wird gedreht
  ball(c) { const o = cloud(0, 0, 36, 36, 12, .13); part(c, o, { f:'#dfccd2', l:'#54414a', w:2.8, s:[[el(-22, 14, 21, 17, .4), '#a5b376'], ['M-44 4q8 4 6 10M-34 0q8 6 6 16M-24-2q8 8 6 22M-14 2q6 8 4 20', '#73824a', 2.4], [el(20, -18, 20, 15, .6), '#c96d58'], ['M8-32L24-2M20-36L36-8M32-34L42-16', '#ecd9b8', 5], [el(18, 24, 17, 12, -.4), '#f4e7c4'], ['M4 28Q18 22 32 16M12 25l2 8M20 22l3 7', '#cfb67f', 2.2], [el(-15, -19, 9, 9), '#7e532c'], [el(-15, -20, 7.500, 7.500), '#c99a62'], [el(-17.500, -21, 1.300), '#4e2f1c'], [el(-12.500, -21, 1.300), '#4e2f1c'], ['M-10-2Q4-12 8 4T0 14', '#c9634e', 3]] }); ink(c, 'M-26 0Q-30-6-24-8M2-34Q8-40 12-35M30 6Q38 8 36 15', '#54414a', 2); },
  // Licht und Schatten des Balls liegen fest, nur der Ball darunter dreht sich
  ballShade(c) { const g = c.createRadialGradient(-13, -15, 8, 0, 0, 41); g.addColorStop(0, 'rgba(255,246,226,.42)'); g.addColorStop(.45, 'rgba(255,240,220,0)'); g.addColorStop(.6, 'rgba(60,30,60,0)'); g.addColorStop(1, 'rgba(52,24,56,.5)'); c.fillStyle = g; c.fill(el(0, 0, 36.5)); },
  bubble(c) { const g = c.createRadialGradient(-14, -18, 6, 0, 0, 60); g.addColorStop(0, 'rgba(190,215,255,.05)'); g.addColorStop(.72, 'rgba(170,200,255,.12)'); g.addColorStop(1, 'rgba(190,215,255,.5)'); c.fillStyle = g; c.fill(el(0, 0, 58)); c.strokeStyle = 'rgba(214,230,255,.85)'; c.lineWidth = 2.2; c.stroke(el(0, 0, 58)); ink(c, 'M-44-22C-38-36-30-43-20-47', 'rgba(255,255,255,.9)', 5); ink(c, 'M-47-11L-47.500-8', 'rgba(255,255,255,.9)', 4.500); ink(c, 'M38 32C33 38 28 42 22 45', 'rgba(255,255,255,.4)', 3); },
  // fliegende Feder, Spitze nach rechts
  quill(c) { part(c, 'M-25 1C-18-12 6-14 26-1C10 9-12 12-25 1Z', { f:'#f8eed6', l:'#6b553b', w:2.2, s:[['M-30 1C-10 4 10 3 30-3V16H-30Z', '#dcc797'], ['M-6-12L-1-4M5-12L9-5M-2 10L3 3', '#a98f5e', 1.600]] }); ink(c, 'M-33 3C-18 1 4 0 18-1', '#6b553b', 1.900); },
  hat(c, i = 0) { const [f, s, st] = [['#d2705a', '#a94f42', '#f3dfb4'], ['#6f9a86', '#4d7667', '#f6d98c'], ['#d9a24c', '#ae7930', '#8a5bb0']][i]; const d = 'M-11 0C-7-9-3-19 0-27C3-19 7-9 11 0Q0 5-11 0Z'; part(c, d, { f, l:'#3d2530', w:2.2, s:[['M3-30L16 6H4Z', s], ['M-10-5Q0-1 10-7M-7-13Q0-10 6-15', st, 3]] }); part(c, cloud(0, -28, 4.200, 4.200, 6, .2), { f:'#fbf5ee', l:'#3d2530', w:1.800 }); },
  // loser roter Faden mit Schleife für den markierten Fret
  loose(c) { for (const [col, w] of [['#4a1c1c', 6], ['#e0644e', 3]]) ink(c, 'M0 0C8-5 9-16 1-17S-9-5 0 0C-12-4-19 2-14 8S-2 6 0 0C10 3 15 10 11 16S15 26 20 23M0 0C1 10-6 15-3 24', col, w); part(c, el(0, 0, 3.600), { f:'#e0644e', l:'#4a1c1c', w:2 }); },
  streak(c) { const g = c.createLinearGradient(-40, 0, 24, 0); g.addColorStop(0, 'rgba(255,244,222,0)'); g.addColorStop(1, 'rgba(255,244,222,.8)'); c.fillStyle = g; c.fill(el(0, 0, 34, 2.200)); } };
export function bakeProps(a) { a('sheep', -46, -62, 92, 60, props.sheep); a('sheepLeg', -7, -14, 14, 18, props.sheepLeg); a('ball', -44, -44, 88, 88, props.ball); a('ballShade', -42, -42, 84, 84, props.ballShade); a('bubble', -62, -62, 124, 124, props.bubble); a('quill', -36, -16, 66, 30, props.quill); for (let i = 0; i < 3; i++) a('hat' + i, -15, -36, 30, 42, c => props.hat(c, i)); a('loose', -24, -22, 50, 50, props.loose); a('streak', -36, -4, 72, 8, props.streak); }

export function createProps(G) {
  const trail = []; let clockT = 0, spinT = 0;
  return { reset() { trail.length = 0; clockT = 0; }, clockIn() { clockT = 0; },
    update(N, dt) { clockT += dt; spinT += dt; const a = N.nod.away; if (a) { trail.push({ x:a.x, y:a.y, r:a.r, a:.42 }); } for (let i = trail.length - 1; i >= 0; i--) if ((trail[i].a -= dt * 3.4) <= 0) trail.splice(i, 1); },
    sheep(o, k, S) { const x = lerp(o.px, o.x, k), y = lerp(o.py, o.y, k), h = Math.sin((o.p * 1.55) % 1 * PI), air = h * 54, v = Math.cos((o.p * 1.55) % 1 * PI), sq = 1 - (1 - h) ** 6 * .2, z = 1.06;
      G.at(S.shadow, x, y + 2, 1 - h * .3, 1 - h * .3, 0, 1 - h * .4); G.at(S.glow, x, y - air - 30, 1.5, 1.3, 0, .16, 0, 1); G.push(x, y - air, o.f * z * (2 - sq), z * sq, -v * .26 * o.f); for (const [lx, s] of [[-19, 1], [-9, .6], [5, -.6], [13, -1]]) G.at(S.sheepLeg, lx, -7, 1, 1, v * .75 * s * (h > .05 ? 1 : 0)); G.spr(S.sheep); G.pop();
      for (let i = 0; i < 2; i++) { const u = (o.p * .7 + i * .5) % 1; G.at(S.spark, x - o.f * (30 + u * 46), y - 30 - i * 20 + Math.sin(o.p * 5 + i * 3) * 8, 1.3 * (1 - u), undefined, 0, 1 - u, 0, .4, 0xffe4d0); } },
    ball(o, k, S) { const x = lerp(o.px, o.x, k), y = lerp(o.py, o.y, k), z = o.r / 38; G.at(S.shadow, x, y + 1, z, z); G.at(S.ball, x, y - o.r * .94, z, z, o.rot); G.at(S.ballShade, x, y - o.r * .94, z); },
    // Alarm Punch: der Wecker steht im Zimmer, wackelt und lockt
    clock(o, S) { const p = cl(clockT * 4), pop = p < 1 ? p * 1.12 : 1, w = Math.sin(spinT * 40) * .07 * (Math.sin(spinT * 3) > 0 ? 1 : .15), hop = Math.abs(Math.sin(spinT * 7)) * 5; G.at(S.shadow, o.x, o.y + 2, .95 * pop); G.at(S.glow, o.x, o.y - 34, 1.9, 1.8, 0, .24 + Math.sin(spinT * 6) * .08, 0, 1); G.at(S.clock, o.x, o.y - 38 * .84 - hop, .84 * pop, .84 * pop, w); G.at(S.arrow, o.x, o.y - 118 + Math.sin(spinT * 6) * 6, 1); },
    // Geworfenes Kissen: dreht sich flach über dem Boden, mit Nachbildern
    away(o, S, kk) { G.at(S.shadow, o.x, o.y + 3, .95, .9, 0, .8); for (const g of trail) { G.push(g.x, g.y - 28, 1, .86, g.r); G.at(kk, -28, 0, .82, .82, 0, g.a * .7, .5, .35); G.pop(); } G.push(o.x, o.y - 28, 1, .86, o.r); G.at(kk, -31, 0, .92); G.pop(); G.push(o.x, o.y - 28, .62, .5); G.at(S.swirl, 0, 0, 1, 1, o.r, .55); G.pop(); },
    shots(N, S) { for (const s of N.shots) { const al = cl(s.t * 5); G.at(S.streak, s.x - Math.cos(s.a) * 34, s.y - 26 - Math.sin(s.a) * 28, 1.2, 1.2, Math.atan2(s.vy, s.vx), al * .55); G.at(S.quill, s.x, s.y - 26, .92, .92, Math.atan2(s.vy, s.vx) + Math.sin(s.t * 26) * .12, al); } } }; }
