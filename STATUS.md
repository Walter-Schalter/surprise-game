# STATUS

**Umbau, Stand 28.12. nachmittags: Ausbau nach Auswahl 1, 2, 5, 6 und den Zusatzwünschen.**
- Fertig und im privaten Link: wachsender Dachboden (`home/grow.js`), Kundenwünsche mit Herzen (`home/wishes.js`), Morgenbilanz (`home/loft-ui.js`), mitwachsende Aufgaben (`home/quests.js`), Fehlnaht (`home/rare.js`).
- Überraschungen in der Nacht (`fight/treats.js`): Nacht 3 Gold, 5 Mondstrahl, 8 Riese, danach rund 35 %. Im privaten Link.
- Adoption (`fight/adopt.js`, `home/rare.js`): ab Ebene 5 selten, spätestens nach 45 Nächten. Im privaten Link. Damit ist die ganze Auswahl fertig, Feedback steht aus.
- Tempo (Automat, mit Wünschen und Aufgaben): Ebene 5 nach 14, 10 nach 23, 25 nach 98 min, 4 % Nächte ohne Kauf.
- Räume und Kampf aller Ebenen bis 125 sind umgebaut (höchstens 3, ab Ebene 51 höchstens 4 Angriffe gleichzeitig). Automat, Nächte ohne Kauf: Ebene 26 bis 125 je Welt 5 bis 19 %, einzelne Fünfergruppen (51 bis 55, 116 bis 120) noch zu zäh.
- Offen: Minuten je Welt ab Ebene 51 (rund 95, 180, 112) sind kurz, mehr Flicken folgen nach Ebene 26 bis 50. Endlos-Ebenen ab 126 sind beim Automaten eine Wand (nie über 146), Preise und Flicken prüfen (Chat 04).
- Entscheidung: Ebene 25 bis 50 dauert beim Automaten nur noch rund 140 statt 270 min. Länger wird es über mehr und kleinere Flicken (Chat 04, `claude/home-04`), nicht über zähere Gegner. Ziel 200 bis 230 min bei unter 20 % Nächten ohne Kauf.
- **Öffentlich über GitHub Pages (Ja des Besitzers am 28.12.):** `pages/build.mjs` baut aus `game/` die App-Fassung (installierbar, offline, Schriften beim Bauen geholt), `.github/workflows/pages.yml` stellt sie bei jedem Push auf den Hauptzweig online. Adresse: https://walter-schalter.github.io/surprise-game/. Pages ist eingeschaltet (28.12.). Kein automatischer Abgleich dort, nur der Übertragungs-Code.
- Offen: Restliche Extras der alten Werkstatt auf den Dachboden. Falltür als Ziel-Bild oben rechts.

Stand 28.12.2026
- [x] Recherche, Plan, Grafikstil, Figuren abgenommen
- [x] **Welt 1 (Ebene 1–25) komplett spielbar**, dazu Titelbild, Album, Abgleich im privaten Link. Tempo am echten Spiel geeicht (`node design/tune-real.mjs 5 25 1`)
- [x] **Welt 2 (Ebene 26–50) spielbar und im privaten Link**, Tempo geeicht: Ebene 25 nach gut 2, Ebene 50 nach 6 bis 7 Stunden (Automat)
- [x] Prüfer Runde 1 bis 3 abgearbeitet, Rest liegt bei der Werkstatt (`tasks/check.md`)
- [x] Feinschliff: Schlaggefühl, Lesbarkeit im Gedränge, erste Stunde, Album, Ziele, Rechenzeit
- [x] **Welt 3 und 4 (Ebene 51–100) spielbar und im privaten Link**, Tempo geeicht: Ebene 75 nach 9 bis 10, Ebene 100 nach 13 bis 14 Stunden (Automat)
- [x] **Welt 5 (Ebene 101–125), Ende der Geschichte und Endlos-Ebenen spielbar und im privaten Link**, Tempo geeicht: Ebene 125 nach 16 bis 20 Stunden, danach 5 bis 15 Minuten je Ebene (Automat, vier volle Durchläufe)
- [x] Dream Twists (sechs freiwillige Regeln ab Ebene 30), im Link
- [x] Späte Ebenen: mehr Gefahr, ruhigere Bilder, faire Warnungen
- [x] Endabnahme durch den Prüfer (Runde 6), die fünf wichtigsten Funde behoben. Kleine Reste stehen in `tasks/check.md` (V6, V7 und „Weitere Reste“)
- [ ] **Als Nächstes: Umbau nach `REWORK.md`** (erstes Feedback ist da). Schritt 1 mit Ebene 1 bis 10, dann ausprobieren lassen, erst danach die späteren Welten nachziehen

Stand im privaten Link: Commit `07ebc06`

**Regeln für alle Bau-Chats:** `game/README.md` und `tasks/README.md`.

**Noch nicht geprüft:** Flüssigkeit auf einem echten Handy (Aufruf mit `?bench` zeigt Bilder je Sekunde mit 200 Frets), Abgleich zwischen zwei echten Geräten, Safari und Firefox, Ton nach Gehör, Ausweichgefühl eines Menschen.

**Werkzeuge:** `node design/check.mjs` (spielt bis Ebene 25), `node --test game/test/*.test.mjs`, `node game/test/bot.mjs 30 0.6`, `node game/test/shoot.cjs` (Bilder).
