# STATUS
Stand 28.12.2026
- [x] Recherche, Plan, Grafikstil, Figuren abgenommen
- [x] **Welt 1 (Ebene 1–25) komplett spielbar**, dazu Titelbild, Album, Abgleich im privaten Link. Tempo am echten Spiel geeicht (`node design/tune-real.mjs 5 25 1`)
- [x] **Welt 2 (Ebene 26–50) spielbar und im privaten Link**, Tempo geeicht: Ebene 25 nach gut 2, Ebene 50 nach 6 bis 7 Stunden (Automat)
- [x] Prüfer Runde 1 bis 3 abgearbeitet, Rest liegt bei der Werkstatt (`tasks/check.md`)
- [x] Feinschliff: Schlaggefühl, Lesbarkeit im Gedränge, erste Stunde, Album, Ziele, Rechenzeit
- [x] **Welt 3** gebaut (Bilder, Kampf, Werkstatt), noch ausgeschaltet. Es fehlt: Tempo 50 bis 75 eichen (`TTD_WORLDS=3 node design/tune-real.mjs 50 75 1`), dann `WORLDS` auf 3
- [ ] **Welt 4** im Bau nach `tasks/welt-4.md` (`TTD_WORLDS=4`, `?worlds=4`)
- [x] Dream Twists (sechs freiwillige Regeln ab Ebene 30), im Link
- [ ] **Welt 5**: Vorgabe `tasks/welt-5.md`, Bau nach Welt 4 (`TTD_WORLDS=5`)
- [ ] Danach: Endlos-Ebenen

Stand im privaten Link: Commit `86bdd2d` (Welt 1 und 2)

**Regeln für alle Bau-Chats:** `game/README.md` und `tasks/README.md`.

**Noch nicht geprüft:** Flüssigkeit auf einem echten Handy (Aufruf mit `?bench` zeigt Bilder je Sekunde mit 200 Frets), Abgleich zwischen zwei echten Geräten.

**Werkzeuge:** `node design/check.mjs` (spielt bis Ebene 25), `node --test game/test/*.test.mjs`, `node game/test/bot.mjs 30 0.6`, `node game/test/shoot.cjs` (Bilder).
