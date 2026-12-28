# 04 · Werkstatt, neunter Teil: Traumregel wählen
Hauptzweig zuerst einmischen. Nur hinter `WORLDS >= 5`.
1. **Regelwahl ab Ebene 126:** Bevor eine Nacht in einer neuen Fünfergruppe beginnt, wählt man auf der Decke eine von drei Traumregeln (`offers(floor)` und `RULES` aus `fight/rules.js`). Gespeichert als `st.rule = { [erste Ebene der Gruppe]: id }`, `core/main.js` gibt es schon weiter. Ist nichts gewählt, bietet „Losziehen“ die Wahl einmal an, sie hält aber nie auf („Ohne Regel“ ist ein gleich großer Knopf). Für alle 14 Regeln ein eigenes kleines Bild wie bei den Twists, die Beute dazu in Prozent. Kleines Zeichen in der Ebenen-Anzeige wie beim Twist: Funktion dafür exportieren, ich schließe sie in `core/hud.js` an.
2. Während eine Regel gilt, ruht der Twist: im Fenster sagen.
3. Traumbestellung: Stoffe passend zur Traumregel wählen (`worldsAt(floor)` aus `fight/deep.js`).
