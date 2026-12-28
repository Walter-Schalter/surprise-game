// Fünfte Welt: zwei Zahnräder im Boden, die im Takt rucken, dazu Rußwolken, Lichtspuren und die Sterne des Starthread-Kissens.
// N.gears = [{ x, y, r, a, dir }], N.tock = Restzeit bis zum Ruck: 1 gleich danach, 0 beim Ruck.
import { part, ink, el, P } from './pen.js';
const TAU = 6.2832, FLAT = .77, R0 = 150, WARN = .125, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export function createGears(G) {
  let last = 1, kick = 0; const T = {}; T.reset = () => { last = 1; kick = 0; }; T.update = (N, dt) => { const q = N?.tock ?? 1; if (q > last + .4) kick = 1; last = q; kick = Math.max(0, kick - dt * 2.6); };
  T.floor = (N, S, t) => { for (const g of N.gears) { const z = (g.r || R0) / R0, d = g.dir < 0 ? -1 : 1, q = N.tock ?? 1, warn = q < WARN ? 1 - q / WARN : 0; G.at(S.gearbed, g.x, g.y, z, z * FLAT);
      G.push(g.x, g.y, z, z * FLAT); for (let i = 0; i < 8; i++) G.at(S.gearpie, 0, 0, 1, d, (g.a || 0) + i * TAU / 8); if (kick > 0) for (let i = 0; i < 12; i++) G.at(S.bow12, 0, 0, 1.36 + (1 - kick) * .14, 1.36 + (1 - kick) * .14, i * TAU / 12, kick * .5); if (warn) for (let i = 0; i < 12; i++) G.at(S.bow12, 0, 0, 1.27, 1.27, i * TAU / 12, warn * .55, .2); G.pop();
      // Der Zeiger läuft in einem Takt einmal herum, vor dem Ruck zittert er
      G.push(g.x, g.y, z, z * FLAT); G.at(S.gearhand, 0, 0, 1, 1, d * ((1 - q) * TAU + (warn ? Math.sin(t * 58) * .09 * (.4 + warn) : 0)), 1, warn * .3); G.pop(); G.at(S.gearcap, g.x, g.y, z * (1 + kick * .12), z * (1 + kick * .12)); } };
  // Rußwolken: weich und dunkelviolett, bleiben unter den Figuren gut durchsichtig
  T.soots = (N, S, t) => { for (let i = 0; i < N.soots.length; i++) { const s = N.soots[i], a = cl((s.t ?? 1) * 2.5), r = s.r || 60; G.at(S.disc, s.x, s.y, r / 100, r / 100 * FLAT, 0, a * .3, 0, 0, 0x9a708c); for (let k = 0; k < 7; k++) { const q = k * TAU / 7 + i + t * .35, d = k ? .62 : 0; G.at(S.puff, s.x + Math.cos(q) * r * d, s.y + Math.sin(q) * r * d * FLAT - 6 - Math.sin(t * 1.6 + k) * 3, r / 62, r / 78, q * .4, a * .5, 0, 0, 0xa07c92); } } };
  // Lichtspur: warme, flache Flecken mit kleinen Funken
  T.trails = (N, S, t) => { const L = N.trails; for (let i = 0; i < L.length; i++) { const p = L[i], a = cl((p.t ?? 1) * 1.4); G.at(S.lightspot, p.x, p.y, 1, 1, 0, a * .6); if (i % 4 === 0) G.at(S.spark, p.x + Math.sin(i * 2.4) * 12, p.y - 6 - (t * 14 + i * 7) % 18, .9, undefined, 0, a * .9, 0, .4); } };
  // gesammelte Sterne kreisen um Nods Mütze
  T.stars = (N, S, t) => { const n = N.nod, k = Math.min(4, N.stars); for (let i = 0; i < k; i++) { const q = t * 1.9 + i * TAU / k, x = n.x + Math.cos(q) * 46, y = n.y - 96 + Math.sin(q) * 12; G.at(S.glow, x, y, .42, .42, 0, .5, 0, 1); G.at(S['loot-Starthread'], x, y, .56, .56, Math.sin(t * 3 + i) * .2); } };
  return T; }
export function bakeGears(a) {
  const arc = (r, w) => `M${r * Math.cos(w)} ${-r * Math.sin(w)}A${r} ${r} 0 0 1 ${r * Math.cos(w)} ${r * Math.sin(w)}`, W = Math.PI / 8 + .006; // ein Achtel, minimal überlappend
  a('gearbed', -158, -158, 316, 316, c => { c.fillStyle = 'rgba(24,14,30,.42)'; c.fill(el(0, 0, 156)); const g = c.createRadialGradient(0, 0, 20, 0, 0, 150); g.addColorStop(0, 'rgba(255,196,120,.16)'); g.addColorStop(1, 'rgba(255,196,120,0)'); c.fillStyle = g; c.fill(el(0, 0, 150)); });
  a('gearpie', 0, -64, 156, 128, c => { const p = (r, w) => `${(r * Math.cos(w)).toFixed(2)} ${(r * Math.sin(w)).toFixed(2)}`, o = 135, h = 150, s = Math.PI / 16; let e = `M${p(108, -W)}L${p(o, -W)}`; for (const m of [-s, s]) e += `L${p(o, m - .105)}Q${p(h, m - .098)} ${p(h, m - .058)}L${p(h, m + .058)}Q${p(h, m + .098)} ${p(o, m + .105)}`; e += `L${p(o, W)}L${p(108, W)}`;
    // Volle Scheibe mit runden Löchern: liegt ruhiger unter den Figuren als Speichen
    const f = '#86705f', dk = '#6f5b50', l = '#40303a', plate = P(`M0 0L${p(112, -W)}A112 112 0 0 1 ${p(112, W)}Z`); c.fillStyle = dk; c.fill(plate); c.save(); c.clip(plate); ink(c, arc(44, W), 'rgba(64,48,58,.5)', 2.400); c.restore(); part(c, el(78, 0, 18.500), { f:'#33262f', l, w:2.400, s:[[el(80, 5, 18), '#40313a']] });
    const ring = P(e + `A108 108 0 0 0 ${p(108, -W)}Z`); c.fillStyle = f; c.fill(ring); c.save(); c.clip(ring); ink(c, arc(112, W), dk, 9); ink(c, arc(130, W), 'rgba(250,226,184,.2)', 3); c.restore(); ink(c, e.replace(/^M[^L]*L/, 'M').replace(/L[^L]*$/, ''), l, 2.800); ink(c, arc(108, W), l, 2.600);
    for (const w of [-s * 1.35, s * 1.35]) { c.fillStyle = l; c.fill(el(121 * Math.cos(w), 121 * Math.sin(w), 3)); } ink(c, `M${p(116, .085)}L${p(121, .15)}L${p(126, .085)}M${p(121, -.13)}A121 121 0 0 1 ${p(121, .12)}`, 'rgba(246,220,170,.42)', 2.600); }); // eingravierter Pfeil: hier geht es lang
  a('lightspot', -36, -22, 72, 44, c => { c.scale(1, .6); const g = c.createRadialGradient(0, 0, 0, 0, 0, 35); g.addColorStop(0, 'rgba(255,238,178,.95)'); g.addColorStop(.4, 'rgba(255,220,140,.5)'); g.addColorStop(1, 'rgba(255,206,120,0)'); c.fillStyle = g; c.fillRect(-36, -36, 72, 72); });
  a('gearhand', -14, -104, 28, 120, c => { part(c, 'M-4 12L-5-66C-13-72-11-82 0-100C11-82 13-72 5-66L4 12Z', { f:'#e0b45e', l:'#3a261a', w:2.800, s:[['M1-104H16V16H1Z', '#b5853a']] }); });
  a('gearcap', -30, -26, 60, 52, c => { part(c, el(0, 3, 25, 19.500), { f:'#6d584c', l:'#33252f', w:2.800 }); part(c, el(0, 0, 19, 14.500), { f:'#e0b45e', l:'#3a261a', w:2.600, s:[[el(5, 5, 18, 13), '#b5853a'], [el(-6, -5, 6, 2.800, -.4), '#f8e2a4']] }); }); }
