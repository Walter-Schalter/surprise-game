# Welt 5 (Ebene 101–125) · gemeinsame Vorgabe
Nur für Entwickler, dem Besitzer nichts davon erzählen. Leitidee: `design/SPOILERS.md` (Clockwork Roof, Takt).

**Schalter** wie zuvor: `TTD_WORLDS=5` bzw. `?worlds=5`, `WORLDS` nicht ändern. Materialien und Rezepte stehen in `core/data.js`. Mit weniger Welten darf sich nichts ändern (gleiche Prüfsumme).

| ab Ebene | Kennung | Fret | Material | Verhalten (Kampf) | Erscheinung (Bild) |
|---|---|---|---|---|---|
| 101 | `cogling` | Cogling | Springs | rollt gerade, prallt an Wänden ab; berühren sich zwei, drehen sie sich gegenseitig schneller | rundes Zahnrädchen mit Knopfaugen und Schühchen |
| 106 | `sootpuff` | Sootpuff | Velvet | hüpft; Getroffene machen eine kleine Rußwolke, in der Frets kurz weniger einstecken, WHUMP pustet sie weg | samtiges Rußbällchen mit Schornsteinfegerhut |
| 111 | `bellbug` | Bellbug | Bells | läutet mit Vorwarnung: Frets im Kreis laufen kurz schneller; wer ihn vorher trifft, erschreckt sie stattdessen (sie halten inne) | Glöckchen mit Käferbeinen und Schleife |
| 116 | `clockmoth` | Clockmoth | Silk | flattert, springt im Takt 60 Punkte weiter; genau dazwischen steht sie still | Motte mit Zifferblättern auf den Flügeln |
| 121 | `dawnling` | Dawnling | Starthread | flieht vor Nod und zieht einen Lichtfaden; in der Spur läuft Nod schneller | kleiner, warm leuchtender Sonnenaufgang mit Bettdecke |

- **Weltregel:** Zwei Zahnräder liegen im Dachboden-Boden und drehen alles, was darauf steht, langsam im Kreis (Nod, Frets, Beute). Alle 4 s ein Ruck (Takt), eine halbe Sekunde vorher zuckt der Zeiger in der Mitte. Kein Schaden, Laufen klappt immer. Mauseloch und Truhe bleiben frei.
- **Alte Frets:** dezente Verkleidung (Zylinder, Taschenuhr, Zahnrad als Heiligenschein). Mischung wie gehabt.
- **Räume 21 bis 25** (Index 20 bis 24): Dach und Uhrwerk eines Turms, Sternenhimmel. Von Raum zu Raum wird es am Horizont heller, Raum 25 steht kurz vor Sonnenaufgang. Ruhig, warm, gleiches Bilderbuch.
- **Kissen-Wirkungen (Leitwort Takt):** Springs: jeder vierte Schlag trifft doppelt. Velvet: Getroffene sind kurz gedämpft und langsamer. Bells: jeder Besiegte läutet leise und schadet den nächsten zwei. Silk: ein Seidenfaden verbindet drei Getroffene, Schaden springt weiter. Starthread: Besiegte hinterlassen einen Stern, nach fünf fällt eine Sternschnuppe.

## Felder zwischen Kampf und Bild (gilt für beide)
Fehlt ein Feld, wird nichts gezeichnet. Wer etwas ändern muss, ändert es hier und sagt Bescheid.
- **Zahnräder** `N.gears = [{ x, y, r, a, dir }]`: a = Drehwinkel (Bogenmaß), dir ±1, am Boden so flach wie alle Kreise (Höhe = 0,77 × r); Vorschlag für die Plätze: x 330 und 950, y 474, r 150, dazwischen liegt im Bild das Zifferblatt; `N.tock` = Restzeit bis zum nächsten Ruck, 1 gleich nach dem Ruck, 0 beim Ruck (Zeiger zuckt unter 0,125), Ereignis `tock { }`
- **cogling** `e.spin` = Drehwinkel · **sootpuff** `N.soots = [{ x, y, r, t }]` · **bellbug** `e.ring` 0..1 (Ausholen), Ereignis `ding { x, y, r, ok }` (ok = rechtzeitig getroffen) · **clockmoth** `e.tick` 0..1 (0 gleich nach dem Sprung, 1 beim nächsten), Ereignis `flit { x, y, x2, y2 }` · **dawnling** `N.trails = [{ x, y, t }]` · t ist überall die Restzeit in Sekunden
- **Kissen** Springs `N.coil` (nicht `N.beat`, das zählt schon die Schläge) 0..3 (nächster Schlag bei 3 doppelt), Ereignis `twang { x, y }` (nicht `boing`, das melden schon Cork und Everything Bounces) · Velvet `e.hush` = Restzeit · Bells Ereignis `chime { x, y, x2, y2 }` · Silk Ereignis `silk { pts:[x, y, …] }` · Starthread `N.stars` 0..4, Ereignis `starfall { x, y, r }`
- **First-Filling-Karte** liest `PILLOW.Springs`, `Velvet`, `Bells`, `Silk`, `Starthread` mit `dmg` und `more`
