// Besonderheiten je Ebene: kleine, ungefährliche Abwechslung aus vorhandenen Bausteinen. Höchstens eine je Ebene, nie zweimal hintereinander.
export const SPECIAL = { from:4, p:.55,            // ab Ebene 4; p = Chance nach einer gewöhnlichen Ebene, im Schnitt etwa jede dritte
  huddle:{ size:6, calm:1.5 },                     // dichte Knäuel, die etwas länger friedlich sind
  parade:{ at:1.2, count:16, step:.34 },           // ein bunter Zug kommt aus der Wand und marschiert durch
  gold:{ loot:10 },                                // ein goldener Fret flieht durchs Zimmer
  quiet:{ loot:1.5, busy:1 } };                    // ruhige Ebene: höchstens einer greift an, alle lassen mehr fallen
export const SPECIALS = ['Huddle', 'Parade', 'Golden Lint', 'Quiet Night'];
// Name der Besonderheit oder null. last = die der Ebene davor, plain = false auf Truhen-Ebenen (die Truhe ist schon etwas Besonderes)
export function pick(floor, last, plain, rnd) {
  if (floor < SPECIAL.from || last || !plain || rnd() >= SPECIAL.p) return null;
  return SPECIALS[SPECIALS.length * rnd() | 0]; }
