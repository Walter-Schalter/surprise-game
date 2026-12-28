// Der Dachboden wächst: ab diesen Ebenen steht etwas Neues da, und jedes Stück macht die Arbeit flotter. Bilder in art/loft-grow.js.
export const GROW = [
  { floor:3, id:'lamps', x:420, name:'Lichterkette', text:'So findet dich die Kundschaft schneller.', buy:1.3 },
  { floor:5, id:'old', x:640, name:'Zweite Nähmaschine', text:'Die war die ganze Zeit unter der Plane!', sew:1.7 },
  { floor:8, id:'runner', x:900, name:'Weicher Läufer', text:'Darauf flitzt Nod durchs Zimmer.', walk:1.15 },
  { floor:10, id:'stall', x:300, name:'Großer Stand', text:'Mehr Platz, mehr Kundschaft auf einmal.', buy:1.5 },
  { floor:13, id:'bear', x:760, name:'Ein Helfer', text:'Er trägt Kissen von der Bank zum Stand.' },
  { floor:18, id:'stove', x:1760, name:'Bollerofen', text:'Mit warmen Fingern näht es sich schneller.', sew:1.5 },
];
export const has = (st, id) => st.best >= GROW.find(g => g.id === id).floor;
export const boost = (st, k) => GROW.reduce((a, g) => st.best >= g.floor && g[k] ? a * g[k] : a, 1);
// Was seit dem letzten Mal dazukam. Wer mit einem alten Stand kommt, sieht nur das Neueste
export function news(st) { const n = GROW.filter(g => st.best >= g.floor).length, was = st.seen.grow ?? 0; st.seen.grow = n; return n > was ? GROW[n - 1] : null; }
export const nextGrow = st => GROW.find(g => g.floor > st.best) || null;
