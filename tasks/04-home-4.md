# 04 · Werkstatt & Decke, vierter Teil: die erste Stunde glänzt
Regeln wie bisher. Zuerst `claude/inspiring-einstein-0i56pt` einmischen (enthält Welt 2, `pack` ist angeschlossen).
1. **Erste Stunde:** Spiele Nacht 1 bis 12 im Browser am Handy-Format nur mit Tippen. Nach jeder Nacht: Ist klar, was neu ist, was sich lohnt, wie lange es dauert? Schau dir jedes Bild an. Alles unter einer Sekunde Warten, nichts blockiert den schnellen Weg „Zettel → Decke → Nacht“ (höchstens drei Tipps).
2. **Kaufgefühl:** Aufnähen soll sich jedes Mal belohnend anfühlen (Stich, Klang, kleine Wirkung am Flicken, sichtbare Zahl). Gedrückt halten kauft weitere Stufen.
3. **Ziele:** Am Zettel eine einzige, ruhige Zeile „Als Nächstes“ (nächster Fret, nächstes Rezept oder nächster Flicken mit Fortschritt), damit man immer weiß, worauf man hinarbeitet.
4. **Lange Pause:** Beim Wiederkommen nach Stunden eine kurze freundliche Begrüßung mit dem Stand („Ebene 14, fast genug für …“). Keine Strafe, kein Zwang, keine täglichen Pflichten.
5. **Welt 3** in der Werkstatt nach `tasks/welt-3.md` (Ersatzbilder, bis Chat 02 liefert), Flicken T und F ab Ebene 50 bis 75, neue Kunden.

## Stand
- [x] 1. Erste Stunde: zwölf Nächte mit Automat im Kampf und Tippen in Werkstatt und Decke, jedes Bild angesehen. Zettel → Decke → Nacht sind zwei Tipps. Behoben: „Nächste Nacht“ ragte über den Rand, neue Flicken lagen außerhalb des Bildes.
- [x] 2. Kaufgefühl: Lichtring, neuer Wert steigt auf, Töne klettern beim Halten, goldene Sterne bei „Ganz aufgenäht“, neue Nachbarn springen auf. Halten endet still, wenn die Winks ausgehen.
- [x] 3. „Als Nächstes“ unter dem Zettel (`aim` in `home/workshop.js`, `home/goal.js`), ersetzt die Zeile „Ab Ebene …“. Der nächste Fret erscheint nur als Schatten.
- [x] 4. Gruß nach drei Stunden Pause, ein Tipp nimmt ihn weg.
- [x] 5. Welt 3, nur mit `WORLDS` ab 3: Showpiece Rack (t19) mit Wahl Knoten oder Verschenken, fünf neue Kunden (Ebene 50 bis 70), fünf Tischsachen (Ebene 55 bis 75), Sätze und Werte für die fünf neuen Stoffe. t18, t20, f20, f21 sind Zahl-Flicken und waren schon da.


### Funde aus Prüfrunde 2
- [x] R3: Auf Karten mit Auswahl steht „Auftrennen“ am Handy oben neben der Stufe. Der Name des Zweigs entfällt dort.
- [x] R4: Liegt unter dem Rand der Abrechnung noch etwas, steht dort „Wünsche und Großauftrag ▾“. Ein Tipp springt hin.
- [x] R5: Öffnet sich die Auswahlleiste, rückt der Raum hoch. Nod, sein Kissen und der Helfer bleiben frei.
- [x] R6: Die Decke räumt ihre Lauscher beim Verlassen selbst weg. Fünf Runden Decke → Werkstatt ohne Tastendruck: die Zahl bleibt gleich.
- Angesehen bei 915×412 und 740×360, R3 bis R5 auch bei 1280×720.

### Welt 3: Entscheidungen, Prüfung, Offenes
- Ein Geschenk kommt immer nach drei Nächten dreifach zurück, ohne Geschick. Der Knoten zahlt sofort, aber nur, wenn er sitzt. Das zweite Prachtkissen besteht aus den nächstteuersten Kissen (`showpiece(r, S, skip)`), Geschenke liegen in `st.gifts`.
- Geprüft: 184 Tests grün, `test/home4.test.mjs` läuft von selbst auch mit `TTD_WORLDS=3`. Im Browser mit `?worlds=3` angesehen: 1280×720, 915×412, 740×360, Ebene 56 und 75, beide Wege der Karte, Dankeschön-Zeile. Mit `WORLDS = 2` die Werkstatt auf Ebene 50 bei 915×412 noch einmal angesehen: unverändert.
- Dafür habe ich die fehlenden Frets nur in einer weggeworfenen Kopie durch alte Bilder ersetzt. Ohne diese startet `?worlds=3` noch nicht (`bakeSprites` in `art/sprites.js` findet `FRETS.spongle.loot` nicht).
- Nicht geprüft: Töne, echtes Handy, die neuen Stoffe mit ihren richtigen Bildern, eine Nacht in Welt 3 und damit der Weg Nacht → Werkstatt.
- `design/check.mjs` meldet weiter „Ebene 25 nach 75 min“, wie der Hauptzweig vor dem Einmischen. An Preisen und Leben habe ich nichts geändert.

### Wünsche an den Orchestrator
- Bilder-Chat: Welt 3 braucht in `art/` die fünf Frets, die fünf Stoffe in `FABRIC` und ein Raumbild. Ohne Raumbild bricht jede Nacht ab Ebene 51 ab (`art/view.js:18`, `flames` von undefined).
- Eichung: t19 kostet jetzt 1,5e18 Winks (Ebene 58). In meiner gestellten Nacht auf Ebene 75 kamen 1,7e14 herein. Bitte beim Eichen von Welt 3 mit ansehen.
