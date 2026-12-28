// Welche Start-Ebenen gibt es? Ebene 1 und nach je fünf geschafften Ebenen die nächste.
// Shortcut Hole (d9): zusätzlich 4, auf Stufe 2 noch 3 Ebenen vor der nächsten neuen.
export function starts(best, q = {}) {
  const s = [1]; for (let f = 5; f <= best; f += 5) s.push(f + 1);
  if (q.d9) { const f = best + 1 - (q.d9 > 1 ? 3 : 4); if (f > 1 && !s.includes(f)) s.push(f); }
  // Night Express (d15): noch näher an der nächsten neuen Ebene, auf Stufe 3 direkt dort
  if (q.d9 && q.d15) { const f = best + 1 - Math.max(0, 3 - q.d15); if (f > 1 && !s.includes(f)) s.push(f); }
  return s.sort((a, b) => a - b); }
