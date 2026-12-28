# STATUS
Stand 28.12.2026
- [x] Recherche, Plan, Grafikstil, Figuren abgenommen
- [x] **Phase 1 spielbar:** Nacht, Mauseloch, Werkstatt, Decke mit den ersten Flicken, Kissen selbst tragen, Speichern, Code zum Übertragen, Abgleich zwischen Geräten (im privaten Link)
- [x] **Phase 2, Kampf:** Snooze, Rundumschlag, Rutscher, Starke, eigenes Verhalten je Fret, fünf Kissen-Wirkungen, Klänge und Schlaflied
- [ ] **Phase 2, Bild und Werkstatt:** Räume, Nod, Decke, Werkstatt sind drin; Wirkungen im Kampf laufen (`tasks/02-art.md`)
- [ ] **Phase 3, Kampf bis Ebene 25** läuft (`tasks/03-fight-2.md`), Werkstatt bis Ebene 25 (`tasks/04-home-2.md`)

**Regeln für alle Bau-Chats:** `game/README.md` und `tasks/README.md`.

**Bekannt:** `design/check.mjs` meldet fünf Tempo-Abweichungen. Der Anfang wurde am echten Spiel neu eingestellt, das Rechenmodell ist dort zu optimistisch. Wird geeicht, sobald alle Flicken bis Ebene 25 gebaut sind.

**Noch nicht geprüft:** Flüssigkeit auf einem echten Handy (Aufruf mit `?bench` zeigt Bilder je Sekunde mit 200 Frets), Abgleich zwischen zwei echten Geräten.

**Werkzeuge:** `node design/check.mjs`, `node --test game/test/*.test.mjs`, `node game/test/bot.mjs 30 0.6`, `node game/test/shoot.cjs` (Bilder).
