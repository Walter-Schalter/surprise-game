// Zwei sehr seltene Dinge: ein Fret schläft ein und zieht bei Nod ein, und die Maschine näht ein Kissen mit Beinen. Ohne Bild, getestet in test/quests.test.mjs.
export const RARE = { pet:{ from:5, chance:.035, sure:45 }, odd:{ from:4, chance:.02, sure:80 } };
// Wartet nach jedem Mal wieder von vorn. Nach sure Nächten kommt es sicher
function luck(st, k, rnd, often = 1) { const r = RARE[k], w = st.wait ??= {}; if (st.best < r.from) return false; w[k] = (w[k] || 0) + 1; if (rnd() >= r.chance * often && w[k] < r.sure / often) return false; w[k] = 0; return true; }
// Nächte mit fester Überraschung (fight/treats.js) bleiben frei. Wer den Schläfer liegen lässt, bekommt bald wieder eine Gelegenheit
const TAKEN = [3, 5, 8];
export const petTonight = (st, rnd = Math.random) => !TAKEN.includes((st.nights || 0) + 1) && luck(st, 'pet', rnd);
export const petMissed = st => { (st.wait ??= {}).pet = RARE.pet.sure - 8; };
export const oddToday = (st, rnd = Math.random) => luck(st, 'odd', rnd, 1 + (st.q?.n36 || 0)); // Crooked Seams (n36): öfter
export const NAMES = ['Biscuit', 'Mumble', 'Pudding', 'Fidget', 'Dumpling', 'Tuppence', 'Nibble', 'Waffle', 'Button', 'Crumpet', 'Pickle', 'Muffin', 'Twig', 'Bramble', 'Noodle', 'Pebble', 'Truffle', 'Bobbin', 'Clover', 'Figgy', 'Hiccup', 'Toffee', 'Moth', 'Parsnip', 'Thimble'];
// Jeder Mitbewohner hebt den Verkaufspreis um 3 %. st.pets = [{ k, name }]
export const PET = .03;
export function adopt(st, kind) { const P = st.pets ??= []; if (!kind || P.some(p => p.k === kind)) return null; const p = { k:kind, name:NAMES[P.length % NAMES.length] }; P.push(p); return p; }
// Kissen mit Beinen: gefangen bringt es die halben Einnahmen dieses Morgens dazu
export const ODD = { share:.5, v:400, time:16, catch:46 };
