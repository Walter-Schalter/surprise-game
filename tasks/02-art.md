# 02 · Figuren & Welten
**Deine Dateien:** `game/art/` (alles), `tasks/02-art.md`. **Ziel:** Das Spiel soll aussehen wie ein handgezeichnetes Bilderbuch bei Kerzenlicht, aus einem Guss, ruhig und weich. Design und Flüssigkeit sind dem Besitzer am wichtigsten.

1. **Nod verfeinern.** Er ist im Spiel klein und steckt halb unter der Mütze. Grundform (Mütze 6a, müder Wanderer, Schal, Umhang) bleibt, sie ist abgenommen. Bessere Falten und Lesbarkeit in Spielgröße, Laufbewegung mit Gewicht (Strecken, Stauchen, Umhang schwingt nach), Ausholen und Durchziehen des Kissens deutlich spürbar, Blinzeln, Gähnen im Stand.
2. **Raum.** Das Zimmer ist zu dunkel und gleichförmig: Boden, Wand und Teppich brauchen mehr Farbtrennung, Kerzenlicht soll warm auf den Boden fallen, Mondlicht als kühler Gegenpol. Figuren müssen sich immer klar abheben. Ein Raum je fünf Ebenen (1–5 Schlafzimmer, 6–10 unter dem Bett, 11–15 Nähecke, 16–20 Kommode, 21–25 Spielzeugkiste). Schnittstelle: `room(K, index)`, `index = Math.floor((floor - 1) / 5) % 5`; im Blick wird nur beim Wechsel neu gezeichnet, während die Blende geschlossen ist.
3. **Frets.** Die Grundformen gefallen dem Besitzer („süß“) und bleiben. Bewegung je Art: hoppeln, kriechen, rollen, flattern, kippeln. Ausholen muss man auf einen Blick erkennen. Starke Fassung (`e.strong`) mit eigenem Merkmal, nicht nur größer.
4. **Wirkungen darstellen** für neue Ereignisse aus Aufgabe 03 (Namen stehen dort): Rundumschlag, Rutscher, Snooze-Licht, Beuteregen, Knopf-Fund.
5. Weiter mit 60 Bildern je Sekunde: alles Statische nur einmal zeichnen. Vorher und nachher `?bench` vergleichen, es darf nicht langsamer werden.

## Stand 28.12.2026: alle fünf Punkte gebaut, dazu die Bilder für Kampf Teil 2
- [x] **1 Nod:** neue Falten, Lichtkante, hellere Mütze (`nod.js`), Bewegung in `hero.js`. Umhang, Schal, Mützenzipfel und Kissen schwingen nach. Schritt mit Strecken und Stauchen, Schlag mit Ausholen, Durchziehen und Nachschwung. Blinzeln, Gähnen und kurzes Einnicken im Stand.
- [x] **2 Räume:** fünf Orte in `room.js`, warmes Kerzenlicht gegen kühles Mondlicht. Neu gezeichnet wird nur beim Wechsel hinter der Blende (`roomOf(floor)`).
- [x] **3 Frets:** eigener Gang je Art (`crowd.js`). Vor dem Angriff zeigt ein heller Keil am Boden die Richtung, dazu böse Augen und ein Ausrufezeichen. Starke tragen ein Merkmal: Fingerhut, Wäscheklammer, roter Schal, Eierschale, zweiter blauer Knopf.
- [x] **4 Wirkungen:** `fx.js` für alle Ereignisse aus 03 (Rundumschlag, Rutscher, Snooze-Licht, Beuteregen, Knopf-Fund, Kissen-Materialien).
- [x] **Zusatz, Kampf Teil 2:** `props.js` mit Schaf, Wecker im Zimmer, Beuteball, geworfenem Kissen, Federn, Schnarch-Blase, Partyhüten und losem Faden. Dazu Druckwelle, Gähnen, Schlafwandeln, Second Wind, Cold Side. Zweites und drittes Kissen hängen auf dem Rücken (`N.wears`).
- [x] **5 Tempo:** weiterhin zwei Zeichenaufrufe. `?bench` mit 200 Frets, ohne Grafikkarte, gleiche Bildgröße: vorher 31,0 ms je Bild, nachher 26,7 ms. Die reine Rechenzeit stieg im Mittel von 0,39 auf 0,60 ms (Median 0,20 auf 0,24 ms).

**Entscheidungen**
- Steht ein Fret vor Nod, scheinen Mütze und Augen schwach durch, damit man ihn im Gedränge nicht verliert.
- Treffen viele auf einmal, zeigen nur die ersten den vollen Effekt. Lebensbalken ohne frischen Treffer sind blasser.
- Alle neuen Felder von `N` sind freiwillig: Das Bild läuft mit dem alten und mit dem neuen Kampf.

**Geprüft:** Bilder angesehen in 1280×720 (auch doppelt scharf), 915×412 und 1024×768. Räume, Gangarten und Wirkungen einzeln, die meisten Wirkungen mit gestellten Ereignissen. Ein Automat spielte Ebene 21 mit allen 94 Flicken aus `claude/fight-03` samt Snooze: keine Fehler. Eine Nacht mit dem jetzigen Hauptstand lief ebenfalls ohne Fehler. Tests: 54 grün hier, 73 grün zusammen mit `claude/fight-03`. Sammelbild 4096×2164 bei doppelter Schärfe, erlaubt sind 4096.

**Nicht geprüft:** echtes Handy, echte Grafikkarte, Safari und Firefox. Ein Raumwechsel braucht hier 0,04 bis 0,2 s hinter der schwarzen Blende, auf dem Handy vermutlich länger.

**Offen:** Royal Chests (n8) hat noch kein eigenes Truhenbild. `node design/check.mjs` meldet weiter die Tempo-Abweichungen, die in `tasks/04-home.md` stehen; mit dem Bild haben sie nichts zu tun.

**Wünsche an den Orchestrator**
1. Beim Zusammenführen `claude/art-02` und `claude/fight-03` gemeinsam nehmen, dann sind die Flicken aus Teil 2 gleich sichtbar.
2. Hinweistexte verdecken am Anfang einer Ebene manchmal das Mauseloch. Etwas tiefer setzen.
3. Menüs können `figure(c, art, stufe, stark, blick)` aus `art/frets.js` für fertige Standbilder nutzen.
4. Bitte einmal auf einem echten Handy `?bench` öffnen.

## Auftrag 13: Räume 6 bis 25 klarer
- **Neu `game/art/edges.js`:** `low()` rückt Wand und Einrichtung 30 Punkte tiefer, damit sie im Kampf zu sehen sind, `nook()` macht die Mitte hell und den Rand dunkel, `collar()` fasst die Falltür ein, `edge()` stellt Dinge an den Rand (x < 140 oder x > 1140).
- **Böden** ruhiger, dunkler und mit weniger Rot, Teppiche mittig unter der Falltür, jede Falltür mit eigener Einfassung.
- **Wasser (`tide.js`)** spart die Dinge am Rand aus. Die trockene Stelle liegt jetzt an der Falltür statt am alten Mauseloch, mit gleichem Maß wie in `fight/world3.js`.
- **Pfützen** dunkler, damit gelbe Frets davor auffallen.
- **Geprüft:** alle 20 Räume mit laufendem Kampf in 915×412 (doppelt scharf) und in 1280×720, vier davon in 1024×768. **Nicht geprüft:** echtes Handy, echte Grafikkarte, Safari, Firefox.
- **Wünsche an 03:** Deckel und Steinrand der Falltür je Welt einfärben. Bei 1024×768 bleibt unten ein schwarzer Streifen von etwa 20 Punkten, das war schon vorher so.
- **Nachtrag, Räume 1 bis 5:** Wand und Einrichtung ebenfalls 30 Punkte tiefer, dazu Dinge am Rand (`game/art/sides1.js`). Teppiche, Farben und Licht unverändert. Das Maßband der Nähecke kommt jetzt aus einer Dose. Angesehen im laufenden Kampf in 915×412 (doppelt scharf) und 1280×720.
- **Korrektur, Räume 1 bis 25:** Die dunklen Umrisse in den unteren Ecken sind weg, dafür ein weicher dunkler Verlauf (`corners()` in `edges.js`), der unter den Dingen am Rand liegt.
