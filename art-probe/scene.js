// Kleine Probeszene als Schleife. ?t=2.1 springt zu einer Zeit, ?still hält sie an. Kein Spiel, nur Optik.
import { C, rng, text, textW, puff, shape, line } from './ink.js';
import * as A from './cast.js';
import { ground, foreground, light } from './world.js';
const W = 1280, H = 720, Q = new URLSearchParams(location.search), cv = document.getElementById('c'), c = cv.getContext('2d');
let K = 1, bg, fg; const ROSE = ['#ff7fa6', '#d0628f', '#ffd0dc'], TEAL = ['#5fe0cf', '#4aa3b4', '#d6fff4'];
function size() { const s = Math.min(innerWidth / W, innerHeight / H), d = Math.min(2, devicePixelRatio || 1); K = Math.max(1, Math.min(2, s * d)); cv.width = W * K; cv.height = H * K; cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px'; bg = ground(W, H, K); fg = foreground(W, H, K); }
const LOOP = 8.4; let S, R;
const ease = x => x * x * (3 - 2 * x), lerp = (a, b, k) => a + (b - a) * k, cl = x => Math.max(0, Math.min(1, x));
function reset() { R = rng(5); S = { t:0, nod:{ x:560, y:452, f:1, sw:-1, vx:0 }, lag:[0, 0], lv:[0, 0], foes:[ { k:'g', x:292, y:512, hp:2, f:1 }, { k:'s', x:1190, y:440, hp:2, f:-1 }, { k:'g', x:250, y:330, hp:3, f:1, late:1 }], loot:[], fx:[], stop:0, shake:0, count:S ? S.count % 90 : 24, bump:0, big:0 }; }
const hits = [[.95, 0, 9, 0], [1.75, 0, 11, 1], [3.95, 1, 14, 0], [5.0, 1, 48, 1], [7.1, 2, 12, 0]];
function hit(i, dmg, kill) { const e = S.foes[i], big = dmg > 30, d = Math.sign(e.x - S.nod.x) || 1, hy = e.y - (e.k === 's' ? 55 : 34); e.flash = 1; e.sq = 1; e.kx = d * (big ? 900 : 480); S.stop = big ? .13 : .06; S.shake = big ? 15 : 6; S.big = big ? 1 : 0;
  S.fx.push({ k:'burst', x:e.x - d * (e.k === 's' ? 34 : 14), y:hy, a:0, L:big ? .3 : .2, r:big ? 62 : 40 }, { k:'num', x:e.x + d * (big ? 60 : 14), y:hy - (big ? 92 : 58), a:0, L:big ? 1.15 : .8, s:String(dmg), z:big ? 42 : 27, big });
  for (let j = 0; j < (big ? 13 : 4); j++) S.fx.push({ k:'feather', x:e.x + d * 4, y:hy, a:0, L:1 + R(), vx:(R() - .4) * (big ? 460 : 250) * d, vy:-90 - R() * (big ? 330 : 170), r:R() * 6, w:(R() - .5) * 7, z:.62 + R() * .5 });
  for (let j = 0; j < 5; j++) S.fx.push({ k:'dash', x:e.x, y:hy, a:0, L:.2 + R() * .1, r:R() * 6.28, z:(big ? 96 : 58) + R() * 25 });
  if (kill) { e.dying = big ? .16 : .1; } }
function pop(e) { e.gone = 1; const n = e.k === 's' ? 10 : 7, y = e.y - 36; for (let j = 0; j < 9; j++) { const a = j / 9 * 6.28 + R(); S.fx.push({ k:'cloud', x:e.x + Math.cos(a) * 20, y:y + Math.sin(a) * 15, vx:Math.cos(a) * (95 + R() * 90), vy:Math.sin(a) * 75 - 26, a:0, L:.5 + R() * .3, z:(e.k === 's' ? 33 : 26) * (.7 + R() * .5), s:j }); }
  for (let j = 0; j < n; j++) { const a = R() * 6.28; S.loot.push({ x:e.x, y, gx:e.x + Math.cos(a) * (38 + R() * 62), gy:e.y + Math.sin(a) * 34, a:0, d:.62 + j * .055, r:12 + R() * 5, c:e.k === 's' ? ROSE : TEAL, s:j + 1, btn:e.k === 's' && j === 3 }); } }
function nodPath(t) { const p = [[0, 560, 452], [.8, 446, 474], [1.4, 462, 474], [1.75, 470, 474], [2.2, 470, 474], [3.4, 800, 450], [3.92, 858, 450], [4.45, 815, 450], [4.95, 895, 450], [5.6, 890, 450], [6.4, 620, 420], [6.9, 430, 392], [7.5, 420, 392], [8.4, 560, 452]]; let i = p.findIndex(q => q[0] > t); if (i < 1) i = p.length - 1; const a = p[i - 1], b = p[i], k = ease(cl((t - a[0]) / (b[0] - a[0]))); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }
function step(dt) {
  if (S.stop > 0) { S.stop -= dt; S.shake *= .9; return; }
  const p = S.t; S.t += dt; if (S.t >= LOOP) return reset(); const n = S.nod, [x, y] = nodPath(S.t), vx = (x - n.x) / dt; n.walk = lerp(n.walk || 0, cl(Math.abs(vx) / 170), .2); const tgt = S.t < 2 ? 0 : S.t < 5.6 ? 1 : 2; n.f = S.t > 7.6 ? 1 : Math.sign(S.foes[tgt].x - x) || 1; n.x = x; n.y = y;
  const h = hits.find(h => S.t > h[0] - .14 && S.t < h[0] + .26); n.sw = h ? (S.t - h[0] + .14) / .4 * 1 : -1; n.big = h && h[2] > 30; for (const h of hits) if (p < h[0] && S.t >= h[0]) hit(h[1], h[2], h[3]);
  // Zipfel hinkt der Bewegung nach (Feder)
  const want = [-vx * .05 * n.f * .9 + (h ? -(S.t - h[0]) * 90 : 0), Math.min(26, -Math.abs(vx) * .05 + (h ? 18 : 0))]; for (const a of [0, 1]) { S.lv[a] += ((want[a] - S.lag[a]) * 90 - S.lv[a] * 9) * dt; S.lag[a] += S.lv[a] * dt; }
  for (const e of S.foes) { if (e.gone) continue; e.x += (e.kx || 0) * dt; e.kx = (e.kx || 0) * .84; e.flash = Math.max(0, (e.flash || 0) - dt * 4.2); e.sq = (e.sq || 0) * .84; if (e.dying) { e.dying -= dt; if (e.dying <= 0) { pop(e); continue; } } const act = e.late ? S.t > 4.8 : 1, d = n.x - e.x, far = Math.abs(d) > (e.k === 's' ? 172 : 100); e.f = Math.sign(d) || 1; e.walk = lerp(e.walk || 0, act && far ? 1 : .15, .15); if (act && far && !e.dying && !(e.flash > .2)) e.x += e.f * (e.k === 's' ? 52 : 46) * dt; if (e.k === 's') { const w = cl(1 - Math.abs(S.t - 3.3) / .35), b = cl(1 - Math.abs(S.t - 3.72) / .2) + cl(1 - Math.abs(S.t - 4.72) / .24); e.wind = w; e.open = .28 + b * .95 + .12 * Math.sin(S.t * 6); } }
  for (const l of S.loot) { l.a += dt; if (l.a < .34) { const k = l.a / .34; l.px = lerp(l.x, l.gx, k); l.py = lerp(l.y, l.gy, k) - Math.sin(k * Math.PI) * 62; } else if (l.a < l.d) { l.px = l.gx; l.py = l.gy - Math.abs(Math.sin((l.a - .34) * 12)) * 7; } else { const k = cl((l.a - l.d) / .42), e = k * k * k; l.px = lerp(l.gx, n.x, e) + Math.sin(k * Math.PI) * 40 * (l.s % 2 ? 1 : -1); l.py = lerp(l.gy, n.y - 55, e) - Math.sin(k * Math.PI) * 70; l.fly = k; if (k >= 1) { l.gone = 1; S.count += l.btn ? 10 : 1; S.bump = 1; S.fx.push({ k:'spark', x:n.x + (R() - .5) * 30, y:n.y - 58, a:0, L:.24 }); } } }
  S.loot = S.loot.filter(l => !l.gone); for (const f of S.fx) { f.a += dt; if (f.vx !== undefined) { f.x += f.vx * dt; f.y += f.vy * dt; if (f.k === 'feather') { f.vx *= .965; f.vy = f.vy * .955 + 5; f.r += f.w * dt; f.x += Math.sin(f.a * 7 + f.w) * .8; } else { f.vx *= .9; f.vy *= .9; } } } S.fx = S.fx.filter(f => f.a < f.L); S.shake *= .86; S.bump *= .86;
}
const at = (x, y, f, z, fn) => { c.save(); c.translate(x, y); c.scale(z * f, z); fn(); c.restore(); };
function draw() {
  const t = S.t, boil = 1 + Math.floor(t * 7) % 3; c.setTransform(K, 0, 0, K, 0, 0); c.drawImage(bg, 0, 0, W, H); c.save(); c.translate(Math.sin(t * 91) * S.shake, Math.cos(t * 77) * S.shake * .7); c.drawImage(bg, 0, 0, W, H);
  const n = S.nod, Z = 1.24; light(c, W, H, n.x - n.f * 40, n.y - 60, t);
  const list = [...S.foes.filter(e => !e.gone).map(e => [e.y, () => at(e.x, e.y, e.f, e.k === 's' ? 1.16 : 1.12, () => (e.k === 's' ? A.sockodile : A.grumbun)(c, { t:t + e.y, flash:e.flash, sq:e.sq, open:e.open, walk:e.walk, wind:e.wind, seed:boil }))]),
    ...S.loot.filter(l => !l.fly).map(l => [l.py > l.gy - 9 ? l.gy : l.gy + 1, () => { c.fillStyle = 'rgba(28,20,48,.36)'; c.beginPath(); c.ellipse(l.px + 3, l.gy + l.r * .8, l.r, l.r * .4, 0, 0, 7); c.fill(); at(l.px, l.py, 1, 1, () => l.btn ? A.button(c, 14) : A.fluff(c, l.r, l.c, l.s, l.a * 2)); }]),
    [n.y, () => at(n.x, n.y, n.f, Z, () => A.nod(c, { t, walk:n.walk, sw:n.sw, seed:boil, lag:S.lag }))]].sort((a, b) => a[0] - b[0]);
  for (const q of list) q[1]();
  if (n.sw > .3 && n.sw < .85) at(n.x + n.f * 6, n.y - 58, n.f, Z, () => A.swoosh(c, (n.sw - .3) / .55, n.big));
  for (const f of S.fx.filter(f => f.k !== 'num')) { const k = f.a / f.L; at(f.x, f.y, 1, 1, () => {
      if (f.k === 'cloud') { const z = f.z * (k < .25 ? .55 + k * 1.8 : 1 - ((k - .25) / .75) ** 2); if (z > 2) shape(c, puff(0, 0, z, 6, f.s), { raw:1, fill:'#fff6e6', shade:'#cdb9e2', off:[-z * .24, -z * .28], w:Math.min(5, z * .22), seed:f.s }); }
      else if (f.k === 'feather') { c.globalAlpha = Math.min(1, (1 - k) * 3); c.rotate(f.r); A.feather(c, f.z); }
      else if (f.k === 'burst') A.burst(c, f.r * (.75 + k * .4), k ** 1.6);
      else if (f.k === 'dash') { const a = f.r, r0 = f.z * (.6 + k * .7), r1 = f.z * (1.05 + k * .75); line(c, [[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * (r0 + r1) / 2, Math.sin(a) * (r0 + r1) / 2], [Math.cos(a) * r1, Math.sin(a) * r1]], 9 * (1 - k), C.white, 2); }
      else if (f.k === 'spark') { c.rotate(k); for (let i = 0; i < 4; i++) { c.rotate(1.57); line(c, [[8 + k * 14, 0], [15 + k * 18, 0], [20 + k * 22, 0]], 5 * (1 - k), '#fff3a8', i); } } }); }
  for (const l of S.loot.filter(l => l.fly)) { const k = l.fly; c.save(); c.globalAlpha = .55; line(c, [[l.px, l.py], [lerp(l.px, l.gx, .16 * k), lerp(l.py, l.gy, .16 * k) - 9 * k], [lerp(l.px, l.gx, .34 * k), lerp(l.py, l.gy, .34 * k) - 10 * k]], l.r * 1.1, l.c[2], 2); c.restore(); at(l.px, l.py, 1, 1 - k * .35, () => l.btn ? A.button(c, 14) : A.fluff(c, l.r, l.c, l.s, l.a * 6)); }
  for (const f of S.fx.filter(f => f.k === 'num')) { const k = f.a / f.L, z = f.z * (k < .12 ? .5 + k * 7 : k < .24 ? 1.34 - (k - .12) * 2.8 : 1); c.globalAlpha = Math.min(1, (1 - k) * 3.5); at(f.x, f.y - 46 * (1 - (1 - k) ** 3), 1, 1, () => { if (f.big) { c.rotate(-.07); text(c, 'WHUMP!', 0, -68, 27 * z / f.z, { fill:'#fffaf0', low:'#ffcf9a' }); } text(c, f.s, 0, 0, z, f.big ? { fill:'#ffe04a', low:'#ff8d3a' } : { fill:'#fffaf0', low:'#d9cdf0' }); }); c.globalAlpha = 1; }
  c.restore(); c.drawImage(fg, 0, 0, W, H); hud(t);
}
function hud(t) { // Monduhr und Flauschzähler
  c.save(); c.translate(W / 2, 62); const k = 1 - t / LOOP * .8; c.fillStyle = 'rgba(28,20,48,.5)'; c.beginPath(); c.roundRect(-170, -19, 346, 44, 22); c.fill();
  shape(c, [[-168, -20], [0, -23], [168, -20], [176, 0], [168, 20], [0, 22], [-168, 20], [-176, 0]], { fill:'#33284c', w:6 }); const w = 318 * k; shape(c, [[-160, -11], [-160 + w / 2, -12.5], [-160 + w, -11], [-155 + w, 0], [-160 + w, 11], [-160 + w / 2, 12], [-160, 11], [-165, 0]], { fill:'#ffd65a', shade:'#f09a5e', light:'#fff6c0', off:[0, -7], w:3.4 });
  c.translate(-160 + w, 0); c.rotate(-.25 + Math.sin(t * 5) * .08); A.moon(c, 27); c.restore();
  const s = String(S.count), z = 27 * (1 + S.bump * .3); c.save(); c.translate(64, 62); c.scale(1 + S.bump * .22, 1 + S.bump * .22); A.fluff(c, 25, ROSE, 3, Math.sin(t * 2) * .1); c.restore(); text(c, s, 108 + textW(s, 27) / 2, 62, z, { fill:'#fffaf0', low:'#ffc6d6' });
}
addEventListener('resize', size); size(); S = null; reset();
const T = +(Q.get('t') || 0); let sim = 0; while (sim < T) { step(1 / 60); sim += 1 / 60; } draw();
window.seek = v => { S = null; reset(); while (S.t < v - 1e-6) { step(1 / 60); } draw(); };
if (!Q.has('still')) { let last = performance.now(), acc = 0; const loop = now => { acc += Math.min(.1, (now - last) / 1000); last = now; while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; } draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
document.body.dataset.ready = 1;
