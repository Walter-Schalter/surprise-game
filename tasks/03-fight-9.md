# 03 · Kampf & Effekte, neunter Teil: Endlos ab Ebene 126 (Deep Nights)
Nur für Entwickler. Nur hinter `WORLDS >= 5`. Hauptzweig zuerst einmischen. Gleiche Prüfsumme bis Ebene 125.
1. **Mischung:** Ab 126 gehört jede Fünfergruppe zu zwei Welten (fest aus der Ebene bestimmt, nie zweimal dasselbe Paar hintereinander). Frets aus beiden, Weltregel nur von der ersten, damit es lesbar bleibt. `N.env` = Welt fürs Zimmer. Höchstens sieben Fret-Arten gleichzeitig.
2. **Traumregeln:** je Fünfergruppe eine, der Spieler wählt vor der Nacht aus drei Vorschlägen (Vorschläge fest aus der Ebene bestimmt, einmal gewählt gilt für alle fünf Ebenen, jederzeit umwählbar). Daten in `fight/rules.js` als `RULES = [{ id, name, text, v }]`, Funktion `offers(floor)` → drei Kennungen, `createNight({ rule })`. Die sechs vorhandenen Twists zählen mit. Dazu mindestens acht neue aus der Liste in `design/SPOILERS.md`, nur solche, die ohne neue Bilder gut aussehen und sich wirklich anders spielen. Lieber acht richtig gute als achtzehn halbe. Jede bringt +20 bis +80 % Beute, gemessen wie bei den Twists. Regel und Twist gehen nicht zugleich, die Regel ersetzt den Twist.
3. **Stärke:** Leben, Menge und Beute wachsen ohne Sprung bei 125 → 126 weiter. Kein Wert darf bei Ebene 500 `Infinity` oder `NaN` werden, die Menge auf dem Feld bleibt gedeckelt. Ein Test prüft Ebenen 126 bis 1000 stichprobenweise.
4. Danach eine **eigene Durchsicht über alle fünf Welten**: Welche zwei Frets und welche zwei Kissen spielen sich am langweiligsten? Benennen, begründen, je einen kleinen Verbesserungsvorschlag in den Bericht. Noch nicht bauen.

## Bericht (Punkte 1 bis 4 erledigt)
Neu: `fight/deep.js` (Paare, Mischung, `N.env`), `fight/rules.js` (`RULES`, `offers(floor)`), `test/fight-deep.test.mjs` (15 Tests).

**Gebaut**
- Ab 126 je Fünfergruppe zwei Welten (20 feste Paare, jede führt viermal), sieben Fret-Arten (4 + 3). Zimmer und Weltregel
  von der ersten. `N.env` ist wie bisher eine Ebenennummer 1 bis 125, nach der sich das Zimmer richtet.
- 14 Regeln: die sechs Twists sowie Mirror Nod, Border Patrol, Backwards Day, Copycats, Feather Flood, Silent Night,
  Low Gravity, Golden Hour. Eine Regel ersetzt den Twist.
- `createNight({ rule })`: eine Kennung (gilt für die Gruppe der Startebene) oder `{ [erste Ebene der Gruppe]: Kennung }`.
  Nicht angebotene Kennungen werden ignoriert. Führt die Nacht in eine Gruppe ohne Wahl, endet die Regel.

**Gemessen**
- Bis Ebene 125 gleiche Prüfsumme (Welt 2 `abd63bd2`, 3 `0a357816`, 4 `b709edad`, 5 bis 125 `e01af9e7`).
- Alle Tests mit zwei bis fünf Welten grün; `design/check.mjs` in Ordnung. Ebenen 126 bis 1000 stichprobenweise: alle
  Werte endlich, Feld gedeckelt, kein Sprung bei 125 → 126.
- Beute je Minute je Regel gegenüber ohne Regel (Automat, voller Ausbau, 16 Nächte × 3 Gruppen): Bounces 1,35 · Tiny 1,25 ·
  Huge 1,39 · Magnet 1,45 · Heavy 1,30 · Alarm 1,29 · Mirror 1,31 · Border 1,42 · Backwards 1,42 · Copycats 1,33 ·
  Feathers 1,30 · Silent 1,43 · Low Gravity 1,33 · Golden 1,31.
- Rechenzeit Endlos: bester von sechs Läufen 117 µs je Schritt (Welt 4 im selben Lauf 116 µs). Die Maschine schwankte heute
  stark, einzelne Läufe lagen bei 150 bis 160 µs.
- Schwacher Ausbau (nur Rutscher): Backwards 1,12 und Low Gravity 1,01 bringen kaum mehr, sind aber keine Strafe mehr.
  Magnet (×8) und Tiny (×3) helfen dort dagegen enorm.
- **Auffällig:** Mit vollem Ausbau wird der Automat ab 126 nie getroffen und schafft jede Gruppe in unter 45 s, mit und ohne
  Regel. Endlos ist damit derzeit ohne Gefahr. Das gehört zur Balance, ich habe nichts daran gedreht.

**Nicht geprüft:** Aussehen (die Zimmer für Welt 5 fehlen, `art/sprites.js` meldet Fehler), Klang mit den Ohren, Spielgefühl der
Regeln für einen Menschen, echtes Handy. Ob die Regeln sich wirklich „anders spielen“, zeigt erst ein Mensch.

## Durchsicht: die langweiligsten zwei Frets und zwei Kissen (nur Vorschläge)
- **Cogling:** rollt stur geradeaus, sucht Nod nicht, und das Schnellerdrehen zu zweit hat keine Folge außer Tempo.
  *Vorschlag:* Trifft man einen verzahnten, fliegt sein Partner als Kreisel durch die Menge (vorhandene Flug-Mechanik).
- **Spongle:** wird nur dicker und langsamer. Beim Platzen schubst er die anderen auseinander und bremst Nod, also nur Nachteil.
  *Vorschlag:* Das Platzen schadet den Nachbarn, je voller, desto mehr. Dann lohnt es sich, ihn erst saugen zu lassen.
- **Velvet:** fast dasselbe wie Lavender (Getroffene langsamer), man sieht kaum, was es tut. Ist von mir aus Teil 8.
  *Vorschlag:* Ein WHUMP auf Gedämpfte löst einen weichen Ring aus, der die Nachbarn trifft.
- **Linen:** außerhalb der Pfützen der zweiten Welt bleibt nur etwas weiteres Rutschen.
  *Vorschlag:* Rutschende Frets und das Kissen wischen liegende Beute zu Nod („kehrt mit auf“).

## Wünsche an den Orchestrator
- **core / Chat 04:** Wahl der Regel vor der Nacht (`offers`, `RULES` mit `name` und `text`) und `rule` an `createNight`;
  Ansage beim Ereignis `rule { id }`. Ohne das gibt es keine Regeln. `newDream` kann `worldsAt(floor)` aus `fight/deep.js` nutzen.
- **Chat 02:** `art/view.js` muss Zimmer und Licht aus `N.env` nehmen, nie aus `N.floor` (ab 126 gibt es dafür nichts), und die
  Fret-Bilder nach der Welt der Art laden (`N.mix`), nicht nach der Welt der Ebene. Neu: `e.nap` (schläft, `e.sleep` > 0),
  `e.float` (schwebt, Höhe wie bisher in `e.hop`); Mirror Nod nutzt das vorhandene Ereignis `echo`.
