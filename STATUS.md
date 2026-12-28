# STATUS
Stand 28.12.2026
- [x] Recherche, Plan, Grafikstil, Figuren abgenommen
- [x] **Welt 1 (Ebene 1–25) komplett spielbar**, dazu Titelbild, Album, Abgleich im privaten Link. Tempo am echten Spiel geeicht (`node design/tune-real.mjs 5 25 1`)
- [x] **Welt 2 (Ebene 26–50) spielbar und im privaten Link**, Tempo geeicht: Ebene 25 nach gut 2, Ebene 50 nach 6 bis 7 Stunden (Automat)
- [x] Prüfer Runde 1 bis 3 abgearbeitet, Rest liegt bei der Werkstatt (`tasks/check.md`)
- [x] Feinschliff: Schlaggefühl, Lesbarkeit im Gedränge, erste Stunde, Album, Ziele, Rechenzeit
- [x] **Welt 3 und 4 (Ebene 51–100) spielbar und im privaten Link**, Tempo geeicht: Ebene 75 nach 9 bis 10, Ebene 100 nach 13 bis 14 Stunden (Automat)
- [x] **Welt 5 und Endlos** gebaut (Bilder, Kampf, Werkstatt), noch ausgeschaltet (`?worlds=5`). Es fehlt das Tempo der Ebenen 100 bis 125 und danach. Dann `WORLDS` in `core/data.js` auf 5 und den Link aktualisieren
- [x] Dream Twists (sechs freiwillige Regeln ab Ebene 30), im Link
- [x] Späte Ebenen: mehr Gefahr, ruhigere Bilder, faire Warnungen
- [ ] Endabnahme durch den Prüfer über alle Welten

Stand im privaten Link: Commit `c770fa0` (Welt 1 bis 3)

**Regeln für alle Bau-Chats:** `game/README.md` und `tasks/README.md`.

**Noch nicht geprüft:** Flüssigkeit auf einem echten Handy (Aufruf mit `?bench` zeigt Bilder je Sekunde mit 200 Frets), Abgleich zwischen zwei echten Geräten.

**Werkzeuge:** `node design/check.mjs` (spielt bis Ebene 25), `node --test game/test/*.test.mjs`, `node game/test/bot.mjs 30 0.6`, `node game/test/shoot.cjs` (Bilder).
