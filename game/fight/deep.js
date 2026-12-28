// Deep Nights (ab Ebene 126): je Fünfergruppe zwei Welten, fest aus der Ebene bestimmt. Frets aus beiden, das Zimmer und
// die Weltregel nur von der ersten, damit es lesbar bleibt. Bis Ebene 125 ändert sich nichts.
import { MATERIALS, WORLDS } from '../core/data.js'; import { rng } from '../core/rng.js';
export const DEEP = 126, KINDS_AT_ONCE = [[2.6, 2.1, 1.6, 1.4], [2, 1.4, 1]]; // Gewichte: vier Arten aus der ersten Welt, drei aus der zweiten
export const deep = floor => WORLDS >= 5 && floor >= DEEP;
export const groupOf = floor => Math.floor((floor - DEEP) / 5), groupStart = floor => DEEP + groupOf(floor) * 5;
// 20 Paare: jede Welt führt viermal, zwei Gruppen hintereinander haben nie dasselbe Paar (auch nicht vertauscht)
export const PAIRS = [[1, 3], [2, 4], [3, 5], [4, 1], [5, 2], [1, 2], [3, 4], [5, 1], [2, 3], [4, 5], [3, 1], [4, 2], [5, 3], [1, 4], [2, 5], [2, 1], [4, 3], [1, 5], [3, 2], [5, 4]];
export const worldsAt = floor => PAIRS[groupOf(floor) % PAIRS.length];
// Die Ebene, nach der sich Zimmer und Weltregel richten (N.env)
export const envAt = (floor, world = deep(floor) ? worldsAt(floor)[0] : 0) => world ? (world - 1) * 25 + (floor - 1) % 25 + 1 : floor;
export function deepMix(floor) {
  const R = rng(floor * 127 + 11);
  return worldsAt(floor).flatMap((w, side) => { const kinds = MATERIALS.slice((w - 1) * 5, w * 5).map(m => m[3]), weights = KINDS_AT_ONCE[side];
    while (kinds.length > weights.length) kinds.splice(R() * kinds.length | 0, 1);
    return kinds.map((id, i) => [id, weights[i]]); }); }
