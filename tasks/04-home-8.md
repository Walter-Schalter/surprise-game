# 04 · Werkstatt, achter Teil: Ende und Endlos
Nur für Entwickler. Grundlage: `tasks/ende.md`, freigegeben mit diesen Festlegungen. Hauptzweig zuerst einmischen.
1. **Pact-Auswahl** (falls noch offen, siehe Nachricht).
2. **Kundensätze** (fünf, Ebene 105 bis 125) kommen mit Welt 5.
3. **Einladung und Morgen** wie im Entwurf: Ablauf, Knöpfe, Überblendung, Abspann, Kissen im Regal, Album-Seite, Vorhang. Die vier Bilder zeichnet Chat 02 als `art/morning.js` mit `morning(c, w, h, scene, t)`, `scene` 0 bis 3; bis dahin Platzhalter nur im eigenen Zweig.
4. **Endlos ab 126:** zuerst Traumbestellung und Wandteppich. Das Kissenbuch nur, wenn beide richtig gut sind.
Nichts davon verändert Kampfwerte oder setzt je etwas zurück. Alles hinter `WORLDS >= 5`.

## Stand
- [x] 1 Pact-Auswahl (Bericht in `04-home-7.md`).
- [x] 2 Kundensätze (`home/ending.js`), einer je Werkstattbesuch, ab 105 alle fünf Ebenen. Gehört ist ein Satz nach drei Sekunden oder Antippen, sonst kommt er wieder.
- [x] 3 Einladung, Morgen, Abspann, Kissen im Regal, Album-Seite, Vorhang (`home/ending.js`, `home/morning.js`).
- [x] 4 Traumbestellung und Wandteppich (`home/deep.js`), ab Ebene 126.
- [ ] Kissenbuch und zweite Mütze: noch nicht gebaut.

## Für Chat 02: `art/morning.js`
- `morning(c, w, h, scene, t)`, `scene` 0 bis 3, `t` in Sekunden ab Bildbeginn, füllt die ganze Fläche. Die Datei wird von selbst benutzt, sobald es sie gibt.
- Szene 2 (Wecker): `t` beginnt bei jedem Snooze neu bei 0. Snooze und Aufstehen liegen unten in der Mitte.
- „Weniger Bewegung“ ruft immer mit `t = 3` auf, ebenso das Album mit Szene 3 bei 380 × 240. Das Bild muss dort fertig aussehen.
- Unten liegt eine Textzeile, in Szene 3 später der Abspann über etwa den unteren 40 %. Gesichter also in die obere Hälfte.

## Entscheidungen
- Traumbestellung: Der Kunde wünscht zwei Stoffe aus verschiedenen Welten. Erfüllt ist sie, wenn Nod beide zusammen durch eine Nacht trägt. So braucht sie keine Beute, die es auf der Ebene gar nicht gibt, und lädt zum Ausprobieren ein. Lohn: die halben Einnahmen dieser Nacht. Die Stoffe tragen in der Auswahl einen kleinen Mond.
- Die Traumregeln gibt es im Kampf noch nicht, deshalb werden die Stoffe gewürfelt. Anschluss später in `newDream`.
- Das neueste Traumbild hängt im zweiten Rahmen, alle Bilder und der Teppich stehen im Album. An der Wand ist kein Platz für mehr.
- Auf dem Handy rutscht das Regal bei offener Auswahl aus dem Bild. Nods Kissen liegt deshalb auch auf der letzten Album-Seite.
- Überspringen führt zum Abspann und zählt als gesehen. Wer das Spiel vorher schließt, hat den Morgen noch vor sich.
- Fehlt `art/morning.js`, zeigt `home/morning.js` einen schlichten Himmel mit Nod. Das ist nur die Rückfallebene.

## Geprüft
- Ganzer Weg im Browser bei 1280×720, 915×412 und 740×360: Satz, Einladung, „Noch nicht“, Album, alle vier Szenen, Snooze, Abspann, Vorhang, Album danach. Traumbild, Teppichfeld und Album-Seiten bei 915×412 und 740×360.
- Nicht geprüft: Klang, echtes Handy, Welt 5 im Kampf (Platzhalter-Frets), eine echte Nacht mit Traumbestellung (nur mit gesetzten Kissen).

## Nachtrag: Dream Architect (`d22`) und Velvet
- [x] Dritter Reiter „Traum bauen“ (`home/architect.js`): Zimmer (0 = wie die Ebene, dann 1 bis 5) und je Stufe eine Fret-Art. Sind alle Plätze belegt, macht der am längsten gewählte Fret Platz. Der Mond-Knopf bekommt eine Goldnaht, solange ein eigener Traum gilt.
- [x] Velvet-Karte: „Mehr Schaden an Gedämpften“.
- `st.dream` gehört dem Traumbau. Die Traumbestellungen heißen deshalb `st.visions`.
- Geprüft bei 1280×720, 915×412 und 740×360: kein Rollen, nichts läuft über. In der Nacht kamen genau die gewählten Frets.
- **Wunsch an Chat 02:** `art/view.js` nimmt das Zimmer aus der Ebene (`roomOf(N.floor)`, `roomOf(e.floor)`). Bei einem gebauten Traum muss es aus `N.env` kommen, sonst ändert sich nur die Weltregel und nicht das Bild. Für Welt 5 fehlen dort noch Zimmer und `LIGHTS`, eine Nacht ab Ebene 101 bricht deshalb beim Zeichnen ab.

## Nachtrag: Winks-Erklärung (T3 aus Prüfrunde 4)
- [x] `st.seen.winks` wird erst gesetzt, wenn der Zettel 2,5 s zu sehen war. Wer die Werkstatt vorher verlässt, bekommt ihn auf der Decke, sonst in der nächsten Werkstatt. Nur bis zur zehnten Nacht, damit alte Stände ihn nicht mehr sehen.
- Geprüft im Browser bei 915×412 (ganzer Ablauf) und 740×360 (Ansicht).

## Nachtrag: das Ende mit den echten Bildern
- [x] Ganz durchgespielt bei 1280×720, 915×412 und 740×360: Einladung, vier Szenen, Snooze, Aufstehen, Überspringen, Abspann, Album, Vorhang. Dazu Esc-Taste und „Weniger Bewegung“ (740×360).
- [x] Abbruch mittendrin (Seite in Szene 3 neu geladen): `seen.morning` bleibt leer, Ebene und Nächte unverändert, das Ende steht weiter offen.
- [x] Am Handy lagen Snooze und Aufstehen auf Nods Kissen, der Abspann auf den Frets. Jetzt Satz und Knöpfe in einer Zeile unten, der Abspann als schmales Band.
- [x] `love` und `snoozed` werden an `art/morning.js` übergeben, auch im Album.
- Nicht geprüft: Klang, echtes Handy.
