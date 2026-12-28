# 03 · Kampf & Effekte, achter Teil: Kampfseite von Welt 5
Nur für Entwickler, dem Besitzer nichts davon erzählen. Nur hinter `TTD_WORLDS=5` / `?worlds=5`.

## Fertig
- Zwei Zahnräder, fünf Frets, fünf Kissen-Wirkungen, Klänge für alle neuen Ereignisse, fünftes Schlaflied. Feldnamen genau wie
  in `welt-5.md`. Neu: `fight/world5.js`, `test/fight-world5.test.mjs` (21 Tests).
- Flicken: w39 Third Filling, n16 Unravel, d22 Dream Architect, w41 Pillow Fort, w42 Every Pillow at Once, s10 False Morning;
  die Zahl-Flicken galten schon.
- Das **vierte** Schlaflied aus Teil 7 fehlte trotz Bericht; es ist nachgebaut und hochgeladen (4b28ec2).

## Gemessen
- **Rechenzeit:** Welt 5 115 µs je Schritt im Mittel (100 Frets), Welt 4 111 µs.
- **Unverändert mit weniger Welten:** Prüfsummen wie auf dem Hauptzweig (1352d0a): Welt 2 `abd63bd2`, Welt 3 `0a357816`,
  Welt 4 `b709edad`.
- Alle Tests mit zwei, drei, vier und fünf Welten grün.
- Automat (ohne Flicken außer Rutscher, Ebene 102–123): vorsichtig 7,8 Treffer je Minute, sorglos 26 (Welt 4: 9,6 und 30).
  Er besiegt dabei weniger: 15 je Minute (Welt 4: 51, Welt 3: 19).
- Browser `?worlds=5`: der Kampf läuft ohne eigene Fehler.

## Nicht geprüft
Aussehen (die Bilder für Welt 5 fehlen noch, `art/` meldet dort Fehler), Klang mit den Ohren, Spielgefühl für einen Menschen,
echtes Handy, Dream Architect mit Oberfläche (gibt es noch nicht).

## Entscheidungen
- False Morning: 10 %, höchstens einmal je Nacht, nur beim ersten Klingeln; die volle Nachtzeit kommt zurück, die Ebene bleibt.
- Dream Architect: die „Regel“ ist der vorhandene Dream Twist (`twist`). Je Flickenstufe eine wählbare Fret-Art, höchstens 3.
  Leben und Beute richten sich weiter nach der echten Ebene.
- Unravel: alle 100 / 85 / 70 Besiegte je Stufe.
- Pillow Fort steht, wo die Ebene beginnt, wächst alle 10 Treffer (bis 5) und schlägt bei jedem Schlag mit.
- Every Pillow at Once: WHUMP wechselt normal → Body → Twin → Puffer; die Verwandlungen haben keine Nachteile.
- Silk trifft den ersten Getroffenen plus zwei weitere. Velvet `dmg`/`more` = **Mehrschaden** an gedämpften Frets.
- Starthread: nach einer Sternschnuppe 1,5 s Pause, sonst fiele spät eine nach der anderen.

## Wünsche an den Orchestrator
- **Chat 04:** die Velvet-Karte sagt „Dämpfung“; gemeint ist „Mehr Schaden an Gedämpften“.
- **Chat 04 / core:** Oberfläche für Dream Architect und `dream:{ world, frets:[…] }` an `createNight`. Ohne das tut d22 nichts.
- **Chat 02:** zusätzlich zu `welt-5.md`: `N.env` (bei Dream Architect den Raum danach wählen, sonst `N.floor`),
  `N.fort = { x, y, h, r }` mit `fort { x, y, r, h }` und `fortgrow { x, y, h }`, `N.form` (`plain|body|twin|puffer`) mit
  `form { form, x, y }`, `unravel { x, y }` (Faden quer in Höhe y), `soot { x, y }`, `sootaway { x, y }`, `falsemorning { x, y }`.
