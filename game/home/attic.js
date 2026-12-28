// Flicken, die man auf dem Dachboden spürt (ab Ebene 26): Trinkgeldglas, Goldkissen, verlorene Winks, Freunde. Nur Regeln, kein Bild.
// Alles, was Winks bringt, steckt in der Rechnung von sell(). Der Dachboden zeigt nur, wie man es bekommt. Getestet in test/attic.test.mjs.
import { report } from './quests.js'; import { heartsMax } from './wishes.js';
export const ATTIC = { tip:.05, gold:.05, coin:.015, coins:2, sort:.03, sorts:4, friend:.01, tea:[0, 5, 4, 3], full:6 };
// Bunte Auslage: ab der fünften Sorte zahlen alle etwas mehr
export const variety = (S, made) => 1 + ATTIC.sort * (S.sorts || 0) * Math.max(0, new Set(made.map(m => m.name)).size - ATTIC.sorts);
// Zugaben eines Morgens, gemessen an den Einnahmen: Trinkgeld im Glas, Goldkissen, Winks auf dem Boden
export function extras(S, base) { const pay = k => Math.max(1, Math.round(base * k)); if (!(base > 0)) return { tips:0, gold:0, coins:0, sum:0 }; const tips = S.tips ? pay(ATTIC.tip * S.tips) : 0, gold = S.golds ? pay(ATTIC.gold) : 0, coins = S.change ? pay(ATTIC.coin * (1 + (S.fetch || 0) / 3)) : 0; return { tips, gold, coins, sum:tips + gold * (S.golds || 0) + coins * (S.change || 0) }; }
// Gute Freunde: Kunden mit mindestens fünf Herzen
export const friends = st => Object.values(st.hearts || {}).filter(h => h >= 5).length;
// Ein Wunsch ist ganz erfüllt: Herz, Mondperle, und mit Pearl Tea jede fünfte, vierte, dritte Mal eine dazu. Liefert die Perlen
export function fulfil(st, who, bead = 0) { const H = st.hearts ??= {}; H[who] = Math.min(heartsMax(st) + 99, (H[who] || 0) + 1); st.thanked = (st.thanked || 0) + 1; const every = ATTIC.tea[st.q.f31 || 0], n = bead + (every && st.thanked % every === 0 ? 1 : 0); st.beads += n; report(st, 'wish'); return n; }
