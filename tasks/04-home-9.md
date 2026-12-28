# 04 · Werkstatt, neunter Teil: Traumregel wählen
Hauptzweig zuerst einmischen. Nur hinter `WORLDS >= 5`.
1. **Regelwahl ab Ebene 126:** Bevor eine Nacht in einer neuen Fünfergruppe beginnt, wählt man auf der Decke eine von drei Traumregeln (`offers(floor)` und `RULES` aus `fight/rules.js`). Gespeichert als `st.rule = { [erste Ebene der Gruppe]: id }`, `core/main.js` gibt es schon weiter. Ist nichts gewählt, bietet „Losziehen“ die Wahl einmal an, sie hält aber nie auf („Ohne Regel“ ist ein gleich großer Knopf). Für alle 14 Regeln ein eigenes kleines Bild wie bei den Twists, die Beute dazu in Prozent. Kleines Zeichen in der Ebenen-Anzeige wie beim Twist: Funktion dafür exportieren, ich schließe sie in `core/hud.js` an.
2. Während eine Regel gilt, ruht der Twist: im Fenster sagen.
3. Traumbestellung: Stoffe passend zur Traumregel wählen (`worldsAt(floor)` aus `fight/deep.js`).

## Stand
- [x] **Regelwahl** (`home/rules.js`, Bilder in `home/rule-pics.js`): vor der ersten Nacht einer Fünfergruppe fragt „Nächste Nacht“ einmal. Vier gleich große Karten, ein Tipp wählt und startet. „Zurück“ gilt als „Ohne Regel“, danach wird für diese Gruppe nicht mehr gefragt.
- [x] Danach jederzeit umwählbar: Reiter „Traumregel“ im Twist-Fenster. Dort geht auch schon die nächste Gruppe, weil eine Nacht oft hinüberläuft. Der Mond-Knopf zeigt die geltende Regel.
- [x] Während eine Regel gilt, sind die Twists blass und das Fenster sagt, welche Regel gilt (bei sehr kleiner Höhe mit vier Reitern nur blass, der Satz hat dort keinen Platz).
- [x] Traumbestellung: beide Stoffe kommen aus `worldsAt(beste Ebene + 1)`. Sind alle 25 Paare schon erfüllt, irgendein anderes neues Paar.
- **Beute in Prozent:** gemessene Beute je Minute aus `tasks/03-fight-9.md`, nicht der Faktor `loot`. Der würde bei Tiny Frets „−5 %“ zeigen, obwohl die Regel 25 % mehr bringt. Ändert Chat 03 die Werte, bitte `GAIN` in `home/rules.js` nachziehen.

## Wunsch an den Orchestrator (`core/hud.js`)
`nightIcon(N, px)` aus `home/twists-ui.js` gibt das Zeichen für das, was gerade gilt (Regel oder Twist), oder `null`. Bitte bei `e.k === 'floor'` neu setzen statt einmal in `pads`, denn die Regel wechselt mit der Gruppe. Bis dahin steht während einer Regel noch der ruhende Twist oben:
`$('.floor canvas')?.remove(); const v = nightIcon(N, 24); if (v) $('.floor').append(v);`

## Geprüft
- Browser bei 1280×720, 915×412 und 740×360: Frage, Zurück, Umwählen, nächste Gruppe, Start. Nichts läuft über, nichts rollt, die gewählte Regel kommt im Kampf an.
- Werkstatt mit allen Stoffen und Kunden aus Welt 4 und 5 mit den echten Bildern: passt.
- Nicht geprüft: echtes Handy, Klang, ein ganzer Gruppenwechsel mitten in einer Nacht im Browser (nur im Test des Kampfs).
