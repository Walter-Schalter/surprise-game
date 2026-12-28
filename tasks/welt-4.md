# Welt 4 (Ebene 76–100) · gemeinsame Vorgabe
Nur für Entwickler, dem Besitzer nichts davon erzählen. Leitidee: `design/SPOILERS.md` (Upside-Down Playground, Schwung).

**Schalter** wie bei Welt 3: `TTD_WORLDS=4` bzw. `?worlds=4`, `WORLDS` nicht ändern. Materialien und Rezepte stehen in `core/data.js`. Mit weniger Welten darf sich nichts ändern.

| ab Ebene | Kennung | Fret | Material | Verhalten (Kampf) | Erscheinung (Bild) |
|---|---|---|---|---|---|
| 76 | `leafling` | Leafling | Leaves | trudelt im Zickzack, sammelt sich zu Laubhaufen, die beim ersten Treffer auseinanderstieben | buntes Herbstblatt mit Stielbeinchen |
| 81 | `dandel` | Dandel | Seed Down | pustet Schirmchen, die langsam herabschweben und sich wegschlagen lassen | Pusteblume mit Zopf, wird mit jedem Pusten kahler |
| 86 | `kitebat` | Kitebat | Sailcloth | kreist oben, stürzt an seiner Schnur herab und wird zurückgezogen | Fledermaus als Papierdrachen mit Schleifenschwanz |
| 91 | `ropeworm` | Ropeworm | Rope | hängt sich an Nachbarn und schwingt mit ihnen, reißt beim WHUMP | Springseil mit zwei Griffen als Kopf und Schwanz |
| 96 | `balloony` | Balloony | Rubber | bläst sich auf, steigt, plumpst herab und federt zweimal | Luftballon mit Knotenfüßchen |

- **Weltregel:** Zwei große Schaukeln fegen im Takt durchs Bild (`N.seats = [{ x, dir, u }]`, Takt 6 s, Bahn 1,5 s vorher am Boden sichtbar). Sie stoßen Frets weit weg mit Schaden und geben Nod, wenn er mitläuft, einen Schubs mit Tempo. Trifft sie Nod von vorn, schiebt sie ihn nur zur Seite, kein Schaden. Mauseloch und Truhe bleiben frei.
- **Alte Frets**: dezente Verkleidung (Matschhose, Sandeimer als Helm, Pflaster). Mischung wie gehabt.
- **Räume 16 bis 20** (Index 15 bis 19): Der Spielplatz steht kopf, Himmel unten, Wiese oben. Trotzdem gleiches Bilderbuch, Nacht und warmes Licht. Der Boden bleibt klar lesbar.
- **Kissen-Wirkungen:** Leaves: Treffer wirbeln einen Laubkreis auf, der kurz weiter trifft. Seed Down: Besiegte lassen Schirmchen steigen, die auf Starke herabfallen. Sailcloth: je länger Nod läuft, desto weiter der nächste Schlag. Rope: das Kissen schwingt nach, ein zweiter leichter Treffer in Gegenrichtung. Rubber: Weggestoßene hüpfen und treffen, wo sie landen.

## Felder zwischen Kampf und Bild (Vorschlag von Chat 02, gilt für beide)
Fehlt ein Feld, wird nichts gezeichnet. Wer etwas ändern muss, ändert es hier und sagt Bescheid.
- **Schaukel** (nicht `N.swings`, das ist schon der Schlagzähler) `N.seats = [{ x, dir, u, y }]`: x = Spalte der Bahn, dir 1 = von hinten nach vorn, -1 umgekehrt, u = 0..1 im 6-s-Takt. u < 0,25 Bahn am Boden sichtbar, 0,25 bis 0,45 fegt sie durch, danach Ruhe. y = Ort des Sitzes (fehlt y, rechnet das Bild 250 → 720 aus u). Bahn etwa 130 breit. Ereignisse `swinghit { x, y }`, `swingride { x, y }`.
- **leafling** `e.heap` 0..1, Ereignis `scatter { x, y }`
- **dandel** `e.seeds` 5..0, `N.chutes = [{ x, y, h, own }]` (Bodenpunkt, Höhe, own = vom Kissen), Ereignis `chute { x, y }`
- **kitebat** `e.hx`, `e.hy` = wo die Schnur am Boden hängt
- **ropeworm** `e.hold` = id des Nachbarn, 0 = frei; Ereignis `snap { x, y }`
- **balloony** `e.puff` 0..1, `e.air` = Höhe in Punkten; Ereignis `plop { x, y, n }` je Aufprall
- **Kissen** Leaves `N.whirls = [{ x, y, r, t }]` (t = Restzeit) · Sailcloth `N.sail` 0..1 · Rope Ereignis `backswing { x, y, f }` · Rubber `e.hop` = Höhe, Ereignis `hopland { x, y, r }`
- **First-Filling-Karte der Werkstatt** liest `PILLOW.Leaves`, `['Seed Down']`, `Rope`, `Rubber` mit `dmg` und `more`, `Sailcloth` mit `wide` und `more`
