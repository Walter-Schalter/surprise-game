# 04 · Werkstatt & Decke, zweiter Teil: Welt 1 bis Ebene 25
Dateien und Regeln wie in `tasks/04-home.md`, dazu erlaubt: eigene Zeilen für die Zweige T und F in `game/core/stats.js` (`BUILT`, Werte am Ende von `derive`). Teil 1 ist abgenommen. Zuerst `claude/inspiring-einstein-0i56pt` einmischen.

1. **Handy-Fehler:** Beim Prachtkissen überdeckt der Goldring auf 915×412 die Zeile „Heute Nacht trägst du“.
2. **Second Pocket (t4), Third Pocket (t9):** zwei und drei Materialien zugleich tragen. `st.wear` darf ein Material oder eine Liste sein, `core/main.js` rechnet schon mit beidem. Auswahl muss auch mit dem Finger sofort klar sein.
3. **Rag Mill (t7), Helping Paws (t8), Display Window (t11), Bulk Order (t13), t10, t5, t12** und übrige Zahl-Flicken des Zweigs T bis Ebene 24. Text = Regel, je ein Test. Helfer sieht man bei der Arbeit.
4. **Keen Nose (f7):** Material auswählen, Wahl steht in `st.nose`. Der Kampf-Chat baut die Wirkung.
5. **Shortcut Hole (d9):** Startwahl zeigt die zusätzlichen Start-Ebenen. Die Regel liefert der Kampf-Chat als `starts(best, q)` in `game/fight/starts.js`; bis dahin im gleichen Format selbst rechnen.
6. **Neue Rezepte feiern:** kurzer schöner Moment, wenn ein Rezept dazukommt, mit Bild und Zutaten.
7. **Fundstücke-Album (Phase 4 vorgezogen):** nur die Ansicht. Liste `KEEPSAKES` in `core/data.js`, Besitz in `st.keep = { Name: Anzahl }`. Ein genähtes Album mit Seiten, gefundene Stücke gezeichnet, fehlende nur als Umriss ohne Namen und ohne Verrat. Welt-2-und-später-Dinge nicht zeigen. Erreichbar von der Decke, sobald das erste Stück da ist.
8. Alles bis Ebene 25 einmal im Browser durchgehen: große Zahlen, 60 und mehr Flicken, viele Rezepte auf dem Zettel.

## Stand 28.12.2026: alle acht Punkte gebaut
- [x] **1 Goldring:** Die Auswahl für heute Nacht kommt erst nach Verkauf und Prachtkissen. Nichts überdeckt sich mehr.
- [x] **2 Taschen (t4, t9):** Knöpfe mit Nummer 1, 2, 3; das Bild auf dem Reiter wird zum Kissen aus diesen Bahnen. Ist alles voll, fällt das älteste heraus. Auch direkt auf der Karte von w3, t4 und t9 wählbar.
- [x] **3 Zweig T bis Ebene 24:** Regeln in `home/trade.js` und `workshop.js`, Bilder in `home/helpers.js`: Traumhelfer, Mühle, Schauständer, Auftragskiste.
- [x] **4 Keen Nose (f7):** Auswahl in der Werkstatt und auf der Karte, `st.nose`. Beim Kauf ist das neueste Material gewählt.
- [x] **5 Shortcut Hole (d9):** Startwahl zeigt die neuen Ebenen aus `fight/starts.js`, auch sofort nach dem Kauf.
- [x] **6 Neues Rezept:** `home/recipe-card.js`, höchstens drei Zettel nebeneinander, ein Tipp oder rund vier Sekunden.
- [x] **7 Album:** `home/album.js`, 21 Zeichnungen in `home/keepsakes.js`. Fehlendes ist eine leere gestickte Stelle, bei allen gleich nichtssagend. Seiten für Fabled und seltener gibt es erst mit dem ersten Fund dort, ohne Anzahl.
- [x] **8 Durchgang bis Ebene 25** mit 64 Flicken, Milliarden Winks, vier Wünschen, Großauftrag.

**Regeln, die ich festgelegt habe**
- Rag Mill: 3 zu 1, nur wenn die Nacht dadurch mehr einbringt. Gemahlen wird zuerst das älteste Material.
- Helping Paws: Stufe 1 näht parallel (halbe Nähzeit), Stufe 2 verkauft mit. Kein Geldvorteil, reiner Komfort.
- Display Window: +20 % je Stufe für eine Sorte. Was gerade im Fenster stand, geht eine Nacht lang nicht. `st.show = { name, last }`, `st.sold` merkt die Einnahmen je Sorte.
- Bulk Order: drei Sorten, mindestens eine aus Fluff oder Sock, je Nacht höchstens ein Viertel. Lohn: Materialwert und 40 % einer Nacht je Stufe. Nach acht Nächten wird der gelieferte Teil bezahlt. `st.bulk`.
- Prachtkissen: Wer nicht tippt, verkauft es nach fünf Runden normal.

**Geprüft:** alle Tests, je Flicken einer. Browser (Chromium ohne Grafikkarte) in 740×360, 915×412 und 1280×720, dazu ein Ablauf mit echten Berührungen: Rezept, Prachtkissen, drei Materialien, Schaufenster, Spürnase, nächste Nacht, zweite Werkstatt, Spielstand-Code. Zuletzt noch einmal nach dem Einmischen des Hauptzweigs mit Kampf Teil 2: 88 Tests grün.

`node design/check.mjs` meldet unverändert die fünf bekannten Tempo-Abweichungen.

**Nicht geprüft:** echtes Handy, Safari und Firefox, Klang, ob sich Schaufenster und Großauftrag über viele echte Nächte gut anfühlen. Preise sind dafür nicht geeicht.

**Wünsche an den Orchestrator**
1. `main.js`, `app.night`: `nose:st.nose` an `createNight` geben. Ohne das nimmt die Nacht immer das neueste Material, die Auswahl bleibt wirkungslos (im Test so gesehen).
2. Welt 2: Farbe und Bild eines Rezepts richten sich nach der letzten Zutat (`matOf` in `home/bits.js`, ebenso die Auswahl beim Großauftrag). In den neuen Rezepten steht das Hauptmaterial teils vorn, bitte in `RECIPES` ans Ende stellen.
3. `bot.mjs` wählt weder Schaufenster noch Prachtkissen. Beim Eichen beachten.
4. Fundstücke: Das Album zeigt die Wirkung als Text. Bitte erst fallen lassen, wenn sie wirklich wirkt.

## Funde aus `tasks/check.md` (28.12.2026)
- [x] **F3** Start-Ebene springt mit jedem neuen Kontrollpunkt mit. Eine bewusste Wahl danach bleibt bis zum nächsten. Wer ganz oben startet, wandert auch bei Shortcut Hole mit (`follow` in `home/trade.js`, Felder `st.mark`, `st.top`).
- [x] **F4** First Filling zieht beim Kauf gleich Fluff an. Neben „Nächste Nacht“ liegt das gewählte Kissen als Knopf und öffnet die Auswahl. Jedes Material hat einen Satz, jede Stufe zeigt ihren Wert (gelesen aus `fight/pillow.js`).
- [x] **F5** Werkstatt und Decke nehmen erst 350 ms nach ihrem ersten Bild Eingaben an (`guard` in `home/widgets.js`). Der Faden des Prachtkissens läuft erst nach 0,8 s los.
- [x] **F7** war mit Teil 2 schon behoben.
- [x] **F8** Perfect Knot verdoppelt den Preis der teuersten Kissen, je Stufe eins mehr. Faster Needle: je Stufe 8 % mehr Kissen, Bruchteile zählen in der nächsten Nacht weiter (`st.scrap`). Texte in `core/data.js`, `s.yield` in `core/stats.js`.
- [x] **F17** Eingabe und Leertaste starten auf der Decke die nächste Nacht. Nur wer vorher mit den Pfeiltasten einen Flicken gewählt hat, näht damit auf. In den Einstellungen schließt Esc auch nach einem Klick daneben.
- [x] **F18** „1 Wink“; auf den Karten steht „Stufe“ statt „Level“ (die Daten selbst sind unverändert).
- [x] **F19** Hände hängen an Ärmeln, die unter dem Schal hervorkommen.

**Geprüft:** 92 Tests; im Browser Doppeltippen, Kissenwahl und Knoten mit Berührung (915×412, Ansicht auch 740×360), Tastatur und Einstellungen am PC (1280×720).
**Für die Eichung:** Perfect Knot bringt in großen Nächten jetzt deutlich weniger als vorher (Preis einzelner Kissen statt 8 % der Nacht), Faster Needle dafür bis zu 32 % mehr Kissen. In `design/sim.mjs` steckt beides noch mit den alten Werten.

