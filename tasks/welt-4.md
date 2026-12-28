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

- **Weltregel:** Zwei große Schaukeln fegen im Takt durchs Bild (`N.swings = [{ x, dir, u }]`, Takt 6 s, Bahn 1,5 s vorher am Boden sichtbar). Sie stoßen Frets weit weg mit Schaden und geben Nod, wenn er mitläuft, einen Schubs mit Tempo. Trifft sie Nod von vorn, schiebt sie ihn nur zur Seite, kein Schaden. Mauseloch und Truhe bleiben frei.
- **Alte Frets**: dezente Verkleidung (Matschhose, Sandeimer als Helm, Pflaster). Mischung wie gehabt.
- **Räume 16 bis 20** (Index 15 bis 19): Der Spielplatz steht kopf, Himmel unten, Wiese oben. Trotzdem gleiches Bilderbuch, Nacht und warmes Licht. Der Boden bleibt klar lesbar.
- **Kissen-Wirkungen:** Leaves: Treffer wirbeln einen Laubkreis auf, der kurz weiter trifft. Seed Down: Besiegte lassen Schirmchen steigen, die auf Starke herabfallen. Sailcloth: je länger Nod läuft, desto weiter der nächste Schlag. Rope: das Kissen schwingt nach, ein zweiter leichter Treffer in Gegenrichtung. Rubber: Weggestoßene hüpfen und treffen, wo sie landen.
