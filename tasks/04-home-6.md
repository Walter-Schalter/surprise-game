# Aufgabe 04, Teil 6: Welt 3 geprüft, Werkstatt für Welt 4
Nur für Entwickler, dem Besitzer nichts davon erzählen.

- [x] 1. `?worlds=3`: Nacht → Werkstatt → Decke auf Ebene 52, 63 und 74 bei 915×412 durchgespielt und angesehen. Stoffe, Kunden und Tischsachen haben die richtigen Bilder, nichts zu beheben.
- [x] 2. Werkstattseite von Welt 4, hinter `TTD_WORLDS=4`.
- [x] 3. Sechs Bilder je Twist in `home/twists-ui.js` (`PICS`, nach Kennung). „Kein Twist“ steht als eigene Zeile oben, darunter zwei Reihen zu drei Karten, auch bei 740×360 ohne Rollen.

## Was neu ist
- Stoff-Texte (`home/prep.js`), fünf Kunden (`home/guests.js`), fünf Tischsachen ab 80, 85, 90, 95, 100 (`home/decor.js`).
- **t21 Favourite Patch:** je Stufe ein voller Zahl-Flicken mit zwei Stufen über dem Maximum, `st.fav`. „Liebling lösen“ zahlt die zusätzlichen Stufen zurück.
- **t22 Row Bonus:** volle Reihen (`rowsOf` in `core/stats.js`) geben je Stufe +2 % Beute und Verkaufspreis. Volle Reihen leuchten, wenn der Flicken gewählt ist.
- **f23 Keepsake Shelf:** je Stufe steht ein Fundstück auf dem Nähtisch, +15 / 25 / 40 / 60 % Verkaufspreis nach Seltenheit. `st.shelf`, Tausch im Album.
- **t24 Reversible Quilt:** +2 % je Reihe, dazu Knopf zum Umdrehen. `st.q.t24 = 2` heißt Rückseite: Reihen geben Schlagkraft (Faktor im Quadrat) statt Beute und Preis.

## Entscheidungen
- Die alten Texte setzten einen Reihen-Bonus und Plätze für Fundstücke voraus, die es nie gab. Deshalb haben die vier Flicken in `core/data.js` neue Texte (Text = Regel). Ihre Schätzwerte (`sim`), Preise und Ebenen sind unverändert.
- Die Stärke ist an diese Schätzwerte angelehnt: auf Ebene 82 sind 21 von 28 Reihen möglich.
- Der Verkaufspreis mit Fundstücken kommt aus `tuned(st)` in `home/trade.js`, weil `derive` nur die Flicken kennt.

## Geprüft
- Alle Tests mit zwei und drei Welten. Mit `TTD_WORLDS=4` alle Werkstatt-Tests und `core.test.mjs`; ein Kampf-Test schlägt dort fehl, weil die neuen Frets noch fehlen.
- Decke, Album und Umdrehen angesehen bei 1280×720, 915×412 und 740×360, die Werkstatt bei 1280×720 und 915×412.
- Für Welt 4 mit Platzhaltern für die Frets, da ihre Bilder noch fehlen.
- Twists: Auswahl bei 1280×720, 915×412 und 740×360, je Twist eine Nacht über die Auswahl gestartet und beendet, dazu ganze Nächte ohne Bild auf Ebene 31 und 46.
- Nicht geprüft: Nacht in Welt 4, die neuen Kunden im laufenden Verkauf (nur einzeln gezeichnet), echtes Handy, Klang.

## Wünsche
- **Kampf:** Die Karte von First Filling liest `PILLOW.Leaves`, `['Seed Down']`, `Rope` und `Rubber` mit `dmg` und `more`, `Sailcloth` mit `wide` und `more`. Heißen sie anders, bitte melden.
- **Bilder:** Stoffe in `FABRIC` und Beutestücke der fünf Materialien. Bis dahin zeigt die Werkstatt schlichte Kissen.

## Nachtrag: Prüfer Runde 3
- [x] **S3:** Beim allerersten Verkauf erklärt ein Zettel einmal die Winks (`st.seen.winks`). Ältere Spielstände sehen ihn nicht. „Noch 5 Winks bis …“ trägt jetzt das Münzbild, bei Mondperlen die Perle.
- [x] **S6:** Chewed Pencil zeigt bei jedem Wunsch den Preis (`offer`, dieselbe Zahl wird gezahlt). Unposted Letter: Jede verkaufte Sorte ist ein Kunde, gezählt über die Nächte (`st.queue`), jeder zehnte zahlt das Zehnfache. Der Aufschlag zählt nicht in Großaufträge, Wünsche und Meisterstücke hinein. Beide stehen in `KEEP_BUILT`, dazu die Zahl der Stücke in `fight-world2.test.mjs` angepasst.
- [x] **S8:** Reiter „Schaufenster“, „Sichere Mondperlen“. „Gegner“ und „Keepsakes“ kommen in den Werkstatt-Texten nicht mehr vor.
- **Zum Eichen:** Unposted Letter bringt nach seinem Text auf Dauer etwa +90 % Verkaufspreis. Das ist viel für „Rare“.
