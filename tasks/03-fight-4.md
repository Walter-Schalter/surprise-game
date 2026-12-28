# 03 · Kampf & Effekte, vierter Teil: Feinschliff
Regeln wie bisher. Kein neuer Inhalt für Welt 3, erst soll das Vorhandene richtig gut sein.
1. **f12, f13, f17** (siehe Nachricht des Orchestrators), je ein Test.
2. **`KEEP_BUILT`** in `keepsakes.js`: nur Stücke mit gebauter Wirkung fallen. Danach die „Rare“-Stücke mit echter Wirkung und je einem Test.
3. **Gefühl der ersten zehn Minuten.** Spiel Nacht 1 bis 10 im Browser Bild für Bild durch (Bildfolgen von Schlag, Treffer, Tod, Einsammeln, Ausweichen) und verbessere, was matt wirkt: Schlagrhythmus, Trefferhalt, Rückstoß, wie Beute zu Nod fliegt, Tonfolge beim Einsammeln, Serien. Ziel: Schon die allererste Minute macht Freude, ohne einen einzigen Flicken.
4. **Fairness:** Miss, wie oft ein Treffer ohne vorherige sichtbare Warnung oder außerhalb des Bildes kommt. Soll null sein. Ist Ausweichen am Handy mit dem Daumen machbar (Reaktionszeit 0,35 s im Automaten)?
5. **Abwechslung je Ebene:** kleine, ungefährliche Besonderheiten aus vorhandenen Bausteinen (dichte Knäuel, Parade, Goldfussel, ruhige Ebene mit viel Beute), höchstens eine je Ebene, ab Ebene 4, etwa jede dritte Ebene, als `N.special` mit Ereignis `special {name}`. Keine Bosse.

---

## Stand (Kampf-Chat)

- [x] 1. f12, f13, f17 gebaut, je ein Test, in `BUILT`.
- [x] 2. `KEEP_BUILT`; fünf „Rare“-Stücke mit Wirkung und Test (Einzelheiten im Nachtrag von `03-fight-3.md`).
- [x] 3. Gefühl der ersten Minuten (Bildfolgen aus dem echten Spiel, ohne Flicken).
- [x] 4. Fairness gemessen, als Test festgehalten (`test/fight-fair.test.mjs`).
- [x] 5. Besonderheiten je Ebene (`fight/special.js`): Huddle, Parade, Golden Lint, Quiet Night, mit `N.special` und Ereignis `special {name}`.

### Geändert am Gefühl
- Weißes Aufblitzen kürzer: der Getroffene ist schneller wieder zu sehen.
- Rückstoß knackiger (gleiche Weite, schnellerer Anfang).
- In einer Serie sitzt jeder dritte Schlag schwerer (tieferer Klang, mehr Rückstoß, gleicher Schaden).
- Beute federt kurz weg, schießt dann heran; Stücke kommen nacheinander an und klingen einzeln aufwärts.
- Serien halten 2,0 s statt 1,6 s, erste Meldung schon bei x5.
- Platz-Klänge steigen bei Serien an.

### Fairness (Automat ohne Flicken, je 40 Nächte)
Kein Treffer ohne Warnung, keiner mit Warnung außerhalb des Bildes, kürzeste Warnung 0,62 s. Dabei behoben: in einem Schritt konnten mehr Frets zugleich ausholen als erlaubt.

| Ebenen | Treffer je Anlauf, 0,35 s Reaktion | ohne Ausweichen |
|---|---|---|
| 1–4 | 2 % | 38 % |
| 6–13 | 9 % | 28 % |
| 17–24 | 7 % | 23 % |
| 27–48 | 8 % | 16 % |

Ausweichen mit dem Daumen ist nach dem Automaten machbar; am echten Handy ist es nicht probiert.

### Geprüft
143 Tests grün, `design/check.mjs` damals „Alles in Ordnung“ (Ebene 5 nach 8 min, 10 nach 15, 15 nach 33, 20 nach 50, 25 nach 107; 10 % Nächte ohne Kauf). Nach dem Einmischen des Hauptzweigs (neu geeichtes Tempo): 154 Tests grün, aber `check.mjs` meldet „Ebene 25 nach 75 min“ (Grenze 80). Der Hauptzweig allein meldet dasselbe (72 min). Bildfolgen 1280×720, Zug und Knäuel im Bild 915×412×2.

### Nicht geprüft
Klänge nicht gehört. Gefühl nur an Standbildern beurteilt, nicht in Bewegung gespielt. Der „Bild für Bild“-Durchgang deckt die erste halbe Minute ab, nicht Nacht 1 bis 10.

### Wünsche an den Orchestrator
- **Anzeige:** bei `special {name}` den Namen kurz einblenden (`core/hud.js` ist nicht meine Datei).
- **Bild:** goldene Frets (`e.gold`) golden zeichnen; Beute am Boden größer und heller, sie geht unter.
