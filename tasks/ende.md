# Das freiwillige Ende auf Ebene 125 · Entwurf
Nur für Entwickler, dem Besitzer nichts davon erzählen. Nur Text, noch nichts davon ist gebaut. Grundlage: `design/SPOILERS.md`.

**Feste Regeln:** kein Boss, kein Neustart, nichts wird je zurückgesetzt. Das Ende ist ein Geschenk, keine Prüfung, und es läuft nie weg.

## Leitgedanke
Nod hat allen Schlaf gebracht und sich selbst vor dem Morgen gedrückt. Am Ende traut Nod sich hin. Danach darf es wieder Nacht werden, diesmal, weil Nod es mag.

## 1. Die Hinführung (Ebene 101 bis 125)
Ohne Erklärtexte, nur zum Entdecken:
- Der Ausblick im Werkstattfenster wird heller. Der Wetterhahn (105) und das „Erste Licht“ (125) sind schon gebaut.
- Ab Ebene 105 sagt alle fünf Ebenen ein Stammkunde einen Satz am Fenster, zusammen fünf:
  1. Mrs. Hoot: „Ich kannte mal ein Kind mit so einer Mütze.“
  2. Baker Bram: „Es wollte nie ins Bett. Und dann nie wieder raus.“
  3. Little Pim: „Es hatte einen Teddy mit Knopfauge.“
  4. Old Quill: „Es hat gesagt: nur noch eine Nacht.“
  5. Uncle Croak: „Hast du eigentlich mal ausgeschlafen, Nod?“
- Jeder Satz kommt einmal, lässt sich wegtippen und hält nichts auf.

## 2. Die Einladung (nach dem ersten Schaffen von Ebene 125)
- Morgens liegt auf dem Nähtisch ein fertiges Kissen, das keiner bestellt hat. Auf dem Zettel steht: „Für Nod“.
- Daneben zwei gleich große Knöpfe: **„Hinlegen“** und **„Noch nicht“**. Keiner leuchtet stärker, keiner ist eine Warnung.
- „Noch nicht“ legt das Kissen ins Regal. Dort bleibt es für immer und lässt sich jederzeit antippen. Das Spiel erinnert nie daran.
- Darunter in klein: „Danach geht alles weiter wie vorher.“ Das nimmt die Angst um den Spielstand.

## 3. Der Morgen (etwa 90 Sekunden, überspringbar)
Kein Kampf, keine Uhr, keine Zahlen. Vier ruhige Bilder, jedes geht mit einem Tipp oder von selbst weiter:
1. **Hinlegen.** Das Schlafzimmer von Ebene 1. Nod legt sich hin. Die Frets kommen einzeln und kuscheln sich dazu, von jeder Sorte einer.
2. **Der Traum andersherum.** Die Frets tragen Nod durch die fünf Welten zurück, je zwei Sekunden. Die eigenen Kissen liegen überall herum, das liebste Kissen (aus dem Rückblick) liegt unter Nods Kopf.
3. **Der Wecker.** Er klingelt. Der Snooze-Knopf erscheint ein letztes Mal, daneben nur „Aufstehen“. Snooze geht beliebig oft, der Wecker gähnt dann nur.
4. **Der Morgen.** Vorhang auf, warmes Licht. Ein Kind mit Nods Mütze sitzt im Bett, neben sich der Teddy aus der Werkstatt. Draußen winken alle Kunden, ausgeschlafen. Ein Satz: „Guten Morgen, Nod.“

Danach ein Abspann als genähtes Band: Nächte, Kissen, Winks und der seltenste Fund aus dem Rückblick, kein Rang, keine Bewertung. Letzte Zeile: „Heute Abend wieder?“ mit dem Knopf „Gute Nacht“. Er führt in die Werkstatt.

- **Schlaflied:** das von Ebene 1, einmal ganz ausgespielt, am Ende in Dur. Vorschlag an Chat 03.
- **Weniger Bewegung:** Die Bilder blenden nur über.
- **Abbruch mitten drin:** zählt als nicht gesehen, das Kissen liegt wieder im Regal.

## 4. Was sich danach verändert (nur Schönes, keine Stärke)
Gespeichert wird nur `st.seen.morning = 1`. Wer das Ende auslässt, verpasst keinen Wert und keine Belohnung, die im Kampf zählt.
- **Tageszeit in der Werkstatt:** Ein Zug am Vorhang wechselt zwischen Nacht und Morgen.
- **Kunden:** Sie kommen ausgeschlafen ans Fenster, gelegentlich mit einem Dankeschön-Satz.
- **Album:** Eine letzte Seite „Der Morgen“ mit dem Bild. Von dort lässt sich die Szene wieder ansehen.
- **Nod:** eine zweite Mütze zum Anziehen, die aus dem Kinderbild.

## 5. Endlosteil ab Ebene 126: was in der Werkstatt neu bleibt
Öffnet sich mit Ebene 126, egal ob das Ende angesehen wurde. Lieber drei gute Dinge als viele:

| Was | Regel | Warum es trägt |
|---|---|---|
| **Traumbestellung** | Alle 5 Ebenen wünscht ein Kunde ein Kissen aus zwei Welten, passend zur Traumregel der nächsten Fünfergruppe. Fertig genäht hängt es als Bild an der Wand. | Ein kleines Ziel je Abend, das nie ausgeht |
| **Kissenbuch** | Jede Mischung aus drei Stoffen, die einmal eine ganze Nacht getragen wurde, bekommt im Album einen Stich. 25 Stoffe ergeben 2.300 Mischungen. | Lädt zum Ausprobieren ein, ohne Pflicht |
| **Wandteppich** | Alle 25 Ebenen kommt ein neues Feld dazu, gestickt aus dem, was in dieser Zeit passiert ist: liebster Stoff, seltenster Fund, höchste Ebene. | Zeigt den eigenen Weg statt nur einer Zahl |

- **Einrichtung:** nach 125 kommt nichts Neues auf den Tisch, er ist voll. Stattdessen darf man Stücke umstellen oder wegräumen.
- **Kunden:** alle 25 bleiben. Ab 126 kommen sie manchmal zu zweit und wünschen gemeinsam.
- **Preise:** Die Dinge aus der Tabelle geben höchstens eine Nacht Einnahmen, damit das Tempo der Decke gleich bleibt.

## 6. Reihenfolge beim Bauen
1. Einladung, Kissen im Regal und die Szene als vier stehende Bilder mit Überblendung.
2. Vorhang, Album-Seite und ausgeschlafene Kunden.
3. Traumbestellung, dann Wandteppich, zuletzt das Kissenbuch.

## 7. Offene Fragen an den Orchestrator
- Wer zeichnet die vier Bilder? Vorschlag: Chat 02, die Werkstatt liefert Einladung, Regal und Album.
- Sollen die fünf Sätze der Kunden schon mit Welt 5 kommen? Vorschlag: ja, sie sind klein und tragen die Geschichte.
- Geprüft werden muss später: Ist „Danach geht alles weiter wie vorher“ für Neulinge klar genug?
