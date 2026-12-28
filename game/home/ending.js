// Das freiwillige Ende, Teil 1: fünf Sätze der Kunden und das Kissen, das keiner bestellt hat. Entwurf: tasks/ende.md. Erst ab Welt 5.
// Gemerkt wird nur in st.seen: lines (gehörte Sätze), nod (Kissen liegt im Regal), morning (Morgen gesehen), day (Vorhang offen). Kein Kampfwert hängt daran.
import { WORLDS } from '../core/data.js'; import { part, ink, el } from '../art/pen.js'; import { icon } from '../art/sprites.js'; import { pillow } from '../art/nod.js';
const mk = (t, cl, x) => { const e = document.createElement(t); if (cl) e.className = cl; if (x !== undefined) e.textContent = x; return e; };
export const END = 125;
// Ab Ebene 105 alle fünf Ebenen einer, in der Reihenfolge der ersten fünf Stammkunden
export const LINES = ['Ich kannte mal ein Kind mit so einer Mütze.', 'Es wollte nie ins Bett. Und dann nie wieder raus.', 'Es hatte einen Teddy mit Knopfauge.', 'Es hat gesagt: nur noch eine Nacht.', 'Hast du eigentlich mal ausgeschlafen, Nod?'];
const RESTED = ['Ich hab von Wolken geträumt.', 'Heute bin ich vor dem Wecker wach geworden.', 'Neun Stunden! Am Stück!', 'Danke, Nod. Du siehst auch gut aus.', 'Dein Kissen riecht nach Sonntag.', 'Ich hab sogar das Frühstück verschlafen.'];
export const line = (st, worlds = WORLDS) => { const i = st.seen.lines || 0; return worlds > 4 && i < LINES.length && st.best >= 105 + i * 5 ? { who:i, text:LINES[i] } : null; };
export const heard = st => { st.seen.lines = (st.seen.lines || 0) + 1; };
// Nach dem Morgen bedankt sich ab und zu jemand
export const thank = (st, who, rnd = Math.random) => st.seen.morning && rnd() < .25 ? { who, text:RESTED[Math.floor(rnd() * RESTED.length)], extra:true } : null;
export const invited = (st, worlds = WORLDS) => worlds > 4 && st.best >= END && !st.seen.nod;
// Nods eigenes Kissen, Ursprung in der Mitte: das gestreifte vom Anfang, mit Stern und Zettel
export function drawOwn(c) { c.save(); c.translate(-33, -2); pillow(c, 'plain'); c.restore(); part(c, 'M0-17L5-6L17-5L8 3L11 15L0 8L-11 15L-8 3L-17-5L-5-6Z', { f:'#ffd98a', l:'#6d4218', w:2.400, s:[['M2-20H20V18H-4Z', '#eeb14e']] }); ink(c, 'M30-20Q38-14 37-4', '#b95845', 2.400); part(c, 'M28-4L47-6L49 10L30 12Z', { f:'#fbf1da', l:'#5b4a44', w:2, s:[['M33 1L44 0M34 6L42 5', '#a08a62', 1.600]] }); }
export const ownIcon = px => icon(drawOwn, -52, -38, 104, 76, px);
// Zwei gleich große Knöpfe, keiner leuchtet. done(true) = hinlegen
export function inviteCard(app, box, done) { const w = mk('div', 'recipe master invite'), s = mk('div', 'paper sheet'), pic = mk('div', 'pic'), acts = mk('div', 'pickone'), before = document.activeElement; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Ein Kissen für Nod'); w.onpointerdown = e => e.stopPropagation(); s.style.setProperty('--d', '0s'); s.style.setProperty('--r', '0deg'); pic.append(ownIcon(190));
  const go = lie => { app.st.seen.nod = 1; app.save(); app.sound.play(lie ? 'sew' : 'tap'); w.remove(); before?.isConnected && before.focus({ preventScroll:true }); done(lie); };
  for (const [text, lie] of [['Hinlegen', true], ['Noch nicht', false]]) { const b = mk('button', 'soft', text); b.type = 'button'; b.onclick = e => { e.stopPropagation(); go(lie); }; acts.append(b); }
  w.onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); go(false); } }; s.append(mk('em', '', 'Das hat keiner bestellt'), pic, mk('b', '', '„Für Nod“'), mk('p', '', 'Es liegt auch später noch im Regal. Danach geht alles weiter wie vorher.'), acts); w.append(mk('div', 'rays soft'), s); box.append(w); s.tabIndex = -1; s.focus({ preventScroll:true }); }
