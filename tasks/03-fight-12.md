# 03 · Kampf, Runde 12: Überraschungen in der Nacht

## Fertig und geprüft
- Fünf Überraschungen (`game/fight/treats.js`): Goldener Ausreißer, Mondstrahl, Riese, Beuteregen, Parade.
  Höchstens eine je Nacht, nach 5 bis 12 s Spielzeit. Nacht 1 und 2 nie, Nacht 3 Gold, 5 Mondstrahl, 8 Riese,
  ab Nacht 9 rund 35 %, nie zweimal dieselbe. Nächte 4, 6 und 7 haben keine.
- Keine zusätzliche Zeit, keine Flicken nötig. Ohne `nights` läuft die Nacht Zug für Zug wie vorher (Test).
- Gold und Riese kommen mit auf die nächste Ebene, wenn man vorher hinabsteigt.
- Auftritt: eigener Klang, Satz oben, Bild am rechten Rand mit Restzeit-Ring, Pfeil am Bildrand
  (heute ist immer das ganze Zimmer sichtbar, der Pfeil ist also selten nötig).
- `N.comboTop` zählt die höchste Trefferserie der Nacht.
- Der Bot gibt die Nachtnummer mit und jagt, weicht aus, sammelt ein und stellt sich ins Licht.
- 310 von 310 Tests, `design/check.mjs` „Alles in Ordnung“. Bilder angesehen in 915x412 (x2) und 1280x720.

## Gemessen (Bot, 150 Nächte je Zelle, dieselbe Nacht mit und ohne, Mehr-Beute in %)
| | Ebene 1 | 6 | 11 | 16 |
|---|---|---|---|---|
| Gold | 16 | 20 | 15 | 13 |
| Mondstrahl | 11 | 14 | 8 | 0 |
| Riese | 6 | 26 | 32 | −7 |
| Beuteregen | 19 | 17 | 20 | 17 |
| Parade | 22 | 27 | 20 | 6 |

- Spielstände aus Bot-Läufen nach 6, 14, 28 und 55 Minuten.
- Unter dem Ziel von 15 bis 25 %: Mondstrahl (der Bot stellt sich nur grob ins Licht) und der Riese auf
  Ebene 1 und 16 (ihn umzuhauen kostet selbst Zeit). Auf Ebene 6 und 11 liegt der Riese darüber.
- Tempo über 8 Startwerte, zusammengeführter Stand: Ebene 25 nach 111,1 min ohne und 111,8 min mit Überraschungen,
  Nächte ohne Kauf 9,4 und 10,5 %. Einzelne Startwerte streuen stark (design/check: Ebene 25 nach 98 gegen 110 min).
- Bildzeit im Software-Browser mit und ohne Überraschung gleich (Mitte 20 bis 24 ms). Auf echtem Gerät nicht gemessen.

## Nicht geprüft
- Klänge (nur, dass jedes Ereignis einen auslöst), Gefühl beim Spielen mit dem Daumen.

## Nach dem Zusammenführen mit Chat 01
- `main.js` gibt `nights` und `lastTreat` schon mit. Eine echte Nacht 3 im fertigen Spiel geprüft: Gold kommt
  nach 5,4 s von selbst, das Bild am Rand sitzt neben den Zetteln.
- 318 von 318 Tests, design/check.mjs „Alles in Ordnung“.

## Wünsche an den Orchestrator
1. In `main.js` `if (N.treat?.shown) st.treat = N.treat.kind;` statt `if (N.treat)`: Endet die Nacht vor der
   Überraschung, soll ihre Art nicht als „zuletzt gesehen“ gelten.
2. `N.treat.done`: Gold/Riese besiegt, Mondstrahl/Parade mindestens einer erwischt, Regen zu Ende.
