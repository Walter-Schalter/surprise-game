# 04 · Werkstatt & Decke, dritter Teil
Dateien und Regeln wie bisher. Zuerst `claude/inspiring-einstein-0i56pt` einmischen, dann auf deinem Zweig `WORLDS` in `game/core/data.js` auf 2 setzen (nur dort, siehe `tasks/welt-2.md`).
1. **Flicken der Zweige T und F ab Ebene 25 bis 50**, Text = Regel, je ein Test, Werte in `derive` und `LABEL`.
2. **Welt 2 in der Werkstatt:** fünf neue Materialien und zehn Rezepte. Bilder liefert Chat 02 in `game/art/` unter denselben Namen (`loot`, `FABRIC`); bis dahin ein ruhiger Ersatz ohne Absturz. Neue Kunden passend zum Thema, alte bleiben.
3. **Zettel bei vielen Rezepten:** höchstens die sechs wichtigsten Zeilen, der Rest zusammengefasst.
4. **Decke bei 100 Flicken:** beim Öffnen auf das Neue und Kaufbare zoomen, kleiner Überblick, Sprung zu jedem Zweig, flüssig auf dem Handy.
5. **Fundstück-Moment:** Kommt ein Stück aus der Nacht (`N.found`, Übergabe durch `app.end` als `found`), ein ruhiger, schöner Augenblick in der Werkstatt, dann ins Album.
6. **Tagesgefühl:** kleine Veränderungen in der Werkstatt je Fortschritt (neue Vorhänge, Pflanzen, Bilder an der Wand), damit man sieht, wie weit man ist.

## Stand
- [x] 1. Flicken: t14–t17, f14–f16, f18, f19 mit Regel, Werten und Tests. **Offen: f12, f13, f17** – ihre Wirkung liegt allein in `game/fight`, sie stehen deshalb noch nicht in `BUILT`. Die Werte `s.string`, `s.gold`, `s.split` sind in `derive` schon da.
- [x] 2. Welt 2: Materialien, Rezepte, vier neue Kunden (je einer ab Ebene 25, 30, 35, 40), Ersatzbild ohne Absturz.
- [x] 3. Zettel: höchstens sechs Zeilen, der Rest als „N weitere Kissen“. Mehrere Kundenwünsche in einer Zeile.
- [x] 4. Decke: gleitet beim Öffnen zum Neuen und Kaufbaren, Schild „Neu“, Überblick zum Ziehen, Sprung zu sechs Bereichen (Punkt = kaufbar). Erscheint nur, wenn die Decke nicht ins Bild passt.
- [x] 5. Fundstück-Moment und Meisterstück (verkaufen oder behalten), `home/moments.js`.
- [x] 6. Zehn Stücke für die Werkstatt, alle fünf Ebenen eines, `home/decor.js`.

### Geprüft
- 106 Tests grün, `design/check.mjs`: „Alles in Ordnung“.
- In einer Wegwerf-Kopie mit `claude/fight-03` und `main.js` mit `pack`: 138 Tests grün. Browser 1280×720 und 915×412 (Finger): echte Nacht auf Ebene 20, Werkstatt, Fundstück, Meisterstück, zweites Kissen, Decke. Die nächste Nacht wurde nur am Handyformat gestartet. Das Fundstück war von Hand eingesetzt.
- Decke 740×360. Beim Ziehen mit 79 Flicken im Mittel rund 17 ms je Bild, langsame Bilder um 20 ms.
- Tastatur und reduzierte Bewegung für Rezept, Fundstück und Meisterstück.

### Nicht geprüft
- Kein echtes Handy, Klänge nicht gehört.
- Mehr als 79 Flicken (mehr sind noch nicht freigeschaltet).
- Welt 2 mit richtigen Bildern; bis dahin sehen die neuen Materialien alle gleich aus.
- Balance ab Ebene 25, auch t15 und t17.

### Selbst entschieden
- t15: 10 % der Kissen der letzten Nacht liegen morgens fertig da.
- t17: 4 % je Stufe, sicher nach dem 2,5-fachen Erwartungswert (Zähler `st.tries`, nicht `st.dry`), höchstens eines je Nacht. Behalten: Material kostenlos und eine Stufe stärker.
- Fundstücke trägt nur `app.end` ein, die Werkstatt liest `st.keep`.

### Wünsche an den Orchestrator
- **`main.js`, `app.night`:** `pack(st, S)` aus `home/trade.js` benutzen: `{ wear, off, fee, up, poor }`. `S.wear += up`, `off` an `createNight`, bei `poor` der bisherige Hinweis. Ohne das kostet ein behaltenes Meisterstück weiter Winks und w17 kennt die Auswahl nicht.
- **f12, f13, f17** an den Kampf-Chat geben; wer die Wirkung baut, trägt sie in `BUILT` ein.
- **Reihenfolge:** `WORLDS = 2` erst mit den Bildern der neuen Frets auf den Hauptzweig (siehe Warnung in `tasks/03-fight-3.md`).
- `core/data.js`, t17: „oder als dauerhaft als Waffe“ → „oder dauerhaft als Waffe“.
- `core/hud.js`: `lootIcon` stürzt bei Materialien ohne Bild ab; `home/bits.js` hat eine sichere Fassung.
