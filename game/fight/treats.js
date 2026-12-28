// Überraschungen: höchstens eine je Nacht, nach 5 bis 12 s Spielzeit. Sie nutzen einen eigenen Zufall,
// so bleibt eine Nacht ohne Nachtnummer (alte Aufrufe, Tests) Zug für Zug dieselbe
import { hpAt, M } from '../core/data.js'; import { rng } from '../core/rng.js'; import { INFO } from './frets.js'; import { ARENA, drop, worth, chance } from './hit.js'; import { column } from './extras.js';

export const TREATS = ['gold', 'moon', 'giant', 'rain', 'parade'];
export const TREAT = {
  fixed:{ 3:'gold', 5:'moon', 8:'giant' }, after:8, p:.35,   // die ersten drei sind fest, danach Zufall, nie zweimal dieselbe hintereinander
  at:[5, 12], late:8,                                        // Sekunden Spielzeit; reicht der Schlaf nicht mehr, kommt sie früher
  share:{ gold:.35, giant:.25, rain:.4, parade:.4 },         // Topf als Teil der üblichen Beute; die Jagd kostet selbst Zeit, unterm Strich bleiben 15 bis 25 %
  gold:{ time:7.5, hits:3, drops:.2 },                       // je Treffer fällt ein Fünftel, beim Platzen der Rest
  moon:{ time:8, r:205, speed:40 },
  giant:{ z:2.6, hits:[3, 4], luck:.25, kids:8, keep:.6, speed:34, first:.3, every:3.2, tell:1.2, r:118 },
  rain:{ time:3, pieces:18, least:8 },
  parade:{ count:12, share:8 } };                            // der Topf ist auf 8 erwischte Frets verteilt

export function pickTreat(nights, last, rnd) {
  if (!nights || nights < 3) return null;
  if (TREAT.fixed[nights]) return TREAT.fixed[nights];
  if (nights <= TREAT.after || rnd() >= TREAT.p) return null;
  const kinds = TREATS.filter(k => k !== last); return kinds[kinds.length * rnd() | 0]; }

export function treatOf(seed, nights, last) {
  const R = rng((seed ^ 0x7ea7) >>> 0), kind = pickTreat(nights, last, R);
  return kind ? { kind, done:false, shown:false, wait:0, at:R.range(TREAT.at[0], TREAT.at[1]), clock:0, rest:0, pieces:0, pot:0, R } : null; }

// Übliche Beute dieser Nacht: aus dem bisherigen Tempo hochgerechnet, mindestens etwa eine Ebene
export function usual(N) {
  let w = 0, n = 0; for (const [k, p] of N.mix) { w += p; n += INFO[k].n * p; }
  const kills = Math.max(8, N.quota * .3, Math.min(150, N.t > 3 ? N.killsAll / N.t * N.total : 0));
  return kills * worth(N, n / w) * N.tw.loot * N.hard.loot; }

const mat = N => INFO[N.mix[N.mix.length - 1][0]].mat;
const swing = N => M.dmg * N.S.dmg;
// Ein Platz weit genug von Nod, mit Abstand zur Wand
function spot(N, R, far = 260, edge = 90) {
  let x, y, i = 0; do { x = R.range(ARENA.x0 + edge, ARENA.x1 - edge); y = R.range(ARENA.y0 + 60, ARENA.y1 - 50); } while (++i < 30 && Math.hypot(x - N.nod.x, y - N.nod.y) < far);
  return { x, y }; }

// Ein Teil vom Topf fällt heraus. Mindestens ein Stück, damit jeder Treffer sichtbar lohnt
export function spill(N, e, share) {
  const n = Math.max(1, chance(N, share)), pieces = Math.min(n, 5); e.pot = Math.max(0, e.pot - share);
  for (let i = 0; i < pieces; i++) drop(N, e.x, e.y, mat(N), Math.floor(n / pieces) + (i < n % pieces ? 1 : 0), 0); }

function start(N, add) {
  const T = N.treat, R = T.R, P = T.pot = (TREAT.share[T.kind] || 0) * usual(N); T.shown = true; let x = 640, y = 400;
  if (T.kind === 'gold') { ({ x, y } = spot(N, R)); const e = add(N, 'bunny', x, y);
    Object.assign(e, { treat:'gold', gold:true, rare:false, strong:false, z:1.2, hp:TREAT.gold.hits, max:TREAT.gold.hits, pot:P, life:TREAT.gold.time, cd:1e9 }); }
  else if (T.kind === 'giant') { ({ x, y } = spot(N, R, 300, 130)); const G = TREAT.giant, d = swing(N), hp = Math.max(G.hits[0] * d, Math.min(G.hits[1] * d, 3 * hpAt(N.floor) * N.S.thin)), e = add(N, 'bunny', x, y, true);
    Object.assign(e, { treat:'giant', z:G.z, hp, max:hp, pot:P * G.keep, life:G.first, cd:1e9 }); }
  else if (T.kind === 'moon') { let most = -1; for (let i = 0; i < 6; i++) { const p = spot(N, R, 0, 180); let c = 0; for (const e of N.foes) if (Math.hypot(e.x - p.x, (e.y - p.y) * 1.3) < TREAT.moon.r) c++; if (c > most) { most = c; ({ x, y } = p); } } /* es geht dort auf, wo gerade viele sind */ const a = R() * 6.283; N.moon = { x, y, px:x, py:y, vx:Math.cos(a) * TREAT.moon.speed, vy:Math.sin(a) * TREAT.moon.speed * .7, t:TREAT.moon.time, r:TREAT.moon.r }; }
  else if (T.kind === 'rain') { x = N.nod.x; y = N.nod.y; T.clock = TREAT.rain.time; T.rest = 0; T.pieces = Math.max(TREAT.rain.least, Math.min(TREAT.rain.pieces, Math.round(P))); }
  else { const f = R() < .5 ? 1 : -1; y = R.range(ARENA.y0 + 100, ARENA.y1 - 100); x = f > 0 ? ARENA.x0 : ARENA.x1; N.march = { t:0, n:0, f, y }; }
  N.ev.push({ k:'treat', kind:T.kind, x, y }); }

export function treats(N, dt, add) {
  const T = N.treat; if (!T) return;
  if (!T.shown) { T.wait += dt; if (T.wait >= T.at || T.wait >= TREAT.at[0] && N.left < TREAT.late) start(N, add); return; }
  if (N.split) { burstGiant(N, N.split, add); N.split = null; }
  const m = N.moon;
  if (m) { m.px = m.x; m.py = m.y; m.x += m.vx * dt; m.y += m.vy * dt;
    if (m.x < ARENA.x0 + 110 && m.vx < 0 || m.x > ARENA.x1 - 110 && m.vx > 0) m.vx = -m.vx; if (m.y < ARENA.y0 + 70 && m.vy < 0 || m.y > ARENA.y1 - 60 && m.vy > 0) m.vy = -m.vy;
    if ((m.t -= dt) <= 0) N.moon = null; }
  if (T.clock > 0) { T.clock -= dt; T.rest += dt * T.pieces / TREAT.rain.time;
    for (; T.rest >= 1; T.rest--) { const R = T.R, x = Math.max(ARENA.x0 + 20, Math.min(ARENA.x1 - 20, N.nod.x + R.range(-170, 170))), y = Math.max(ARENA.y0 + 10, Math.min(ARENA.y1, N.nod.y + R.range(-95, 95)));
      const l = drop(N, x, y, mat(N), Math.max(1, chance(N, T.pot / T.pieces)), 0, { rain:true, dur:.6 }); l.gx = l.sx = l.x = l.px = x; l.gy = y; l.sy = l.y = l.py = y - 420; }
    if (T.clock <= 0) T.done = true; }
  if (N.march) { const q = N.march, n = N.foes.length; column(N, add, dt, q, TREAT.parade.count); if (N.foes.length > n) Object.assign(N.foes[n], { treat:'parade', pot:T.pot / TREAT.parade.share }); if (q.n >= TREAT.parade.count) N.march = null; }
  for (const e of N.foes) if (e.treat === 'gold' && !e.dead && e.born >= 1 && (e.life -= dt) <= 0) { e.dead = true; N.ev.push({ k:'gone', x:e.x, y:e.y - 20 }); } }

// Der Riese watschelt heran, holt sichtbar aus und stampft. Nur wer dann noch im roten Kreis steht, verliert Zeit
export function giant(N, e, dt) {
  const G = TREAT.giant, n = N.nod, dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy) || 1;
  if (e.stomp > 0) { e.vx *= .8; e.vy *= .8; e.stomp += dt / G.tell; if (e.stomp >= 1) { e.stomp = 0; e.life = G.every; e.boom = G.r; N.ev.push({ k:'stomp', x:e.x, y:e.y, r:G.r }); } return; }
  const v = d > 90 ? G.speed : 0; e.vx += (dx / d * v - e.vx) * 4 * dt; e.vy += (dy / d * v * .7 - e.vy) * 4 * dt; if (Math.abs(e.vx) > 4) e.f = Math.sign(e.vx);
  if ((e.life -= dt) <= 0 && d < 300) { e.stomp = .001; N.ev.push({ k:'stompWarn', x:e.x, y:e.y, id:e.id }); } }

// Er zerfällt in viele kleine, die ein Schlag schafft
function burstGiant(N, e, add) {
  const G = TREAT.giant, T = N.treat, hp = swing(N) * .9, each = T.pot * (1 - G.keep) / G.kids;
  for (let i = 0; i < G.kids; i++) { const a = i / G.kids * 6.283 + .3, c = Math.cos(a), s = Math.sin(a) * .7, k = add(N, 'bunny', Math.max(ARENA.x0, Math.min(ARENA.x1, e.x + c * 40)), Math.max(ARENA.y0, Math.min(ARENA.y1, e.y + s * 40)));
    Object.assign(k, { treat:'kid', strong:false, z:.72, hp, max:hp, pot:each, kx:c * 420, ky:s * 420, cd:1e9 }); } }

// Steht das im Mondlicht?
export const moonlit = (N, x, y) => !!N.moon && Math.hypot(x - N.moon.x, (y - N.moon.y) * 1.3) < N.moon.r;

// Läuft die Überraschung noch? Anteil der Zeit oder Lebenskraft, der übrig ist, sonst null (für Anzeige und Bot)
export function running(N) {
  const T = N.treat; if (!T?.shown) return null;
  if (T.kind === 'moon') return N.moon ? N.moon.t / TREAT.moon.time : null;
  if (T.kind === 'rain') return T.clock > 0 ? T.clock / TREAT.rain.time : null;
  if (T.kind === 'parade') { let c = N.march ? TREAT.parade.count - N.march.n : 0; for (const e of N.foes) if (e.treat === 'parade' && !e.dead) c++; return c ? c / TREAT.parade.count : null; }
  if (T.kind === 'giant' && T.done) return 1; // das Riesenglück hält bis zum Morgen
  const e = N.foes.find(e => e.treat === T.kind && !e.dead); return !e ? null : T.kind === 'gold' ? Math.max(0, e.life / TREAT.gold.time) : e.hp / e.max; }
