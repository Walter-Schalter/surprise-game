# 03 · Kampf & Effekte, dritter Teil
Dateien und Regeln wie in `tasks/03-fight.md`, Teil 2 zuerst fertig machen. Dann `claude/inspiring-einstein-0i56pt` einmischen.
1. **Welt 2** nach `tasks/welt-2.md`: Verhalten der fünf Frets, Pfützen, Mischung mit alten Frets, fünf Kissen-Wirkungen. Kennungen aus `MATERIALS[i][3]` lesen statt fester Liste.
2. **Flicken** der Zweige W, D, S, N ab Ebene 25 bis 50, Text = Regel, je ein Test.
3. **Fundstücke:** `KEEPSAKES` und `RARITY` in `core/data.js`. Reine Funktion `roll(keep, dry, rnd)` in `game/fight/keepsakes.js` mit weichem Pechschutz (sicher beim 2,5-fachen Erwartungswert), Ereignis `keepsake {name}`, gesammelt in `N.found`. Wirkungen der „Odd“-Stücke als benannte Werte, je ein Test. Besitz kommt als `keep` in `createNight`.
4. **Musik:** eigenes Thema für Welt 2, gleiche Stimmung.
5. Automat und Leistung wie in Teil 2 prüfen und messen.

---

## Stand (Kampf-Chat)

- [x] 1. Welt 2: fünf neue Frets mit eigenem Verhalten, Pfützen, Mischung (höchstens sechs neueste plus eine alte), fünf Kissen-Wirkungen. Kennungen kommen aus `MATERIALS[i][3]`.
- [x] 2. Flicken W, D, S, N bis Ebene 50: n8, w18, n9, s6, s7, w17, w21, w24, n11 (die Zahl-Flicken wirken über die Daten). Je ein Test.
- [x] 3. Fundstücke: `fight/keepsakes.js`, Ereignis `keepsake`, `N.found`, alle „Odd“-Wirkungen. Je ein Test.
- [x] 4. Zweites Schlaflied für Welt 2 und Klänge für alle neuen Ereignisse.
- [x] 5. Automat, Leistung, Browser.

### ⚠️ Vor dem Hauptzweig
`WORLDS` steht schon auf 2, aber `art/frets.js` kennt `towelin`, `popper`, `lavendling`, `corky`, `waxbee` noch nicht. Mit diesem Zweig zusammen **stürzt das Spiel ab Ebene 26 ab** (`crowd.js` liest `FRETS[e.k]`). Erst die Figuren zeichnen oder bis dahin `WORLDS = 1` setzen (dann gibt es weder neue Frets noch Pfützen).

### Geprüft
- 127 Tests grün (31 neue in `test/fight-world2.test.mjs`), `design/check.mjs`: „Alles in Ordnung“.
- Leistung, 90 Frets: Ebene 70 im Mittel 0,11 ms je Schritt (p99 0,65, höchstens 3,4); Welt 2 mit Pfützen und Platzern 0,16 ms (p99 0,84, höchstens 1,8).
- 15 Nächte auf Ebene 26–46 mit allen Flicken: 228 Ebenen, keine kaputten Zahlen.
- Browser 1280×720, Ebene 31–35 und 41–45, mit **geliehenen** Figuren in einer Wegwerf-Kopie: keine Fehler. 915×412×2 mit Fingerbedienung nur auf Ebene 12–15.

### Nicht geprüft
- Klänge und Musik wurden nicht gehört.
- Neue Frets, Pfützen, Duftwolken und Popper-Schatten sind noch nicht zu sehen (Bild fehlt).
- Balance von Welt 2 ist nicht geeicht, Handy-Format ab Ebene 26 nicht angesehen.

### Gemessen (Automat, Können 0,6, 450 Minuten, Startwerte 1/2/3, Minuten bis Ebene)
| Ebene | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 |
|---|---|---|---|---|---|---|---|---|
| Startwert 1 | 7 | 17 | 38 | 61 | 113 | 223 | 377 | – |
| Startwert 2 | 7 | 18 | 36 | 56 | 106 | 218 | 371 | – |
| Startwert 3 | 7 | 16 | 42 | 73 | 121 | 219 | 364 | – |

Beste Ebene jeweils 37. Von 292–297 Nächten blieben 165–173 ohne Kauf. **Welt 2 ist also deutlich zu zäh** (Ziel in `design/tune-real.mjs`: Ebene 50 nach 425 min); Leben und Preise müssen dort noch geeicht werden.

### Selbst entschieden
- s7: Snooze beim letzten Klingeln (2,0–2,9 s) gibt für die ganze Nacht +15/20/25 %, einmal je Nacht.
- w17: Hände im Wechsel, 35 % schneller; ohne gewähltes `off` das neueste nicht getragene Material. Nur mit getragenem Kissen.
- w21: ein zusätzliches Material plus Nachstupser mit 35 % Schaden.
- s6: Chance Stufe/3. n8: je Stufe +50 % Leben, +1 Perle, +50 % Beute, einmal 4 + 2 × Stufe Wachen.
- n11: seltene Frets fliehen, verschwinden nach 9 s, 8-fache Beute.
- Fundstücke nur mit f14, Würfel je Seltenheit; Aufwachen behält Gefundenes.
- Popcorn- und Aftershock-Platzer lösen keine Ketten aus.

### Wünsche an den Orchestrator
- **Bild:** Figuren für die fünf neuen Frets (siehe oben); `N.puddles`, `N.clouds`, Popper-Landepunkt `e.jx/e.jy/e.air`, `e.rare`, `e.guard`, `e.drowsy`, `e.glue`, kleinere Truhe bei `chest.small`.
- **Anzeige:** Fenster für s7 auf dem Klingel-Balken; Materialzeichen für die neuen Materialien in der Beute-Leiste prüfen.
- **Fundstücke einschalten:** `f14` steht noch nicht in `BUILT` (Zweig F, nicht meiner). Kampf und Spielstand sind bereit; erst mit `f14` fallen Fundstücke.
- **Werkstatt:** `createNight` nimmt `off` (zweites Material für w17) – `main.js` übergibt es noch nicht.
- **Balance:** `design/tune-real.mjs` für 25–50 laufen lassen.

---

## Nachtrag (nach den zwei Nachrichten des Orchestrators)

- [x] `KEEP_BUILT` in `fight/keepsakes.js`: Es fällt nur, was wirkt (5 „Odd“, 5 „Rare“). Nicht dabei: Chewed Pencil, Unposted Letter (beide Werkstatt) sowie alle „Fabled“ und „Once in a Dream“.
- [x] „Rare“ mit Wirkung und Test: Marble of Marbles, Borrowed Umbrella, Half a Whistle, Tin Moon, Tangled Kite.
- [x] f12, f13, f17 gebaut, getestet und in `BUILT`.

Geprüft: 137 Tests grün, `design/check.mjs` „Alles in Ordnung“, 10 Automaten-Nächte auf Ebene 26–46 mit allen zehn Fundstücken (keine kaputten Zahlen, Schritt im Mittel 0,02 ms, höchstens 4,1 ms). Nicht geprüft: nichts davon im Browser angesehen oder angehört.

Selbst entschieden: f12 gibt beim dritten Starken die Perlen zusätzlich, einmal je Nacht. f13-Goldene bleiben, bis man sie hat. f17 teilt sich ab 12 Teilen. Half a Whistle: das zweite Schaf kommt 0,5 s nach dem ersten. „Knöpfe“ sind Knopf-Beute und der Glücksknopf, höchstens 8 rollen zugleich.

Wünsche:
- **Bild:** `N.balls` (ab dem zweiten Eintrag ist noch nichts zu sehen), `N.strings` (bisher nur Funken), `e.gold`.
- **Werkstatt:** die `derive()`-Zeile für `string/gold/split` steht jetzt auch hier; die doppelte kann beim Zusammenführen weg. Wer Chewed Pencil oder Unposted Letter baut, trägt den Namen in `KEEP_BUILT` ein.
