# Umbau Kampf (tasks/umbau-kampf.md)

## Stand 2: Vorgaben aus dem Laufvideo (gilt vor allem Folgenden)
- Kegel 55°, Reichweite 220, Schlagtakt 1,3 s. Heller Bogen immer da, dunkler Fächer lädt bis zum Bogen, voll = heller Blitz (0,2 s).
- Erste Nacht: 13 Frets (höchstens 15), schwacher Nachschub, 3 Schläge je Fret, Uhr läuft ab dem ersten Besiegten.
- Ebene 1 und 2 ohne Angriffe. Später: mindestens 1 s Ansage, Richtung steht ab dem „!“ fest.
- Nötige Besiegte 16/24/30/36/42, dann +3 je Ebene bis 60. Frets im Bild `capAt` = min(36, 13 + 1,4 f).
- `I.ax`/`I.ay` richten den Kegel, ohne sie gilt die Laufrichtung.

- Beim Bummeln halten sich Frets vom Rand weg (ganz am Rand vorher 7 %, jetzt 1 % auf Ebene 4). Mehr Abstand untereinander habe
  ich verworfen: ein Schlag trifft dann weniger, 10 bis 20 % weniger Besiegte je Nacht.

**Geprüft:** 312 von 314 Tests grün im Gesamtlauf; rot bleibt `core.test.mjs` „Tempo: der Automat schafft Welt-1-Anfang“. Der Rechenzeit-Test
„90 Frets … unter 1 ms“ schlägt nur unter Last manchmal an (einzeln 0,31 bis 0,59 ms, auf dem Hauptzweig gleich).

**Offen, braucht euer Eichen (Preise, HP, ggf. `M.val`):** Weniger Frets und langsamerer Takt heißen weniger Einnahmen.
| Automat | Hauptzweig vorher | mit diesem Stand |
|---|---|---|
| Ebene 1 (`design/check`) | 1,6 min | 6,3 min |
| Ebene 5 | 14 min | 27 min |
| Ebene 25 | 48 min | 68 min |
Seeds streuen stark (Ebene 1: 1,8 / 6,3 / 7,0 min). Zum Vergleich mit `M.val` = 3: Ebene 1 nach 1,9 bis 2,9 min, Ebene 2 nach 6 min.
Geändert habe ich `M.val` nicht.

## Was neu ist
- **Kegel** vor Nod (66°, Reichweite 200, gut 3 Figurenbreiten): blass immer sichtbar, füllt sich von der Spitze, schlägt von selbst
  etwa alle 0,95 s, auch ins Leere. Trefferfläche = genau dieser Kegel, in alle Richtungen (Laufrichtung, im Stand die letzte; am PC
  folgt er damit der Maus). Flächen-Flicken machen ihn länger, Body Pillow und Leather auch breiter. Wer beim nächsten Schlag getroffen würde, hat einen weißen Rand.
- **Raum** kleiner (928 × 424 statt 1188 × 462, quer 3,95 s) und Kamera 1,2× näher.
- **Falltür** mitten im Boden (Steinrand, Bretter, Eisenring), klappt mit Schwung auf, Licht und Treppe. 0,45 s draufstehen.
  Truhe daneben. Das Mauseloch in der Wand ist weg.
- **Menge:** Start 22 bis 30 Frets, langsames Trippeln, selten Jagd, Nachschub fällt von oben ein. Ziel Ebene 1: 20, Ebene 5: 32,
  Ebene 10: 52. `S.quota` wirkt (eure xquota-Flicken greifen).
- **Angriffe:** bis Ebene 10 mindestens 0,9 s Vorlauf, höchstens 3 zugleich, großes rotes „!“ und rote Bahn über allen Effekten.
  Beim Treffer blinkt der Verursacher, ein roter Ring liegt um ihn, über Nod steht groß „-1.5 s“. Berühren schadet nicht.
- **Trefferkette:** Sterne nacheinander, Fret kurz rot, Beute saust mit Schweif zu Nod.

## Werte
`M.aspd` 2.2 → 1.05, `M.dmg` 4 → 9, `QUOTA` bis 25 angehoben, `capAt` = min(95, 27 + 3f), `HP` Ebene 3: 8 → 7, Truhen 14/8 → 8/4 Treffer.
Ab Ebene 11 halten Frets mehr aus (`tough` in `fight/night.js`, höchstens ×4,5 bei Ebene 22 bis 30, ab 50 wieder ×1), sonst wäre
Ebene 25 nach 46 statt 80 bis 180 min erreicht gewesen.

## Geprüft
Neu: `test/fight-cone.test.mjs` (Kegel, Rand, Luke, Vorlauf,
Berühren, Menge). Bilder in 1280×720 und 915×412 angesehen.
Angepasste alte Erwartungen: Ausholzeit (F11), Truhen-Treffer (F9, n8), Randmaße der Traumregeln, Stellungen in Kissen-Tests
(Ziele außerhalb des längeren Kegels), Nod steht in Prüfständen wie früher bei 640/520.

## Was mir noch nicht gefällt / offen
- **Späte Ebenen sind deutlich langsamer** als vorher (voller Ausbau, Ebene 64 bis 120: etwa 2 statt 8,7 Ebenen je Minute): halb so
  viele Schläge und ein Kegel statt Fläche in beide Richtungen. Läuft fehlerfrei, muss aber beim Tempo-Eichen nachgezogen werden.
- Ebene 3 (erste Truhe) hält Anfänger mehrere Nächte auf (Automat: 2,5 bis 6 min). Gewollt „hart“, aber bitte beim Ausprobieren prüfen.
- Gemessen nur mit dem Automaten, der selten getroffen wird. Spielgefühl, Ton und echtes Handy sind nicht geprüft.
- Kegel-Schläge gegen Echo, Rope-Nachschwung und Canvas-Welle gehen weiter nach links/rechts, nicht in Kegelrichtung.

## Wünsche an den Orchestrator
- `core/hud.js`: „Das Mauseloch ist offen!“ → „Die Falltür ist offen!“ (auch sonst „Mauseloch“ in Texten).
- Flicken „Fläche“ könnten jetzt „längerer Kegel“ heißen.
