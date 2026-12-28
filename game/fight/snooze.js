// Snooze Button: Klingelt der Wecker, darf man noch ein paar Sekunden dranhängen. Mehr Beute, aber ein Treffer weckt.
// Five More Minutes (s2): bis zu 2/3/4-mal hintereinander, die Beute zählt dabei immer mehr.
import { FALSE } from './world5.js'; import { setClock } from './extras.js'; import { openHole } from './hit.js';
export const RING = 3;         // so lange klingelt es, bevor die Nacht von selbst endet
export const PENALTY = .25;    // so viel von der übrigen Nacht geht beim Aufschrecken zusätzlich verloren
export const MULT = [1.5, 2, 2.5, 3]; // Beute beim 1., 2., 3., 4. Snooze
export const DEEP = 4;          // s8: beim vierten Snooze
export const SWEET = { from:2, to:2.9, bonus:[0, .15, .2, .25] }; // s7: beim dritten, letzten Klingeln drücken
export const most = S => S.snooze ? 1 + Math.min(3, S.more) : 0;
const done = N => N.snooze?.n || 0;

// Der Wecker ist abgelaufen
export function timeUp(N) {
  const n = N.nod; N.left = 0; N.pt = 0; N.clock = null;
  // s10 False Morning: selten war der Wecker nur geträumt, die Nacht beginnt neu und die Beute bleibt (höchstens einmal)
  if (N.S.falsemorn && !N.snooze && !N.woke && N.rnd() < FALSE.chance * N.S.falsemorn) { N.woke = true; N.left = N.total = N.S.night; N.alarmed = N.held = N.paraded = false; N.paradeAt += N.t; N.shieldT = N.strongs = 0; N.ev.push({ k:'falsemorning', x:n.x, y:n.y - 60 }); return; }
  if (done(N) && done(N) >= most(N.S)) return won(N);
  n.hold = n.charge = n.dash = n.dashT = n.vx = n.vy = n.kx = n.ky = n.hurt = 0; n.away = null; n.sw = 9; n.done = true; N.stop = 0; N.ev.push({ k:'alarm' }); // Nod steht still, solange es klingelt
  if (!most(N.S)) { N.phase = 'over'; return; }
  N.phase = 'ring'; N.want.snooze = false; N.ev.push({ k:'ring', x:n.x, y:n.y - 60, n:done(N) + 1, secs:N.S.snoozeTime }); }

function won(N) { N.phase = 'over'; N.pt = 0; N.ev.push({ k:'snoozeWon', x:N.nod.x, y:N.nod.y - 60, bag:{ ...N.snooze.bag } }); }

export function ringing(N) {
  const n = N.nod;
  if (N.want.snooze) {
    if (N.S.sweet && !N.sweet && N.pt >= SWEET.from && N.pt <= SWEET.to) sweet(N);
    N.want.snooze = false; N.left = N.total = N.S.snoozeTime; N.phase = 'play'; N.pt = 0;
    N.snooze ||= { n:0, left:0, bag:{}, chests:N.chests.length }; N.snooze.n++; N.snooze.left = N.left;
    for (const e of N.foes) if (e.st !== 'walk') { e.st = 'walk'; e.c = e.turn = 0; e.cd = Math.max(e.cd, .9); } // fair: keiner springt schon beim Aufwachen
    N.ev.push({ k:'snooze', x:n.x, y:n.y - 60, n:N.snooze.n, secs:N.left });
    if (N.S.cold) { N.sure = N.S.cold; N.ev.push({ k:'cold', x:n.x, y:n.y - 60, n:N.sure }); } // Cold Side
    setClock(N);
    if (N.S.deep && N.snooze.n >= DEEP && !N.open) openHole(N); } // s8 Deep Snooze: statt aufzuwecken geht das Mauseloch auf
  else if (N.pt >= RING) { N.ev.push({ k:'alarm', late:true }); if (N.snooze) won(N); else { N.phase = 'over'; N.pt = 0; } } } // late: nur die Anzeige räumt auf

// Treffer in der Snooze-Zeit: deren Beute ist weg, dazu ein Viertel vom Rest der Nacht
export function wake(N) {
  const z = N.snooze, lost = {};
  for (const m of Object.keys(N.bag)) { const rest = N.bag[m] - (z.bag[m] || 0), keep = rest - Math.floor(rest * PENALTY); lost[m] = N.bag[m] - keep; N.bag[m] = keep; }
  const rest = N.beads - (z.bag.bead || 0), keep = rest - Math.floor(rest * PENALTY); if (N.beads > keep) lost.bead = N.beads - keep; N.beads = keep;
  N.chests.length = z.chests; // eine im Snooze geöffnete Truhe steht wieder da
  N.loot = []; z.lost = lost; N.phase = 'over'; N.pt = 0; N.left = 0; N.clock = null;
  N.ev.push({ k:'snoozeLost', x:N.nod.x, y:N.nod.y - 60, bag:lost }); }

// Sweet Spot: genau beim letzten Klingeln gedrückt, zählt die ganze Nacht mehr
function sweet(N) {
  N.sweet = SWEET.bonus[N.S.sweet];
  for (const m of Object.keys(N.bag)) N.bag[m] += Math.floor(N.bag[m] * N.sweet);
  N.ev.push({ k:'sweet', x:N.nod.x, y:N.nod.y - 80, pct:Math.round(N.sweet * 100) }); }
