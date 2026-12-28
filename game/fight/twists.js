// Dream Twists: freiwillige Regeln ab Ebene 30, höchstens eine aktiv. Hier stehen nur Daten; die Wirkung läuft über die
// benannten Werte in v. createNight bekommt die Kennung als `twist`, ohne Angabe gilt NONE und nichts ändert sich.
export const TWISTS = [
  { id:'bounce', name:'Everything Bounces', floor:30, text:'Getroffene Frets fliegen, prallen ab und rammen andere. Auch Nod prallt vom Rand zurück.',
    v:{ bounce:1, push:1.7, loot:1 } },
  { id:'tiny', name:'Tiny Frets', floor:30, text:'Ein Gewimmel: viel mehr Frets, dafür klein und nur halb so zäh.',
    v:{ swarm:2, quota:1.5, hp:.5, size:.68, loot:.65 } },
  { id:'huge', name:'One Huge Fret', floor:35, text:'Ab und zu kommt statt einer Schar ein riesiger Fret. Er ist zäh, platzt mit Wucht und trägt Perlen.',
    v:{ huge:.05, loot:1 } },
  { id:'magnet', name:'Magnet Moon', floor:40, text:'Alle Beute fliegt von selbst zu Nod. Die Frets zieht es auch zu ihm.',
    v:{ magnet:1, swarm:1.15, quota:1.15, loot:1.18 } },
  { id:'heavy', name:'Slow Hands, Hard Hits', floor:45, text:'Nod schlägt nur halb so oft, dafür weit, wuchtig und viel stärker.',
    v:{ aspd:.5, dmg:1.6, area:1.1, push:1.5, loot:.9 } },
  { id:'alarm', name:'Double Alarm', floor:35, text:'Zur Halbzeit steht ein Wecker im Zimmer. Triff ihn: 8 s Zugabe mit viel mehr Beute, bis dich etwas trifft.',
    v:{ alarm:1, loot:1 } }];
export const NONE = { loot:1, hp:1, size:1, swarm:1, quota:1, push:1 };
export const valuesOf = id => { const t = TWISTS.find(t => t.id === id); return t ? { ...NONE, ...t.v } : NONE; };
export const HUGE = { hp:9, z:2.3, loot:13, bead:.35, r:170, dmg:.12 };   // One Huge Fret
export const BONUS = { secs:8, loot:2.5 };                                    // Double Alarm
export const FLING = { time:.55, cork:.9, dmg:.2, pull:42, near:80 };      // Everything Bounces, Magnet Moon
