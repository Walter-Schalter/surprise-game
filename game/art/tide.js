// Flut der dritten Welt: Wasser über dem ganzen Boden, ausgespart sind Inseln, Mauseloch und Truhe.
// Vier Wasserstände werden je Ebene einmal gemalt und beim Steigen ineinander geblendet. So bleibt es im Spiel bei ein bis zwei großen Flächen.
import { part, ink, el, P } from './pen.js'; import { LOW, cutEdge } from './edges.js'; import { lagoonSide } from './rooms3.js';
const X = -200, Y = 160, W = 1680, H = 680, K = .5, STEPS = 4, TAU = 6.2832, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const FLAT = 1.3, HOLE = { x:640, y:455, r:70 }, CHEST = 105; // wie in fight/world3.js
// Rand einer trockenen Stelle, leicht gewellt; grow vergrößert sie, solange das Wasser noch niedrig steht
function shore(o, i, grow) { let d = ''; for (let j = 0; j <= 22; j++) { const pt = a => { const q = o.r + grow + Math.sin(a * 5 + i * 2) * 4 + Math.sin(a * 3 + i) * 4; return [o.x + Math.cos(a) * q, o.y + Math.sin(a) * q / FLAT]; }, a = j / 22 * TAU, [x, y] = pt(a); if (!j) d = `M${x} ${y}`; else { const [mx, my] = pt(a - TAU / 44), [px, py] = pt(a - TAU / 22); d += `Q${mx * 2 - (px + x) / 2} ${my * 2 - (py + y) / 2} ${x} ${y}`; } } return d + 'Z'; }
// Kreidezeichnung mitten auf der Insel: So sieht man auch bei Ebbe, wo es trocken bleibt
const SIGNS = [
  c => { ink(c, 'M-4 18C-1 4 1-6 7-18', '#fff', 3.4); ink(c, 'M7-18C-4-30-18-26-24-16M7-18C2-34-8-38-18-36M7-18C18-32 30-28 34-18M7-18C12-34 22-38 30-36', '#fff', 3.2); ink(c, 'M-24 20Q0 10 24 20', '#fff', 3.2); },
  c => { ink(c, 'M0-26l7.500 16 17.500 2-13 12 3.500 17.500-15.500-8.500-15.500 8.500 3.500-17.500-13-12 17.500-2Z', '#fff', 3.2); },
  c => { ink(c, 'M-26 6H26L16 20H-16ZM0 6V-28M0-26L20 0H0M-4-20L-18 0H-4', '#fff', 3.2); },
  c => { ink(c, 'M-26 0C-14-18 10-18 20 0C10 18-14 18-26 0ZM20 0L34-13V13ZM-12-4V-3.500M-2-9Q5 0-2 9', '#fff', 3.2); }];
function paint(isles, chest, side) {
  const v = document.createElement('canvas'), w = W * K, h = H * K; v.width = w * 2; v.height = h * 2 + 160; const c = v.getContext('2d'), dry = [...isles, { ...HOLE }, ...(chest ? [{ x:chest.x, y:chest.y, r:CHEST }] : [])];
  for (let s = 0; s < STEPS; s++) { c.save(); c.translate(s % 2 * w, (s / 2 | 0) * h); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.scale(K, K); c.translate(-X, -Y);
    const g = c.createLinearGradient(0, Y, 0, Y + H); g.addColorStop(0, 'rgba(74,132,154,.52)'); g.addColorStop(.5, 'rgba(66,122,150,.46)'); g.addColorStop(1, 'rgba(46,92,130,.6)'); c.fillStyle = g; let top = `M${X} ${178 + (side ? LOW : 0)}`; for (let x = X; x < X + W; x += 60) top += 'q15-5 30 0t30 0'; c.fill(P(top + `V${Y + H}H${X}Z`)); ink(c, top, 'rgba(222,240,240,.5)', 3);
    c.strokeStyle = 'rgba(206,234,238,.16)'; c.lineWidth = 2.600; c.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = X + (i * 379 % W), y = 200 + (i * 223 % (H - 60)), q = 16 + i % 4 * 8; c.stroke(P(`M${x} ${y}q${q / 2} -6 ${q} 0t${q} 0`)); }
    const grow = (STEPS - 1 - s) * (STEPS - 1 - s) * 34 + (STEPS - 1 - s) * 20; dry.forEach((o, i) => { const q = o === dry[isles.length] ? 0 : grow; c.strokeStyle = 'rgba(196,232,234,.2)'; c.lineWidth = 26; c.lineJoin = 'round'; c.stroke(P(shore(o, i, q + 9))); c.strokeStyle = 'rgba(214,240,240,.3)'; c.lineWidth = 11; c.stroke(P(shore(o, i, q + 4))); });
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; dry.forEach((o, i) => c.fill(P(shore(o, i, o === dry[isles.length] ? 0 : grow)))); if (side) cutEdge(c, side, 5 + s * 3); c.globalCompositeOperation = 'source-over'; c.restore(); }
  // Kreideinseln und Schaumrand als eigene Bilder darunter
  isles.forEach((o, i) => { c.save(); c.translate(i * 200 + 100, h * 2 + 80); c.scale(.62, .62); const e = { x:0, y:0, r:o.r }; c.lineCap = c.lineJoin = 'round'; c.setLineDash([15, 11]); c.strokeStyle = 'rgba(250,244,230,.8)'; c.lineWidth = 3.600; c.stroke(P(shore(e, i, -12))); c.setLineDash([]); c.globalAlpha = .8; c.save(); c.scale(1, .82); SIGNS[i % 4](c); c.restore(); c.globalAlpha = 1; c.restore(); }); return v; }
export function createTide(G) {
  let tex = null, key = '', mark = '', on = false, isles = [], chest = null, lvl = 0, t = 0, warn = 0, sw = 1, sh = 1; const T = { level:0 };
  const cut = (x, y, w, h, x0, y0, W2, H2) => ({ x0, y0, w:W2, h:H2, u0:x / sw, v0:y / sh, u1:(x + w) / sw, v1:(y + h) / sh });
  // Tiefe an einer Stelle: 0 trocken, 1 knöcheltief
  const inside = (x, y, o, r) => Math.hypot(x - o.x, (y - o.y) * FLAT) < r;
  T.wet = (x, y) => { if (lvl < .5 || !on) return 0; if (inside(x, y, HOLE, HOLE.r) || chest && inside(x, y, chest, CHEST)) return 0; for (const o of isles) if (inside(x, y, o, o.r)) return 0; return lvl; };
  T.reset = () => { warn = 0; };
  T.warn = secs => { warn = secs || 2; };
  T.free = () => { key = ''; if (tex && G.gl.isTexture(tex)) G.free(tex); tex = null; };
  // Neue Ebene: einmal malen. Verschwindet die Truhe, wird erst bei der nächsten Ebbe neu gemalt
  T.update = (N, dt) => { t += dt; warn = Math.max(0, warn - dt); on = !!N?.isles?.length; if (!on) { lvl = 0; T.level = 0; if (tex) T.free(); return; } lvl = N.tide || 0; T.level = lvl; const place = N.floor + ':' + N.isles[0].x + ':' + N.isles[0].y + ':' + N.isles.length, k = place + (N.chest ? 'c' : ''); if (k !== key && (place !== mark || !tex || lvl === 0)) { if (tex) G.free(tex); isles = N.isles; chest = N.chest ? { x:N.chest.x, y:N.chest.y } : null; const v = paint(isles, chest, lagoonSide(N.env || N.floor)); sw = v.width; sh = v.height; tex = G.texture(v); key = k; mark = place; } };
  // Unter allen Figuren. Danach muss wieder das Sammelbild gewählt werden
  T.draw = main => { if (!on || !tex) return; const w = W * K, h = H * K; G.use(tex);
    const call = warn > 0 ? .5 + .5 * Math.sin(t * 9) : 0; isles.forEach((o, i) => { const q = 1 + call * .03; const X2 = Math.min(100, Math.ceil(o.r * .62)), Y2 = Math.min(80, Math.ceil(o.r / FLAT * .62)); G.at(cut(i * 200 + 100 - X2, h * 2 + 80 - Y2, X2 * 2, Y2 * 2, -X2 / .62, -Y2 / .62, X2 * 2 / .62, Y2 * 2 / .62), o.x, o.y, q, q, 0, .62 + call * .38); }); // nur so groß wie die Kreidezeichnung, der leere Rand kostet sonst Zeichenzeit
    const early = warn > 0 && lvl === 0 ? cl((2 - warn) * 1.2) * .5 : 0, q = lvl > 0 ? .6 + lvl * (STEPS - 1.600) : 0, a = lvl > 0 ? Math.min(STEPS - 1, q) : 0, i = Math.min(STEPS - 2, a | 0), f = a - i, frame = (j, al) => { if (al > .01) G.at(cut(j % 2 * w, (j / 2 | 0) * h, w, h, X, Y, W, H), 0, 0, 1, 1, 0, al); };
    if (lvl > 0) { const base = cl(lvl * 4); if (f < .99) frame(i, base * (f > 0 ? 1 - f * f : 1)); if (f > .01) frame(i + 1, base * (f > .99 ? 1 : 1 - (1 - f) ** 2)); } else if (early) frame(0, early); G.use(main); };
  // Bewegtes Glitzern und Wellenringe auf dem Wasser, aus dem Sammelbild
  T.ripples = S => { if (lvl < .05) return; for (let i = 0; i < 16; i++) { const u = (t * .16 + i * .618) % 1, n = Math.floor(t * .16 + i * .618), x = 60 + ((i * 331 + n * 197) % 1160), y = 262 + ((i * 173 + n * 89) % 430); if (T.wet(x, y) < .4) continue; const s = Math.sin(u * 3.1416); G.at(S.ripple, x + u * 26, y, .7 + u * .5, undefined, 0, s * .7 * lvl); }
    if (lvl > .8) isles.forEach((o, i) => { const b = 1.035 + Math.sin(t * 1.7 + i * 1.500) * .022; G.push(o.x, o.y, o.r / 100 * b, o.r / 100 / FLAT * b); for (let j = 0; j < 12; j++) G.at(S.foam, 0, 0, 1, 1, j * TAU / 12 + t * .04, .75 * cl(lvl * 5 - 4)); G.pop(); }); };
  // Ring um Füße, die im Wasser stehen
  T.wade = (S, x, y, z, seed = 0, move = 0) => { const d = T.wet(x, y); if (d < .3) return; G.at(S.wade, x, y, z * (1 + Math.sin(t * 3 + seed) * .04), z, 0, d); if (move > .3) { const u = (t * 1.500 + seed * .37) % 1; G.at(S.wake, x, y, z * (.9 + u * .7), z * (.9 + u * .7), 0, (1 - u) * .7 * d * move); } };
  return T; }
export function bakeTide(a) {
  a('ripple', -24, -8, 48, 16, c => { ink(c, 'M-20 2Q-10-5 0 2T20 2', 'rgba(226,244,244,.85)', 2.600); ink(c, 'M-8 6.500Q-2 3 6 6.500', 'rgba(226,244,244,.45)', 2); });
  a('foam', 76, -28, 32, 56, c => { c.beginPath(); c.moveTo(0, 0); c.lineTo(120, -120 * Math.tan(Math.PI / 12) - .3); c.lineTo(120, 120 * Math.tan(Math.PI / 12) + .3); c.clip(); let d = ''; for (let i = -10; i <= 10; i++) { const q = i / 10 * .3, r = 98 + Math.cos(i / 10 * 3.1416 * 2) * 2.500; d += (d ? 'L' : 'M') + Math.cos(q) * r + ' ' + Math.sin(q) * r; } ink(c, d, 'rgba(240,250,248,.9)', 3); });
  // Wasser vor den Füßen: untere Hälfte deckt, heller Saum darum
  a('wade', -34, -12, 68, 24, c => { c.save(); c.beginPath(); c.rect(-40, -3, 80, 30); c.clip(); c.fillStyle = 'rgba(86,142,164,.86)'; c.fill(el(0, -2, 25, 8.500)); c.restore(); ink(c, 'M-26-3C-24 5-10 8 0 8S24 5 26-3', 'rgba(232,247,247,.9)', 2.200); ink(c, 'M-31-1C-29 2-27 4-24 5.500M31-1C29 2 27 4 24 5.500', 'rgba(232,247,247,.55)', 1.800); });
  a('wake', -40, -16, 80, 32, c => { c.strokeStyle = 'rgba(232,247,247,.8)'; c.lineWidth = 2; c.stroke(el(0, 0, 34, 12)); });
  // Kreide: ein Strichstück, Zählstriche, Staub; dazu Tropfen und goldene Fluse
  a('chalkline', -22, -5, 44, 10, c => { ink(c, 'M-17 0Q0-1.500 17 0', 'rgba(250,246,236,.8)', 5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(0,0,0,.7)'; c.fill(el(-18 + i * 1.450, (i * 7 % 6) - 3, .9, .7)); } });
  a('tally', -4, -10, 8, 20, c => { ink(c, 'M1-6L-1 6', '#3a3648', 5.500); ink(c, 'M1-6L-1 6', '#fbf6ea', 3); });
  a('drop', -6, -10, 12, 18, c => part(c, 'M0-8C4-2 4.500 1 3.500 3C2 6-2 6-3.500 3C-4.500 1-4-2 0-8Z', { f:'#b4d9e2', l:'#3f6478', w:1.800, s:[[el(-1, 1, 1.100, 1.800), '#f2fbfc']] }));
  a('mote', -15, -15, 30, 30, c => part(c, 'M-10 3C-13-3-8-9-3-8C1-12 9-9 8-4C13-2 12 5 7 6C4 11-4 10-6 7C-9 8-11 6-10 3Z', { f:'#f3cf72', l:'#8a5a20', w:2.200, s:[['M-13 7C0 7 8 1 10-9H15V13H-13Z', '#d6a141'], [el(-3, -4, 3.200, 1.900, -.3), '#fff3c4'], ['M-3 3Q2-1 5 2', '#a9762a', 1.600]] }));
  a('surf', -30, -52, 66, 104, c => { const d = 'M-14-46C10-44 28-24 30 0C28 24 10 44-14 46C2 32 8 16 6 0C8-16 2-32-14-46Z'; part(c, d, { f:'#7fb3c4', l:'#33566e', w:2.600, s:[['M-6-50C10-30 16-16 14 0C16 16 10 30-6 50L-24 50V-50Z', '#a9d2da'], ['M6-34C18-22 23-10 23 0S18 22 6 34', '#f1fafa', 3.400]] }); for (const [x, y, r] of [[29, -14, 4], [32, 6, 3.200], [24, 28, 4]]) part(c, el(x, y, r), { f:'#f1fafa', l:'#33566e', w:1.700 }); }); }
