# Welt 3 (Ebene 51–75) · gemeinsame Vorgabe
Nur für Entwickler, dem Besitzer nichts davon erzählen. Leitidee: `design/SPOILERS.md` (Flooded Classroom, Wellen und Zeichen).

**Schalter:** `WORLDS` in `game/core/data.js` NICHT ändern. Zum Entwickeln `TTD_WORLDS=3` vor node, `?worlds=3` im Browser. Materialien und Rezepte stehen schon in `core/data.js`. Mit `WORLDS = 2` darf sich nichts ändern.

| ab Ebene | Kennung | Fret | Material | Verhalten (Kampf) | Erscheinung (Bild) |
|---|---|---|---|---|---|
| 51 | `spongle` | Spongle | Sponge | saugt sich voll, wird dick und träge, spritzt beim Platzen einen Ring | Tafelschwamm mit Kulleraugen, trocken klein, nass rund |
| 56 | `chalkie` | Chalkie | Chalk | zieht beim Laufen einen Strich, der kurz bleibt; Nod rutscht darauf schneller, Frets auch | Kreidestück mit Papierhülle und staubigen Füßchen |
| 61 | `paperduck` | Paperduck | Paper | segelt im Gleitflug, klappt bei Treffern um und braucht kurz | gefaltete Papierente aus Heftpapier |
| 66 | `satchel` | Satchel Snail | Leather | zieht sich zurück und ist dann von vorn geschützt, schiebt kleinere vor sich her | Schnecke mit Schulranzen als Haus |
| 71 | `atlas` | Atlas Crab | Canvas | läuft nur seitwärts, klappt seine Karte auf und schützt Nachbarn | Krabbe mit alter Landkarte als Panzer |

- **Weltregel:** Die Flut hebt und senkt sich (`N.tide` 0..1, ein Zyklus etwa 16 s, vor dem Steigen 2 s Ansage). Bei Flut ist der Boden außerhalb von 3 bis 4 Inseln (`N.isles = [{ x, y, r }]`) knöcheltief: alle laufen langsamer, Beute treibt sanft zu Nod. Wasser schadet nie. Mauseloch und Truhe bleiben trocken.
- **Alte Frets** bekommen eine dezente Verkleidung (Schwimmflügel, Papierhut, Schnorchel). Mischung wie in Welt 2.
- **Räume 11 bis 15** (Index 10 bis 14), jeder klar anders, gleiches Bilderbuch.
- **Kissen-Wirkungen:** Sponge: Getroffene saugen sich voll, der nächste Treffer spritzt auf Nachbarn. Chalk: der dritte Strich auf einem Gegner platzt. Paper: Besiegte flattern als Flieger zum nächsten Fret. Leather: jeder Treffer macht den nächsten Schlag breiter, bis zu dreimal. Canvas: Schlag im Laufen schiebt eine Welle vor sich her.
