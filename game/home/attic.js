// Flicken, die man auf dem Dachboden spürt (ab Ebene 26): Trinkgeldglas, Goldkissen, verlorene Winks, Freunde. Nur Regeln, kein Bild.
// Alles, was Winks bringt, steckt in der Rechnung von sell(). Der Dachboden zeigt nur, wie man es bekommt. Getestet in test/attic.test.mjs.
import { report } from './quests.js'; import { heartsMax } from './wishes.js';
export const ATTIC = { tip:.05, gold:.05, coin:.015, coins:2, sort:.03, sorts:4, friend:.01, tea:[0, 5, 4, 3], full:6, birds:5, royal:7, full5:5 };
// Bunte Auslage: ab der fünften Sorte zahlen alle etwas mehr
export const variety = (S, made) => 1 + (ATTIC.sort * (S.sorts || 0) + (S.rainbow || 0)) * Math.max(0, new Set(made.map(m => m.name)).size - ATTIC.sorts);
// Markttag (t43): jeder fünfte Morgen, mit Grand Market (t48) öfter. Und die beste Trefferserie der letzten Nacht (f34), gezählt bis 100
export const marketDay = (st, S) => S.market > 0 && st.nights > 0 && st.nights % S.marketAt === 0;
export const streak = (st, S) => (S.streak || 0) * Math.min(10, Math.floor((st.last?.combo || 0) / 10));
export const mood = (st, S) => (marketDay(st, S) ? 1 + S.market : 1) * (1 + streak(st, S));
// Zugaben eines Morgens, gemessen an den Einnahmen: Trinkgeld, Goldkissen, Winks auf dem Boden, eilige Käufer, hoher Besuch, Sparschwein. Wird genau einmal je Morgen gerufen
export function extras(S, base, st) { const E = { tips:0, gold:0, coins:0, bird:0, royal:0, pig:0, pearl:0, sum:0 }, pay = k => Math.max(1, Math.round(base * k)); if (!(base > 0)) return E; if (S.tips || S.spoon) E.tips = pay(ATTIC.tip * S.tips + (S.spoon || 0)); if (S.golds) E.gold = pay(ATTIC.gold + (S.scissors || 0)); if (S.change) E.coins = pay(ATTIC.coin * (1 + (S.fetch || 0) / 3 + (S.shine || 0))); if (S.bird) E.bird = pay(S.bird / ATTIC.birds);
  if (S.royalty && st?.nights % ATTIC.royal === 0) E.royal = pay(S.royalty); if (S.pig && st) { const p = st.pig ??= { d:0, sum:0 }; p.d++; p.sum += pay(S.pig); if (p.d >= ATTIC.full5) { E.pig = p.sum; st.pig = { d:0, sum:0 }; } } if (S.pearls && st) { st.gleam = (st.gleam || 0) + S.pearls; if (st.gleam >= 1) { st.gleam -= 1; E.pearl = 1; } }
  E.sum = E.tips + E.gold * (S.golds || 0) + E.coins * (S.change || 0) + E.bird * (S.bird ? ATTIC.birds : 0) + E.royal + E.pig; return E; }
// Gute Freunde: Kunden mit mindestens fünf Herzen
export const friends = st => Object.values(st.hearts || {}).filter(h => h >= 5).length;
// Ein Wunsch ist ganz erfüllt: Herz, Mondperle, und mit Pearl Tea jede fünfte, vierte, dritte Mal eine dazu. Liefert die Perlen
export function fulfil(st, who, bead = 0) { const H = st.hearts ??= {}; H[who] = Math.min(heartsMax(st) + 99, (H[who] || 0) + 1); st.thanked = (st.thanked || 0) + 1; const every = ATTIC.tea[st.q.f31 || 0], n = bead + (every && st.thanked % every === 0 ? 1 : 0); st.beads += n; report(st, 'wish'); return n; }
