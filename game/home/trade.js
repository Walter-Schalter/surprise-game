// Werkstatt-Regeln der späteren Flicken: Rag Mill, Display Window, Bulk Order, Taschen, Spürnase, Second Machine, Masterpiece, Fundstücke. Ohne Bild, getestet in test/home2 und home3.
import { MATERIALS, KEEPSAKES, nice } from '../core/data.js'; import { PET } from './rare.js'; import { recipes, sew, wearable, wearCost } from './workshop.js'; import { derive } from '../core/stats.js'; import { ATTIC, friends } from './attic.js';
const ALL = MATERIALS.map(m => m[0]), worth = (made, boost) => made.reduce((a, m) => a + m.n * m.price * (boost[m.name] || 1), 0);
// Rag Mill (t7): 3 überzählige Stücke werden 1 fehlendes. Gemahlen wird nur, wenn die Nacht dadurch mehr einbringt, zuerst das älteste Material. Was entsteht, wird nicht wieder gemahlen.
export const MILL = 3;
function blend(pool, need, n, used = {}, made = {}) { const left = { ...pool }, from = {}, to = {}; let miss = 0; for (const m of ALL) { const k = (need[m] || 0) * n, have = left[m] || 0; if (have < k) { if (used[m]) return null; miss += to[m] = k - have; left[m] = 0; } else left[m] = have - k; }
  for (const m of ALL) { if (!miss) break; if (to[m] || made[m]) continue; const k = Math.min(miss, Math.floor((left[m] || 0) / MILL)); if (k) { from[m] = k * MILL; left[m] = Math.max(0, left[m] - k * MILL); miss -= k; } } return miss ? null : { left, from, to }; }
export function mill(mats, best, boost = {}) { let pool = { ...mats }, out = sew(pool, best, boost), top = worth(out.made, boost), fix = [], base = 0; const from = {}, to = {}, R = recipes(best), sum = (o, p) => { for (const k in p) o[k] = (o[k] || 0) + p[k]; };
  for (let round = 0; round < 5; round++) { let win = null; for (const r of R) { let a = 0, b = 1; while (blend(pool, r.need, b, from, to)) { a = b; b *= 2; } while (b - a > Math.max(1, b * 1e-9)) { // bei riesigen Mengen gibt es keine Schritte von 1 mehr
         const c = Math.floor((a + b) / 2); blend(pool, r.need, c, from, to) ? a = c : b = c; }
      for (const n of new Set([a, Math.ceil(a * .75), Math.ceil(a / 2), Math.ceil(a / 4)])) { const x = n && blend(pool, r.need, n, from, to); if (!x || !Object.keys(x.from).length) continue; const rest = sew(x.left, best, boost), v = base + n * r.price * (boost[r.name] || 1) + worth(rest.made, boost); if (v > top * 1.000001) { top = v; win = { r, n, x, rest }; } } }
    if (!win) break; pool = win.x.left; base += win.n * win.r.price * (boost[win.r.name] || 1); fix.push({ name:win.r.name, need:win.r.need, price:win.r.price, n:win.n }); sum(from, win.x.from); sum(to, win.x.to); out = win.rest; }
  const made = []; for (const m of [...fix, ...out.made]) { const o = made.find(x => x.name === m.name); if (o) o.n += m.n; else made.push({ ...m }); } made.sort((a, b) => b.price - a.price); return { made, left:out.left, milled:Object.keys(from).length ? { from, to } : null }; }
// Display Window (t11): Die ausgestellte Sorte zahlt je Stufe 20 % mehr. Zweimal dieselbe hintereinander zieht nicht. st.show = { name, last }
export const WINDOW = .2;
export const canShow = (st, name) => st.show?.last !== name;
export const showable = (st, k = 5) => recipes(st.best).slice(-k).reverse();
export function display(st, name) { st.show = { last:st.show?.last ?? null, name:name && canShow(st, name) ? name : null }; }
export function takeShow(st, S) { const name = S.window && st.show?.name && canShow(st, st.show.name) ? st.show.name : null; if (S.window) st.show = { last:name, name:null }; return name; }
// Bulk Order (t13): drei Sorten, eine davon aus altem Material, geliefert in mindestens vier Nächten. Lohn: der normale Wert und je Stufe 40 % einer Nacht dazu. Nach acht Nächten zahlt der Kunde, was da ist.
export const BULK = { share:.6, nights:4, bonus:.4, patience:8 }, HOUSES = ['Moonlight Inn', 'Night Ferry', 'Attic Theatre', 'Harbour Lamp', 'Hilltop School'];
export function newBulk(st, S, flow, sum, rnd) { const R = recipes(st.best), some = r => Object.entries(r.need).every(([k, n]) => (flow[k] || 0) >= n), kinds = ALL.filter(m => R.some(r => Object.keys(r.need).at(-1) === m && some(r))), pick = a => a[Math.min(a.length - 1, Math.floor(rnd() * a.length))], old = pick(kinds.slice(0, 2)), rest = kinds.filter(m => m !== old), two = []; while (two.length < 2 && rest.length) two.push(...rest.splice(Math.min(rest.length - 1, Math.floor(rnd() * rest.length)), 1));
  const items = []; for (const m of [old, ...two]) { if (!m) continue; const r = pick(R.filter(r => Object.keys(r.need).at(-1) === m && some(r))), most = Math.min(...Object.entries(r.need).map(([k, n]) => (flow[k] || 0) / n)); if (most >= 1) items.push({ name:r.name, n:Math.max(1, Math.round(most * BULK.share)), got:0 }); } if (items.length < 2 || !(sum > 0)) return null;
  // Bezahlt wird mindestens, was das gebundene Material sonst eingebracht hätte. So lohnt sich der Auftrag immer.
  const less = { ...flow }; for (const i of items) for (const [m, k] of Object.entries(R.find(r => r.name === i.name).need)) less[m] = Math.max(0, less[m] - k * i.n / BULK.nights); const lost = (worth(sew(flow, st.best).made, {}) - worth(sew(less, st.best).made, {})) * BULK.nights, plain = Math.max(lost, items.reduce((a, i) => a + i.n * R.find(r => r.name === i.name).price, 0)) * S.value; return { house:pick(HOUSES), items, pay:Math.ceil(nice(plain + sum * BULK.bonus * S.bulk)), age:0 }; }
export function deliver(st) { const o = st.bulk, R = recipes(st.best), add = o.items.map(() => 0); o.items.forEach((i, j) => { const r = R.find(r => r.name === i.name); if (!r) return; const n = Math.min(Math.ceil(i.n / BULK.nights), i.n - i.got, ...Object.entries(r.need).map(([m, k]) => Math.floor((st.mats[m] || 0) / k))); if (n > 0) { for (const [m, k] of Object.entries(r.need)) st.mats[m] = Math.max(0, st.mats[m] - n * k); i.got += n; add[j] = n; } });
  o.age++; const full = o.items.every(i => i.got >= i.n), part = o.items.reduce((a, i) => a + i.got / i.n, 0) / o.items.length, done = full || o.age >= BULK.patience; return { order:o, add, done, full, pay:done ? Math.round(full ? o.pay : o.pay * part) : 0 }; }
// Taschen (t4, t9): wie viele Materialien das getragene Kissen fasst. Mit einer Tasche bleibt st.wear ein einzelner Name.
export const pockets = q => 1 + (q.t4 ? 1 : 0) + (q.t9 ? 1 : 0), worn = st => [].concat(st.wear || []).slice(0, pockets(st.q));
export function toggleWear(st, m) { const max = pockets(st.q); let L = worn(st); L = !m ? [] : L.includes(m) ? L.filter(x => x !== m) : [...L, m].slice(-max); st.wear = !L.length ? null : max === 1 ? L[0] : L; return L; }
// Start-Ebene: Ein neuer Kontrollpunkt (6, 11, 16 …) nimmt die Wahl mit nach oben, ebenso wandert mit, wer ganz oben startet. Eine bewusste Wahl danach bleibt.
export function follow(st, list) { const top = list.at(-1), check = Math.floor(st.best / 5) * 5 + 1; if (check > (st.mark || 1) || st.start === st.top || !list.includes(st.start)) st.start = top; st.mark = check; st.top = top; return st.start; }
export const nose = st => wearable(st.best).includes(st.nose) ? st.nose : wearable(st.best).at(-1);

// Second Machine (t15): Während der nächsten Nacht näht sie aus Resten 10 % der Kissen von heute noch einmal. Morgens liegen sie fertig da. st.sewn = { Sorte: Stück } ohne die Kissen der Maschine selbst
export const NIGHT2 = .1;
export function overnight(st, S, made) { if (!S.night2 || !st.sewn) return 0; const R = recipes(st.best); let all = 0; for (const [name, k] of Object.entries(st.sewn)) { const r = R.find(r => r.name === name), n = Math.floor(k * NIGHT2 + .5); if (!r || n < 1) continue; const m = made.find(m => m.name === name); if (m) { m.n += n; m.early = n; } else made.push({ name, need:r.need, price:r.price, n, early:n }); all += n; } return all; }
// Masterpiece (t17): je Stufe 4 % Chance je Nacht, nach dem 2,5-fachen des Erwartungswerts sicher (st.tries). Verkauft bringt es drei Nächte. Behalten kostet sein Material nie wieder etwas und First Filling wirkt damit eine Stufe höher. st.master = { Material: 1 }
export const MASTER = { chance:.04, nights:3, sure:2.5 };
export function masterpiece(st, S, made, base, rnd) { if (st.piece || !S.master || !(base > 0) || !made.length) return null; const p = MASTER.chance * S.master + (S.touch || 0), dry = st.tries = (st.tries || 0) + 1; if (rnd() >= p && dry < MASTER.sure / p) return null; st.tries = 0; const own = st.master || {}, main = m => Object.keys(m.need).at(-1), L = [...made].sort((a, b) => b.price - a.price), m = L.find(m => !own[main(m)]) || L[0]; return { name:m.name, need:m.need, mat:main(m), pay:Math.ceil(nice(base * MASTER.nights)), known:!!own[main(m)] }; }
// Bis zur Entscheidung liegt es in st.piece, damit es beim Schließen des Spiels nicht verloren geht
export function settle(st, keep) { const p = st.piece; if (!p) return false; st.piece = null; if (keep) (st.master ??= {})[p.mat] = 1; else { st.coins += p.pay; st.stats.earned += p.pay; } return true; }
export const price = (st, m) => st.master?.[m] ? 0 : wearCost(m, st.best);
// Was Nod heute Nacht mitnimmt: wear = Materialien, off = zweites Kissen (Twin Pillows), fee = Kosten, up = eine Stufe mehr durch ein Meisterstück. Reicht das Geld nicht, bleibt das alte Kissen
export function pack(st, S) { const L = S.wear ? worn(st) : [], fee = L.reduce((a, m) => a + price(st, m), 0), poor = L.length > 0 && st.coins < fee; if (!L.length || poor) return { wear:null, off:null, fee:0, up:0, poor }; return { wear:L, off:st.q.w17 ? second(st) : null, fee, up:L.some(m => st.master?.[m]) ? 1 : 0, poor }; }
export const second = st => { const W = wearable(st.best), L = worn(st); return W.includes(st.off) ? st.off : [...W].reverse().find(m => !L.includes(m)) || W.at(-1); };
// Fundstücke der Nacht für den Moment in der Werkstatt. Eingetragen hat sie schon app.end in st.keep, hier wird nur gelesen; n = das wievielte Stück es ist. Unbekannte Namen fallen weg
export const collect = (st, found = []) => found.flatMap((name, i) => { const k = KEEPSAKES.find(k => k.name === name), later = found.slice(i + 1).filter(x => x === name).length; return k ? [{ ...k, n:Math.max(1, (st.keep?.[name] || 1) - later) }] : []; });
// Showpiece Rack (t19): Das zweite Prachtkissen darf ein Geschenk sein. Der Stammkunde legt drei Nächte später das Dreifache seines Zuschlags auf die Theke. st.gifts = [{ who, name, pay, left }]
export const GIFT = { nights:3, times:3 };
export function give(st, piece, who) { if (!piece || piece.done) return false; piece.done = true; (st.gifts ??= []).push({ who, name:piece.name, pay:Math.ceil(nice(piece.extra * GIFT.times)), left:GIFT.nights }); return true; }
export function thanks(st) { if (!st.gifts?.length) return []; for (const g of st.gifts) g.left--; const out = st.gifts.filter(g => g.left <= 0); st.gifts = st.gifts.filter(g => g.left > 0); return out; }
// Unposted Letter: Jede verkaufte Sorte ist ein Kunde, gezählt über die Nächte (st.queue). Jeder zehnte zahlt das Vierfache. Der Aufschlag steht für sich, damit Aufträge und Meisterstücke nicht mitwachsen
export const TENFOLD = { every:10, pay:4 };
export function letter(st, made) { const lucky = []; if (!(st.keep?.['Unposted Letter'] > 0)) return { lucky, extra:0 }; for (const m of made) { st.queue = (st.queue || 0) + 1; if (st.queue >= TENFOLD.every) { st.queue = 0; lucky.push(m); } } return { lucky, extra:lucky.reduce((a, m) => a + m.sum * (TENFOLD.pay - 1), 0) }; }
// Keepsake Shelf (f23): je Stufe steht ein Fundstück auf dem Nähtisch und hebt den Verkaufspreis. st.shelf = gewählte Namen, freie Plätze füllt das seltenste
export const LURE = { Odd:.15, Rare:.25, Fabled:.4, 'Once in a Dream':.6 };
export function shelf(st) { const n = st.q.f23 || 0, own = KEEPSAKES.filter(k => (st.keep?.[k.name] || 0) > 0).map(k => k.name).reverse(), L = n ? (st.shelf || []).filter(x => own.includes(x)).slice(-n) : []; for (const x of own) if (L.length < n && !L.includes(x)) L.push(x); return L; }
export function place(st, name) { if (!st.q.f23 || !(st.keep?.[name] > 0)) return false; st.shelf = [...shelf(st).filter(x => x !== name), name].slice(-st.q.f23); return true; }
export const lure = st => shelf(st).reduce((a, x) => a + LURE[KEEPSAKES.find(k => k.name === x).rarity], 0);
// Die Werte für Werkstatt und Decke: wie derive, dazu was am Spielstand hängt
export function tuned(st) { const S = derive(st.q); S.value *= (1 + ATTIC.friend * (S.friends + (S.oldies || 0)) * friends(st)) * (1 + lure(st)) * (1 + (PET + (S.treats || 0)) * (st.pets?.length || 0)); if (st.best >= WISHES) S.regulars++; return S; }
// Ab dieser Ebene fragt immer ein Stammkunde etwas. Regulars (t6) macht mehr Platz auf dem Zettel
export const WISHES = 2;
