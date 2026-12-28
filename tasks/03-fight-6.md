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

### 2. Dream Twists (erledigt)
Sechs gebaut, Daten in `game/fight/twists.js`: Everything Bounces (ab 30), Tiny Frets (ab 30), One Huge Fret (ab 35),
Double Alarm (ab 35), Magnet Moon (ab 40), Slow Hands, Hard Hits (ab 45). Übergabe: `createNight({ …, twist:'tiny' })`;
ohne Angabe oder bei unbekannter Kennung rechnet die Nacht bitgenau wie vorher (Prüfsummen aus Punkt 1 unverändert).
Neun Tests in `fight-twists.test.mjs`.

**Gemessen** (Beute je Minute gegenüber normal, nach Materialstufe gewichtet, 40 Nächte je Feld, Spielstände aus dem Automaten):

| Twist | E30 | E35 | E40 | E45 |
|---|---|---|---|---|
| Everything Bounces | 1,10 | 1,05 | 1,28 | 1,12 |
| Tiny Frets | 0,92 | 0,92 | 1,21 | 1,02 |
| One Huge Fret | (0,83) | 1,09 | 1,03 | 0,91 |
| Double Alarm | (1,01) | 0,92 | 1,11 | 1,00 |
| Magnet Moon | (0,85) | (0,92) | 0,93 | 1,29 |
| Hard Hits | (1,16) | (1,09) | (1,12) | 1,25 |

In Klammern: unterhalb der Ebene, ab der der Twist wählbar ist. Einschränkung: Für E40 und E45 kam der Automat mit seinen
eigenen Käufen kaum weiter, dort sind die Spielstände mit doppeltem bzw. 2,5-fachem Schaden gemessen. Menschliches
Spiel kann anders ausfallen. Im Browser angesehen (1280×720 und 915×412, keine Fehlermeldung an der Nacht).

**Entscheidungen:** Die übrigen Twists aus der Liste bräuchten neue Bilder. Double Alarm ist ein Wecker im Zimmer statt
eines zweiten Klingel-Bildschirms (der Text dort gehört in `core/`): treffen = 8 s Zugabe mit mehr Beute, ein Treffer
auf Nod beendet sie. Ignorieren kostet nichts.

**Wünsche an den Orchestrator**
- Chat 04 / core: Auswahl in der Werkstatt (nur wenn `best >= floor`, jederzeit abschaltbar), gespeichert z. B. als
  `st.twist`, und in `core/main.js` `twist:st.twist` an `createNight` geben. Bis dahin ist im Spiel nichts davon zu sehen.
- HUD/Grafik: Ereignis `{ k:'bonus', on, secs, hit }` braucht eine Anzeige (Banner und Restzeit); der Wecker geht im
  Gedränge unter und sollte davor gezeichnet werden oder leuchten. `{ k:'huge', x, y }` darf gern ein Bild bekommen.
