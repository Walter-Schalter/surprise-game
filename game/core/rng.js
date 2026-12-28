// Zufall mit Startwert: gleicher Startwert, gleiche Nacht. Wichtig für Tests.
export function rng(seed = 1) { let s = (seed >>> 0) || 1; const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.range = (a, b) => a + (b - a) * r(); r.pick = a => a[r() * a.length | 0]; r.chance = p => r() < p; return r; }
