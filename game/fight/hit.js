// Treffen, Platzen, Beute. Alles, was Schaden macht, läuft durch hurt().
import { M, QUILT } from '../core/data.js'; import { INFO, choose, ARMOR, SATCHEL, ATLAS, DUCK } from './frets.js'; import { splash } from './world3.js'; import { mote } from './extras.js'; import { share, burstAt, PILLOW, level, hushRing } from './pillow.js'; import { soot, sooted, ding, SOOT, UNRAVEL, top } from './world5.js'; import { rouse, BACK, NAP, FLOAT } from './rules.js'; import { set } from './late.js'; import { roll } from './keepsakes.js'; import { SPECIAL } from './special.js'; import { HUGE, FLING, BONUS } from './twists.js'; import { scatter, HEAP } from './world4.js';
import { spill, moonlit, TREAT } from './treats.js'; import { lull } from './adopt.js';
// Der ganze Raum passt ins Bild, quer in knapp 4 s. Die Luke liegt in der Mitte, die Truhe daneben
export const ARENA = { x0:176, x1:1104, y0:262, y1:686 }, HOLE = { x:640, y:455, r:44, stand:.45 }, CHEST = { x:772, y:392 };
export const LUCKY_MORE = .25;                          // f11: Knöpfe fallen je Stufe 25 % öfter
export const NOSE = .25;                                // f7: das gewählte Material je Stufe 25 % öfter
export const RIP = { radius:130, dmg:1.2, again:2.5 };  // n7: Loose Threads
export const LUCKY = { chance:.01, times:10 };          // f3, je Stufe 1 %
export const STORM = { every:40, time:3, pieces:6, more:3, fall:.6 }; // f5: Stücke = 6 + 3 je Stufe
export const BIG = { chance:.01, bead:1.2 };            // n2, je Stufe
// Zufällig runden: 2,4 ist meist 2 und manchmal 3, im Mittel genau 2,4
export const chance = (N, x) => Math.floor(x) + (N.rnd() < x % 1 ? 1 : 0);
// f11 ist in den Daten ein Zahl-Flicken (+8 % Beute), laut Karte fallen aber nur Knöpfe öfter: die Zahl wird hier wieder herausgerechnet
const F11 = QUILT.find(p => p.id === 'f11'), F11_EXTRA = F11.mark === 'Z' ? 1 + F11.sim[0].v : 1;
const fluff = S => S.fluff / F11_EXTRA ** S.buttons;
// Beutemenge eines Frets mit n Teilen auf der jetzigen Ebene
export const MARBLE = { speed:300, drag:2.2, stop:40, r:22, dmg:.6, max:8 }; // Marble of Marbles
export const STRING = 3;                                      // f12: so viele Starke je Nacht
export const GOLD = { chance:.005, hp:2, loot:20, pieces:12 };  // f13: 1 von 200 je Stufe
export const worth = (N, n) => n * M.lootG ** (N.floor - 1) * fluff(N.S) * (1 + N.S.over * .015);

// Schaden an einem Fret. dx, dy = Richtung des Rückstoßes (vom Angreifer weg)
export function hurt(N, e, dmg, { dx = 0, dy = 0, push = 260, whump = false, src = 'swing', stun = 0 } = {}) {
  if (e.dead || e.born < .5) return false;
  // Buttonbug: von vorn prallt es ab, von hinten ist er weich. WHUMP und Rundumschlag gehen durch den Panzer.
  if (e.k === 'button' && !whump && dx && src !== 'spin' && src !== 'knot') { const front = dx * e.f < 0; dmg *= front ? ARMOR.front : ARMOR.back; if (front) { N.ev.push({ k:'clank', x:e.x + e.f * 16, y:e.y - 24 * e.z }); push *= .5; } }
  // Satchel Snail: zurückgezogen von vorn geschützt. Atlas Crab: die aufgeklappte Karte schützt die Nachbarn
  if (e.k === 'satchel' && e.hide > 0 && !whump && dx && src !== 'spin' && src !== 'knot' && dx * e.f < 0) { dmg *= SATCHEL.front; N.ev.push({ k:'clank', x:e.x + e.f * 18, y:e.y - 24 * e.z }); push *= .5; }
  if (!whump && e.k !== 'atlas' && N.maps.some(a => !a.dead && Math.hypot(a.x - e.x, (a.y - e.y) * 1.3) < ATLAS.near)) { dmg *= ATLAS.ward; N.ev.push({ k:'ward', x:e.x, y:e.y - 30 * e.z }); }
  if (e.hush > 0) dmg *= 1 + PILLOW.Velvet.dmg + PILLOW.Velvet.more * level(N); // Velvet: gedämpft steckt mehr ein
  if (!whump && N.soots.length && sooted(N, e)) dmg *= SOOT.ward;
  const keen = set(N, e); if (keen) { push = 0; if (dmg >= e.hp * .999) { dmg = e.hp * .999; if (!e.doomed) { e.doomed = true; e.whumped = whump; N.kills++; } N.ev.push({ k:'ward', x:e.x, y:e.y - 30 * e.z }); } }
  const napping = e.nap && e.sleep > 0; if (napping) dmg *= NAP.dmg;
  if (N.tw.backwards && push > 0) { const qx = N.nod.x - e.x, qy = N.nod.y - e.y, q = Math.hypot(qx, qy) || 1; dx = qx / q; dy = qy / q; push *= BACK.pull; } // Backwards Day: jeder Treffer zieht heran
  if (e.treat === 'gold') { dmg = 1; if (e.hp > 1) spill(N, e, N.treat.pot * TREAT.gold.drops); } // immer genau drei Treffer, jeder wirft Beute ab
  e.hp -= dmg; e.hit = 1; const w = push * N.tw.push * INFO[e.k].light / (e.strong ? 2.6 : 1); e.kx += dx * w; e.ky += dy * w;
  // Everything Bounces: wer getroffen wird, fliegt los, prallt ab und rammt andere (Gerammte fliegen nicht weiter, sonst endet das nie)
  if (N.tw.bounce && src !== 'fly' && push > 0) { e.cork = Math.max(e.cork, FLING.cork); e.fly = Math.max(e.fly, FLING.time); e.flyDmg = Math.max(e.flyDmg, dmg * FLING.dmg); e.flown = new Set([e.id]); }
  if (e.st !== 'rush' && !e.strong && !keen) { e.stun = Math.max(e.stun, stun || (whump ? .5 : .16)); if (e.st === 'tell') { e.st = 'walk'; e.c = e.turn = 0; e.cd = .8; } }
  N.ev.push({ k:'hit', x:e.x, y:e.y - 26 * e.z, dmg, whump, id:e.id, kind:e.k, src });
  if (src !== 'knot' && src !== 'last') share(N, e, dmg);
  if (e.gear && e.whirr > 0 && (src === 'swing' || src === 'spin')) top(N, e, dmg, dx, dy);
  if (whump && e.hush > 0) hushRing(N, e, dmg);
  if (napping) rouse(N, e);
  if (N.tw.lowgrav && !e.strong && !(e.float > 0) && e.hp > 0) e.float = FLOAT.time;
  if (e.ring > 0) ding(N, e, true);                  // Bellbug rechtzeitig erwischt
  if (e.k === 'sootpuff' && !whump && src !== 'knot') soot(N, e);
  if (e.heap > HEAP.full) scatter(N, e); // Laubhaufen stiebt auseinander
  if (whump && e.mate) { e.mate = null; e.hold = 0; e.holdCd = 3; N.ev.push({ k:'snap', x:e.x, y:e.y - 20 }); } // Ropeworm: WHUMP reißt das Seil
  if (e.hp <= 0 && !e.dead) kill(N, e, dx, dy, src, whump);
  else if (e.k === 'paperduck' && !e.strong && !keen && !(e.flip > 0)) { e.flip = DUCK.flip; e.stun = Math.max(e.stun, DUCK.flip); e.st = 'walk'; e.c = e.turn = 0; e.cd = Math.max(e.cd, .8); N.ev.push({ k:'flip', x:e.x, y:e.y - 20, id:e.id }); }
  return true; }

export function kill(N, e, dx = 0, dy = 0, src = 'swing', whump = false) {
  if (N.pet && lull(N, e)) { if (!e.doomed) N.kills++; N.killsAll++; return filled(N); } // er zählt als besiegt
  whump ||= !!e.whumped; e.dead = true; const S = N.S, I = INFO[e.k], from = N.loot.length; if (!e.doomed) N.kills++; N.killsAll++; // doomed zählt für die Ebene schon beim entscheidenden Treffer
  if (S.unravel && ++N.unravelN >= UNRAVEL.need - UNRAVEL.less * (S.unravel - 1)) { N.unravelN = 0; N.unravelDue = true; }
  // s6 Overslept: ab dem 3. Snooze tragen Starke mit Glück doppelt
  const lit = moonlit(N, e.x, e.y), n = (lit ? 2 : 1) * chance(N, e.treat ? e.pot : worth(N, I.n) * (e.strong ? 6 : 1) * (e.par ? 2 : 1) * (e.rare ? 8 : 1) * (e.gold ? e.worth || GOLD.loot : 1) * (N.special === 'Quiet Night' ? SPECIAL.quiet.loot : 1) * (e.k === 'sock' ? N.odd.sockLoot : 1) * N.tw.loot * (e.huge ? HUGE.loot / 6 : 1) * N.hard.loot);
  N.ev.push({ k:'pop', x:e.x, y:e.y, kind:e.k, strong:e.strong, z:e.z, dx, dy });
  if (lit) { N.treat.done = true; N.ev.push({ k:'moonpop', x:e.x, y:e.y - 24 }); }
  if (e.treat === 'gold' || e.treat === 'giant' || e.treat === 'parade') { if (e.treat !== 'parade' || !N.treat.done) N.ev.push({ k:'treatDone', kind:e.treat, x:e.x, y:e.y - 30 }); N.treat.done = true; }
  if (e.treat === 'giant') { N.split = e; N.luck = 1 + TREAT.giant.luck; } // zerfällt gleich (treats), danach bringt alles mehr
  if (S.lucky && N.rnd() < LUCKY.chance * S.lucky * (1 + LUCKY_MORE * S.buttons)) { const l = drop(N, e.x, e.y, I.mat, n * LUCKY.times, dx, { lucky:true }); N.ev.push({ k:'lucky', x:e.x, y:e.y - 20, m:I.mat, n:l.n }); }
  else { const pieces = Math.min(n, e.gold ? GOLD.pieces : e.strong ? 9 : 4); for (let i = 0; i < pieces; i++) drop(N, e.x, e.y, I.mat, Math.floor(n / pieces) + (i < n % pieces ? 1 : 0), dx); }
  if (e.strong && N.rnd() < Math.min(1, M.strong * S.bead * BIG.bead ** S.big * N.odd.bead)) drop(N, e.x, e.y, 'bead', 1, dx);
  if (e.rare && N.rnd() < .25 * N.odd.bead) drop(N, e.x, e.y, 'bead', 1, dx);
  if (src === 'mirror') for (let i = from; i < N.loot.length; i++) N.loot[i].pull = true; // Mirror Nod: Beute von drüben kommt angeflogen
  if (e.gold) N.ev.push({ k:'goldpop', x:e.x, y:e.y - 20 });
  if (e.huge) { if (N.rnd() < HUGE.bead * N.odd.bead) drop(N, e.x, e.y, 'bead', 1, dx); N.pops.push({ x:e.x, y:e.y, t:.1, r:HUGE.r, dmg:e.max * HUGE.dmg, src:'after' }); } // One Huge Fret: platzt mit Wucht
  // f12 Bead String: beim dritten Starken der Nacht sind so viele Perlen sicher wie die Stufe
  if (e.strong && ++N.strongs === STRING && S.string) { for (let i = 0; i < S.string; i++) drop(N, e.x, e.y, 'bead', 1, (i - (S.string - 1) / 2) * 1.5); N.ev.push({ k:'string', x:e.x, y:e.y - 30, n:S.string }); }
  // f14 Lost & Found: Starke verlieren ab und zu ein Fundstück
  if (e.strong && !e.huge && S.has.f14) { const k = roll(N.keep.concat(N.found), N.dry, N.rnd, S.keep * 1.05 ** (S.has.f16 || 0)); if (k) { N.found.push(k.name); N.ev.push({ k:'keepsake', name:k.name, rarity:k.rarity, x:e.x, y:e.y - 30 }); } }
  burstAt(N, e, src, whump);
  if (e.k === 'spongle' && e.soak > .2) splash(N, e);
  if (e.gold && S.mote) mote(N, e.x, e.y);
  if (S.crowd) N.heat++;
  if (S.storm && ++N.stormK >= STORM.every) { N.stormK = 0; N.storm = STORM.time * (N.odd.umbrella ? 2 : 1); N.ev.push({ k:'storm', x:640, y:360, secs:N.storm }); }
  if (e.mark) rip(N, e);
  filled(N); }

// Genug für diese Ebene: die Truhe wacht auf oder die Falltür geht auf
function filled(N) { if (!N.open && N.kills >= N.quota) { if (N.chest) { if (!N.chest.on) { N.chest.on = true; N.chest.call = !!N.S.royal; N.ev.push({ k:'chestOn', x:N.chest.x, y:N.chest.y }); } } else openHole(N); } }

// Loose Threads: der markierte Fret reißt beim Platzen seine Nachbarn mit auf
function rip(N, e) {
  e.mark = false; N.markT = RIP.again; const pts = [];
  for (const o of N.foes) { if (o === e || o.dead || Math.hypot(o.x - e.x, (o.y - e.y) * 1.3) > RIP.radius) continue; const d = Math.hypot(o.x - e.x, o.y - e.y) || 1; pts.push([o.x, o.y - 20]); hurt(N, o, e.max * RIP.dmg, { dx:(o.x - e.x) / d, dy:(o.y - e.y) / d * .6, push:300, src:'rip' }); }
  N.ev.push({ k:'rip', x:e.x, y:e.y - 20, pts }); }

// Fluff Storm: Beute regnet rings um Nod herunter
export function rain(N, dt) {
  if (N.storm <= 0) return;
  N.storm -= dt; N.rainT += dt * (STORM.pieces + STORM.more * N.S.storm) / STORM.time;
  while (N.rainT >= 1) {
    N.rainT--; const R = N.rnd, x = Math.max(ARENA.x0 + 20, Math.min(ARENA.x1 - 20, N.nod.x + R.range(-300, 300))), y = Math.max(ARENA.y0 + 10, Math.min(ARENA.y1, N.nod.y + R.range(-170, 170)));
    const l = drop(N, x, y, INFO[choose(N, N.mix)].mat, Math.max(1, chance(N, worth(N, 1))), 0, { rain:true, dur:STORM.fall });
    l.gx = l.sx = l.x = l.px = x; l.gy = y; l.sy = l.y = l.py = y - 420; } }

const fold = (v, a, b) => v < a ? Math.min(b, 2 * a - v) : v > b ? Math.max(a, 2 * b - v) : v; // am Rand gespiegelt
export function openHole(N) { N.open = true; N.ev.push({ k:'open', x:HOLE.x, y:HOLE.y }); }

// Ein Beutestück fliegt aus (x, y) heraus und bleibt liegen. In der Snooze-Zeit zählt alles 1,5-fach und wird gemerkt.
export function drop(N, x, y, m, n, dx = 0, extra) {
  const R = N.rnd, a = R() * 6.283, d = R.range(16, 52);
  if (N.bonus > 0 && m !== 'bead') n = chance(N, n * BONUS.loot); // Double Alarm: Zugabe
  if (m === N.nose) n = chance(N, n * (1 + NOSE * N.S.keen)); // Keen Nose
  if (N.luck > 1 && m !== 'bead') n = chance(N, n * N.luck); // Riesenglück
  if (N.rich > 1 && m !== 'bead') n = chance(N, n * N.rich); // zähe Stellen, siehe TAME in night.js
  const l = { m, n, x, y:y - 18, sx:x, sy:y - 18, gx:Math.max(ARENA.x0, Math.min(ARENA.x1, x + Math.cos(a) * d + dx * 26)), gy:Math.max(ARENA.y0, Math.min(ARENA.y1, y + Math.sin(a) * d * .6)), a:0, fly:0, r:R.range(-.5, .5), px:x, py:y - 18,
    lucky:!!extra?.lucky, rain:!!extra?.rain, dur:extra?.dur || 0, pull:false, vx:undefined, vy:undefined, struck:null, end:false }; // alle Felder von Anfang an, das rechnet schneller
  if (N.tw.magnet) l.pull = true;
  if (N.tw.lowgrav && !l.dur) l.dur = .9;
  if (N.tw.bounce) { l.gx = fold(x + Math.cos(a) * d * 2.4 + dx * 60, ARENA.x0, ARENA.x1); l.gy = fold(y + Math.sin(a) * d * 1.5, ARENA.y0, ARENA.y1); } // Beute springt weiter und prallt ab
  // Marble of Marbles: Knöpfe (auch der Glücksknopf) rollen nach der Landung weiter
  if (N.odd.marble && (m === 'Button' || l.lucky) && N.loot.reduce((c, o) => c + (o.vx !== undefined), 0) < MARBLE.max) { const b = R() * 6.283; l.vx = Math.cos(b) * MARBLE.speed; l.vy = Math.sin(b) * MARBLE.speed * .7; l.struck = new Set(); }
  N.loot.push(l); return l; }

// Die große Truhe einstecken lassen. power = Zahl der Schläge auf einmal
export function hitChest(N, power = 1) {
  const b = N.chest; if (!b?.on) return false;
  b.hp -= power; b.hit = 1; N.ev.push({ k:'chestHit', x:b.x, y:b.y - 40, left:Math.max(0, b.hp) / b.max });
  drop(N, b.x, b.y, INFO[N.mix[N.mix.length - 1][0]].mat, Math.max(1, Math.round(M.lootG ** (N.floor - 1) * fluff(N.S) * (b.rich || 1))), N.nod.f);
  if (b.hp <= 0) { N.ev.push({ k:'chestOpen', x:b.x, y:b.y }); for (let i = 0; i < b.beads; i++) drop(N, b.x, b.y, 'bead', 1, (i - (b.beads - 1) / 2) * 1.5); if (!N.chests.includes(N.floor)) N.chests.push(N.floor); N.chest = null; openHole(N); }
  return true; }
