// Das Zimmer im Grafikspeicher: nur der sichtbare Ausschnitt, in Streifen gemalt. Das nächste Zimmer kann nebenbei entstehen, bevor man es betritt.
import { room, EDGE } from './room.js';
const SHAKE = 12; // Rand fürs Wackeln
export function createStage(G) {
  const gl = G.gl; let K = 1, cut = null, now = null, next = null; const T = {};
  function open(index) { const tex = gl.createTexture(); G.use(tex); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, cut.w, cut.h, 0, gl.RGB, gl.UNSIGNED_BYTE, null);
    return { index, tex, y:0, spr:{ x0:EDGE.x + cut.x / K, y0:EDGE.y + cut.y / K, w:cut.w / K, h:cut.h / K, u0:0, v0:0, u1:1, v1:1 } }; }
  function strip(o, h) { const q = Math.min(h, cut.h - o.y), v = room(K, o.index, { x:cut.x, y:cut.y + o.y, w:cut.w, h:q }); G.use(o.tex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, o.y, gl.RGB, gl.UNSIGNED_BYTE, v); v.width = 1; o.y += q; }
  const drop = o => { if (o) G.free(o.tex); return null; };
  // Ausschnitt passend zum Bildschirm; index = welches Zimmer gleich gebraucht wird
  T.fit = (k, V, index) => { const W = Math.round(EDGE.w * k), H = Math.round(EDGE.h * k), x = Math.max(0, Math.floor((V.x - SHAKE - EDGE.x) * k)), y = Math.max(0, Math.floor((V.y - SHAKE - EDGE.y) * k)), c = { x, y, w:Math.min(W, Math.ceil((V.x + V.w + SHAKE - EDGE.x) * k)) - x, h:Math.min(H, Math.ceil((V.y + V.h + SHAKE - EDGE.y) * k)) - y }; if (cut && k === K && c.x === cut.x && c.y === cut.y && c.w === cut.w && c.h === cut.h) return; now = drop(now); next = drop(next); K = k; cut = c; now = open(index); };
  T.lost = () => { const i = now?.index ?? 0; now = next = null; if (cut) now = open(i); };
  T.soon = index => { if (now?.index === index || next?.index === index) return; next = drop(next); next = open(index); };
  // Ein Streifen, h Bildpunkte hoch; true = nichts mehr zu tun
  T.step = h => { const o = now && now.y < cut.h ? now : next && next.y < cut.h ? next : null; if (!o) return true; strip(o, h); return false; };
  T.enter = index => { if (now?.index === index) return; now = drop(now); if (next?.index === index) { now = next; next = null; } else { next = drop(next); now = open(index); } };
  T.get = index => { T.enter(index); if (now.y < cut.h) strip(now, cut.h); return now; };
  return T; }
