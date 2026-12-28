# Kampf Welt 2 (Ebene 26 bis 50) auf den Stand der ersten Welt

Nur für Entwickler.

## Geändert (Ebene 1 bis 25 unverändert)
- Höchstens 3 Frets holen in Welt 2 gleichzeitig aus, ab Ebene 51 höchstens 4 (`TAME` in `fight/night.js`).
- Vorwarnung in Welt 2 mindestens 0,8 s (`WARN.late`).
- Die Frets der Welt 2 schlendern wie die der ersten Welt und kehren an der Wand um.
- Enger Raum: weniger und kleinere Pfützen, kleinere Duftwolke (über Nod durchsichtig), weniger Wachs, Corky prallt nur einmal ab.
- Pfeile ab Ebene 26 dünner und blasser, nur am Boden (unter Frets und Nod), nicht mehr über der Menge.
- Leben der Frets ab Ebene 26 mal 0,55 (`tough`). Gilt auch für alle späteren Welten, damit es keinen Sprung gibt.
- Falltür je Welt eingefärbt (Wunsch 02). Schwarzer Streifen bei 1024x768 weg (Wunsch 02).

## Gemessen (`test/bot.mjs`, Können 0.6, Startwerte 1 bis 3, ab Ebene 25 bis 50)
| | vorher | nur Kampf-Umbau | jetzt |
|---|---|---|---|
| Nächte ohne Kauf | 43 bis 48 % | 41 bis 46 % | 13 bis 17 % |
| Minuten von Ebene 25 bis 50 | 265 bis 281 | 260 bis 267 | 140 bis 142 |

- Gleichzeitige Ansagen (6 Nächte je Ebene): höchstens 3 bis Ebene 50, höchstens 4 ab Ebene 58.
- `node --test game/test/*.test.mjs` und `design/check.mjs` laufen durch.
- Bilder in 915x412 mal 2 und 1024x768 angesehen.

## Nicht geprüft
- Bildrate auf einem echten Gerät. Ohne Grafikchip im Container: Ebene 16 etwa 43, Ebene 46 etwa 39, Ebene 83 etwa 37 Bilder/s.
- Wie es sich für einen Menschen anfühlt (nur Automat und Standbilder).

## Wünsche an den Orchestrator
- Welt 2 ist beim Automaten nur noch etwa halb so lang. Allein mehr Beute hat nicht gereicht (vierfache Beute: noch rund 30 % ohne Kauf).
  Wenn die alte Länge bleiben soll, geht das nur über mehr und kleinere Käufe in `core/data.js`, nicht über mehr Leben:
  höheres Leben bringt die kauflosen Nächte zurück.
- Bitte beim nächsten Eichen mit `design/tune-real.mjs` beachten: Die Zielminuten dort und „unter 20 % ohne Kauf“ widersprechen sich.
