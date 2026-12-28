# Kampf · Welt 3, Kampfseite (Ebene 51–75) · Bericht

Grundlage: `tasks/welt-3.md`. Nur für Entwickler. Alles liegt hinter dem Schalter: `WORLDS` wurde **nicht** geändert,
mit `WORLDS = 2` rechnet der Kampf Schritt für Schritt wie vorher (nachgemessen, siehe unten).

## Fertig
- [x] Fünf neue Frets (`fight/frets.js`): Spongle, Chalkie, Paperduck, Satchel Snail, Atlas Crab
- [x] Weltregel Flut (`fight/world3.js`): 16-s-Zyklus, 2 s Ansage, 3–4 Inseln, Wasser bremst und schadet nie, Beute treibt zu Nod
- [x] Fünf Kissen-Wirkungen (Sponge, Chalk, Paper, Leather, Canvas)
- [x] Flicken w25, w27, w29, w32, d15, d16, s8, s9, n12 (die Zahlen-Flicken liefen schon)
- [x] Klänge für alle neuen Ereignisse, drittes Schlaflied

## Für das Bild (Art-Chat / HUD)
Felder an der Nacht `N`:
- `N.tide` 0..1, `N.isles = [{ x, y, r }]` (flache Ellipse: `hypot(dx, dy*1.3) < r`); trocken sind außerdem Mauseloch (Radius 120) und Truhe (105)
- `N.chalk = [{ x, y, t }]` (t = Restzeit, Start 3 s)
- `N.planes = [{ x, y, px, py }]` Papierflieger
- `N.motes = [{ x, y, t }]` goldene Flusen (d16); `N.frozen` > 0 = Uhr steht
- `N.puff` 0..24 (Pufferfish-Kissen bläht sich), `N.grip` 0..3 (Leather), `N.soaked` > 0 (Nod ist nass)

Felder am Fret: `soak` 0..1 (Spongle, `z` wächst schon mit), `hide` > 0 (Schnecke zurückgezogen), `map` > 0 (Karte offen,
Schutzkreis 120), `flip` > 0 (Ente umgeklappt), `sopped` > 0 (vollgesogen durch das Sponge-Kissen).

Ereignisse: `tidewarn {secs}`, `tide {up}`, `splash {x,y,r}`, `squirt {x,y,r}`, `hide`, `map`, `flip`, `ward`, `plane`,
`chalkburst`, `wave {x,y,f,len}`, `pufferburst {x,y,r}`, `choir` (Takt alle 1,2 s), `lining {m}`, `express {floors,bag}`,
`mote`, `freeze {secs}`, `meteor {x,y,r}`.

Flicken mit eigenem Aussehen: `S.body` (Body Pillow: Schlag ist 2,3-mal so weit), `S.puffer`, `S.lining` (Material wechselt).

## Entscheidungen
- **Deep Snooze:** Beim vierten Snooze geht sofort das Mauseloch auf; wer durchschlüpft, spielt im Snooze auf der nächsten
  Ebene weiter. Wenn die Zeit abläuft, wacht man wie gewohnt auf.
- **Night Express:** Gutgeschrieben werden die Ebenen seit dem letzten Kontrollpunkt, auch bei einem Start über Shortcut Hole.
  Stufe 3 startet direkt auf der nächsten neuen Ebene.
- **Overcrowded:** Je mehr man gerade besiegt, desto schneller kommt Nachschub (bis doppelt). Harte Grenze 140, damit es flüssig bleibt.
- **Snore Choir:** Ein fester Takt (1,2 s, Fenster 0,15 s). Da Nod von selbst schlägt, ist etwa jeder vierte Schlag ein WHUMP;
  wer Big Windup im Takt loslässt, trifft ihn gezielt.
- **Alte Frets:** dieselbe Mischung wie in Welt 2 (höchstens die sechs neuesten plus eine alte).
- In `core/stats.js` steht neben `BUILT` und den benannten Werten **eine** weitere Änderung: `WORLDS` wird mit importiert,
  damit die neuen Flicken erst mit Welt 3 auftauchen.

## Geprüft
- 180 Tests, 0 Fehler nach dem Einmischen des Hauptzweigs (davon 25 neue in `game/test/fight-world3.test.mjs`)
- Zwei Welten, gleiche Saat und Eingaben, Ebene 1–53: alter und neuer Stand liefern dieselbe Prüfsumme (45 688 Schritte)
- Jede neue Art: 40 von 40 Angriffen treffen einen stehenden Nod, Vorwarnung mindestens 0,6 s
- Fairness (6 Nächte je Ebene, nur Fluff-Kissen): mit 0,35 s Reaktion treffen 6–7 % der Angriffe, ohne Ausweichen 8–13 %
- Rechenzeit je Schritt (alle Flicken auf Höchststufe, bis 166 Frets): Mittel 0,10–0,25 ms, p99 bis 1,15 ms, höchstens 3,3 ms
- Browser 1280x720, Ebene 71–73, mit **geliehenen** Figuren in einer Wegwerf-Kopie: läuft ohne Fehler

## Nicht geprüft / offen
- Welt-3-Bilder fehlen noch: mit `?worlds=3` bricht das Spiel auf diesem Stand beim Zeichnen ab. Flut, Inseln, Striche usw. sind unsichtbar.
- Klänge und Musik nie angehört.
- Balance nicht geeicht: Mit allen Flicken auf Höchststufe besiegt der Automat alles, bevor es angreift.
- `design/check.mjs` endet mit „Ebene 25 nach 75 min“ (Ziel ab 80). Der Hauptzweig allein zeigt genau dasselbe: nicht diese Arbeit.

## Wünsche an den Orchestrator
- Art-Chat: fünf Figuren, fünf Räume, Stoffe, Flut/Inseln/Striche und die Ereignisse oben.
- HUD: Flut-Ansage bei `tidewarn`, Hinweis bei `express`.
- Balance Welt 3 eichen, sobald alles zusammen ist.
