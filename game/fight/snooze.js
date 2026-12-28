// Snooze Button: Klingelt der Wecker, darf man noch ein paar Sekunden dranhängen. Mehr Beute, aber ein Treffer weckt.
export const RING = 3;         // so lange klingelt es, bevor die Nacht von selbst endet
export const PENALTY = .25;    // so viel von der übrigen Nacht geht beim Aufschrecken zusätzlich verloren

// Der Wecker ist abgelaufen
export function timeUp(N) {
  const n = N.nod; N.left = 0; N.pt = 0;
  if (N.snooze) { N.phase = 'over'; N.ev.push({ k:'snoozeWon', x:n.x, y:n.y - 60, bag:{ ...N.snooze.bag } }); return; }
  n.hold = n.charge = n.dash = n.dashT = n.vx = n.vy = n.kx = n.ky = n.hurt = 0; n.sw = 9; n.done = true; N.stop = 0; N.ev.push({ k:'alarm' }); // Nod steht still, solange es klingelt
  if (!N.S.snooze) { N.phase = 'over'; return; }
  N.phase = 'ring'; N.want.snooze = false; N.ev.push({ k:'ring', x:n.x, y:n.y - 60, n:1, secs:N.S.snoozeTime }); }

export function ringing(N) {
  const n = N.nod;
  if (N.want.snooze) {
    N.want.snooze = false; N.left = N.total = N.S.snoozeTime; N.phase = 'play'; N.pt = 0;
    N.snooze = { n:1, left:N.left, bag:{}, chests:N.chests.length };
    for (const e of N.foes) if (e.st !== 'walk') { e.st = 'walk'; e.c = e.turn = 0; e.cd = Math.max(e.cd, .9); } // fair: keiner springt schon beim Aufwachen
    N.ev.push({ k:'snooze', x:n.x, y:n.y - 60, n:1, secs:N.left });
  } else if (N.pt >= RING) { N.phase = 'over'; N.pt = 0; N.ev.push({ k:'alarm', late:true }); } } // late: nur die Anzeige räumt auf, kein zweites Klingeln

// Treffer in der Snooze-Zeit: deren Beute ist weg, dazu ein Viertel vom Rest der Nacht
export function wake(N) {
  const z = N.snooze, lost = {};
  for (const m of Object.keys(N.bag)) { const rest = N.bag[m] - (z.bag[m] || 0), keep = rest - Math.floor(rest * PENALTY); lost[m] = N.bag[m] - keep; N.bag[m] = keep; }
  const rest = N.beads - (z.bag.bead || 0), keep = rest - Math.floor(rest * PENALTY); if (N.beads > keep) lost.bead = N.beads - keep; N.beads = keep;
  N.chests.length = z.chests; // eine im Snooze geöffnete Truhe steht wieder da
  N.loot = []; z.lost = lost; N.phase = 'over'; N.pt = 0; N.left = 0;
  N.ev.push({ k:'snoozeLost', x:N.nod.x, y:N.nod.y - 60, bag:lost }); }
