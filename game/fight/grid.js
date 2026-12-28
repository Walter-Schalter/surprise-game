// Abstand halten, damit niemand übereinander steht. Gerechnet wird auf festen Zahlenfeldern, je Schritt entsteht nichts Neues.
// Im großen Gedränge läuft die Nachbarsuche über ein Raster: jeder Fret steht in einem Feld und wird nur mit den Feldern
// ringsum verglichen. Jedes Feld merkt sich seine Frets als Bits, so kommen die Nachbarn von selbst in der Reihenfolge der
// Liste: das Ergebnis ist bis aufs letzte Bit dasselbe wie beim Vergleich „jeder mit jedem“. Bis GRID Frets ist dieser
// einfache Vergleich schneller (gemessen), darüber das Raster.
export const GRID = 128;
const CW = 48, CH = 32, COLS = 28, ROWS = 18, CELLS = COLS * ROWS, Y0 = 208; // Felder; was außerhalb liegt, zählt zum Rand
const NEAR = 2000, RX = 45, RY = 30, SLACK = 12, SLACKY = 8; // so nah wird geschoben; so weit darf sich der Suchende bewegen, bevor neu gesucht wird
const col = x => { const c = x / CW | 0; return c < 0 ? 0 : c >= COLS ? COLS - 1 : c; }, row = y => { const r = (y - Y0) / CH | 0; return r < 0 ? 0 : r >= ROWS ? ROWS - 1 : r; };
let words = 0, size = 0, bits, X, Y, glue, still, cell;
function grow(n) { words = Math.ceil(Math.max(256, n * 2) / 32); size = words * 32; bits = new Int32Array(CELLS * words); X = new Float64Array(size); Y = new Float64Array(size); glue = new Float64Array(size); still = new Uint8Array(size); cell = new Int32Array(size); }

export function separate(foes) {
  const n = foes.length; if (n < 2) return; if (n > size) grow(n);
  if (n < GRID) return all(foes, n);
  const W = (n + 31) >> 5; // so viele Wörter sind belegt
  for (let i = 0; i < n; i++) { const e = foes[i]; X[i] = e.x; Y[i] = e.y; glue[i] = e.glue || 0; still[i] = e.par ? 2 : e.st === 'rush' ? 1 : 0;
    if (still[i] !== 2) { const c = row(e.y) * COLS + col(e.x); cell[i] = c; bits[c * words + (i >> 5)] |= 1 << (i & 31); } } // Zug-Frets schieben nicht und werden nicht geschoben
  for (let i = 0; i < n; i++) {
    if (still[i]) continue; // wer gerade angreift, schiebt selbst nicht (wird aber geschoben)
    let ax = X[i], ay = Y[i], from = i + 1; const g = glue[i];
    while (from < n) {
      const gx = ax, gy = ay, c0 = col(ax - RX - SLACK), c1 = col(ax + RX + SLACK), r0 = row(ay - RY - SLACKY), r1 = row(ay + RY + SLACKY); let again = n;
      for (let w = from >> 5; w < W && again === n; w++) {
        let m = 0; for (let r = r0; r <= r1; r++) for (let at = (r * COLS + c0) * words + w, c = c0; c <= c1; c++, at += words) m |= bits[at];
        if (w === from >> 5) m &= -1 << (from & 31);
        while (m) {
          const low = m & -m, j = (w << 5) + 31 - Math.clz32(low); m ^= low;
          const dx = X[j] - ax; if (dx > 46 || dx < -46 || g && g === glue[j]) continue;
          const dy = (Y[j] - ay) * 1.5, d = dx * dx + dy * dy; if (!(d < NEAR && d > .01)) continue;
          const q = Math.sqrt(d), s = (44.7 - q) * .05 / q; ax -= dx * s; X[j] += dx * s; ay -= dy * s * .5; Y[j] += dy * s * .5;
          const to = row(Y[j]) * COLS + col(X[j]); if (to !== cell[j]) { bits[cell[j] * words + w] &= ~low; bits[to * words + w] |= low; cell[j] = to; }
          if (ax - gx > SLACK || gx - ax > SLACK || ay - gy > SLACKY || gy - ay > SLACKY) { again = j + 1; break; } } }
      from = again; }
    X[i] = ax; Y[i] = ay; const to = row(ay) * COLS + col(ax); if (to !== cell[i]) { const w = i >> 5, b = 1 << (i & 31); bits[cell[i] * words + w] &= ~b; bits[to * words + w] |= b; cell[i] = to; } }
  // zurückschreiben und nur die belegten Felder wieder leeren
  for (let i = 0; i < n; i++) if (still[i] !== 2) { const e = foes[i]; e.x = X[i]; e.y = Y[i]; bits.fill(0, cell[i] * words, cell[i] * words + W); } }

// Jeder mit jedem
function all(foes, n) {
  for (let i = 0; i < n; i++) { const e = foes[i]; X[i] = e.x; Y[i] = e.y; glue[i] = e.glue || 0; still[i] = e.par ? 2 : e.st === 'rush' ? 1 : 0; }
  for (let i = 0; i < n; i++) {
    if (still[i]) continue;
    let ax = X[i], ay = Y[i]; const g = glue[i];
    for (let j = i + 1; j < n; j++) {
      const dx = X[j] - ax; if (dx > 46 || dx < -46 || still[j] === 2 || g && g === glue[j]) continue;
      const dy = (Y[j] - ay) * 1.5, d = dx * dx + dy * dy; if (!(d < NEAR && d > .01)) continue;
      const q = Math.sqrt(d), s = (44.7 - q) * .05 / q; ax -= dx * s; X[j] += dx * s; ay -= dy * s * .5; Y[j] += dy * s * .5; }
    X[i] = ax; Y[i] = ay; }
  for (let i = 0; i < n; i++) if (still[i] !== 2) { const e = foes[i]; e.x = X[i]; e.y = Y[i]; } }
