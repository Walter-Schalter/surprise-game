# STATUS
Stand 28.12.2026
- [x] Recherche, Plan, Grafikstil, Figuren abgenommen
- [x] **Welt 1 (Ebene 1–25) komplett spielbar**, dazu Titelbild, Album, Abgleich im privaten Link. Tempo am echten Spiel geeicht (`node design/tune-real.mjs 5 25 1`)
- [x] **Welt 2 (Ebene 26–50) zusammengesetzt:** Bilder, Kampf, Werkstatt. Tempo wird mit `node design/tune-real.mjs 10 50 1` geeicht
- [ ] Prüfer Runde 2 (`tasks/check.md`)
- [ ] Feinschliff: `tasks/03-fight-4.md`, `tasks/04-home-4.md`, `tasks/02-art-3.md` Punkt 1 und 2
- [ ] **Welt 3** nach `tasks/welt-3.md`. `WORLDS` bleibt auf 2, zum Entwickeln `TTD_WORLDS=3` oder `?worlds=3`
- [ ] Danach: Welten 4 und 5, Endlos-Ebenen

**Regeln für alle Bau-Chats:** `game/README.md` und `tasks/README.md`.

**Noch nicht geprüft:** Flüssigkeit auf einem echten Handy (Aufruf mit `?bench` zeigt Bilder je Sekunde mit 200 Frets), Abgleich zwischen zwei echten Geräten.

**Werkzeuge:** `node design/check.mjs` (spielt bis Ebene 25), `node --test game/test/*.test.mjs`, `node game/test/bot.mjs 30 0.6`, `node game/test/shoot.cjs` (Bilder).
