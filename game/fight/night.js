// Eine Nacht, nur Regeln, kein Bild. 60 feste Schritte je Sekunde. Alles Sichtbare und Hörbare erfährt es über N.ev.
import { M, hpAt, quotaAt, capAt, crowd } from '../core/data.js'; import { rng } from '../core/rng.js'; import { INFO, act, mix, choose, lint, snagged, LINT } from './frets.js';
import { ARENA, HOLE, CHEST, hurt, kill, drop, rain, BIG, GOLD } from './hit.js'; import { SWING, WINDUP, TWIN, STOP, strike, windup, dash, cone, inCone, period, CONE } from './moves.js'; import { wears, PILLOW } from './pillow.js';
import { toss, shots, clap } from './air.js'; import { puddles, weather, mired, fogged, PUDDLE, CLOUD, brush } from './world2.js'; import { odd as oddOf, rare as rareOf } from './keepsakes.js'; import { pops } from './pillow.js'; import { sheep, parade, column, march, feedBall, roll, shield, moods, speed, tangle, strings, marbles, SHEEP, PARADE } from './extras.js';
import { MATERIALS } from '../core/data.js'; import { pick as pickSpecial, SPECIAL } from './special.js'; import { separate } from './grid.js'; import { valuesOf, NONE, HUGE, FLING, BONUS } from './twists.js'; import { LATE, press } from './late.js'; import { envAt } from './deep.js'; import { ruleValues, choicesOf, ruleFor, gilding, NAP, FLOAT } from './rules.js'; import { pactOf } from './pact.js'; import { dreamOf, gearset, turn, later, lit, fortAt, TRAIL, BELL } from './world5.js'; import { swingset, sway, chutes, echoes, bubbles, hold, SWINGS } from './world4.js'; import { whirls, backswing, hopping, sailing } from './pillow.js';
import { isles, tide, wet, drift, fade, onChalk, chalkMap, TIDE, CHALK } from './world3.js'; import { size, reline, BODY, CHOIR } from './moves.js'; import { planes } from './pillow.js'; import { motes, meteor, METEOR } from './extras.js';
import { treatOf, treats, giant, TREAT } from './treats.js';
import { cot, cradle } from './adopt.js';
export { ARENA, HOLE, CHEST, hurt, kill, drop };
export const DT = 1 / 60;
const BUNCH = { area:1.06, spawn:1.08 }; // n3: Gegner kommen zu 3, 4 oder 5
// Große Truhe auf jeder 5. Ebene, dazu eine kleine zum Kennenlernen. Solange sie steht, kommen keine neuen Frets, und die Uhr ruht höchstens so lange.
export const BOX = { rest:12, big:{ hp:8, beads:3 }, small:{ floor:3, hp:4, beads:1 } };
export const ROYAL = { hp:.5, rich:.5, guards:4, more:2 };      // n8, je Stufe
export const RARE = { chance:.015, hp:1.5, stay:9, loot:8, bead:.25 }; // n11, je Stufe 1,5 %

// nose = Material für Keen Nose, off = Material im zweiten Kissen (Twin Pillows); ohne Wahl das neueste, das es schon gibt.
// keep = Namen der Fundstücke, die man besitzt, dry = Pechzähler je Seltenheit (nach der Nacht wieder speichern, dazu N.found).
export function createNight({ stats, floor = 1, seed = 1, best = 0, first = false, wear = null, ease = 0, chests = [], nose = null, off = null, keep = [], dry = {}, twist = null, pact = null, dream = null, rule = null, nights = 0, lastTreat = null, adopt = false, home = [] }) {
  const choices = choicesOf(rule, floor), ruled = ruleFor(choices, floor); // Deep Nights: die Traumregel ersetzt den Twist
  const tw = ruled ? ruleValues(ruled) : valuesOf(twist), S = tw.aspd ? { ...stats, aspd:stats.aspd * tw.aspd, dmg:stats.dmg * tw.dmg, area:stats.area * tw.area } : stats; // Dream Twist, sonst unverändert
  const hard = pactOf(pact, S.pact || 0);
  const N = { debut:first && floor === 1, treat:adopt ? null : treatOf(seed, nights, lastTreat), pet:cot(adopt), adopted:null, home:new Set(home), moon:null, march:null, split:null, luck:1, rich:1, comboTop:0, tw, hard, twist:valuesOf(ruled || twist) === NONE ? null : ruled || twist, pick:twist, choices, rule:ruled, told:false, goldT:2, press:0, wx:0, wy:0, alarmed:false, bonus:0, S, floor, best, first:floor, wear, wears:wears(wear), gustC:0, chests:[...chests], t:0, left:S.night, total:S.night, phase:'play', pt:0, ev:[], foes:[], loot:[], bag:{}, beads:0, kills:0, killsAll:0, quota:0, open:false, stop:0, bank:STOP.bank, ids:1, busy:0, rnd:rng(seed), soft:.96 ** ease, chest:null, combo:0, comboT:0, beat:0,
    shots:[], wave:null, sheep:null, sheepT:0, clock:null, ball:null, ballN:0, paraded:false, paradeAt:0, shieldT:0, calm:0, wind:false, sure:0, markT:1,
    nose:S.keen ? nose || MATERIALS.filter(m => m[2] <= best + 1).at(-1)[0] : null, off:null, keep:[...keep], dry:{ ...dry }, found:[], odd:{ ...oddOf(keep), ...rareOf(keep) }, twin:null, special:null, file:null, isles:[], tide:0, tideT:0, chalk:[], chalkMap:null, planes:[], maps:[], grip:0, puff:0, soaked:0, heat:0, motes:[], moteT:4, frozen:0, choirT:0, meteorT:0, reline:false, strings:[], balls:[], strongs:0, puddles:[], clouds:[], pops:[], tangleT:2, lint:[], area:S.area * BUNCH.area ** (S.bunch || 0), storm:0, stormK:0, rainT:0, plan:dreamOf(dream, S.architect, best), env:floor, gears:[], tock:1, gearT:0, soots:[], trails:[], coil:0, twice:null, chimes:[], stars:0, starCd:0, starDue:false, starAt:null, unravelN:0, unravelDue:false, fort:null, form:'plain',
    swings:0, seats:[], ride:0, chutes:[], whirls:[], echoes:[], bubbles:[], bubbleN:0, sail:0, back:null, held:false, holdT:0, holdN:0, want:{ dash:0, toss:0 },
    nod:{ x:640, y:580, px:640, py:580, ux:1, uy:0, per:1, hatch:0, vx:0, vy:0, f:1, sw:9, cd:0, inv:0, hurt:0, done:true, kx:0, ky:0, hold:0, charge:0, dash:0, dashT:0, dashCd:0, safe:0, ddx:1, ddy:0, again:false, hand:0, away:null, tossCd:0, shield:false, glide:false, slid:null } };
  if (S.parade) N.paradeAt = N.rnd.range(PARADE.from, PARADE.to);
  const newest = () => MATERIALS.filter(m => m[2] <= best + 1).map(m => m[0]).reverse().find(m => !N.wears.includes(m)) || null;
  if (N.wears.length) { if (S.second) { const extra = newest(); if (extra) N.wears.push(extra); } if (S.twin) N.off = off || newest(); } // w21 und w17 bringen ihr eigenes Material mit
  if (N.wears.length && S.third) { const extra = newest(); if (extra) N.wears.push(extra); } // w39: das dritte Kissen
  if (N.odd.firstWhump) N.sure = 1; N.left += N.odd.pebble + hard.secs; N.total += N.odd.pebble + hard.secs;
  N.nod.per = period(N); N.nod.cd = SWING.hit; enter(N, true); if (N.S.express) express(N); return N; }

// Night Express (d15): wer zwischen zwei Kontrollpunkten einsteigt, bekommt die Ebenen davor zu 60 % gutgeschrieben
export const EXPRESS = .6;
function express(N) {
  const from = Math.floor((N.floor - 1) / 5) * 5 + 1; if (N.floor <= from) return;
  for (let f = from; f < N.floor; f++) { const kinds = mix(f, N.rnd), sum = kinds.reduce((a, k) => a + k[1], 0), total = quotaAt(f) * M.lootG ** (f - 1) * N.S.fluff * EXPRESS;
    for (const [k, w] of kinds) N.bag[INFO[k].mat] = (N.bag[INFO[k].mat] || 0) + Math.round(total * w / sum); }
  N.ev.push({ k:'express', floors:N.floor - from, bag:{ ...N.bag } }); }

// Traumregel wechselt mit der Fünfergruppe; die alten Faktoren werden herausgerechnet, alles andere bleibt
function retune(N, id) {
  const old = N.tw, tw = id ? ruleValues(id) : valuesOf(N.pick);
  if (old.aspd || tw.aspd) { const area = (tw.area || 1) / (old.area || 1); N.S = { ...N.S, aspd:N.S.aspd * (tw.aspd || 1) / (old.aspd || 1), dmg:N.S.dmg * (tw.dmg || 1) / (old.dmg || 1), area:N.S.area * area }; N.area *= area; }
  N.tw = tw; N.rule = id; N.twist = valuesOf(id || N.pick) === NONE ? null : id || N.pick; N.bonus = 0; N.clock = null; }

function enter(N, first) {
  const f = N.floor, id = ruleFor(N.choices, f); if (id !== N.rule) { retune(N, id); N.told = false; }
  if (N.rule && !N.told) { N.told = true; N.ev.push({ k:'rule', id:N.rule, x:640, y:200 }); } N.goldT = 2; N.quota = Math.ceil(quotaAt(f) * Math.max(.5, N.soft) * N.tw.quota * (N.S.quota ?? 1)); N.kills = 0; N.open = false; if (N.pet?.state === 'sleep') N.pet.state = 'left'; const carry = N.foes.filter(e => e.treat === 'gold' || e.treat === 'giant'); N.foes = []; N.loot = []; N.lint = []; N.clouds = []; N.pops = []; const env = N.env = N.plan?.world ? envAt(f, N.plan.world) : envAt(f); // Zimmer und Weltregel: d22 wählt selbst, ab 126 die erste der beiden Welten
  N.puddles = puddles(N, env, 640, 580); N.mix = N.plan?.frets.length ? N.plan.frets.map(k => [k, 1]) : mix(f, N.rnd); N.spawnT = 0; N.strongAt = f >= 2 ? 2 + Math.floor(N.rnd() * Math.min(6, N.quota * .5)) : -1; N.spawned = 0;
  N.press = press(f); N.rich = dip(f) ? TAME.dip[3] : 1; N.nerve = Math.min(1.5, .45 + f * .06); N.maxBusy = Math.min(f <= 10 ? 3 : 7, 1 + Math.floor(f / 3)) + Math.round(LATE.busy * N.press); N.maxBusy = Math.min(N.maxBusy, f <= 50 ? TAME.busy : TAME.more); N.cap = N.tw.swarm > 1 ? Math.min(SWARM, capAt(f) * N.tw.swarm) : capAt(f);
  const box = f === BOX.small.floor ? BOX.small : f % 5 === 0 ? BOX.big : null, royal = N.S.royal || 0; // Royal Chests: jede Nacht wieder, härter und reicher
  if (box && (royal || f > N.best && !N.chests.includes(f))) { const hp = Math.round(box.hp * (1 + ROYAL.hp * royal)); N.chest = { x:CHEST.x, y:CHEST.y, hp, max:hp, beads:box.beads + royal, rich:1 + ROYAL.rich * royal, small:box === BOX.small, rest:BOX.rest, on:false, hit:0 }; } else N.chest = null;
  N.special = pickSpecial(f, N.special, !box, N.rnd); N.file = N.special === 'Parade' ? { t:SPECIAL.parade.at, n:0, f:N.rnd() < .5 ? 1 : -1, y:N.rnd.range(ARENA.y0 + 90, ARENA.y1 - 90) } : null;
  if (N.special === 'Quiet Night') N.maxBusy = SPECIAL.quiet.busy;
  N.isles = isles(N, env, 640, 580); N.seats = swingset(env, N); N.gears = gearset(env); N.tock = 1; N.gearT = 0; N.soots = []; N.trails = []; N.twice = null; N.chimes = []; N.fort = N.S.fort ? fortAt(640, 580) : null; N.ride = 0; N.chutes = []; N.whirls = []; N.echoes = []; N.bubbles = []; N.back = null; N.sail = 0; N.tide = N.tideT = 0; N.chalk = []; N.chalkMap = chalkMap(); N.planes = []; N.maps = []; N.motes = []; N.soaked = 0; N.meteorT = N.S.meteor ? METEOR.after : 0;
  const n = N.nod; n.x = n.px = 640; n.y = n.py = 580; n.hatch = 0; n.vx = n.vy = n.kx = n.ky = 0; n.hold = n.charge = n.dash = n.dashT = 0; N.storm = 0;
  n.away = null; n.from = null; N.shots = []; N.wave = null; N.sheep = null; N.twin = null; N.strings = []; N.sheepT = SHEEP.after; for (const b of N.ball ? [N.ball, ...N.balls.slice(1)] : []) { b.x = b.px = n.x; b.y = b.py = n.y; }
  const start = N.debut ? FIRST.start : Math.min(N.cap, Math.round(N.cap * .9 * N.tw.swarm)); for (let i = 0; i < start; i += group(N)) spawnGroup(N, true);
  N.ev.push({ k:'floor', floor:f, first, chest:!!N.chest });
  for (const e of carry) { const x = e.x < 640 ? ARENA.x0 + 140 : ARENA.x1 - 140, y = ARENA.y0 + 90; Object.assign(e, { x, y, px:x, py:y, kx:0, ky:0, born:0, stomp:0, life:e.treat === 'giant' ? TREAT.giant.every : e.life }); N.foes.push(e); } // die Überraschung kommt mit nach unten
  if (N.special === 'Golden Lint') { const e = spawn(N, true); Object.assign(e, { gold:true, rare:false, strong:false, z:1, worth:SPECIAL.gold.loot }); e.hp = e.max = hpAt(f) * tough(f) * INFO[e.k].hp * N.S.thin * GOLD.hp; N.ev.push({ k:'gold', x:e.x, y:e.y - 30, id:e.id }); }
  if (N.special) N.ev.push({ k:'special', name:N.special, x:640, y:200 }); }

export function spawn(N, early) {
  let x, y, g = 0; const R = N.rnd, n = N.nod;
  do { x = R.range(ARENA.x0 + 40, ARENA.x1 - 40); y = R.range(ARENA.y0 + 34, ARENA.y1 - 24); } while (++g < 25 && Math.hypot(x - n.x, (y - n.y) * 1.3) < (early ? 150 : 190));
  const k = choose(N, N.mix), strong = N.spawned++ === N.strongAt || (N.S.big > 0 && R() < BIG.chance * N.S.big / N.tw.swarm);
  const e = add(N, k, x, y, strong); if (N.floor <= PEACE) e.cd = 1e9; // auf den ersten Ebenen greift niemand an
  if (N.tw.huge && !strong && R() < N.tw.huge) { Object.assign(e, { huge:true, strong:true, z:HUGE.z, hp:e.hp * HUGE.hp, max:e.max * HUGE.hp }); N.ev.push({ k:'huge', x, y:y - 40, id:e.id }); return e; }
  if (N.S.rare && !strong && R() < RARE.chance * N.S.rare / N.tw.swarm) { e.rare = true; e.hp = e.max = e.max * RARE.hp; e.rareT = RARE.stay; N.ev.push({ k:'rare', x, y:y - 30, id:e.id }); }
  else if (N.S.gold && !strong && R() < GOLD.chance * N.S.gold / N.tw.swarm) { e.gold = true; e.hp = e.max = e.max * GOLD.hp; N.ev.push({ k:'gold', x, y:y - 30, id:e.id }); }
  return e; }

// Leben je Ebene steht in HP (core/data.js). Ab Welt 2 halten die Frets davon nur einen Teil aus, sonst gibt es zu
// viele Nächte ohne neuen Flicken (gemessen mit test/bot.mjs, Werte in TAME): Welt 2 und 5 (und tiefer) hp, Welt 3
// beginnt bei low und wächst wieder auf voll, Welt 4 braucht nichts. An der zähen Stelle in Welt 5 (dip = von, bis,
// Leben, Beute) halten sie noch weniger aus und lassen mehr fallen.
export const tough = f => f <= TAME.from ? 1 : f <= 50 ? TAME.hp : f <= TAME.ease[1] ? TAME.low + (1 - TAME.low) * Math.max(0, (f - TAME.ease[0]) / (TAME.ease[1] - TAME.ease[0]))
  : f <= TAME.again ? 1 : dip(f) ? TAME.dip[2] : TAME.hp;
const dip = f => f >= TAME.dip[0] && f <= TAME.dip[1];

export function add(N, k, x, y, strong = false) {
  const R = N.rnd, I = INFO[k], hp = hpAt(N.floor) * tough(N.floor) * I.hp * N.tw.hp * N.hard.hp * N.S.thin * (N.floor > N.best - N.best % 5 ? N.soft : 1) * (strong ? 5 : 1);
  const e = { id:N.ids++, soak:0, strokes:0, sopped:0, hide:0, hideCd:2, map:0, mapCd:1, chalkT:0, flip:0, k, x, y, px:x, py:y, vx:0, vy:0, ax:0, ay:0, f:R() < .5 ? -1 : 1, st:'walk', c:0, turn:0, cd:R.range(.8, 3) * (1 - LATE.soon * N.press), stun:0, p:R() * 6, hp, max:hp, hit:0, kx:0, ky:0, born:0, strong, huge:false, z:(strong ? 1.4 : 1) * N.tw.size, sleep:0, ballT:0, mark:false, par:false, slow:0, knot:0, knotT:0, shared:-1, tangle:false, drowsy:0, skid:0, cork:0, glue:0, glueT:0, air:0, sx:x, sy:y, jx:x, jy:y, boom:0, bounces:0, rare:false, rareT:0, guard:false, pack:0, dodge:0, faceT:0, curve:0, leap:0, lintT:0, bounced:false, tx:1, ty:0, fly:0, dead:false, seen:0,
    gold:false, worth:0, inside:false, flyDmg:0, flown:null, treat:'', pot:0, life:0, stomp:0,
    heap:0, heapCd:0, crowd:0, seeds:5, regrow:0, hx:x, hy:y, hold:0, mate:null, holdCd:0, puff:0, hops:0, hop:0, hopT:0, hopDmg:0, bub:false,
    hush:0, haste:0, spin:0, whirr:0, gearCd:0, sootCd:0, ring:0, ringCd:2 + N.ids * .7 % 3, tick:0, jump:false, flit:0, fvx:0, fvy:0, trailCd:0, float:0, nap:false, aim:false, blink:0, gear:null, boost:1, long:1, doomed:false };
  if (N.tw.silent && !strong) { e.nap = true; e.sleep = e.stun = NAP.time; } // Silent Night // alle Felder von Anfang an: ein Bauplan für jeden Fret, das rechnet viel schneller
  N.foes.push(e); N.ev.push({ k:'spawn', x, y, strong }); return e; }

// Bunched Up: statt einzeln kommt gleich ein ganzes Knäuel an dieselbe Stelle
const group = N => N.special === 'Huddle' ? SPECIAL.huddle.size : N.S.bunch ? 2 + N.S.bunch : 1;
export function spawnGroup(N, early) { // One Huge Fret: ein Riese kommt allein
  const lead = spawn(N, early), R = N.rnd;
  for (let i = 1; i < (lead.huge ? 1 : group(N)); i++) { const e = add(N, lead.k, Math.max(ARENA.x0, Math.min(ARENA.x1, lead.x + R.range(-42, 42))), Math.max(ARENA.y0, Math.min(ARENA.y1, lead.y + R.range(-30, 30)))); e.pack = lead.id; e.cd = lead.cd + R.range(0, 1.5) + (N.special === 'Huddle' ? SPECIAL.huddle.calm : 0); }
  return lead; }

// Treffer auf Nod kostet Schlaf
function hitNod(N, e) {
  const n = N.nod; if (n.inv > 0 || n.safe > 0 || N.phase !== 'play') return;
  if (shield(N)) return;
  if (N.odd.duck) for (const o of N.foes) { const dx = o.x - n.x, dy = o.y - n.y, q = Math.hypot(dx, dy) || 1; o.kx += dx / q * 520; o.ky += dy / q * 360; } // Squeaky Duck
  N.calm = 0; const loss = 1.5 * N.hard.cost * (1 - N.S.safe); N.left = Math.max(0, N.left - loss); n.inv = 1.1; n.hurt = 1; const d = Math.hypot(n.x - e.x, n.y - e.y) || 1; n.kx = (n.x - e.x) / d * 330; n.ky = (n.y - e.y) / d * 240; N.combo = 0;
  e.blink = 1; N.ev.push({ k:'ouch', x:n.x, y:n.y - 60, loss, id:e.id, kind:e.k, from:{ x:e.x, y:e.y } });
  if (N.bonus > 0) { N.left = Math.max(0, N.left - N.bonus); N.bonus = 0; N.ev.push({ k:'bonus', on:false, hit:true }); } }

// Nod laufen lassen
function move(N, I, dt) {
  const n = N.nod;
  n.inv = Math.max(0, n.inv - dt); n.hurt = Math.max(0, n.hurt - dt * 2.5);
  const v = 235 * N.S.move * (n.sw < .2 ? .72 : 1) * (n.hold > WINDUP.hold ? WINDUP.slow : 1) * (!n.dashT && snagged(N) ? LINT.slow : 1) * (!n.dashT && mired(N, n.x, n.y) ? PUDDLE.slow : 1) * (fogged(N) ? CLOUD.slow : 1) * (!n.dashT && wet(N, n.x, n.y) ? TIDE.slow : 1) * (onChalk(N, n.x, n.y) ? CHALK.fast : 1) * (N.soaked > 0 ? .6 : 1) * (N.ride > 0 ? SWINGS.fast : 1) * (N.trails.length && lit(N) ? TRAIL.fast : 1) * speed(N);
  const grip = N.tw.lowgrav ? 5 : 13; n.vx += (I.x * v - n.vx) * grip * dt; n.vy += (I.y * v * .86 - n.vy) * grip * dt; // Low Gravity: Nod gleitet
  const free = Math.hypot(I.ax || 0, I.ay || 0) > .2; // eigene Zielrichtung (Maus, zweiter Daumen), sonst Laufrichtung
  if (free || Math.hypot(I.x, I.y) > .2) aim(n, Math.atan2((free ? I.ay : I.y) * CONE.flat, free ? I.ax : I.x), dt);
  if (!n.dashT) { n.x += (n.vx + n.kx) * dt; n.y += (n.vy + n.ky) * dt; }
  n.kx *= .86; n.ky *= .86;
  dash(N, I, dt);
  sailing(N, dt);
  if (N.tw.bounce) rebound(N);
  n.x = Math.max(ARENA.x0, Math.min(ARENA.x1, n.x)); n.y = Math.max(ARENA.y0, Math.min(ARENA.y1, n.y));
  if (n.sw > .22 && Math.abs(n.ux) > .25 && !n.dashT) n.f = Math.sign(n.ux); }
// Zielrichtung dreht zügig mit, aber nicht sprunghaft
export const TURN = 16;
function aim(n, to, dt) { const at = Math.atan2(n.uy, n.ux); let d = to - at; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const a = at + Math.max(-TURN * dt, Math.min(TURN * dt, d)); n.ux = Math.cos(a); n.uy = Math.sin(a); }

// Nod prallt im Rutschen und beim Zurückgestoßenwerden vom Rand ab
function rebound(N) {
  const n = N.nod; let hit = false;
  if (n.x < ARENA.x0 || n.x > ARENA.x1) { const out = n.x < ARENA.x0 ? -1 : 1; if (n.dashT && n.ddx * out > 0) { n.ddx = -n.ddx; hit = true; } if (n.kx * out > 40) { n.kx = -n.kx; hit = true; } }
  if (n.y > ARENA.y1 || n.y < ARENA.y0) { const out = n.y < ARENA.y0 ? -1 : 1; if (n.dashT && n.ddy * out > 0) { n.ddy = -n.ddy; hit = true; } if (n.ky * out > 40) { n.ky = -n.ky; hit = true; } }
  if (hit) N.ev.push({ k:'boing', x:n.x, y:n.y - 20 }); }

// Der Kegel füllt sich und schlägt, sobald er voll ist, ob etwas darin steht oder nicht: Man stellt sich passend hin
function autoSwing(N) {
  const n = N.nod; if (!n.done || n.cd > SWING.hit || N.phase !== 'play' || n.hold > WINDUP.hold || n.away) return; // ohne Kissen kein Schlag
  n.sw = 0; n.done = false; n.cd = SWING.hit; if (N.S.twin) n.hand ^= 1; N.ev.push({ k:'swing', x:n.x, y:n.y, f:n.f, hand:n.hand });
  if (N.S.tap && ++N.swings % (6 - N.S.tap) === 0) n.again = true; } // Double Tap: jeder 5./4./3. Schlag

export function step(N, I) {
  const dt = DT, n = N.nod; n.px = n.x; n.py = n.y; for (const e of N.foes) { e.px = e.x; e.py = e.y; } for (const l of N.loot) { l.px = l.x; l.py = l.y; }
  // Tastendrücke merken, damit keiner im Trefferhalt verloren geht
  if (I.dash) { N.want.dash = .15; N.stop = 0; }
  if (I.throw) { N.want.toss = .15; N.stop = 0; }
  if (n.charge >= 1 && !I.charge) N.stop = 0; // Loslassen wirkt sofort
  // Trefferhalt: Gegner und Beute stehen kurz, Nod bleibt steuerbar
  if (N.stop > 0) { N.stop -= dt; if (N.phase === 'play') move(N, I, dt); return; }
  N.t += dt; N.pt += dt; N.bank = Math.min(STOP.bank, N.bank + STOP.refill * dt);
  if (N.phase === 'over') return;
  if (N.phase === 'down') { n.x += (HOLE.x - n.x) * 9 * dt; n.y += (HOLE.y + 6 - n.y) * 9 * dt; collect(N, dt, true); if (N.pt > .75) { N.floor++; N.left = Math.min(Math.max(N.left, M.maxNight), N.left + 2 + N.S.ftime); N.total = Math.max(N.total, N.left); N.phase = 'in'; N.pt = 0; enter(N, false); } return; }
  if (N.phase === 'in') { if (N.pt > .45) { N.phase = 'play'; N.pt = 0; } }
  n.sw += dt; n.cd -= dt;
  move(N, I, dt);
  if (N.gears.length && N.phase === 'play') turn(N, dt);
  windup(N, I, dt);
  toss(N, I, dt);
  autoSwing(N);
  if (!n.done && n.sw >= SWING.hit) { n.done = true; n.cd = n.per = period(N); strike(N); if (n.again) { n.again = false; n.done = false; n.sw = .05; N.ev.push({ k:'double', x:n.x, y:n.y - 30 }, { k:'swing', x:n.x, y:n.y, f:n.f, double:true }); } }
  if (N.comboT > 0 && (N.comboT -= dt) <= 0) N.combo = 0;
  shots(N, dt); clap(N, dt); reline(N);
  if (N.S.choir && N.phase === 'play' && (N.choirT += dt) >= CHOIR.every) { N.choirT -= CHOIR.every; N.ev.push({ k:'choir', x:n.x, y:n.y - 70 }); }
  if (N.phase === 'play') { tide(N, dt); meteor(N, dt); motes(N, dt); }
  if (N.phase === 'play') { sway(N, dt); chutes(N, dt, hitNod); hold(N, dt); if (N.phase === 'over') return; }
  fade(N, dt); planes(N, dt); drift(N, dt); if (N.soaked > 0) N.soaked -= dt; if (N.heat > 0) N.heat *= Math.exp(-dt / 4);
  foes(N, dt); aimed(N); lint(N, dt); weather(N, dt); pops(N, dt); echoes(N, dt); whirls(N, dt); backswing(N, dt); bubbles(N, dt); later(N, dt);
  if (N.chest?.call) { N.chest.call = false; for (const e of N.foes) e.guard = true; for (let i = 0; i < ROYAL.guards + ROYAL.more * N.S.royal; i++) spawn(N).guard = true; N.ev.push({ k:'guard', x:N.chest.x, y:N.chest.y }); }
  if (N.phase === 'over') return; // beim Aufschrecken aus dem Snooze endet alles sofort
  const boxed = !!N.chest?.on; // Truhenzeit: kein Nachschub
  if (N.phase === 'play' && !boxed) { const g = group(N); N.spawnT += dt * M.spawn * (N.debut && N.floor === 1 ? FIRST.refill : 1) * N.S.spawn * BUNCH.spawn ** (N.S.bunch || 0) * crowd(N.floor) * (N.S.crowd ? 1 + Math.min(1, N.heat / 30) : 1) * N.tw.swarm * N.hard.spawn; while (N.spawnT >= g) { N.spawnT -= g; if (own(N) < most(N)) spawnGroup(N); } if (own(N) < FIRST.never) N.spawnT += dt * 2; } // nie leer
  if (N.phase === 'play') { rain(N, dt); treats(N, dt, add); cradle(N, dt); }
  if (N.phase === 'play') { sheep(N, dt); if (!boxed) parade(N, add); if (!boxed) column(N, add, dt); mark(N, dt); tangle(N, dt); }
  if (N.tw.alarm) alarmClock(N, dt);
  if (N.tw.golden && N.phase === 'play') gilding(N, dt);
  roll(N, dt); moods(N, dt); strings(N, dt); marbles(N, dt);
  if (N.chest) N.chest.hit = Math.max(0, N.chest.hit - dt * 6);
  collect(N, dt, false);
  // Auf der offenen Luke stehen bleiben, dann geht es hinunter
  n.hatch = N.phase === 'play' && N.open && Math.hypot(n.x - HOLE.x, (n.y - HOLE.y) * CONE.flat) < HOLE.r ? n.hatch + dt : 0;
  if (n.hatch >= HOLE.stand) { n.hatch = 0; N.phase = 'down'; N.pt = 0; n.hold = n.charge = n.dash = n.dashT = 0; if (N.floor > N.best) N.best = N.floor; N.ev.push({ k:'down', floor:N.floor }); return; }
  if (N.phase === 'play') { const resting = boxed && (N.chest?.rest ?? 0) > 0; if (resting) N.chest.rest -= dt; else if (N.frozen > 0) N.frozen -= dt; else if (!N.debut || N.killsAll > 0) N.left = Math.max(0, N.left - dt); if (N.left <= 0) timeUp(N); } }
// Der Wecker klingelt: Die Nacht ist vorbei, ohne Nachschlag
function timeUp(N) { const n = N.nod; N.left = N.pt = 0; N.clock = null; n.hold = n.charge = n.dash = n.dashT = n.vx = n.vy = n.kx = n.ky = n.hurt = 0; n.away = null; n.sw = 9; n.done = true; N.stop = 0; N.phase = 'over'; N.ev.push({ k:'alarm' }); }

// Wer beim nächsten Schlag getroffen würde, bekommt einen weißen Rand
function aimed(N) { const k = cone(N); for (const e of N.foes) e.aim = !e.dead && inCone(k, e.x, e.y, CONE.body * e.z); }

export const SWARM = 70; // Grenze bei Tiny Frets, damit es flüssig bleibt
// Double Alarm: einmal je Nacht steht zur Halbzeit ein Wecker im Zimmer, wer ihn trifft, bekommt die Zugabe
function alarmClock(N, dt) {
  if (N.phase !== 'play') return;
  if (N.bonus > 0 && (N.bonus -= dt) <= 0) { N.bonus = 0; N.ev.push({ k:'bonus', on:false }); }
  if (N.alarmed || N.left > N.total / 2) return;
  N.alarmed = true; let x, y, i = 0; do { x = N.rnd.range(ARENA.x0 + 80, ARENA.x1 - 80); y = N.rnd.range(ARENA.y0 + 60, ARENA.y1 - 40); } while (++i < 20 && Math.hypot(x - N.nod.x, y - N.nod.y) < 220);
  N.clock = { x, y, bonus:BONUS.secs }; N.ev.push({ k:'clock', x, y }); }

// Die allererste Nacht: wenige Frets, gemächlicher Nachschub, die Uhr wartet auf den ersten Erfolg
export const TAME = { from:25, busy:3, more:4, hp:.55, low:.47, ease:[55, 75], again:100, dip:[111, 120, .38, 1.6] }; // höchstens so viele holen zugleich aus (bis Ebene 50, danach mehr), der Rest wartet
export const FIRST = { start:13, cap:15, refill:.8, never:8 }, PEACE = 2;
export const CROWD = 60; // n12 Overcrowded: kein Nachschub-Limit mehr, mindestens so viele, und immer mehr als ohne
export const MOST = 240;  // mehr sind nie im Zimmer, damit es flüssig bleibt
// Höchstzahl im Zimmer. Eine Regel, die Gewimmel verspricht, bringt nie weniger als ohne sie
export function most(N) {
  const more = Math.min(2, N.S.spawn), plain = N.debut && N.floor === 1 ? FIRST.cap : capAt(N.floor) * more;
  const m = N.S.crowd ? Math.max(CROWD, plain * 1.08) : N.tw.swarm > 1 ? Math.max(plain, Math.min(SWARM, N.cap * more)) : plain;
  return Math.min(MOST, m * N.hard.crowd); } // Pact Full House
const own = N => N.foes.reduce((s, e) => s + !e.par, 0); // Frets im Zug zählen nicht zum Nachschub
// Loose Threads: immer ein Fret trägt den losen Faden
function mark(N, dt) {
  if (!N.S.rip || N.foes.some(e => e.mark) || (N.markT -= dt) > 0) return;
  const free = N.foes.filter(e => e.born >= 1 && !e.strong && !e.par); if (!free.length) return;
  const e = free[free.length * N.rnd() | 0]; e.mark = true; N.ev.push({ k:'mark', x:e.x, y:e.y - 30, id:e.id }); }

function foes(N, dt) {
  const n = N.nod, wild = N.hard.speed, nerve = N.nerve, busy = N.maxBusy;
  N.nerve = nerve * wild;
  N.busy = 0; for (const e of N.foes) if (e.st === 'tell' || e.st === 'rush') N.busy++;
  N.maps.length = 0; for (const e of N.foes) if (e.k === 'atlas' && e.map > 0) N.maps.push(e);
  for (const e of N.foes) {
    e.born = Math.min(1, e.born + dt * 3.2); e.hit = Math.max(0, e.hit - dt * 7.5); if (e.blink > 0) e.blink -= dt; e.p += dt; if (e.born < 1 || e.dead) continue;
    if (e.sleep > 0) e.sleep -= dt; if (e.ballT > 0) e.ballT -= dt;
    if (e.hopT > 0) hopping(N, e, dt); if (e.float > 0) { e.float -= dt; e.hop = e.float > 0 ? Math.sin((1 - e.float / FLOAT.time) * Math.PI) * FLOAT.high : 0; }
    if (e.skid > 0 && (N.t * 60 + e.id | 0) % 6 === 0 && N.wears.includes('Linen')) brush(N, e.x, e.y, 50);
    if (e.sopped > 0) e.sopped -= dt; if (e.flip > 0) e.flip -= dt;
    if (e.par) { if (!march(e, dt)) e.dead = true; continue; } // marschiert nur durch, greift nie an
    if (e.rare && (e.rareT -= dt) <= 0) { e.dead = true; N.ev.push({ k:'gone', x:e.x, y:e.y - 20 }); continue; }
    const s = (e.slow > 0 ? PILLOW.Sock.factor : 1) * (e.drowsy > 0 ? PILLOW.Lavender.factor : 1) * (e.hush > 0 ? PILLOW.Velvet.factor : 1); if (e.hush > 0) e.hush -= dt; if (e.haste > 0) e.haste -= dt; if (e.slow > 0) e.slow -= dt; if (e.drowsy > 0) e.drowsy -= dt; if (e.knotT > 0) e.knotT -= dt; if (e.skid > 0) e.skid -= dt; if (e.cork > 0) e.cork -= dt; if (e.glueT > 0 && (e.glueT -= dt) <= 0) e.glue = 0;
    if (e.doomed && e.st !== 'tell' && e.st !== 'rush') { hurt(N, e, e.hp * 1e3, { push:0, src:'last' }); continue; } // der letzte Anlauf ist vorbei
    const hot = e.treat === 'giant' ? giant(N, e, dt) : act(N, e, dt * s), m = s * N.hard.speed * (e.haste > 0 ? BELL.fast : 1) * (mired(N, e.x, e.y) ? PUDDLE.slow : 1) * (wet(N, e.x, e.y) ? TIDE.slow : 1) * (onChalk(N, e.x, e.y) ? CHALK.fast : 1), fade = e.float > 0 ? FLOAT.fade : e.skid > 0 ? .975 : .86; e.x += (e.vx * m + e.kx) * dt; e.y += (e.vy * m + e.ky) * dt; e.kx *= fade; e.ky *= fade;
    if (N.tw.magnet && e.st === 'walk' && !(e.stun > 0)) { const dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy); if (d > FLING.near) { e.x += dx / d * FLING.pull * dt; e.y += dy / d * FLING.pull * dt; } }
    const boing = e.cork > 0 ? .95 : .6, wall = e.x < ARENA.x0 || e.x > ARENA.x1 || e.y < ARENA.y0 || e.y > ARENA.y1; // Cork: am Rand abprallen und weiter rammen
    if (e.x < ARENA.x0) { e.x = ARENA.x0; e.ax = Math.abs(e.ax); e.kx = Math.abs(e.kx) * boing; } if (e.x > ARENA.x1) { e.x = ARENA.x1; e.ax = -Math.abs(e.ax); e.kx = -Math.abs(e.kx) * boing; } if (e.y < ARENA.y0) { e.y = ARENA.y0; e.ay = Math.abs(e.ay); if (e.cork > 0) e.ky = Math.abs(e.ky) * boing; } if (e.y > ARENA.y1) { e.y = ARENA.y1; e.ay = -Math.abs(e.ay); if (e.cork > 0) e.ky = -Math.abs(e.ky) * boing; }
    if (wall && e.cork > 0 && e.flown) { e.fly = Math.max(e.fly, .3); e.flown = new Set([e.id]); N.ev.push({ k:'boing', x:e.x, y:e.y - 20 }); }
    if (e.boom) { if (Math.hypot(e.x - n.x, (e.y - n.y) * 1.3) < e.boom + 13) hitNod(N, e); e.boom = 0; if (N.phase === 'over') break; }
    if (hot && Math.hypot(e.x - n.x, (e.y - n.y) * 1.3) < INFO[e.k].r * e.z + 13) { hitNod(N, e); if (N.phase === 'over') break; }
    if (e.fly > 0) { e.fly -= dt; for (const o of N.foes) if (o.x - e.x < 46 && e.x - o.x < 46 && !o.dead && !e.flown.has(o.id) && Math.hypot(o.x - e.x, (o.y - e.y) * 1.3) < 46) { e.flown.add(o.id); hurt(N, o, e.flyDmg, { dx:Math.sign(e.kx), dy:(o.y - e.y) / 46 * .5, push:330, src:'fly' }); } } }
  N.nerve = nerve; N.maxBusy = busy;
  separate(N.foes); // Abstand halten, damit niemand übereinander steht
  if (N.foes.some(e => e.dead)) N.foes = N.foes.filter(e => !e.dead); }

// Beute fliegt kurz aus und schießt dann zu Nod. Was zugleich losfliegt, kommt nacheinander an: so klingt jedes Stück für sich.
export const SUCK = { time:.3, gap:.035, most:6 };
const LAID = Math.sin(3.1416) * 42; // Höhe eines gelandeten Stücks (fast null, einmal ausgerechnet)
function collect(N, dt, all) {
  const n = N.nod, R = 78 * N.S.pick; let went = 0;
  for (const l of N.loot) {
    l.a += dt;
    if (!l.fly) { const q = Math.min(1, l.a / (l.dur || .36)); l.x = l.sx + (l.gx - l.sx) * q; l.y = l.sy + (l.gy - l.sy) * q - (q < 1 ? Math.sin(q * 3.1416) * 42 : LAID); if (l.a > (l.dur || .36) + .06 && (all || l.pull || l.gx - n.x < R && n.x - l.gx < R && Math.hypot(l.gx - n.x, (l.gy - n.y) * 1.2) < R)) l.fly = 1e-6 - Math.min(SUCK.most, went++) * SUCK.gap / SUCK.time; }
    else { l.fly = Math.min(1, l.fly + dt / SUCK.time); if (!l.fly) l.fly = 1e-9; const q = Math.max(0, l.fly), u = q * q * (2.2 * q - 1.2); l.x = l.gx + (n.x - l.gx) * u; l.y = l.gy + (n.y - 34 - l.gy) * u - Math.sin(q * q * 3.1416) * 30; if (l.fly >= 1) take(N, l); } }
  if (N.loot.some(l => l.end)) N.loot = N.loot.filter(l => !l.end); }

function take(N, l) {
  l.end = true; if (l.m === 'bead') N.beads += l.n; else N.bag[l.m] = (N.bag[l.m] || 0) + l.n;
  feedBall(N);
  N.ev.push({ k:'pick', m:l.m, n:l.n, x:N.nod.x, y:N.nod.y - 40 }); }
