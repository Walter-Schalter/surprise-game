// Traumregeln (ab Ebene 126): je Fünfergruppe eine aus drei Vorschlägen oder keine. Gespeichert in st.rule = { [erste Ebene der Gruppe]: Kennung }.
// null heißt: gefragt und ohne Regel. Umwählen geht jederzeit. Die Wirkung steht in fight/rules.js.
import { RULES, offers, ruleFor } from '../fight/rules.js'; import { deep, groupStart, worldsAt } from '../fight/deep.js'; import { PLACES, view, dreamed } from './architect.js'; import { twist } from './twists-ui.js';
const mk = (t, cl, x) => { const e = document.createElement(t); if (cl) e.className = cl; if (x !== undefined) e.textContent = x; return e; };
// Beute je Minute gegenüber einer Nacht ohne Regel, in Prozent. Gemessen vom Kampf-Automaten (tasks/03-fight-9.md); der reine Beute-Faktor würde täuschen, weil manche Regeln mehr Frets bringen
export const GAIN = { bounce:35, tiny:25, huge:39, magnet:45, heavy:30, alarm:29, mirror:31, border:42, backwards:42, copycats:33, feathers:30, silent:43, lowgrav:33, golden:31 };
export const firstFloor = st => Math.max(1, Math.min(st.start, st.best + 1));
export const ruled = (st, floor = firstFloor(st)) => { const id = ruleFor(st.rule || {}, floor); return RULES.find(r => r.id === id) || null; };
export const canRule = st => deep(firstFloor(st));
export const span = floor => `Ebene ${groupStart(floor)} bis ${groupStart(floor) + 4}`;
// Vor der ersten Nacht einer Gruppe wird einmal gefragt, danach nie wieder
export const asks = st => canRule(st) && !(groupStart(firstFloor(st)) in (st.rule || {}));
export function choose(st, floor, id) { if (!deep(floor) || id && !offers(floor).includes(id)) return false; (st.rule ??= {})[groupStart(floor)] = id || null; return true; }
let ahead = false; // auch die nächste Gruppe lässt sich schon wählen, denn eine Nacht läuft oft hinüber
export function drawRuleTab(app, grid, small, card, { ask, redraw }) { const st = app.st, here = firstFloor(st); if (ask) ahead = false; const floor = groupStart(here) + (ahead ? 5 : 0), now = ruled(st, floor), t = twist(st, app.twists), bar = mk('div', 'paper rulebar'), pics = mk('div', 'duo'), txt = mk('div', 'grow'), own = dreamed(st).world, W = own ? [own] : worldsAt(floor);
  grid.setAttribute('role', 'radiogroup'); grid.setAttribute('aria-label', 'Traumregel für ' + span(floor)); small.textContent = ask ? 'Tippe eine Karte an, dann geht es los' : 'Gilt fünf Ebenen lang. Du kannst jederzeit umwählen';
  for (const w of W) pics.append(view(w)); txt.append(mk('b', '', span(floor)), mk('small', '', own ? `Dein Traum: ${PLACES[own]}` : W.map(w => PLACES[w]).join(' trifft '))); bar.append(pics, txt);
  if (!ask) { const g = mk('div', 'when'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Ebenen'); for (const next of [false, true]) { const s = groupStart(here) + (next ? 5 : 0), b = mk('button', 'soft', `${s} bis ${s + 4}`); b.type = 'button'; b.setAttribute('aria-pressed', ahead === next); b.onclick = () => { ahead = next; app.sound.play('tap'); redraw(); grid.querySelectorAll('.when button')[+next].focus({ preventScroll:true }); }; g.append(b); } bar.append(g); }
  grid.replaceChildren(bar, ...[...offers(floor).map(id => RULES.find(r => r.id === id)), null].map(r => { const b = card('radio', !ask && r === now, r, r ? r.name : 'Ohne Regel', r ? r.text : t ? `Dann gilt dein Dream Twist: ${t.name}.` : 'Alles bleibt, wie du es kennst.', () => { choose(st, floor, r?.id); app.sound.play(r ? 'pick' : 'tap'); app.save(); if (ask) return ask(b); redraw(); grid.querySelector('[aria-checked=true]').focus({ preventScroll:true }); }); if (r) b.querySelector('.grow').append(mk('em', '', `etwa +${GAIN[r.id]} % Beute`)); return b; })); }
