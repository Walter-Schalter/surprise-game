# PHASES – Bauplan

**Freigegeben am 28.12.2026:** bauen ohne Rückfrage, nach einem Limit weitermachen. Regeln für jede Phase: alte Tests bleiben grün, Neues wird im echten Browser gespielt und im Bild geprüft, dann gesichert und veröffentlicht. Feedback geht immer vor. Jeder Flicken bekommt beim Bau echte Spielwerte und einen Test gegen seinen Text. Welche Flicken zu einer Phase gehören, ergibt sich aus ihrer Ebene in `design/data.mjs`; `node design/check.mjs` prüft, dass keiner fehlt.

**Stand 28.12.2026:** Phasen 1 bis 9 sind gebaut. Offen bleiben Rückmeldungen vom Ausprobieren und die Frage nach einer APK.

## Aufteilung auf Chats
Phase 1 baut **dieser Chat allein**, damit das Fundament aus einem Guss ist. Danach arbeiten drei beschriftete Chats, jeder mit einer Aufgabe und eigenen Dateien. Dieser Chat führt zusammen, spielt durch und gibt frei.

| Chat | Aufgabe | Eigene Dateien |
|---|---|---|
| Surprise Game 02 · Figuren & Welten | **Zuerst Feinschliff:** Nod (Mütze 6a, Falten, Stoff, Bewegung), dann Frets, Räume, Animationen. Zeigt neue Figuren im Vergleich, bevor sie ins Spiel kommen | `game/art/` |
| Surprise Game 03 · Kampf & Effekte | Schläge, Verhalten der Frets, Treffergefühl, Ton | `game/fight/`, `game/sound/` |
| Surprise Game 04 · Werkstatt & Decke | Rezepte, Verkauf, Skilltree, Menüs | `game/home/`, `game/core/pause.js`, `game/style.css` |
| Surprise Game 05 · Prüfer | Spielt durch, sucht Fehler, prüft Tempo und Verständlichkeit, ändert nichts am Spiel | `tasks/check.md` |

Gemeinsame Dateien (`game/core/`, `design/data.mjs`) ändert nur dieser Chat. Jeder Chat arbeitet auf einem eigenen Zweig. Höchstens drei gleichzeitig.

## Phase 1: Eine Nacht, die Spaß macht (dieser Chat)
1. Spielfläche über den Grafikchip, fester Takt, Eingabe für Maus, Tastatur und Finger.
2. **Gerätetest:** 200 Gegner auf deinem Handy und PC mit Anzeige der Bilder je Sekunde. Erst wenn das flüssig ist, geht es weiter.
3. Nod in der gewählten Fassung mit Laufen, Schlagen, Treffer; Dust Bunny als erster Fret.
4. Treffergefühl: kurzer Halt, weißer Umriss, Zahl, Wölkchen, Beute fliegt zu Nod.
5. Nacht mit Wecker, Mauseloch, Ebene 1-3, Werkstatt mit Tiny und Puffy Pillow.
6. Decke mit den Flicken bis Ebene 1, Kissen selbst tragen, Speichern mit Übertragungs-Code.

**Fertig, wenn:** zehn Nächte hintereinander Spaß machen, nichts erklärt werden muss, Handy und PC flüssig laufen. Danach geht es ohne Pause weiter, Feedback geht vor.

## Die weiteren Phasen
| Phase | Inhalt | Flicken ab Ebene | Figuren & Welten | Kampf & Effekte | Werkstatt & Decke |
|---|---|---|---|---|---|
| 2 | Ebene 1-10 | 2-9 | Sockling, Raum unter dem Bett, starke Fassungen, große Truhe | Snooze, Aufladen, Rutschen, Starke | Rezepte bis Striped Bolster, Prachtkissen, Mondperlen |
| 3 | Ebene 11-25, **Welt 1 fertig** | 10-24 | Woolly, Downling, Buttonbug, Nähecke, Kommode, Spielzeugkiste | Wurf, Federn, Beuteball, Parade, Musik in Schichten | alle zehn Rezepte, Stammkunden, Helfer, Startpunkte |
| ⛳ | Welt 1 komplett selbst spielen, Tempo gegen die Simulation prüfen | | | | |
| 4 | Fundstücke, Album, Titelbild, Installieren als App | 25-32 | Fundstück-Bilder, Album | Wirkung der Fundstücke | Album, automatischer Abgleich, falls ein Konto da ist |
| 5 | Welt 2 | 33-50 | fünf Frets, Räume | Regel der Welt, neue Materialien | zehn Rezepte |
| 6 | Welt 3 | 51-75 | wie Phase 5 | wie Phase 5 | wie Phase 5 |
| 7 | Welt 4 | 76-100 | wie Phase 5 | wie Phase 5 | wie Phase 5 |
| 8 | Welt 5 und Ende der Geschichte | 101-125 | wie Phase 5, Schlussbild | wie Phase 5 | wie Phase 5 |
| 9 | Endlos-Ebenen, Feinschliff, APK falls gewünscht | – | Mischwelten | Traumregeln | Balance über 60 Stunden |

Nach jeder Welt gibt es einen Kontrollpunkt mit Durchspielen und Feedback.
