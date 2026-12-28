# Welt 2 (Ebene 26–50) · gemeinsame Vorgabe
Nur für Entwickler, dem Besitzer nichts davon erzählen. Thema, Frets und Leitidee: `design/SPOILERS.md`.

**Schalter:** `WORLDS` in `game/core/data.js`. Jeder Chat setzt ihn auf seinem Zweig als Erstes auf 2 (gleiche Änderung, kein Konflikt). Auf dem Hauptzweig erst, wenn alles zusammenpasst.

| ab Ebene | Kennung | Fret | Material | Verhalten (Kampf) | Erscheinung (Bild) |
|---|---|---|---|---|---|
| 26 | `towelin` | Towelin | Linen | wickelt sich um sich selbst und schleudert im Bogen | zusammengerolltes Geschirrtuch mit müdem Gesicht, Zipfel als Füße |
| 31 | `popper` | Popper | Popcorn | zittert, springt hoch, landet mit kleinem Ring; Schatten zeigt den Landepunkt | Maiskorn, das zu Popcorn aufgeht |
| 36 | `lavendling` | Lavendling | Lavender | weicht zurück, bläst eine Duftwolke, die Nod kurz langsamer macht | Lavendelsträußchen mit Schleife |
| 41 | `corky` | Corky | Cork | saust gerade los, prallt bis zu zweimal vom Rand ab | runder Korken mit Hütchen |
| 46 | `waxbee` | Waxbee | Beeswax | kreist im Schwarm, sticht einzeln herab, tropft Wachspfützen | pummelige Biene mit Kerzendocht |

- **Weltregel:** klebrige Pfützen auf dem Boden bremsen alle, auch Gegner. Feld `N.puddles = [{ x, y, r }]`, bei Ebenenbeginn aus `N.rnd`, 2 bis 4 Stück, nie vor dem Mauseloch oder unter Nods Startplatz.
- **Alte Frets bleiben**, werden stärker und kommen seltener: höchstens die sechs neuesten Arten mischen, dazu eine zufällige alte je Ebene. Kleine Verkleidung je Welt (`FRETS[k].dress`, zum Beispiel Schürze oder Kochmütze), dezent.
- **Räume 6 bis 10** (Index 5 bis 9) zum Thema, jeder klar anders als Welt 1 und trotzdem aus demselben Bilderbuch. Index jetzt `Math.floor((floor - 1) / 5) % (WORLDS * 5)`.
- **Kissen-Wirkungen:** Linen: Treffer wischt Pfützen weg und Gegner rutschen weiter. Popcorn: Besiegte springen auf und treffen Nachbarn. Lavender: Getroffene werden schläfrig (langsamer, holen später aus). Cork: Weggestoßene prallen ab und rammen weiter. Beeswax: Getroffene kleben aneinander fest.
- **Flicken** ab Ebene 25 bis 50 nach `game/core/data.js`, Zweige W, D, S, N beim Kampf, T und F in der Werkstatt.
