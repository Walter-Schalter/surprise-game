# 03 · Kampf & Effekte, zehnter Teil: Spannung spät im Spiel
Hauptzweig zuerst einmischen.
1. **Deine vier Verbesserungen bauen:** Cogling (Partner fliegt als Kreisel), Spongle (Platzen schadet Nachbarn, je voller, desto mehr), Velvet (WHUMP auf Gedämpfte löst weichen Ring aus), Linen (wischt Beute mit). Texte in `core/data.js`, `home/prep.js` (WHAT) und den Karten müssen danach stimmen. Welt 2 und 3 dürfen sich dadurch ändern, Beute und Tempo dort aber höchstens um 5 % (messen).
2. **Gefahr auf späten Ebenen:** Mit vollem Ausbau wird der Automat ab 126 nie getroffen. Miss Treffer je Minute mit vollem, zur Ebene passendem Ausbau auf 40, 60, 80, 100, 120, 130, 160 (vorsichtig und sorglos). Ziel: sorglos überall 4 bis 12, vorsichtig 1 bis 4. Bis Ebene 40 nichts ändern. Mittel zuerst: mehr Frets gleichzeitig beim Ausholen (`N.maxBusy`), kürzere Pausen, Ausholen auch aus dem Schlaf nach kurzer Schonzeit. Jeder Angriff bleibt mit Vorwarnung und ausweichbar, nichts trifft aus dem Nichts, Treffer kosten weiter nur Zeit.
3. Rechenzeit wie gehabt höchstens 150 µs je Schritt.

## Bericht (Punkte 1 bis 3 erledigt)
**Vier Verbesserungen**
- Cogling: Trifft man einen verzahnten, fliegt sein Partner in Schlagrichtung als Kreisel durch die Menge.
- Spongle: Beim Platzen bekommen die Nachbarn Schaden, je voller, desto mehr (voll 90 % seines Lebens).
- Velvet: WHUMP auf einen Gedämpften lässt einen Ring los (45 % Schaden, höchstens vier zugleich).
- Linen: Kissen und rutschende Frets kehren liegende Beute zu Nod.
- Texte in `home/prep.js` angepasst (Linen, Velvet). Die Werte auf den Karten stimmen unverändert, `core/data.js` nennt nur Fluff.
- Gemessen (nur Punkt 1): Welt 2 und 3 ändern Beute und Tempo um höchstens 5 %.

**Gefahr** (`fight/late.js`, ab Ebene 41, voll ab 90)
- Der Grund für 0 Treffer: Nod hat alles besiegt oder unterbrochen, bevor es stürmen konnte. Allein mehr, früher und weiter
  ausholen reichte nicht.
- Jetzt gilt: Wer ausholt, ist entschlossen. Er lässt sich nicht wegschieben oder beruhigen. Reicht ein Treffer zum
  Besiegen, zählt er sofort für die Ebene, stürmt noch zu Ende und platzt dann (Ereignis `ward`).
- Dazu: mehr gleichzeitig (bis +4), erster Angriff fast sofort, kürzere Pausen, Ausholen aus größerem Abstand, der Satz ist
  dann schneller und länger. Die Vorwarnung ist so lang wie vorher.

Treffer je Minute (Automat, voller Ausbau, 12 Nächte je Ebene):

| Ebene | 40 | 60 | 80 | 100 | 120 | 130 | 160 |
|---|---|---|---|---|---|---|---|
| sorglos (Ziel 4–12) | 3,0 | 4,1 | 5,2 | 7,0 | 6,7 | 7,6 | 6,3 |
| vorsichtig (Ziel 1–4) | 0,3 | 1,6 | 1,3 | 1,7 | 2,1 | 3,9 | 3,7 |

Ebene 40 liegt knapp darunter, dort sollte sich nichts ändern.

**Nebenwirkung, bitte beim Eichen mitdenken:** Über Ebene 40 geht es langsamer voran. Start auf 52, 61, 70 (90 s, 24 Nächte,
Ebenen je Minute gegenüber vorher): vorsichtig −13 bis −18 %, sorglos −8 bis +3 %; mit schwachem Ausbau bis etwa −30 %
(16 Nächte). Welt 2 (Start 28 bis 44) −3 bis −7 %. Die 5 % aus Punkt 1 halten hier also nicht. Soll die Gefahr später
beginnen, ist es eine Zahl: `LATE.from`.

**Geprüft:** bis Ebene 40 bitgleich (Vergleich mit dem Stand nach Punkt 1); alle Tests mit zwei bis fünf Welten und
`design/check.mjs` grün; Rechenzeit 124 bis 140 µs je Schritt; im Browser 1280×720 (E101) und 915×412 (E64) ohne Fehler,
Warnzeichen sichtbar.
**Nicht geprüft:** Spielgefühl für einen Menschen (ob sich das Ausweichen fair anfühlt), Klang, echtes Handy.

## Wünsche an den Orchestrator
- **Chat 02:** `art/crowd.js` kappt den Warnpfeil bei 190 Punkten. Spät reicht der Satz weiter: Länge mit `e.boost * e.long`
  malnehmen (stehen beim Zielen fest), auch beim Bogen von Towelin und Downling. Und `e.doomed` (stürmt noch, platzt gleich)
  darf man sehen, etwa ein Flackern.
