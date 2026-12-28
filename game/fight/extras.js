// Was sonst noch im Zimmer passiert: Schaf, Wecker, Parade, Gähnen, Schneeball, Schnarch-Schild, Schlafwandeln.
import { M } from '../core/data.js'; import { hurt, ARENA, MARBLE } from './hit.js'; import { SPECIAL } from './special.js'; import { swat } from './world4.js'; import { set } from './late.js';
export const SHEEP = { after:1.5, speed:185, secs:.75 };            // d10: je Stufe 0,75 s, getroffen wird es meistens
export const CLOCK = { radius:340, dmg:1.5, push:820, stun:1.2 };    // s4
export const PARADE = { count:22, speed:95, loot:2, hp:.6, from:5, to:9 }; // n5
export const YAWN = { every:15, radius:200, more:30, time:1.2, plus:.4 };  // w16
export const BALL = { from:4, min:14, grow:3.2, max:58, speed:340, again:.6 };  // f8
export const SHIELD = { every:[0, 12, 10, 8], radius:160, push:620, stun:.8 };  // d12
export const GLIDE = { after:3, move:1.25, pull:150, range:210 };    // d11
export const WIND = { last:5, move:.12 };                            // d6
export const TANGLE = { every:[0, 3, 2.5, 2], near:150, time:6 };    // n9: je Stufe öfter und mit einem Fret mehr
export const MOTE = { every:[0, 9, 7.5, 6], life:6, reach:42, stop:1 }; // d16 Time Lint
export const METEOR = { after:.5, r:240, dmg:3, push:700 };          // w27 Meteor Nap
export const SPLIT = { at:12, speed:260, size:.7 };                  // f17: ab so vielen Teilen teilt sich der Ball
export const KITE = { time:4, r:16, stun:1.6, strong:.6 };           // Tangled Kite
export const WHISTLE = .5;                                           // Half a Whistle: so viel später kommt das zweite Schaf
const near = (o, x, y, r) => { const dx = o.x - x; return dx < r && dx > -r && Math.hypot(dx, (o.y - y) * 1.3) < r; }; // erst grob, dann genau
const base = N => M.dmg * N.S.dmg;
const shove = (e, x, y, v) => { const dx = e.x - x, dy = e.y - y, d = Math.hypot(dx, dy) || 1; e.kx += dx / d * v / (e.strong ? 2.6 : 1); e.ky += dy / d * v * .7 / (e.strong ? 2.6 : 1); };

// Schaf und Wecker treffen: test(o) sagt, ob der Angriff sie erreicht
export function hitProps(N, test) {
  let c = 0; if (N.sheep && test(N.sheep)) { catchSheep(N); c++; } if (N.clock && test(N.clock)) { punch(N); c++; } if (N.chutes.length) c += swat(N, test); return c; }

// Counting Sheep: einmal je Ebene hüpft ein Schaf durchs Bild
export function sheep(N, dt) {
  const s = N.sheep;
  if (s) { s.px = s.x; s.py = s.y; s.p += dt; s.x += s.f * SHEEP.speed * dt; if (s.x < ARENA.x0 - 60 || s.x > ARENA.x1 + 60) N.sheep = null; return; }
  if (N.twin) { if ((N.twin.t -= dt) <= 0) { hop(N, N.twin.f, N.twin.y); N.twin = null; } return; }
  if (!N.S.sheep || N.sheepT <= 0 || N.snooze || (N.sheepT -= dt) > 0) return;
  const f = N.rnd() < .5 ? 1 : -1, y = N.rnd.range(ARENA.y0 + 60, ARENA.y1 - 80); hop(N, f, y);
  if (N.odd.whistle) N.twin = { f, y:y + (y > (ARENA.y0 + ARENA.y1) / 2 ? -60 : 60), t:WHISTLE }; } // das zweite Schaf kommt hinterher
function hop(N, f, y) { const x = f > 0 ? ARENA.x0 - 40 : ARENA.x1 + 40; N.sheep = { x, y, px:x, py:y, f, p:0 }; N.ev.push({ k:'sheep', x, y }); }
function catchSheep(N) {
  const s = N.sheep; N.sheep = null; const secs = N.snooze ? 0 : SHEEP.secs * N.S.sheep; // im Snooze gibt es keine Zeit dazu
  N.left = Math.min(Math.max(N.left, M.maxNight), N.left + secs); N.total = Math.max(N.total, N.left);
  N.ev.push({ k:'sheepHit', x:s.x, y:s.y - 30, secs }); }

// Alarm Punch: in jeder Snooze-Zeit steht ein Wecker im Zimmer
export function setClock(N) {
  if (!N.S.punch) return; let x, y, i = 0; do { x = N.rnd.range(ARENA.x0 + 80, ARENA.x1 - 80); y = N.rnd.range(ARENA.y0 + 60, ARENA.y1 - 40); } while (++i < 20 && Math.hypot(x - N.nod.x, y - N.nod.y) < 220);
  N.clock = { x, y }; N.ev.push({ k:'clock', x, y }); }
function punch(N) {
  const c = N.clock; N.clock = null;
  if (c.bonus) { N.bonus = c.bonus; N.left += c.bonus; N.total = Math.max(N.total, N.left); N.ev.push({ k:'bonus', on:true, x:c.x, y:c.y - 20, secs:c.bonus }); return; } // Double Alarm
  N.ev.push({ k:'punch', x:c.x, y:c.y - 20, r:CLOCK.radius });
  for (const e of N.foes) if (near(e, c.x, c.y, CLOCK.radius)) { if (e.st !== 'walk' && !set(N, e)) { e.st = 'walk'; e.c = e.turn = 0; e.cd = Math.max(e.cd, .9); } if (hurt(N, e, base(N) * CLOCK.dmg, { push:0, src:'punch', stun:CLOCK.stun })) shove(e, c.x, c.y, CLOCK.push); } }

// Fret Parade: einmal je Nacht marschiert ein bunter Zug quer durchs Zimmer
export function parade(N, make) {
  if (!N.S.parade || N.paraded || N.t < N.paradeAt) return;
  N.paraded = true; const f = N.rnd() < .5 ? 1 : -1, y = N.rnd.range(ARENA.y0 + 90, ARENA.y1 - 90), kinds = N.mix.map(m => m[0]);
  for (let i = 0; i < PARADE.count; i++) { const x = (f > 0 ? ARENA.x0 : ARENA.x1) - f * (20 + i * 30), e = make(N, kinds[i % kinds.length], x, y + (i % 2 ? 26 : -26)); Object.assign(e, { par:true, f, hp:e.hp * PARADE.hp, max:e.max * PARADE.hp, born:1 }); }
  N.ev.push({ k:'parade', x:f > 0 ? ARENA.x0 : ARENA.x1, y, dir:f }); }
// Besonderheit „Parade“: einer nach dem anderen kommt aus der einen Wand und verschwindet in der anderen
export function column(N, make, dt) {
  const q = N.file; if (!q || (q.t -= dt) > 0) return;
  q.t += SPECIAL.parade.step; const x = q.f > 0 ? ARENA.x0 : ARENA.x1, kinds = N.mix.map(m => m[0]), e = make(N, kinds[q.n % kinds.length], x, q.y + (q.n % 2 ? 26 : -26));
  Object.assign(e, { par:true, inside:true, f:q.f, hp:e.hp * PARADE.hp, max:e.max * PARADE.hp });
  if (!q.n) N.ev.push({ k:'parade', x, y:q.y, dir:q.f });
  if (++q.n >= SPECIAL.parade.count) N.file = null; }
// Ein Fret im Zug läuft einfach geradeaus. false = er ist drüben wieder draußen
export function march(e, dt) { e.vx += (e.f * PARADE.speed - e.vx) * 6 * dt; e.vy *= .9; e.x += (e.vx + e.kx) * dt; e.y += (e.vy + e.ky) * dt; e.kx *= .88; e.ky *= .88;
  if (!e.inside) return e.f > 0 ? e.x < ARENA.x1 + 40 : e.x > ARENA.x0 - 40;
  e.y = Math.max(ARENA.y0, Math.min(ARENA.y1, e.y)); e.x = e.f > 0 ? Math.max(ARENA.x0, e.x) : Math.min(ARENA.x1, e.x); return e.f > 0 ? e.x < ARENA.x1 : e.x > ARENA.x0; }

// Combo Yawn: alle 15 Treffer ohne Pause gähnt Nod, ringsum fallen die Augen zu
export function yawn(N) {
  const n = N.nod, r = YAWN.radius + YAWN.more * N.S.yawn, t = YAWN.time + YAWN.plus * N.S.yawn;
  for (const e of N.foes) if (near(e, n.x, n.y, r) && !set(N, e)) { e.stun = Math.max(e.stun, t); e.sleep = Math.max(e.sleep, t); if (e.st !== 'walk') { e.st = 'walk'; e.c = e.turn = 0; e.cd = .8; } }
  N.ev.push({ k:'yawn', x:n.x, y:n.y - 50, r }); }

// Snowball: die eingesammelte Beute rollt als Ball hinter Nod her und wächst
export function feedBall(N) {
  if (!N.S.ball) return; N.ballN++;
  if (!N.ball && N.ballN >= BALL.from) { N.ball = { x:N.nod.x, y:N.nod.y, px:N.nod.x, py:N.nod.y, r:BALL.min, rot:0 }; N.ev.push({ k:'ball', x:N.nod.x, y:N.nod.y }); } }
export function roll(N, dt) {
  const b = N.ball; if (!b) return;
  split(N, dt);
  b.px = b.x; b.py = b.y; b.r = Math.min(BALL.max, BALL.min + Math.sqrt(N.ballN) * BALL.grow);
  const dx = N.nod.x - b.x, dy = N.nod.y - b.y, d = Math.hypot(dx, dy) || 1, v = Math.max(0, Math.min(BALL.speed, (d - 40 - b.r) * 4));
  b.x += dx / d * v * dt; b.y += dy / d * v * dt; b.rot += v * dt / b.r * (dx < 0 ? -1 : 1);
  if (v >= 40) crush(N, b); }
function crush(N, b) {
  for (const e of N.foes) { if (e.dead || e.ballT > 0 || !near(e, b.x, b.y, b.r + 18 * e.z)) continue; if (hurt(N, e, base(N) * (.5 + b.r / BALL.max), { push:0, src:'ball' })) { e.ballT = BALL.again; shove(e, b.x, b.y, 420); } } }

// Avalanche: der Ball teilt sich, die neuen rollen eigene Bahnen und prallen von den Wänden ab. N.ball bleibt der erste.
function split(N, dt) {
  const L = N.S.split; if (!L || N.ballN < SPLIT.at) return;
  const b = N.ball;
  if (N.balls.length < 1 + L) { N.balls = [b]; for (let i = 0; i < L; i++) { const a = N.rnd() * 6.283; N.balls.push({ x:b.x, y:b.y, px:b.x, py:b.y, r:b.r * SPLIT.size, rot:0, vx:Math.cos(a) * SPLIT.speed, vy:Math.sin(a) * SPLIT.speed * .7 }); } N.ev.push({ k:'split', x:b.x, y:b.y - b.r, n:L }); }
  for (const o of N.balls.slice(1)) { o.px = o.x; o.py = o.y; o.r = b.r * SPLIT.size; o.x += o.vx * dt; o.y += o.vy * dt; o.rot += Math.hypot(o.vx, o.vy) * dt / o.r * Math.sign(o.vx || 1);
    if (o.x < ARENA.x0) o.vx = Math.abs(o.vx); if (o.x > ARENA.x1) o.vx = -Math.abs(o.vx); if (o.y < ARENA.y0) o.vy = Math.abs(o.vy); if (o.y > ARENA.y1) o.vy = -Math.abs(o.vy);
    crush(N, o); } }

// Marble of Marbles: ein gelandeter Knopf rollt weiter und wirft um, was im Weg steht
export function marbles(N, dt) {
  for (const l of N.loot) { if (l.vx === undefined || l.fly || l.a < (l.dur || .36)) continue;
    const k = Math.max(0, 1 - MARBLE.drag * dt); l.vx *= k; l.vy *= k; l.gx += l.vx * dt; l.gy += l.vy * dt; l.r += l.vx * dt / 12;
    if (l.gx < ARENA.x0 || l.gx > ARENA.x1) { l.vx = -l.vx; l.gx = Math.max(ARENA.x0, Math.min(ARENA.x1, l.gx)); } if (l.gy < ARENA.y0 || l.gy > ARENA.y1) { l.vy = -l.vy; l.gy = Math.max(ARENA.y0, Math.min(ARENA.y1, l.gy)); }
    l.x = l.gx; l.y = l.gy;
    for (const e of N.foes) { if (e.dead || l.struck.has(e.id) || !near(e, l.gx, l.gy, MARBLE.r + 8 * e.z)) continue; l.struck.add(e.id); if (hurt(N, e, base(N) * MARBLE.dmg, { push:0, src:'marble', stun:.5 })) shove(e, l.gx, l.gy, 380); }
    if (Math.hypot(l.vx, l.vy) < MARBLE.stop) l.vx = l.vy = undefined; } }

// Tangled Kite: die Schnur des Rutschers hält jeden Fret einmal fest
export function string(N, x1, y1, x2, y2) {
  N.strings.push({ x1, y1, x2, y2, t:KITE.time, held:new Set() });
  N.ev.push({ k:'thread', kite:true, pts:[0, .25, .5, .75, 1].map(u => [x1 + (x2 - x1) * u, y1 + (y2 - y1) * u - 10]) }); }
export function strings(N, dt) {
  for (const s of N.strings) { s.t -= dt; const dx = s.x2 - s.x1, dy = s.y2 - s.y1, len = dx * dx + dy * dy || 1;
    for (const e of N.foes) { if (e.dead || e.par || e.born < 1 || s.held.has(e.id) || set(N, e)) continue; const u = Math.max(0, Math.min(1, ((e.x - s.x1) * dx + (e.y - s.y1) * dy) / len)); if (!near(e, s.x1 + dx * u, s.y1 + dy * u, KITE.r + 10 * e.z)) continue;
      s.held.add(e.id); e.stun = Math.max(e.stun, e.strong ? KITE.strong : KITE.stun); e.st = 'walk'; e.c = e.turn = 0; e.cd = Math.max(e.cd, .8); e.vx = e.vy = e.kx = e.ky = 0; N.ev.push({ k:'snag', x:e.x, y:e.y - 20 }); } }
  if (N.strings.some(s => s.t <= 0)) N.strings = N.strings.filter(s => s.t > 0); }

// Snore Shield: fängt alle paar Sekunden einen Treffer ab
export function shield(N) {
  const n = N.nod; if (!N.S.shield || N.shieldT > 0) return false;
  N.shieldT = SHIELD.every[N.S.shield]; n.inv = 1; n.shield = false;
  for (const e of N.foes) if (near(e, n.x, n.y, SHIELD.radius)) { if (!e.strong) { e.stun = Math.max(e.stun, SHIELD.stun); e.st = 'walk'; e.c = e.turn = 0; e.cd = Math.max(e.cd, .8); } shove(e, n.x, n.y, SHIELD.push); }
  N.ev.push({ k:'snore', x:n.x, y:n.y - 30, r:SHIELD.radius }); return true; }

// Zustände, die von selbst an- und ausgehen: Schild lädt nach, Second Wind, Sleepwalk
export function moods(N, dt) {
  const n = N.nod;
  if (N.shieldT > 0) N.shieldT -= dt; n.shield = !!N.S.shield && N.shieldT <= 0;
  if (N.phase === 'play') N.calm += dt;
  const wind = !!N.S.wind && N.phase === 'play' && N.left <= WIND.last; if (wind !== N.wind) { N.wind = wind; N.ev.push({ k:'wind', on:wind, x:n.x, y:n.y - 60 }); }
  const glide = !!N.S.glide && N.calm >= GLIDE.after; if (glide !== n.glide) { n.glide = glide; N.ev.push({ k:'glide', on:glide, x:n.x, y:n.y }); }
  if (glide) for (const e of N.foes) { if (!(e.stun > 0 || e.sleep > 0 || e.st === 'rest') || e.par) continue; const dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy); if (d > 60 && d < GLIDE.range) { e.x += dx / d * GLIDE.pull * dt; e.y += dy / d * GLIDE.pull * dt; } } }
export const speed = N => (N.wind ? 1 + WIND.move * N.S.wind : 1) * (N.nod.glide ? GLIDE.move : 1);

// Tangle: Frets verheddern sich von selbst, Schaden springt dann über den Faden
export function tangle(N, dt) {
  const L = N.S.tangle; if (!L || (N.tangleT -= dt) > 0) return;
  N.tangleT = TANGLE.every[L];
  const free = N.foes.filter(e => e.born >= 1 && !e.dead && !e.par && !(e.knotT > 0)); if (free.length < 2) return;
  const a = free[free.length * N.rnd() | 0], group = [a, ...free.filter(e => e !== a && Math.hypot(e.x - a.x, e.y - a.y) < TANGLE.near).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y)).slice(0, L)];
  if (group.length < 2) return;
  const id = N.ids++; for (const e of group) { e.knot = id; e.knotT = TANGLE.time; e.tangle = true; }
  N.ev.push({ k:'thread', id, pts:group.map(e => [e.x, e.y - 20 * e.z]) }); }

// Time Lint: ab und zu liegt eine goldene Fluse da. Wer sie holt, hält die Uhr kurz an.
export function mote(N, x, y) { N.motes.push({ x, y, t:MOTE.life }); N.ev.push({ k:'mote', x, y }); }
export function motes(N, dt) {
  const L = N.S.mote; if (!L) return; const n = N.nod;
  if (N.phase === 'play' && (N.moteT -= dt) <= 0) { N.moteT = MOTE.every[L]; mote(N, N.rnd.range(ARENA.x0 + 60, ARENA.x1 - 60), N.rnd.range(ARENA.y0 + 40, ARENA.y1 - 30)); }
  for (const m of N.motes) { m.t -= dt; if (m.t > 0 && near(m, n.x, n.y, MOTE.reach)) { m.t = 0; N.frozen += MOTE.stop; N.ev.push({ k:'freeze', x:m.x, y:m.y - 20, secs:MOTE.stop }); } }
  if (N.motes.some(m => m.t <= 0)) N.motes = N.motes.filter(m => m.t > 0); }

// Meteor Nap: kurz nach Beginn jeder Ebene schlägt Nod ein
export function meteor(N, dt) {
  if (!(N.meteorT > 0) || (N.meteorT -= dt) > 0) return;
  const n = N.nod; N.ev.push({ k:'meteor', x:n.x, y:n.y, r:METEOR.r });
  for (const e of N.foes) { const dx = e.x - n.x, dy = e.y - n.y, d = Math.hypot(dx, dy) || 1; if (Math.hypot(dx, dy * 1.3) < METEOR.r) hurt(N, e, base(N) * METEOR.dmg, { dx:dx / d, dy:dy / d * .7, push:METEOR.push, src:'meteor' }); } }
