// Nods Bewegung. Er wird aus fertig gezeichneten Teilen zusammengesetzt; Federn lassen Zipfel, Schal, Umhang und Kissen nachschwingen.
import { CAP_BENDS, CAPE, PILLOW, WAVES } from './nod.js';
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, TAU = 6.2832, Z = .94;
const REST = [-.12, 21, -24, 0, 1, 0];
// Schlag: [Zeit, Kissenwinkel, Hand x, Hand y, Neigung, Streckung, Schritt nach vorn]. Der Treffer fällt bei 0,11 s.
const SWING = [[0, ...REST], [.05, -2.6, -27, -40, -.2, 1.08, -6], [.08, -2.75, -28, -40, -.21, 1.06, -7], [.11, -.2, 31, -31, .17, .94, 9], [.15, .72, 30, -20, .23, .89, 12], [.22, .95, 26, -18, .15, .95, 8], [.32, .06, 22, -23, .02, 1.03, 2], [.42, ...REST]];
const pose = t => { if (t >= .42) return [...REST]; let i = 1; while (SWING[i][0] < t) i++; const a = SWING[i - 1], b = SWING[i]; let u = (t - a[0]) / (b[0] - a[0]); u = u * u * (3 - 2 * u); return REST.map((_, j) => lerp(a[j + 1], b[j + 1], u)); };
const near = (list, v) => { let b = 0; for (let i = 1; i < list.length; i++) if (Math.abs(list[i] - v) < Math.abs(list[b] - v)) b = i; return b; };
export function createHero(G) {
  let t = 0, walk = 0, idle = 0, wide = 0, thump = 0, spin = 0, dizzy = 0, ghostT = 0; const sp = { tail:[0, 0], cape:[0, 0], scarf:[0, 0], bend:[0, 0], lean:[0, 0] }, P = [...REST], ghosts = [];
  const spring = (s, want, k, d, dt) => { s[1] += ((want - s[0]) * k - s[1] * d) * dt; s[0] += s[1] * dt; return s[0]; };
  const H = { Z, thump(v) { thump = Math.max(thump, v); }, wide(v) { wide = Math.max(wide, v); }, spin() { spin = .42; }, dizzy(v) { dizzy = v; }, reset() { ghosts.length = 0; spin = thump = 0; },
    update(n, dt) { dt = Math.min(dt, .034); t += dt; const v = Math.hypot(n.vx, n.vy), m = cl(v / 200), fwd = n.vx * n.f >= 0 ? 1 : -1, g = Math.sin(walk); walk += dt * (5 + v * .05) * (v > 12 ? fwd : 0); if (v <= 12) walk += (Math.round(walk / Math.PI) * Math.PI - walk) * Math.min(1, dt * 10); idle = v < 14 && n.sw > .7 && !(n.charge > 0) && !n.hurt ? idle + dt : 0;
      const q = pose(n.sw), ch = cl(n.charge || 0), old = P[0]; if (ch > 0 && n.sw > .3) { q[0] = -2.3 + Math.sin(t * 38) * .05 * ch; q[1] = -3; q[2] = -46; q[3] = -.1; q[4] = 1 - .12 * ch; q[5] = -3; } const e = 1 - Math.exp(-dt * 60); for (let i = 0; i < 6; i++) P[i] = lerp(P[i], q[i], e);
      const av = (P[0] - old) / Math.max(dt, .004); spring(sp.bend, cl(av * .05, -1.1, 1.1) + g * .35 * m, 900, 34, dt); sp.bend[0] = cl(sp.bend[0], -1, 1);
      spring(sp.tail, m * fwd * .62 + (n.sw < .1 ? -.2 : n.sw < .26 ? .95 : 0) + Math.sin(t * 2.1) * .06 + Math.abs(g) * .16 * m - (n.vy < -80 ? .2 : 0), 150, 9.5, dt); sp.tail[0] = cl(sp.tail[0], -.42, 1.2);
      spring(sp.cape, m * fwd * .95 + (n.sw < .09 ? -.5 : n.sw < .24 ? 1.1 : 0) + g * .22 * m + Math.sin(t * 1.7) * .07, 130, 8, dt); sp.cape[0] = cl(sp.cape[0], -.8, 1.6);
      spring(sp.scarf, m * .5 - .34 - (n.vy > 60 ? -.25 * m : 0) + Math.sin(t * 9) * .06 * m, 110, 9, dt); spring(sp.lean, m * fwd * .1 + (n.kx || 0) * n.f * .0006, 200, 17, dt);
      wide -= dt; thump *= Math.exp(-dt * 15); if (spin > 0) spin -= dt; dizzy = Math.max(0, dizzy - dt);
      if (n.dash > 0 && (ghostT -= dt) <= 0) { ghostT = .028; ghosts.push({ x:n.x, y:n.y, f:n.f, a:.5, c:near(CAPE, sp.cape[0]), h:near(CAP_BENDS, sp.tail[0]) }); } for (let i = ghosts.length - 1; i >= 0; i--) if ((ghosts[i].a -= dt * 1.9) <= 0) ghosts.splice(i, 1); },
    ghosts(S) { for (const o of ghosts) { G.push(o.x, o.y - 4, Z * o.f, Z, .1); G.spr(S['cape' + o.c], o.a, 0, .55, 0xffc9a8); G.spr(S['cap' + o.h], o.a, 0, .55, 0xffc9a8); G.pop(); } },
    draw(N, k, S, veil = 1) { const n = N.nod, x = lerp(n.px, n.x, k), y = lerp(n.py, n.y, k), down = N.phase === 'down' ? cl(N.pt / .7) : 0, z = Z * (1 - down * .5), v = Math.hypot(n.vx, n.vy), m = cl(v / 200), f = n.f, dir = 1, g = Math.sin(walk), co = Math.cos(walk);
      // Schritt: am höchsten, wenn sich die Füße begegnen, gestaucht beim Aufsetzen
      const up = Math.abs(g) ** .8 * m, land = (1 - Math.abs(g)) ** 3 * m, dash = n.dash > 0 ? 1 : 0, br = Math.sin(t * 2.2) * .016 * (1 - m); let sy = P[4] * (1 + up * .035 - land * .075 + br) * (1 - dash * .12), look = 'sleepy', dip = 0, tilt = 0, yawn = 0;
      // Steht er, gähnt er oder nickt kurz ein und schreckt wieder hoch
      const c = idle % 9.5; if (c > 2.6 && c < 4.7) { yawn = Math.sin((c - 2.6) / 2.1 * Math.PI) ** .6; tilt = -.13 * yawn; look = yawn > .5 ? 'yawn' : 'shut'; sy *= 1 + yawn * .035; } else if (c > 6.4 && c < 8.6) { const u = (c - 6.4) / 2.2; dip = u < .86 ? u / .86 * 5 : (1 - (u - .86) / .14) * -3; tilt = dip * .022; look = u < .86 ? 'shut' : 'wide'; }
      else if (t % 4.3 < .12 || t % 11 > 10.7 && t % 11 < 10.82) look = 'shut'; if (wide > 0) look = 'wide'; if (n.hurt > .25 || dizzy > 0) look = 'ouch';
      const sx = 1 + (1 - sy) * .8 + dash * .16, al = n.inv > 0 && !dash && Math.sin(t * 40) > .3 ? .55 : veil, fl = n.hurt > .6 ? 1 : 0, lean = sp.lean[0] + P[3] + g * .035 * m + dash * .22, lunge = P[5];
      const th = spin > 0 ? (1 - spin / .42) * TAU * 1.5 : 0, turn = spin > 0 ? (Math.cos(th) >= 0 ? 1 : -1) * Math.max(.45, Math.abs(Math.cos(th))) : 1;
      if (veil === 1) G.at(S.shadow, x, y + 1, (36 - up * 5) / 36 * z, (1 - up * .12) * z, 0, 1); G.push(x, y, z * f * turn, z);
      if (veil === 1) for (const s of [1, -1]) { const lift = Math.max(0, g * s) * 8 * m; G.at(S.foot, (s > 0 ? -10 : 11) + co * s * 8 * m * dir + lunge * .35, -lift, 1, 1, -Math.max(0, g * s) * .35 * m + Math.max(0, -co * s) * .1 * m, al, fl); }
      G.push(lunge, -4 - up * 5.5, sx, sy, lean);
      const kk = S['pillow-' + (N.wear && S['pillow-' + N.wear + '0'] ? N.wear : 'plain') + near(PILLOW, sp.bend[0])], ps = .82, squash = thump * .24;
      const pil = () => { if (spin > 0) { G.at(kk, Math.abs(Math.cos(th)) * 24, -26 + Math.sin(th) * 9, ps * 1.12, ps * .95, 0, al, fl); return; } G.at(kk, P[1], P[2] + 1 + dip * .5 - (yawn > .3 ? 0 : 0), ps * (1 - squash), ps * (1 + squash), P[0] + g * .05 * m + br, al, fl); G.at(S.hand, P[1], P[2], 1, 1, 0, al, fl); };
      const back = veil < 1 ? null : spin > 0 ? Math.sin(th) < 0 : P[0] < (n.sw < .09 ? -.35 : -1.1); if (back) pil();
      if (veil === 1) {      G.at(S['scarf' + ((Math.floor(-t * (5 + m * 9)) % WAVES + WAVES) % WAVES)], -18, -37, 1, 1, sp.scarf[0] - lean * .4, al, fl); G.at(S.hand, -21, -25 + g * 2 * m, .88, .88, 0, al, fl); G.spr(S['cape' + near(CAPE, sp.cape[0])], al, fl); }
      G.push(0, dip - up * 1.2, 1, 1, tilt - lean * .45 + Math.sin(t * 2.2) * .01); G.spr(S['face-' + look], al, fl); G.pop(); if (veil === 1) G.spr(S.scarf, al, fl);
      const ci = near(CAP_BENDS, sp.tail[0]); G.push(0, dip - up * 1.8 - yawn * 1.5 + land * 1.2, 1, 1, tilt * 1.15 - lean * .5 + (sp.tail[0] - CAP_BENDS[ci]) * .05); G.spr(S['cap' + ci], al, fl); G.pop();
      if (back === false) pil(); G.pop(); G.pop();
      if (veil === 1 && n.sw > .088 && n.sw < .23) { const u = (n.sw - .088) / .142, s = Math.sqrt(N.S.area) * .92; G.at(S.swoosh, x + f * (4 + lunge), y - 34, f * s, s, (-.85 + u * 1.25) * f, (1 - u) ** .8 * .9); }
      return { x, y, m }; } };
  return H; }
