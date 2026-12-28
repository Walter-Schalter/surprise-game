// Aufgaben: immer genau eine, sie wächst mit dem Spielstand. Lohn sind Mondperlen. Ohne Bild, getestet in test/quests.test.mjs.
// st.quest = { i, k, m, n, have, pay }: k kill | mat | sew | floor | combo | patch | wish | earn, m = Material oder Kissen
import { RECIPES, MATERIALS, DEEP } from '../core/data.js';
// Der Anfang ist fest und führt durch das Spiel, danach geht es reihum
const FIRST = [['kill', 20], ['sew', 6], ['patch', 3], ['floor', 0], ['combo', 12], ['mat', 0]], ROUND = ['kill', 'wish', 'mat', 'floor', 'sew', 'combo', 'patch', 'kill', 'earn', 'floor'];
const NIGHTS = { kill:2.2, mat:2.4, sew:2.2, earn:2.5 }; // so viele übliche Nächte dauert es
export const BIG = 5; // jede fünfte Aufgabe zahlt mehr
export const round = x => { if (x < 10) return Math.max(1, Math.round(x)); const s = 10 ** Math.floor(Math.log10(x)) / 10 * (x / 10 ** Math.floor(Math.log10(x)) >= 3 ? 5 : 2); return Math.round(x / s) * s; };
export const newest = st => { const L = MATERIALS.filter(m => m[2] <= Math.max(1, st.best) && (st.rate?.mats[m[0]] || 0) >= 1); return (L.at(-1) || MATERIALS[0])[0]; };
export const payFor = (st, i) => (1 + Math.floor(st.best / 20)) * ((i + 1) % BIG ? 1 : 3 + (st.q?.n35 || 0)) + (st.q?.n33 || 0) + (st.q?.n38 || 0); // Odd Jobs (n33): je Stufe eine mehr
function make(st, i) { const R = st.rate || { kills:12, mats:{ Fluff:8 }, sewn:{}, earn:20, combo:8 }, pay = payFor(st, i), q = (k, n, m) => ({ i, k, n, m, have:0, pay }), f = FIRST[i]; let L = f ? [f[0]] : ROUND.map((_, j) => ROUND[(i - FIRST.length + j) % ROUND.length]);
  for (const k of [...L, 'kill']) { if (k === 'kill') return q(k, Math.max(f?.[1] || 20, round(R.kills * (f ? 1 : NIGHTS.kill))));
    if (k === 'floor') { if (st.best >= 999) continue; return q(k, st.best + (f || st.best < 10 ? 1 : 2)); }
    if (k === 'mat') { const m = newest(st); return q(k, Math.max(10, round((R.mats[m] || 5) * NIGHTS.mat)), m); }
    if (k === 'sew') { const s = Object.entries(R.sewn).filter(e => e[1] >= 1).sort((a, b) => RECIPES.findIndex(r => r[1] === b[0]) - RECIPES.findIndex(r => r[1] === a[0]))[0]; if (f || !s) return q(k, f?.[1] || 10, 'Tiny Pillow'); return q(k, round(Math.max(3, s[1] * NIGHTS.sew)), s[0]); }
    if (k === 'combo') return q(k, Math.max(f?.[1] || 15, round(Math.min((st.rec?.combo || 0) * 1.1 + 2, R.combo * 1.6))));
    if (k === 'patch') return q(k, 3); if (k === 'earn') return q(k, round(Math.max(20, R.earn * NIGHTS.earn)));
    if (k === 'wish' && st.wishes?.length) return q(k, 1); } }
export function quest(st) { const q = st.quest ??= make(st, st.quests || 0); if (q.k === 'floor') q.have = st.best; return q; }
export const done = st => { const q = quest(st); return q.have >= q.n; };
// Fortschritt melden. combo zählt der beste Wert, alles andere addiert sich
export function report(st, k, n = 1, m) { if (!st.nights) return; const q = quest(st); if (q.k !== k || q.m && q.m !== m) return; q.have = k === 'combo' ? Math.max(q.have, n) : q.have + n; }
// Abholen: liefert den Lohn und legt die nächste hin
export function claim(st) { if (!done(st)) return null; const q = st.quest; st.beads += q.pay; if (st.q?.n37) st.coins += q.cash = Math.round(.2 * st.q.n37 * (st.rate?.earn || 0)); // Bounty Board (n37)
  st.quests = q.i + 1; st.quest = null; quest(st); return q; }
// Nach jeder Nacht: Üblichen Ertrag mitschreiben, dann melden. bag = Beute der Nacht
export function nightDone(st, { bag, kills, combo = 0 }) { const R = st.rate ??= { kills, mats:{}, sewn:{}, earn:0, combo }, mix = (a, b) => a + (b - a) * .4; R.kills = mix(R.kills, kills); R.combo = mix(R.combo, combo); st.last = { combo }; for (const m of new Set([...Object.keys(R.mats), ...Object.keys(bag)])) R.mats[m] = R.mats[m] === undefined ? bag[m] : mix(R.mats[m], bag[m] || 0);
  const q = quest(st); if (q.k === 'combo' && combo < q.n) q.n = Math.max(6, Math.floor(q.n * .92)); // zu schwer gewählt? Das Ziel kommt entgegen
  report(st, 'kill', kills); report(st, 'combo', combo); for (const m in bag) report(st, 'mat', bag[m], m); }
// Nach dem Zuschneiden: Was die Nacht an Kissen und Winks bringt. Gemeldet wird erst beim Nähen und Verkaufen
export function yields(st, made, sum) { const R = st.rate; if (!R) return; const mix = (a, b) => a === undefined ? b : a + (b - a) * .4, now = {}; for (const m of made) now[m.name] = (now[m.name] || 0) + m.n; for (const k of new Set([...Object.keys(R.sewn), ...Object.keys(now)])) R.sewn[k] = mix(R.sewn[k], now[k] || 0); R.earn = R.earn ? mix(R.earn, sum) : sum; if (st.best >= DEEP.floor) R.norm = Math.max(R.norm || 0, plain(st)); }
// Üblicher Morgen ohne die Endlos-Stufen für Beute (f10) und Preis (t12). Danach richten sich die Endlos-Preise. Merkt sich den besten Wert, damit niemand schlechter spielt, um zu sparen
const plain = st => (st.rate?.earn || 0) / 1.1 ** (Math.max(0, (st.q.f10 || 0) - DEEP.from) + Math.max(0, (st.q.t12 || 0) - DEEP.from));
export const norm = st => st.rate ? st.rate.norm ??= plain(st) : 0;
export const TEXT = { kill:() => 'Frets umhauen', mat:q => `${q.m} sammeln`, sew:q => `${q.m} nähen`, floor:q => `Ebene ${q.n} schaffen`, combo:() => 'Treffer in Folge', patch:() => 'Flicken aufnähen', wish:() => 'Kundenwunsch erfüllen', earn:() => 'Winks verdienen' };
