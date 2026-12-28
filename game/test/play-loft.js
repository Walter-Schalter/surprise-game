// Automat für den Dachboden: läuft zum nächsten Ziel und hält den Knopf. app.autoLoft = import('./test/play-loft.js').auto
import { SPOTS, action } from '../home/loft-sim.js';
export const auto = (L, n) => { const d = SPOTS[n] - L.x, a = action(L); if (Math.abs(d) > 30) return { x:Math.sign(d), hold:false, tap:false }; return { x:0, hold:!!a, tap:a === 'quilt' || a === 'bed' || a === 'ask' }; };
