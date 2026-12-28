// Spielstand: neu anlegen, umwandeln, sichern, übertragen.
export const VERSION = 1, KEY = 'thump-till-dawn';
export const fresh = () => ({ v:VERSION, era:2, id:Math.random().toString(36).slice(2, 10), rev:0, saved:0, played:0, nights:0, coins:0, beads:0, best:0, start:1, mats:{}, q:{}, keep:{}, dry:{}, paid:{}, wear:null, chests:[], seen:{}, stats:{ kills:0, whumps:0, pillows:0, earned:0, whole:0 }, set:{ sound:.7, music:.6, shake:1, flash:1, numbers:1 }, idle:0 });
const MIGRATE = {}; // { 1: s => { … auf Version 2 bringen … } }
const GONE = 's1 s2 s3 s4 s5 s6 s7 s8 s10'.split(' '); // herausgenommene Flicken: Der volle Preis kommt zurück
export function upgrade(s) { if (!s || typeof s !== 'object' || !(s.v >= 1)) return null; while (s.v < VERSION) { MIGRATE[s.v]?.(s); s.v++; } const f = fresh(), out = { ...f, ...s, era:s.era ?? 1 }; for (const k of ['stats', 'set', 'seen', 'mats', 'q', 'paid', 'keep', 'dry']) out[k] = { ...f[k], ...(s[k] || {}) }; for (const k of ['coins', 'beads', 'best', 'nights', 'played']) if (!Number.isFinite(out[k]) || out[k] < 0) out[k] = 0;
  for (const id of GONE) if (out.q[id]) { const p = out.paid[id] || [0, 0]; out.coins += p[0]; out.beads += p[1]; delete out.q[id]; delete out.paid[id]; } if (out.fav) out.fav = out.fav.filter(id => !GONE.includes(id)); return out; }
const sum = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
const b64 = u => { let s = ''; for (const b of u) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, un64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (u, S) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
// Übertragungs-Code: gepackt, mit Prüfsumme gegen Tippfehler
export async function toCode(s) { const t = JSON.stringify(s), z = await pipe(new TextEncoder().encode(t), new CompressionStream('deflate-raw')); return 'TTD1.' + b64(z) + '.' + sum(t); }
export async function fromCode(code) { const m = String(code).replace(/\s+/g, '').match(/TTD1\.([\w-]+)\.(\w+)/); if (!m) return null; try { const t = new TextDecoder().decode(await pipe(un64(m[1]), new DecompressionStream('deflate-raw'))); return sum(t) === m[2] ? upgrade(JSON.parse(t)) : null; } catch { return null; } }
// Drei Sicherungen im Wechsel. Ist eine kaputt, gilt die nächstjüngere.
export function store(ls) { const read = k => { try { const j = JSON.parse(ls.getItem(k)); return j && sum(JSON.stringify(j.s)) === j.c ? upgrade(j.s) : null; } catch { return null; } };
  return { broken:() => [0, 1, 2].some(i => { try { return ls.getItem(KEY + i); } catch { return false; } }) && ![0, 1, 2].some(i => read(KEY + i)), load() { return [0, 1, 2].map(i => read(KEY + i)).filter(Boolean).sort((a, b) => b.rev - a.rev)[0] || null; },
    save(s) { s.rev++; s.saved = Date.now(); const t = JSON.stringify(s); try { ls.setItem(KEY + s.rev % 3, `{"c":"${sum(t)}","s":${t}}`); return true; } catch { return false; } },
    wipe() { for (let i = 0; i < 3; i++) try { ls.removeItem(KEY + i); } catch {} } }; }
