// Night Terror Pact (n14): freiwillige Erschwernisse, je Stufe des Flickens darf eine mehr gleichzeitig gelten.
// Jede erhöht die Beute. createNight bekommt die Kennungen als `pact: [...]`; ohne Angabe ändert sich nichts.
export const PACTS = [
  { id:'thick', name:'Thick Skins', text:'Frets sind ein Drittel zäher.', v:{ hp:1.35 } },
  { id:'swift', name:'Quick Feet', text:'Frets laufen schneller und holen öfter aus.', v:{ speed:1.25 } },
  { id:'crowd', name:'Full House', text:'Mehr Frets auf einmal.', v:{ spawn:1.3, crowd:1.3 } },
  { id:'short', name:'Short Night', text:'Die Nacht ist 3 Sekunden kürzer.', v:{ secs:-3 } },
  { id:'light', name:'Light Sleeper', text:'Ein Treffer kostet doppelt so viel Schlaf.', v:{ cost:2 } }];
export const PACT_LOOT = 1.25;
const NONE = { list:[], loot:1, hp:1, speed:1, spawn:1, crowd:1, secs:0, cost:1 };
export function pactOf(ids, level = 0) {
  const list = (ids || []).filter((id, i) => PACTS.some(p => p.id === id) && ids.indexOf(id) === i).slice(0, level);
  return list.length ? Object.assign({ ...NONE }, ...list.map(id => PACTS.find(p => p.id === id).v), { list, loot:PACT_LOOT ** list.length }) : NONE; }
