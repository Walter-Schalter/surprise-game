# Kampf Welt 3 bis 5 (Ebene 51 bis 125) auf den Stand der ersten Welt

Nur für Entwickler.

## Geändert (Ebene 1 bis 50 wie nach Welt 2)
- Die Frets der Welten 3 bis 5 schlendern ruhig und kehren an der Wand um (`CALM`), außer denen mit eigener Laufart
  (Satchel, Cogling, Clockmoth, Dawnling).
- Höchstens 4 gleichzeitige Ansagen, dünne Pfeile unter Frets und Nod (schon mit dem Welt-2-Push).
- Leben (`tough` in `fight/night.js`): Welt 3 von 0,55 (Ebene 55) wachsend auf 1 (Ebene 75), Welt 4 voll, ab Ebene 101 0,55.

## Gemessen (`test/bot.mjs`, Können 0.6, Startwerte 1 bis 3, als Kette ab Ebene 50)
| Welt | Nächte ohne Kauf | Minuten für die Welt | schwerste Fünfergruppe |
|---|---|---|---|
| 2 (26 bis 50) | 13 bis 17 % | 140 bis 142 | |
| 3 (51 bis 75) | 15 bis 18 % | 91 bis 97 | 51 bis 55: 27 bis 41 % |
| 4 (76 bis 100) | 12 bis 14 % | 174 bis 194 | 91 bis 95: 22 bis 27 % |
| 5 (101 bis 125) | 5 bis 19 % | 102 bis 119 | 116 bis 120: 20 bis 58 % |

- Bilder in 915x412 mal 2 aus Welt 3, 4 und 5 angesehen.

## Nicht geprüft
- Bildrate auf echtem Gerät, Spielgefühl für einen Menschen.

## Offen für den Orchestrator
- Deep Nights (ab Ebene 126) sind beim Automaten eine Wand: 900 Minuten, nicht über Ebene 146, 77 % ohne Kauf.
  Ob das vorher schon so war, ist nicht gemessen; das Leben dort ist jetzt niedriger als vorher.
  Liegt eher an den Preisen und Flicken (`core/data.js`) als am Kampf.
- Die Zahlen oben gelten nur, solange `tune-real.mjs` das Leben ab Ebene 26 nicht neu eicht.

## Nachtrag: erste Welt (Wunsch Orchestrator)
- Auch Ebene 11 bis 25 höchstens 3 gleichzeitige Ansagen; die dünnen Pfeile unter Frets und Nod gelten jetzt überall.
- `design/check.mjs` (Startwert 2): Ebene 25 nach 106 statt 110 min, Ebene 20 nach 69 statt 74, Nächte ohne Kauf 5 statt 10 %.
- Automat ab Start, Startwerte 1 bis 6, Mittel: Ebene 25 nach 101 statt 111 min (9 % schneller), Ebene 20 nach 60 statt 68
  (12 %), Nächte ohne Kauf 7 statt 10 %, Treffer je Durchlauf 21 statt 38. Die erste Welt ist also spürbar sanfter.
- Behoben: seit dem Welt-2-Push verblassten viele Drachenschnüre nicht mehr (Zeile in `art/crowd.js` lag im Kommentar).

## Nachtrag: zähe Stellen geglättet (Wunsch Orchestrator)
- `TAME` in `fight/night.js`: Welt 3 beginnt bei Leben 0,47 (statt 0,55) und wächst bis Ebene 75 auf voll.
  Ebene 111 bis 120: Leben 0,38 und Beute mal 1,6.
- Gemessen, Kette ab Ebene 50, Startwerte 1 bis 6 (ersetzt die Zahlen der Welten 3 bis 5 oben):

| Welt | Nächte ohne Kauf | Minuten für die Welt | früher zähe Fünfergruppe, alle Durchläufe zusammen |
|---|---|---|---|
| 3 | 2 bis 13 % | 73 bis 85 | 51 bis 55: 22 % (einzeln 8 bis 29 %) |
| 4 | 9 bis 15 % | 153 bis 173 | 91 bis 95: 21 % |
| 5 | 0 bis 11 % | 77 bis 84 | 116 bis 120: 22 % (einzeln 0 bis 45 %, nur 5 bis 11 Nächte je Durchlauf) |
