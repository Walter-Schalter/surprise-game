# 04 · Werkstatt & Decke
**Deine Dateien:** `game/home/`, `game/core/pause.js`, `game/style.css`, neue Tests `game/test/home.test.mjs`, `tasks/04-home.md`. **Ausnahme:** In `game/core/stats.js` darfst du Kennungen in `BUILT` eintragen.
**Ziel:** Die Zeit zwischen zwei Nächten macht selbst Freude und dauert höchstens Sekunden. Alles sieht genäht und handgemacht aus, passend zu `ART_STYLE.md`, nichts wie ein Baukasten.

1. **Werkstatt als Ort** statt Kasten: Nähtisch bei Kerzenlicht, Beute fällt auf den Tisch, Kissen werden gestopft und zugenäht, wandern ins Regal, Kunden holen sie, Winks fliegen. Höchstens 6 s, ein Tipp überspringt. Rezepte sichtbar: woraus ein Kissen besteht und welches als Nächstes kommt.
2. **Decke:** wirkt noch wie eine Technik-Skizze. Echte Stoffflicken je Zweig mit Muster (Streifen, Punkte, Karo, Blümchen), Nähte, ein kleines gezeichnetes Symbol je Flicken statt nur Text, Kauf mit Nadel und Faden, Zweige erkennbar, Randflicken der nächsten Ebene als Ahnung. Ziehen, Zoomen, Antippen bleiben. Bei 141 Flicken flüssig (Flicken einmal zeichnen, dann nur kopieren). Karte und Knöpfe dürfen Flicken nicht verdecken, auf die man tippen will.
3. **Kaufen angenehm:** Karte zeigt vorher → nachher, gedrückt halten kauft mehrere Stufen, Hinweis auf den nächsten sinnvollen Kauf, nie Zwang.
4. **Perfect Knot (t3):** ein Prachtkissen pro Nacht, im richtigen Moment tippen für doppelten Preis, freiwillig. **Regulars (t6):** Stammkunden mit Wünschen. Regeln in `workshop.js`, mit Tests.
5. **Pause und Einstellungen** im selben Stil: eigene Schalter und Regler statt der grauen des Browsers. Auch das Auswahlfeld „ab Ebene“ auf der Decke.
6. Schrift mindestens 13 px auf dem Handy, Knöpfe mindestens 44 px, Tastatur bedienbar.

## Stand 28.12.2026: alle sechs Punkte gebaut
- [x] **1 Werkstatt:** `home/workshop-ui.js`, Kundschaft in `guests.js`. Beute fällt, Nod stopft und näht, Regal, Fenster mit Kunden, Winks fliegen. Rechnerisch höchstens 5,6 s, ein Tipp überspringt. Die Rechnung zeigt je Kissen die Zutaten, neue Rezepte und das nächste.
- [x] **2 Decke:** `quilt-ui.js`, Stoffe und Kleinteile in `craft.js`, 91 Symbole für alle 141 Flicken in `patch-icons.js`. Der Nähkasten liegt neben der Decke, Karte und Knöpfe können keinen Flicken verdecken. Die ganze Decke ist ein fertiges Bild, das nur verschoben wird; neu gemalt wird nur Geändertes.
- [x] **3 Kaufen:** vorher → nachher, Halten kauft weiter, Tipp zum nächsten Kauf oder fehlender Betrag.
- [x] **4 Perfect Knot, Regulars:** Regeln in `workshop.js`, Tests in `test/home.test.mjs`.
- [x] **5 Pause:** eigene Schalter, Regler, Ebenen-Wähler (`widgets.js`), dazu ein Musik-Regler.
- [x] **6 Größen:** gemessen an 740×360 und 915×412: Schrift in Werkstatt und Decke ab 13 px, Knöpfe ab 44 px. Decke mit Pfeiltasten, Eingabe, + und − bedienbar.

**Entscheidungen**
- Prachtkissen: Bonus 8 % der Nachteinnahmen je Stufe, ein Versuch, daneben kostet nichts.
- Stammkunden: ein Kunde je Stufe. Der Wunsch wird zuerst genäht und zahlt doppelt; gewünscht wird nur, was sich lohnt. Nach vier Nächten ohne Erfolg kommt ein neuer Wunsch. Gespeichert in `st.wishes`.
- „Stufe 1 → 2“ steht nicht extra auf der Karte, wenn ein Flicken keinen Zahlenwert hat; die Stufe steht schon unter dem Namen.

**Geprüft:** 54 Tests grün. Browser (Chromium ohne Grafikkarte) in 740×360, 915×412, 1024×768, 1280×720 und 1920×1080. Mit echten Berührungen: tippen, ziehen, zwei Finger, halten, auftrennen, Knoten treffen, drei Nächte Spiel → Werkstatt → Decke. Rechenzeit der Decke mit 141 Flicken: von 34 ms auf etwa 3 ms je Bild; der erste Aufbau braucht hier zweimal rund 0,2 s.

**Nicht geprüft:** echtes Handy, Safari und Firefox, Klang der Szene, Tempo mit echter Grafikkarte. Auf 740×360 müssen drei lange Kartentexte gescrollt werden.

**Offen:** `node design/check.mjs` meldet fünf Tempo-Abweichungen (Käufe in 30 min 172/177, Welt 1 in 48,6/43,6 min, Ebene 125 nach 16,9 h). Dieselben fünf kommen auch ohne meine Änderungen auf dem Hauptzweig.

**Wünsche an den Orchestrator**
1. `main.js`: Während Werkstatt und Decke offen sind, zeichnet `view.draw` das verdeckte Zimmer weiter. Auslassen, wenn `app.mode === 'home'`, spart Akku.
2. `stats.js`: Zeile `s.knot`, `s.regulars` und t3/t6 in `BUILT` sind wie erlaubt eingetragen.
3. Neue Werte in `derive()` bitte auch in `LABEL` in `workshop.js` benennen, dann zeigt die Karte vorher → nachher.
4. `bot.mjs`: Der Automat kauft t3, zieht aber keinen Knoten. Beim Eichen der Preise beachten.
