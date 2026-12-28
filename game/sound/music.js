// Schlaflied, eigens für das Spiel geschrieben: 16 Takte im Dreivierteltakt, F-Dur. Mit der Tiefe kommen Schichten dazu.
// 1 Spieluhr und Bass · 2 warme Fläche · 3 Harfe · 4 ferne Stimmen · 5 leiser Besen
export const BPM = 69, BARS = 16, BEATS = 3, LAYERS = 5;
// Akkorde je Takt als Halbtöne über F3
const CHORDS = { F:[0, 4, 7], Dm:[-3, 0, 4], Bb:[-7, -3, 0], C:[-5, -1, 2], Am:[4, 7, 11], Gm:[2, 5, 9], G:[2, 6, 9] };
const SONG = 'F Dm Bb C F Am Bb C Dm Bb F C Gm C F F'.split(' ');
// Melodie: je Takt [Halbton über F4, Schlag, Länge in Schlägen]
const TUNE = [[[4, 0, 1], [7, 1, 1], [12, 2, 1]], [[9, 0, 2], [4, 2, 1]], [[5, 0, 1], [9, 1, 1], [7, 2, 1]], [[7, 0, 1.5], [2, 2, 1]],
  [[4, 0, 1], [7, 1, 1], [16, 2, 1]], [[14, 0, 2], [11, 2, 1]], [[12, 0, 1], [9, 1, 1], [5, 2, 1]], [[7, 0, 3]],
  [[9, 0, 1], [12, 1, 1], [16, 2, 1]], [[14, 0, 1.5], [12, 1.5, .5], [9, 2, 1]], [[7, 0, 1], [12, 1, 1], [9, 2, 1]], [[7, 0, 2], [2, 2, 1]],
  [[5, 0, 1], [9, 1, 1], [14, 2, 1]], [[11, 0, 1], [7, 1, 1], [2, 2, 1]], [[4, 0, 1.5], [0, 1.5, 1.5]], [[0, 0, 3]]];
const HZ = (base, n) => base * 2 ** (n / 12), F2 = 87.31, F3 = 174.61, F4 = 349.23;
// Welt 2: eine zweite Weise, D-dorisch, nachts in der Speisekammer – gleiche Ruhe, gleiches Maß, etwas verschmitzter
const SONG2 = 'Dm G C Am F C G Am Dm G C F Dm G Am Dm'.split(' ');
const TUNE2 = [[[9, 0, 1.5], [4, 1.5, .5], [0, 2, 1]], [[2, 0, 1], [6, 1, 1], [9, 2, 1]], [[11, 0, 2], [7, 2, 1]], [[4, 0, 3]],
  [[0, 0, 1], [4, 1, 1], [7, 2, 1]], [[11, 0, 1.5], [9, 1.5, .5], [7, 2, 1]], [[9, 0, 1], [6, 1, 1], [2, 2, 1]], [[4, 0, 2], [-1, 2, 1]],
  [[0, 0, 1], [4, 1, 1], [9, 2, 1]], [[9, 0, 1], [11, 1, .5], [9, 1.5, .5], [6, 2, 1]], [[7, 0, 1], [2, 1, 1], [11, 2, 1]], [[7, 0, 2], [4, 2, 1]],
  [[9, 0, 1], [12, 1, 1], [11, 2, 1]], [[9, 0, 1.5], [2, 1.5, .5], [6, 2, 1]], [[7, 0, 1.5], [4, 1.5, 1.5]], [[9, 0, 3]]];
// Welt 3: eine dritte Weise, schaukelnd und hell (B-lydisch über F), das Klassenzimmer steht unter Wasser
const SONG3 = 'Bb C Bb C Dm C Gm C Bb C Am Dm Gm C F F'.split(' ');
const TUNE3 = [[[5, 0, 1], [9, 1, 1], [11, 2, 1]], [[14, 0, 2], [11, 2, 1]], [[9, 0, 1], [5, 1, 1], [9, 2, 1]], [[7, 0, 3]],
  [[4, 0, 1], [9, 1, 1], [12, 2, 1]], [[11, 0, 1.5], [7, 1.5, 1.5]], [[9, 0, 1], [5, 1, 1], [2, 2, 1]], [[2, 0, 2], [7, 2, 1]],
  [[5, 0, 1], [9, 1, 1], [11, 2, 1]], [[14, 0, 1], [16, 1, 1], [14, 2, 1]], [[11, 0, 2], [7, 2, 1]], [[9, 0, 3]],
  [[14, 0, 1], [9, 1, 1], [5, 2, 1]], [[7, 0, 1], [11, 1, 1], [2, 2, 1]], [[4, 0, 1.5], [7, 1.5, 1.5]], [[0, 0, 3]]];
// Welt 4: eine vierte Weise im Schaukelschritt, hin und zurück, der Spielplatz bei Nacht
const SONG4 = 'F Am Dm Bb F C Bb C F Am Gm C Dm Bb C F'.split(' ');
const TUNE4 = [[[7, 0, 1], [12, 1, 1.5], [7, 2.5, .5]], [[11, 0, 1], [16, 1, 1.5], [11, 2.5, .5]], [[9, 0, 1], [12, 1, 1.5], [16, 2.5, .5]], [[14, 0, 2], [9, 2, 1]],
  [[12, 0, 1], [7, 1, 1.5], [4, 2.5, .5]], [[7, 0, 1], [11, 1, 1.5], [14, 2.5, .5]], [[12, 0, 1.5], [9, 1.5, 1.5]], [[7, 0, 3]],
  [[7, 0, 1], [12, 1, 1.5], [7, 2.5, .5]], [[11, 0, 1], [16, 1, 1.5], [19, 2.5, .5]], [[17, 0, 1], [14, 1, 1.5], [9, 2.5, .5]], [[11, 0, 2], [14, 2, 1]],
  [[16, 0, 1], [12, 1, 1.5], [9, 2.5, .5]], [[14, 0, 1], [9, 1, 1.5], [5, 2.5, .5]], [[7, 0, 1.5], [2, 1.5, 1.5]], [[0, 0, 3]]];
// Welt 5: eine fünfte Weise, steigt langsam an wie der Morgen über den Dächern, dazu tickt das Uhrwerk
const SONG5 = 'F G Am F Dm G C C Bb C Am Dm Bb G C F'.split(' ');
const TUNE5 = [[[0, 0, 1], [4, 1, 1], [7, 2, 1]], [[2, 0, 1], [6, 1, 1], [9, 2, 1]], [[4, 0, 1], [7, 1, 1], [11, 2, 1]], [[12, 0, 3]],
  [[9, 0, 1], [12, 1, 1], [16, 2, 1]], [[14, 0, 2], [18, 2, 1]], [[19, 0, 1.5], [14, 1.5, 1.5]], [[11, 0, 3]],
  [[12, 0, 1], [9, 1, 1], [5, 2, 1]], [[14, 0, 1], [11, 1, 1], [7, 2, 1]], [[16, 0, 2], [11, 2, 1]], [[12, 0, 1], [9, 1, 1], [4, 2, 1]],
  [[5, 0, 1], [9, 1, 1], [12, 2, 1]], [[14, 0, 1], [9, 1, 1], [6, 2, 1]], [[7, 0, 1], [11, 1, 1], [14, 2, 1]], [[12, 0, 3]]];
const THEMES = [[SONG, TUNE], [SONG2, TUNE2], [SONG3, TUNE3], [SONG4, TUNE4], [SONG5, TUNE5]];
// Alle Noten eines Takts für die gewünschte Schichtzahl: { t (Schläge), f, len, g, v (Klangfarbe) }. world: 0 bis 4
export function bar(i, level, world = 0) {
  const [song, tune] = THEMES[world], c = CHORDS[song[i % BARS]], out = [], add = (v, f, t, len, g) => out.push({ v, f, t, len, g });
  for (const [n, t, len] of tune[i % BARS]) add('box', HZ(F4, n), t, len * 1.6, .2);
  add('bass', HZ(F2, c[0]), 0, 2.6, .17);
  if (level >= 2) for (const n of c) add('pad', HZ(F3, n), 0, 3.3, .045);
  if (level >= 3 && !world) [c[0], c[1], c[2], c[0] + 12, c[2], c[1]].forEach((n, k) => add('harp', HZ(F3, n), k * .5, 1.1, .075));
  if (level >= 3 && world === 1) for (const t of [1, 2]) for (const n of [c[1], c[2]]) add('harp', HZ(F3, n + 12), t, .45, .045); // gezupft: um-ta-ta
  if (level >= 3 && world === 2) [c[0], c[2], c[1] + 12, c[2] + 12, c[1] + 12, c[2]].forEach((n, k) => add('harp', HZ(F3, n), k * .5, .9, .05)); // Wellengang
  if (level >= 3 && world === 3) [[c[0], 0], [c[1] + 12, 1], [c[2], 1.5], [c[1] + 12, 2.5]].forEach(([n, t]) => add('harp', HZ(F3, n), t, .8, .055)); // Schaukel
  if (level >= 3 && world === 4) for (let k = 0; k < 6; k++) add('harp', HZ(F3, c[k % 2 ? 2 : 0] + 12), k * .5, .22, k % 2 ? .028 : .045); // Uhrwerk: tick, tack
  if (level >= 4) { add('choir', HZ(F4, c[2]), 0, 3.2, .035); add('choir', HZ(F4, c[1] + (i % 2 ? 12 : 0)), 0, 3.2, .025); }
  if (level >= 5) { add('brush', 0, 1, .5, .03); add('brush', 0, 2, .4, .022); if (i % 4 === 3) add('box', HZ(F4, c[0] + 24), 2.5, 1, .06); }
  return out; }
