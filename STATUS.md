# STATUS
Stand 28.12.2026
- [x] Recherche, Plan, Grafikstil, Figuren abgenommen
- [x] **Welt 1 (Ebene 1–25) komplett spielbar**, dazu Titelbild, Album, Abgleich im privaten Link. Tempo am echten Spiel geeicht (`node design/tune-real.mjs 5 25 1`)
- [ ] **Welt 2** im Bau: `tasks/welt-2.md`, `tasks/02-art-2.md`, `tasks/03-fight-3.md`, `tasks/04-home-3.md`. `WORLDS` bleibt auf dem Hauptzweig 1, bis alle drei Teile zusammenpassen, dann Tempo bis Ebene 50 eichen
- [ ] Prüfer Runde 2 (`tasks/check.md`)
- [ ] Danach: Welten 3 bis 5 nach demselben Muster, Endlos-Ebenen

**Regeln für alle Bau-Chats:** `game/README.md` und `tasks/README.md`.

**Noch nicht geprüft:** Flüssigkeit auf einem echten Handy (Aufruf mit `?bench` zeigt Bilder je Sekunde mit 200 Frets), Abgleich zwischen zwei echten Geräten.

**Werkzeuge:** `node design/check.mjs` (spielt bis Ebene 25), `node --test game/test/*.test.mjs`, `node game/test/bot.mjs 30 0.6`, `node game/test/shoot.cjs` (Bilder).
