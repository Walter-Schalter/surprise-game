# 04 · Werkstatt & Decke, fünfter Teil
Regeln wie bisher, Hauptzweig zuerst einmischen.
1. **Prüferfunde R3 bis R6** aus `tasks/check.md` („Runde 2“), falls noch offen. Vorher und nachher ein Bild bei 915×412 und 740×360.
2. **Auswahl der Dream Twists** (Kampf-Chat baut sie, `tasks/03-fight-6.md` Punkt 2): Daten aus `game/fight/twists.js`, `TWISTS = [{ id, name, text, floor }]`. Auf der Decke neben der Kissenwahl ein Knopf, der erst ab Ebene 30 erscheint; kleine schöne Karten, „Kein Twist“ zuerst, Wahl in `st.twist`, bleibt gespeichert. Bis die Datei da ist, mit einem Ersatz entwickeln und nicht committen.
3. **Album-Seite „Rückblick“:** Nächte, Spielzeit, besiegte Frets, WHUMPs, höchste Ebene, liebstes Kissen, seltenster Fund. Ruhig und hübsch, keine Tabelle.
4. **Zahlen:** große Werte überall gleich gekürzt und gut lesbar (K, M, B, T, danach aa, ab …), nichts läuft aus Kästen. Prüfe mit Werten bis 1e60.

## Stand
- [x] 1. R3 bis R6, siehe `tasks/04-home-4.md`.
- [x] 2. Auswahl der Dream Twists (`home/twists-ui.js`): Knopf neben der Kissenwahl ab Ebene 30, Karten mit „Kein Twist“ zuerst, Wahl in `st.twist`. Sie ist unsichtbar, bis `app.twists` gefüllt ist. Mit sechs Probe-Einträgen entwickelt, die nicht im Projekt liegen.
- [x] 3. Rückblick als letzte Doppelseite im Album (`home/lookback.js`). Das Album gibt es jetzt ab fünf Nächten, auch ohne Fund. Fehlen Funde, öffnet es beim Rückblick.
- [x] 4. Zahlen: K, M, B, T, dann aa, ab …; Tests bis 1e120. In engen Schildchen kürzer (`short(n, true)`).

### Behoben
- **Die Werkstatt blieb bei riesigen Mengen für immer stehen** (Lumpenmühle, Halbierung ohne Ende, sobald es keine Schritte von 1 mehr gibt). Gefunden mit Mengen um 1e57, Test bis 1e60 in `test/home5.test.mjs`.
- Beute-Schildchen, Wünsche, Geldbeutel und „Als Nächstes“ liefen bei langen Zahlen aus ihrem Kasten.

### Entscheidungen
- Gezeigt wird die Zeit „im Kampf“, weil `st.played` nur die Nächte zählt, nicht Werkstatt und Decke.
- Getragene Kissen zählt `st.stats.worn` erst ab jetzt. In alten Spielständen steht so lange das heutige Kissen dort, ohne Zahl.

### Geprüft
- 189 Tests grün. Angesehen bei 1280×720, 915×412 und 740×360, auch mit Werten bis 1e60. Drei kurze echte Nächte: Der Rückblick zählt richtig.
- Nicht geprüft: echtes Handy, die Twists im Kampf (es gibt sie noch nicht).

### Wünsche an den Orchestrator
- `core/main.js`: `import { TWISTS } from '../fight/twists.js'`, dann `app.twists = TWISTS`. In `app.night` `twist` an `createNight` geben, am besten `twist(st, app.twists)?.id || null` aus `home/twists-ui.js`, damit eine unbekannte Wahl nicht wirkt.
- `art/pen.js` (`UNIT` in `brief`): Schadenszahlen kürzen ab 1e15 noch mit Qa, Qi … Bitte auf aa, ab … umstellen, damit alles gleich ist.
- Sobald die sechs Twists feststehen, zeichne ich für jeden ein eigenes Bild. Bis dahin hat jeder einen Wirbel in eigener Farbe.
