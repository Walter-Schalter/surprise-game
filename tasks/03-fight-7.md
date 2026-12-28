# 03 · Kampf & Effekte, siebter Teil
Nach `tasks/03-fight-6.md`. Hauptzweig zuerst einmischen.
1. **Kampfseite von Welt 4** nach `tasks/welt-4.md`, Feldnamen genau wie dort, samt Flicken W, D, S, N ab Ebene 75 bis 100, Klängen und einem vierten Schlaflied. Nur hinter `TTD_WORLDS=4`; mit weniger Welten gleiche Prüfsumme wie vorher.
2. Rechenzeit wie in Teil 6 messen, höchstens 150 µs je Schritt im Mittel.
3. Pushen, kurz melden.

## Bericht (erledigt, nur hinter `TTD_WORLDS=4` / `?worlds=4`)
- Zwei Schaukeln (`N.seats`, Felder wie in `welt-4.md`), fünf neue Frets, fünf Kissen-Wirkungen, ein viertes Schlaflied,
  Klänge für alle neuen Ereignisse. Neu: `fight/world4.js`, `fight/pact.js`, `test/fight-world4.test.mjs` (13 Tests).
- Flicken ab Ebene 75: w33 Echo Sleeper, w35 Bubble Pillow, d21 Hold the Alarm, n14 Night Terror Pact; die Zahl-Flicken
  galten schon. Im Bereich S liegt zwischen 75 und 100 kein Flicken.
- **Rechenzeit:** Welt 4 rund 111–117 µs je Schritt im Mittel (106 Frets), Welt 3 104 µs, Welt 2 46 µs. Dafür haben jetzt
  auch alle Beutestücke denselben Aufbau.
- **Unverändert mit weniger Welten:** Prüfsumme Welt 2 `84d6d8a7`, Welt 3 `f4284066`, mit und ohne diese Änderung gleich.
- **Geprüft:** alle Tests mit zwei und vier Welten grün. Browser 1280×720 (Ebene 82, 98) und 915×412 (Ebene 87): keine
  Fehlermeldung, Bild angesehen. Automat (ohne Flicken außer Rutscher): vorsichtig 9,6 Treffer je Minute, sorglos 30
  (Welt 3: 14 und 35). Am häufigsten trifft der Kitebat; sein Sturz ist deshalb etwas langsamer als zuerst gebaut.
- **Nicht geprüft:** echtes Handy, wie es sich für einen Menschen spielt, die vier neuen Flicken im Browser.

**Entscheidungen:** Hold the Alarm wirkt von selbst, sobald die letzte Sekunde beginnt (keine neue Taste): 8 s steht die
Uhr, jeder Schlag wird stärker, höchstens doppelt. Die Schaukel schadet Nod nie.

**Wünsche an den Orchestrator**
- Chat 04 / core: Auswahl für Night Terror Pact (`PACTS` aus `fight/pact.js`, höchstens `q.n14` gleichzeitig) und
  `pact:[…]` an `createNight` geben. Ohne das tut der Flicken nichts.
- Bild: Blasen sind noch unsichtbar: `N.bubbles = [{ x, y, r, t }]`, `e.bub`, Ereignisse `bubble { x, y }`,
  `bubblepop { x, y, r }`. Ohne eigenes Bild sind auch `creak`, `swat`, `echo { x, y, f }` und `hold { x, y, secs }`.
- Chat 02: Fehler in `art/crowd.js` (`e.air` gilt für alle Frets), schon gesondert gemeldet.

**Berichtigung:** Das vierte Schlaflied fehlte in 601159e, obwohl der Bericht oben es nennt. Es ist jetzt nachgebaut (Tests grün).
