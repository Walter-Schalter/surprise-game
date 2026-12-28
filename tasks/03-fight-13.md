# 03 · Kampf, Runde 13: Frets adoptieren

## Fertig und geprüft
- `createNight({ adopt, home })`. Bei `adopt: true` legt sich frühestens nach 6 s ein ganz normaler Fret, dessen
  Art nicht in `home` ist, beim letzten Schlag schlafen statt zu platzen (`game/fight/adopt.js`).
  In so einer Nacht gibt es keine Überraschung (auch nicht die festen in Nacht 3, 5, 8).
- Er gähnt, setzt sich, schläft mit „z“ und weichem Lichtkreis, leiser eigener Klang. Er ist kein Gegner mehr:
  unverwundbar, greift nicht an, blockiert weder Schlag noch Falltür, zählt als besiegt. Er wirft keine Beute ab.
- 0,5 s bei ihm stehen: Er liegt auf Nods Mütze und fährt mit, auch durch die Falltür. `N.adopted` = Art.
  Ereignis `{ k:'adopt', stage:'sleep'|'take', kind }`, Text einmal, Pfeil am Bildrand, solange er draußen ist.
- Liegen gelassen (auch: ohne ihn hinabgestiegen): nichts passiert, `N.adopted` bleibt `null`.
- Bot nimmt ihn mit: in 200 Nächten 194-mal eingeschlafen, 189-mal mitgenommen, im Mittel nach 10,0 s.
- 322 von 322 Tests, `design/check.mjs` „Alles in Ordnung“. Bilder in 915x412 (x2) und 1280x720 angesehen.

## Nicht geprüft
- Klang (nur, dass das Ereignis einen auslöst). Die Bilder nur mit der ersten Fret-Art.
- Im Browser wurde der letzte Schlag für die Bilder per Skript ausgelöst.
