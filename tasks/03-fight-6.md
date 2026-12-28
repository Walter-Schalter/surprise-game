# 03 · Kampf & Effekte, sechster Teil
Regeln wie bisher, Hauptzweig zuerst einmischen.
1. **Rechenzeit der Nacht.** Späte Ebenen mit 90 Frets, Federn und Ketten: `step()` profilieren und mindestens halbieren (Nachbarsuche über ein Raster, keine neuen Objekte je Schritt), gleiche Prüfsumme vorher und nachher. Hilft Handys und dem Eichen (`design/tune-real.mjs` braucht für 25 bis 50 zu lange).
2. **Dream Twists** (Liste in `design/SPOILERS.md`): ab Ebene 30 freiwillig, jederzeit abschaltbar, höchstens einer aktiv. Nur die sechs, die mit den vorhandenen Bausteinen am meisten Spaß machen, dafür richtig gut. Reine Daten in `game/fight/twists.js` (`TWISTS = [{ id, name, text, floor }]`, Text deutsch und kurz), Übergabe als `twist` an `createNight`, Wirkung über benannte Werte, je ein Test. Jeder Twist muss die Spielweise ändern und sich lohnen, keiner darf der eine beste sein (mit dem Automaten messen, Beute je Minute zwischen 0,9 und 1,3 des normalen Spiels). Auswahl in der Werkstatt baut Chat 04 später.
3. Danach pushen, kurz melden, Ende.

## Bericht

### 1. Rechenzeit (erledigt)
- [x] `step()` in vollen späten Nächten, gemessen auf dieser Maschine:
  Ebene 1–50 (im Mittel 72 Frets) 186 → 49 µs (p99 892 → 270 µs); Welt 3, Ebene 52–74 (93 Frets) 332 → 124 µs (p99 1144 → 626 µs)
- [x] Der Automat spielt bis Ebene 25 in 14 statt 59 s (gleiche Nächte, gleiche Spielzeit)
- [x] Prüfsumme über jedes Ereignis und jeden Fret, jede Beute und Feder in jedem Schritt, bitgenau: vorher und nachher gleich
  (Welt 2: `e7e10091`, 89 100 Schritte; Welt 3: `91399ff5`, 40 500 Schritte)
- Was geholfen hat: (1) jeder Fret hat von Anfang an alle Felder, sonst rechnet die Maschine dreimal langsamer;
  (2) Abstandhalten auf festen Zahlenfeldern, ab 128 Frets über ein Raster (`fight/grid.js`); darunter ist der einfache
  Vergleich schneller als jedes Raster, deshalb die Weiche; ein Test hält beide Wege bitgenau gleich;
  (3) grobe Vorprüfung vor jeder Abstandsrechnung, Karte für die Kreidestriche, weniger neue Listen je Schritt
- Nicht gemessen: echtes Handy
