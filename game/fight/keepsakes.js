// Fundstücke: welche gibt es noch, fällt gerade eines, und was bewirken die „Odd“-Stücke?
import { KEEPSAKES, RARITY } from '../core/data.js';

// Nur diese dürfen fallen: ihre Wirkung ist gebaut, und das Album zeigt den Wirkungstext.
export const KEEP_BUILT = new Set(['Lost Left Sock', 'Bent Safety Pin', 'Night-Light Stub', 'Warm Pebble', 'Squeaky Duck',
  'Marble of Marbles', 'Borrowed Umbrella', 'Half a Whistle', 'Tin Moon', 'Tangled Kite', 'Chewed Pencil', 'Unposted Letter']);

// Ein starker Fret ist gefallen. keep = Namen im Besitz, dry = Fehlversuche je Seltenheit (wird hier hochgezählt), rnd = Zufall 0..1.
// Weicher Pechschutz: bis zum Erwartungswert 1 zu E, danach steigt die Chance, beim 2,5-fachen ist der Fund sicher. mul = Fundchance.
export function roll(keep, dry, rnd, mul = 1, built = KEEP_BUILT) {
  for (const [rarity, E] of Object.entries(RARITY).reverse()) { // die seltensten zuerst
    const left = KEEPSAKES.filter(k => k.rarity === rarity && built.has(k.name) && !keep.includes(k.name)); if (!left.length) continue;
    const d = dry[rarity] = (dry[rarity] || 0) + 1, u = Math.max(0, (d - E) / (1.5 * E)), p = Math.min(1, (1 / E + u ** 4) * mul);
    if (d >= 2.5 * E || rnd() < p) { dry[rarity] = 0; return left[left.length * rnd() | 0]; } }
  return null; }

// Wirkungen der „Odd“-Stücke als benannte Werte
export function odd(keep = []) { const has = n => keep.includes(n);
  return { sockLoot:has('Lost Left Sock') ? 2 : 1,        // Socklings lassen doppelt fallen
    firstWhump:has('Bent Safety Pin') ? 1 : 0,            // der erste Schlag jeder Nacht ist ein WHUMP
    bead:has('Night-Light Stub') ? 1.1 : 1,               // +10 % Mondperlen (dass man Starke immer sieht, ist Sache des Bildes)
    peek:has('Chewed Pencil') ? 1 : 0,                    // Werkstatt: Kundenwünsche zeigen ihren besten Preis
    pebble:has('Warm Pebble') ? 3 : 0,                    // +3 s Schlaf in der ersten Ebene
    duck:has('Squeaky Duck') ? 1 : 0 }; }                 // Treffer auf Nod schubsen alle Frets weg

// Wirkungen der „Rare“-Stücke (Unposted Letter gehört in die Werkstatt)
export function rare(keep = []) { const has = n => keep.includes(n) ? 1 : 0;
  return { marble:has('Marble of Marbles'),     // Knöpfe rollen und schlagen Frets um
    umbrella:has('Borrowed Umbrella'),           // Beute-Regen dauert doppelt so lang
    whistle:has('Half a Whistle'),               // das Schaf kommt immer zu zweit
    moon:has('Tin Moon'),                        // Rundumschläge ziehen alle Beute an
    kite:has('Tangled Kite') }; }                // der Rutscher hinterlässt eine Schnur
