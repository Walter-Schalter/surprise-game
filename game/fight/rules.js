// Traumregeln (ab Ebene 126): je Fünfergruppe wählt man vor der Nacht eine aus drei Vorschlägen. Die sechs Dream Twists
// zählen mit (hier mit mehr Beute), dazu acht eigene. Eine Regel ersetzt den Twist. Wirkung läuft über die Werte in v.
import { rng } from '../core/rng.js'; import { TWISTS, NONE } from './twists.js'; import { deep, groupOf, groupStart } from './deep.js';
import { hurt, ARENA, GOLD } from './hit.js';

// Beute-Faktoren sind mit dem Automaten geeicht (Beute je Minute gegenüber „ohne Regel“, Ziel +20 bis +80 %)
const LOOT = { bounce:1.3, tiny:.95, huge:1.35, magnet:1.4, heavy:1.6, alarm:1.3 };
export const RULES = [
  ...TWISTS.map(t => ({ id:t.id, name:t.name, text:t.text, v:{ ...t.v, loot:LOOT[t.id] } })),
  { id:'mirror', name:'Mirror Nod', text:'Auf der anderen Seite des Zimmers schlägt ein Spiegelbild mit. Stell dich so, dass beide treffen.', v:{ mirror:1, swarm:1.25, quota:1.25, loot:1.15 } },
  { id:'border', name:'Border Patrol', text:'Die Frets marschieren im Kreis am Rand entlang. Stell dich in den Weg.', v:{ border:1, loot:1.4 } },
  { id:'backwards', name:'Backwards Day', text:'Die Frets laufen vor dir weg, und jeder Treffer zieht sie zu dir her.', v:{ backwards:1, loot:1.4 } },
  { id:'copycats', name:'Copycats', text:'Die Frets machen jede deiner Bewegungen nach. Lauf gegen eine Wand und sie stauen sich.', v:{ copycat:1, loot:1.35 } },
  { id:'feathers', name:'Feather Flood', text:'Jeder Schlag schickt drei Federn quer durchs Zimmer. Die Frets sind zäher und zahlreicher.', v:{ feathers:1, hp:1.3, swarm:1.2, quota:1.2, loot:1.22 } },
  { id:'silent', name:'Silent Night', text:'Die Frets schlafen. Ein Treffer im Schlaf zählt doppelt, weckt aber die Nachbarn.', v:{ silent:1, loot:1.4 } },
  { id:'lowgrav', name:'Low Gravity', text:'Alles ist leicht: Getroffene schweben davon, Nod gleitet beim Laufen.', v:{ lowgrav:1, push:.8, loot:1.6 } },
  { id:'golden', name:'Golden Hour', text:'Immer wieder färben sich ein paar Frets golden. Sie fliehen und sind viel wert.', v:{ golden:1, loot:1.3 } }];
export const BACK = { flee:200, pace:.75, pull:.75 };
export const BORDER = { edge:44, lane:20, lanes:4, pace:1.35 };
export const COPY = { still:.12, lean:.22, pace:1.45 };
export const MIRROR = { dmg:.7 };
export const FLOOD = { count:3, spread:.28, dmg:.35 };
export const NAP = { time:1e9, wake:170, dmg:2 };   // sie schlafen, bis ein Treffer sie oder den Nachbarn weckt
export const FLOAT = { time:.9, high:70, fade:.93 };
export const GOLDEN = { every:9, count:4, worth:6 };

export const ruleValues = id => ({ ...NONE, ...RULES.find(r => r.id === id).v });
// Drei Vorschläge für die Gruppe, zu der die Ebene gehört; bis 125 gibt es keine
export function offers(floor) {
  if (!deep(floor)) return [];
  const R = rng(7919 + groupOf(floor) * 31), ids = RULES.map(r => r.id), out = [];
  for (let i = 0; i < 3; i++) out.push(ids.splice(R() * ids.length | 0, 1)[0]);
  return out; }
// createNight({ rule }): eine Kennung (gilt für die Gruppe der Startebene) oder { [erste Ebene der Gruppe]: Kennung }
export const choicesOf = (rule, floor) => typeof rule !== 'string' ? rule || {} : deep(floor) ? { [groupStart(floor)]:rule } : {};
export const ruleFor = (choices, floor) => { if (!deep(floor)) return null; const id = choices[groupStart(floor)]; return offers(floor).includes(id) ? id : null; };

// Lauf-Regeln: Richtung in N.wx, N.wy, Rückgabe = Tempofaktor
export function ruleWalk(N, e, ax, ay, pace, dx, dy, d) {
  N.wx = ax; N.wy = ay;
  if (N.tw.backwards) { if (d < BACK.flee) { const side = e.id % 2 ? .55 : -.55; N.wx = -dx / d - dy / d * side; N.wy = -dy / d + dx / d * side; return BACK.pace; } return pace; }
  if (N.tw.copycat) { const n = N.nod, vx = n.vx / 235, vy = n.vy / 200; if (Math.abs(vx) + Math.abs(vy) < COPY.still) { N.wx = ax * .12; N.wy = ay * .12; return 1; }
    N.wx = vx + dx / d * COPY.lean; N.wy = vy + dy / d * COPY.lean; return COPY.pace; }
  // Border Patrol: auf der nächsten Seite eines Rechtecks im Uhrzeigersinn
  const m = BORDER.edge + e.id % BORDER.lanes * BORDER.lane, x0 = ARENA.x0 + m, x1 = ARENA.x1 - m, y0 = ARENA.y0 + m * .7, y1 = ARENA.y1 - m * .7;
  const top = Math.abs(e.y - y0), right = Math.abs(x1 - e.x), bottom = Math.abs(y1 - e.y), left = Math.abs(e.x - x0), best = Math.min(top, right, bottom, left), pull = v => Math.max(-1.2, Math.min(1.2, v / 40));
  if (best === top) { N.wx = e.x < x1 ? 1 : 0; N.wy = pull(y0 - e.y) + (e.x < x1 ? 0 : 1); }
  else if (best === right) { N.wx = pull(x1 - e.x) - (e.y < y1 ? 0 : 1); N.wy = e.y < y1 ? .8 : 0; }
  else if (best === bottom) { N.wx = e.x > x0 ? -1 : 0; N.wy = pull(y1 - e.y) - (e.x > x0 ? 0 : 1); }
  else { N.wx = pull(x0 - e.x) + (e.y > y0 ? 0 : 1); N.wy = e.y > y0 ? -.8 : 0; }
  return BORDER.pace; }

// Mirror Nod: derselbe Schlag, gespiegelt an der Bildmitte
export function mirror(N, reach, wide, dmg) {
  const n = N.nod, x = 1280 - n.x, f = -n.f; N.ev.push({ k:'echo', x, y:n.y - 30, f });
  for (const e of N.foes) { const dx = (e.x - x) * f, dy = e.y - n.y; if (e.dead || dx < -30 || dx > reach + e.z * 16 || Math.abs(dy) > wide + e.z * 8) continue; hurt(N, e, dmg * MIRROR.dmg, { dx:f * .9, dy:0, push:260, src:'mirror' }); } }

// Feather Flood: ein Fächer Federn nach vorn
export function flood(N, speed, life, max) {
  const n = N.nod, a0 = n.f > 0 ? 0 : Math.PI;
  for (let i = 0; i < FLOOD.count && N.shots.length < max; i++) { const a = a0 + (i - 1) * FLOOD.spread, x = n.x, y = n.y - 8; N.shots.push({ x, y, px:x, py:y, vx:Math.cos(a) * speed, vy:Math.sin(a) * speed * .8, a, t:life, seen:new Set(), k:FLOOD.dmg / .7 }); }
  N.ev.push({ k:'feathers', x:n.x, y:n.y - 30, n:FLOOD.count }); }

// Silent Night: wer schläft und getroffen wird, wacht auf und weckt die Schläfer daneben (ohne Kette)
export function rouse(N, from) {
  const up = e => { e.nap = false; e.sleep = 0; e.stun = Math.min(e.stun, .16); };
  up(from); for (const e of N.foes) if (e.nap && !e.dead && Math.hypot(e.x - from.x, (e.y - from.y) * 1.3) < NAP.wake) up(e); }

// Golden Hour
export function gilding(N, dt) {
  if ((N.goldT -= dt) > 0) return; N.goldT = GOLDEN.every;
  const free = N.foes.filter(e => e.born >= 1 && !e.strong && !e.gold && !e.rare && !e.par);
  for (let i = 0; i < GOLDEN.count && free.length; i++) { const e = free.splice(N.rnd() * free.length | 0, 1)[0]; e.gold = true; e.worth = GOLDEN.worth; e.hp *= GOLD.hp; e.max *= GOLD.hp; N.ev.push({ k:'gold', x:e.x, y:e.y - 30, id:e.id }); } }
