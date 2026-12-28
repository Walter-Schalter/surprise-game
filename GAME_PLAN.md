# GAME PLAN – Thump Till Dawn

Alle Zahlen sind Startwerte aus `design/data.mjs`, nachgerechnet mit `node design/sim.mjs`. Dort stehen auch die Grundwerte (`M`), Kissenpreise (`PILLOW`) und die Lage jedes Flickens (`LAYOUT`). Späte Inhalte stehen spoilergetrennt in `design/SPOILERS.md`.

## 1. Ideen im Vergleich (1-10; Suchtfaktor und Ausbaubarkeit zählen doppelt)

| Idee | Sucht ×2 | Ausbau ×2 | Eigen | Grafik machbar | Summe | Urteil |
|---|---|---|---|---|---|---|
| **Kissen gegen Albträume:** Nacht bis zum Weckerklingeln, Traumflausch wird zu Kissen | 9 | 10 | 8 | 9 | **55** | gewählt |
| Kerzenheld: Der eigene Docht ist die Uhr, Wachs wird zu Kerzen | 9 | 8 | 6 | 9 | 49 | stark, aber Kerzenhelden gibt es in kleinen Spielen schon oft |
| Sturmfänger: Blitze einfangen und in Gläser füllen | 8 | 8 | 8 | 7 | 47 | Effekte schön, Gegner schwer greifbar |
| Imker im Riesengarten: Schwarm wächst, Honig wird verkauft | 7 | 8 | 7 | 7 | 44 | Schwarm früh unübersichtlich |
| Geräuschfänger: Klang-Tiere fangen und Instrumente bauen | 7 | 8 | 9 | 6 | 45 | originell, aber ohne Ton kaum verständlich |
| Schrottkrabbe: Strandgut zwischen den Fluten sammeln | 8 | 7 | 7 | 8 | 45 | Flut als Uhr gut, Welt schnell erschöpft |
| Postbote im Riesenland: Pakete gegen Ungeziefer verteidigen | 6 | 7 | 7 | 7 | 40 | Kampf passt nicht zum Auftrag |
| Spielzeugdoktor: kaputtes Spielzeug besiegen und reparieren | 7 | 7 | 6 | 7 | 41 | nah an bekannten Spielzeugwelten |
| Schattenschneider: Schatten abschneiden und zu Kleidern nähen | 7 | 8 | 9 | 5 | 44 | Figuren schlecht lesbar |

**Warum die Kissen-Idee gewinnt:** Der Wecker erklärt den Zeitdruck ohne ein Wort. „Noch fünf Minuten“ kennt jeder und wird zur Kernfrage jeder Runde. Träume dürfen alles sein, also gehen Welten, Regeln und Builds nie aus. Ein Neustart ist kein Verlust, sondern ein Traum im Traum.

**Name:** „Thump Till Dawn“. Die Websuche fand kein Spiel mit diesem Namen, nur ähnliche Titel wie das Kartenspiel „Till Dawn“ und den Prototyp „Type Till Dawn!“. Auch die Steam-Suche liefert dafür 0 Treffer. Das ist keine Markenprüfung, und itch.io ließ sich nicht direkt durchsuchen. „One More Snooze“ fiel weg, weil es [ein Jam-Spiel](https://itch.io/jam/gamezanga14/rate/4904323) so gibt.
**Nächster Nachbar:** [Pillow Punk](https://store.steampowered.com/app/4320880), ein 3D-Kissen-Actionspiel. Anderer Blickwinkel, keine Werkstatt und keine Zeitrunden laut Suchauszug.

## 2. Das Spiel in einem Absatz
Du bist **Nod**, ein kleiner Nachtwächter mit viel zu langer Zipfelmütze und einem Kissen, das größer ist als er. Jede Nacht springst du in den Traum eines Schlaflosen und verhaust die **Frets**, bunte Sorgen mit Beinen. Sie platzen zu Traumflausch. Klingelt der Wecker, stopfst du daraus Kissen, verkaufst sie und nähst mit dem Erlös neue Flicken auf deine Decke. Die Decke ist dein Skilltree. Dann springst du zurück und fällst tiefer.

## 3. Der Kreislauf

| Abschnitt | Dauer | Was passiert |
|---|---|---|
| Nacht | 20 s am Anfang, höchstens 60 s | Maus führt Nod, er schlägt selbst zu, sobald etwas in Reichweite ist. Genug Frets besiegt: Ein Loch öffnet sich, du **fällst** eine Ebene tiefer und bekommst +2 s Schlaf. Schlaf über 60 s wird zu mehr Beute (+1,5 % je Sekunde) |
| Wecker | 1 Entscheidung | **Aufwachen** und alles sichern oder **Snooze**: 5 s dranhängen, wildere Gegner, Beute ×1,5, später ×2, ×2,5 und ×3. Ein Treffer weckt dich: Die Snooze-Beute ist weg und 25 % der Nacht dazu |
| Werkstatt | höchstens 6 s | Ein Klick stopft und verkauft alles. Dazu **eine** freiwillige Kleinigkeit: ein Prachtkissen knoten oder das beste Kissen selbst tragen |
| Decke | beliebig | Flicken aufnähen, sofort sichtbare Wirkung, weiter mit einem Klick |

**Es gibt keine Lebenspunkte.** Treffer kosten Schlaf (1,5 s). Eine Leiste statt zwei.
**Keine Bosse.** Am Ende jeder Welt (alle 5 Ebenen) steht eine **große Truhe**. Du schlägst sie in etwa 6 Sekunden auf, die Uhr steht dabei still. Sie gibt Mondperlen, öffnet die nächste Welt und erlaubt dir, künftig direkt dahinter zu starten.

### Neues alle 5 Ebenen, dazwischen mehr
| Wo | Was sich ändert |
|---|---|
| Neue Welt (Ebene 1, 6, 11, 16 …) | zwei neue Frets, **ein neues Material** und sofort **das passende Kissen-Rezept** mit eigenem Bild und „Neu!“-Moment. Das neue Kissen ist rund 1,9-mal so viel wert |
| Jede Ebene dazwischen | dieselben Frets, sichtbar kräftiger: etwa 1,5-mal so viel Leben, 1,2-mal so viel Beute, dichtere Gruppen |

So bleibt der Antrieb klar: tiefer kommen → neues Material → wertvolleres Kissen → mehr Flicken → tiefer kommen. Wenige Welten, dafür jede mit viel Sorgfalt gestaltet.
**In langen Nächten** kommt alle 10 bis 15 Sekunden etwas, auf das man reagiert: ein Starker, ein Knäuel, ein Loch, ein Angriff oder der Wecker.

### Der Dreh: Dein Produkt ist deine Waffe
Sobald First Filling genäht ist (etwa Minute 2), darfst du jede Nacht dein bestes Kissen verkaufen **oder** selbst tragen. Seine Farbe bestimmt, wie es schlägt:

| Farbe | Aus Welt | Füllung |
|---|---|---|
| Rose | 1 | Gegner prallen ab und werden selbst zu Geschossen |
| Honey | 2 | Treffer kleben Gegner zusammen; der Klumpen teilt Schaden |
| Tide | 3 | Jeder dritte Schlag schickt eine Welle nach vorn |
| weitere | später | siehe Spoiler-Datei |

**Begriffe:** Ein Kissen hat ein bis drei *Farben*. Trägt Nod es, ist es seine *Füllung*, und jede Farbe darin wirkt. Night-Sky-Sterne erlauben später zwei und drei Füllungen zugleich.
**Preis:** 5 Flausch ergeben 1 Kissen, auf Ebene 1 für 4 Winks, je neue Welt × 1,87. Je Ebene fällt außerdem 1,2-mal so viel Flausch. Rest-Flausch bleibt liegen. Das „beste“ Kissen ist das aus der tiefsten Ebene der Nacht; es zu tragen kostet genau seinen Verkaufspreis.

Ab Third Pocket passen drei Farben in ein Kissen. **Resonanz:** Drei gleiche verstärken ihre Farbe extrem. **Zwölf ausgearbeitete Kombis** stehen als Rezepte im Album und haben je eine eigene Wirkung. Alle anderen Mischungen heißen ehrlich „einfache Mischung“ und addieren sich nur. Beispiel: Rose + Honey + Tide = Der geklebte Klumpen surft auf der Welle durch alle anderen.

## 4. Rohstoffe: keiner wird nutzlos, keiner blockiert

| Rohstoff | Herkunft | Verwendung | Was gegen Sackgassen hilft |
|---|---|---|---|
| Flausch (je Welt eine Farbe) | jeder Fret | Kissen, Füllungen, Großaufträge | Rag Mill macht Überschuss von selbst zu fehlenden Farben; Großaufträge verlangen immer eine alte Farbe |
| Winks | Verkauf | Flicken | endlose Flicken nehmen immer etwas an |
| Mondperlen | Starke Frets, große Truhen | Mechanik-Flicken | **Auftrennen ist jederzeit kostenlos** und gibt genau zurück, was wirklich bezahlt wurde; jede große Truhe gibt beim ersten Öffnen je Durchlauf sicher 2; Überschuss fließt in Moon Thread (bessere Fundstück-Chance, ohne Obergrenze) |
| Hush | Fall Deeper | Night Sky | Umverteilen kostenlos, Vorschau vor jedem Neustart |

**Nachtlicht:** Bleibt jemand im ersten Durchlauf drei Nächte auf derselben Ebene, sinkt die nötige Zahl Gegner um 10 % je Nacht, höchstens um 30 %. Das wird nicht als Schwäche angezeigt, nur Nods Laterne leuchtet heller.

**Was bleibt nach Fall Deeper?** Mondperlen, Farben, Rezepte, Fundstücke, Album und Kissentypen. Dauerhaft genäht bleiben Snooze Button, Colour Blend, Helping Paws, Rag Mill, Second Machine, Shortcut Hole und Lost & Found. Perlen für einen Flicken zahlt man nur einmal, danach kostet er nur noch Winks. Trennt man ihn auf, kommen die Perlen zurück und werden beim nächsten Mal wieder fällig. Nachgenähtes gibt nur die bezahlten 10 % zurück, Geschenktes nichts. **Was geht?** Winks, Flausch und alle übrigen Flicken.

## 5. Die Decke (Skilltree)
Kein Baum mit Linien, sondern eine Flickendecke, die von der Mitte aus wächst. Gekaufte Flicken werden sichtbar angenäht, benachbarte schlagen auf. Jeder der sechs Bereiche wächst als eigener Fächer nach außen. Je fünf Flicken eines Bereichs bilden eine Reihe; ist sie voll, leuchtet sie und gibt +5 % auf den Wert ihres Bereichs. Am Anfang ist genau **ein** Flicken sichtbar; nach dem ersten Kauf zeigen sich die sechs nächsten. Pro Nacht kommt höchstens **ein** neuer Mechanik-Flicken dazu. „Was kann ich kaufen?“ leuchtet, Rechtsklick trennt auf, die Ansicht merkt sich Zoom und Ort. Reihe II, III und ∞ desselben Flickens ersetzen den alten sichtbar, statt neue Kästchen anzuhängen.

Nach einem Neustart näht **ein Knopf** alles nach, was du schon einmal hattest, für 10 % des Preises. Neue Flicken öffnen sich in Ringen:

<!-- RING -->
| Ring | öffnet sich | Flicken |
|---|---|---|
| 1 | sofort | 7 |
| 2 | Ebene 1 geschafft | 7 |
| 3 | Ebene 5 geschafft | 8 |
| 4 | Ebene 7 geschafft | 9 |
| 5 | Ebene 10 geschafft | 11 |
| 6 | Ebene 12 geschafft | 15 |
| 7 | Ebene 15 geschafft | 5 |
| 8 | nach 1× Fall Deeper | 11 |
| 9 | nach 3× Fall Deeper | 7 |
| 10 | nach 6× Fall Deeper | 4 |
<!-- /RING -->

<!-- COUNT -->
**84** Flicken auf der Decke und **20** Sterne im Himmel, davon **60** mit verändertem Spielgefühl (★). Dazu 21 Fundstücke und spätere Upgrades in der Spoiler-Datei.
<!-- /COUNT -->

Kosten-Regel: Preis = Grundpreis × Kostenfaktor^Level. „Braucht“ bedeutet mindestens Level 1.

<!-- QUILT -->
### Wallop (Schlag)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Firmer Stuffing · R1 | +25 % Schlagkraft | 5 | 15 → 87 | – | Start | Zahl |
| Quick Wrists · R1 | +12 % Schlagtempo | 4 | 15 → 74 | – | Firmer Stuffing | Zahl |
| Long Pillowcase · R2 | +18 % Schlagbreite und Reichweite | 3 | 48 → 170 | – | Firmer Stuffing | Zahl |
| Corner Hit · R1 | 8 % Chance je Level auf „WHUMP“: dreifacher Schaden und Federwolke | 4 | 15 → 100 | – | Firmer Stuffing | ★ Gefühl |
| First Filling · R1 | Ein Kissen pro Nacht selbst tragen statt verkaufen. Füllung Rose: Gegner fliegen weg und schaden allem, was sie rammen | 3 | 15 → 73 | – | Firmer Stuffing | ★ Gefühl |
| Big Windup · R3 | Maus halten lädt einen Rundumschlag; loslassen räumt den Kreis frei | 1 | 520 | 1 | Corner Hit | ★ Gefühl |
| Firmer Stuffing II · R4 | +25 % Schlagkraft | 5 | 6K → 35K | – | Corner Hit | Zahl |
| Double Tap · R4 | Jeder 5./4./3. Schlag schlägt sofort ein zweites Mal zu | 3 | 6K → 19K | – | Quick Wrists | ★ Gefühl |
| Feather Burst · R5 | WHUMP verschießt 4/6/8 Federn, die durch Gegner fliegen | 3 | 75K → 240K | 1 | First Filling | ★ Gefühl |
| Thunderclap · R5 | Rundumschlag hinterlässt eine Druckwelle, die Beute zu dir und Gegner weg drückt | 3 | 75K → 240K | – | Big Windup | ★ Gefühl |
| Firmer Stuffing III · R6 | +28 % Schlagkraft | 5 | 1,2M → 7,9M | – | Firmer Stuffing II | Zahl |
| Pillow Throw · R6 | Rechtsklick wirft das Kissen; es kommt zurück und trifft zweimal | 1 | 1,2M | 3 | Feather Burst | ★ Gefühl |
| Combo Yawn · R6 | Ab 15 Treffern ohne Pause gähnt Nod: Gegner ringsum schlafen kurz ein | 3 | 1,2M → 3,9M | – | Double Tap | ★ Gefühl |
| Twin Pillows · R8 | Zweites Kissen in der anderen Hand, eigene Füllung | 1 | 350M | 6 | Pillow Throw + Combo Yawn | ★ Gefühl |
| Critical Fluff · R8 | WHUMP macht +60 % Schaden | 4 | 350M → 1,7B | – | Feather Burst | Zahl |
| Aftershock · R9 | WHUMP-Opfer platzen und treffen Nachbarn | 3 | 6B → 22B | – | Thunderclap | ★ Gefühl |
| Meteor Nap · R10 | Nach einem Sturz in die nächste Ebene landet Nod als Einschlag | 1 | 120B | 10 | Twin Pillows | ★ Gefühl |
| Firmer Stuffing ∞ · R6 | +12 % Schlagkraft, ohne Obergrenze | ∞ | 1,2M … ×2,1 | – | Firmer Stuffing III | Zahl |

### Doze (Zeit & Bewegung)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Deeper Breath · R1 | +2 s Schlaf pro Nacht | 5 | 15 → 98 | – | Firmer Stuffing | Zahl |
| Slipper Skates · R2 | +9 % Lauftempo | 4 | 48 → 200 | – | Deeper Breath | Zahl |
| Soft Landing · R2 | +0,7 s Schlaf bei jedem Sturz in eine tiefere Ebene | 3 | 48 → 160 | – | Deeper Breath | Zahl |
| Thick Pyjamas · R3 | Treffer kosten 12 % weniger Schlaf (Start: 1,5 s) | 4 | 520 → 2,1K | – | Slipper Skates | Zahl |
| Blanket Dash · R3 | Leertaste: kurzer Rutscher durch Gegner hindurch | 1 | 520 | 1 | Slipper Skates | ★ Gefühl |
| Second Wind · R4 | Letzte 5 s: Nod wird schneller, die Musik auch | 3 | 6K → 19K | – | Soft Landing | ★ Gefühl |
| Deeper Breath II · R5 | +2,5 s Schlaf pro Nacht | 5 | 75K → 490K | – | Second Wind | Zahl |
| Sliding Smack · R5 | Der Rutscher trifft alles auf dem Weg | 1 | 75K | 2 | Blanket Dash | ★ Gefühl |
| Shortcut Hole · R5 | Schon besiegte Ebenen überspringen: Start 4, dann 3 Ebenen vor der nächsten neuen | 2 | 75K → 150K | 2 | Soft Landing | ★ Gefühl |
| Counting Sheep · R6 | Ein Schaf hüpft durchs Bild; triffst du es, gibt es Schlaf (im Mittel +0,6 s je Ebene und Level) | 3 | 1,2M → 3,9M | – | Deeper Breath II | ★ Gefühl |
| Sleepwalk · R7 | Drei Sekunden ohne Treffer: Nod gleitet und zieht Schlaftrunkene mit | 1 | 22M | 4 | Sliding Smack | ★ Gefühl |
| Snore Shield · R7 | Alle 12/10/8 s verpufft ein Treffer als Schnarch-Stoß | 3 | 22M → 71M | – | Thick Pyjamas | ★ Gefühl |
| Deeper Breath III · R8 | +3 s Schlaf pro Nacht | 4 | 350M → 2B | – | Counting Sheep | Zahl |
| Night Express · R9 | Start noch 1 Ebene tiefer je Level, übersprungene Beute zu 60 % gutgeschrieben | 3 | 6B → 22B | 3 | Shortcut Hole | ★ Gefühl |
| Time Lint · R9 | Goldene Flusen lassen die Uhr 1 s stillstehen | 3 | 6B → 22B | – | Deeper Breath III | ★ Gefühl |

### Fluff (Beute)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Moon Thread · R8 | Reine Perlen-Senke: +5 % Fundchance für Keepsakes je Level. Kostet 10 Perlen, danach je Level ×1,25 | ∞ | – | 10 … ×1,25 | Lost & Found | Komfort |
| Static Cling · R1 | +22 % Sammelradius; weniger Beute bleibt liegen | 4 | 15 → 61 | – | Firmer Stuffing | Zahl |
| Fluffier Frets · R2 | +18 % Flausch pro Gegner | 5 | 48 → 310 | – | Static Cling | Zahl |
| Lucky Button · R3 | Selten fällt ein Knopf: 10× Flausch in einem Stück | 3 | 520 → 1,7K | – | Fluffier Frets | ★ Gefühl |
| Moonbead Eye · R3 | +25 % Mondperlen von Starken Gegnern | 3 | 520 → 1,9K | – | Fluffier Frets | Zahl |
| Fluff Storm · R4 | Alle 40 Besiegten regnet es 3 s lang Flausch | 3 | 6K → 19K | – | Lucky Button | ★ Gefühl |
| Colour Sense · R4 | Wähle eine Farbe: Sie fällt 25 % öfter | 3 | 6K → 19K | – | Fluffier Frets | ★ Gefühl |
| Fluffier Frets II · R5 | +18 % Flausch pro Gegner | 5 | 75K → 490K | – | Fluff Storm | Zahl |
| Snowball · R6 | Beute rollt als Ball hinter Nod her, wächst und überrollt Gegner | 1 | 1,2M | 3 | Fluff Storm | ★ Gefühl |
| Lucky Button II · R6 | Knöpfe fallen 25 % öfter | 4 | 1,2M → 5,9M | – | Lucky Button | Zahl |
| Bead String · R7 | Drei Starke in einer Nacht: eine Perle ist sicher | 3 | 22M → 79M | – | Moonbead Eye | ★ Gefühl |
| Golden Lint · R8 | 1 von 200 Gegnern ist golden, flieht und platzt in Flausch | 3 | 350M → 1,3B | – | Lucky Button II | ★ Gefühl |
| Lost & Found · R8 | Schaltet Keepsakes frei: sehr seltene Fundstücke mit eigener Wirkung | 1 | 350M | 6 | Bead String | ★ Gefühl |
| Avalanche · R9 | Der Beuteball teilt sich und rollt eigene Bahnen | 3 | 6B → 22B | 3 | Snowball | ★ Gefühl |
| Fluffier Frets ∞ · R6 | +11 % Flausch, ohne Obergrenze | ∞ | 1,2M … ×2,1 | – | Fluffier Frets II | Zahl |
| Finder's Itch · R10 | +15 % Fundchance für Keepsakes | 5 | 120B → 1,3T | 5 | Lost & Found | Zahl |

### Stitchery (Werkstatt)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Neat Stitches · R1 | +15 % Verkaufspreis | 5 | 15 → 98 | – | Firmer Stuffing | Zahl |
| Faster Needle · R2 | Kissen stopfen 20 % schneller | 4 | 48 → 200 | – | Neat Stitches | Zahl |
| Colour Blend · R3 | Zwei Farben mischen: neue Sorten, und beide Farben wirken, wenn Nod das Kissen trägt | 1 | 520 | – | Neat Stitches | ★ Gefühl |
| Perfect Knot · R3 | Ein Prachtkissen pro Nacht: im richtigen Moment klicken für doppelten Preis. Freiwillig | 3 | 520 → 1,7K | – | Faster Needle | ★ Gefühl |
| Regulars · R4 | Stammkunden mit Wünschen; erfüllte Wünsche zahlen 2× | 4 | 6K → 29K | – | Colour Blend | ★ Gefühl |
| Neat Stitches II · R5 | +18 % Verkaufspreis | 5 | 75K → 490K | – | Perfect Knot | Zahl |
| Helping Paws · R5 | Ein Traumhelfer stopft allein; Level 2 verkauft auch | 2 | 75K → 150K | 1 | Faster Needle | Komfort |
| Rag Mill · R5 | Macht überschüssige Farben von selbst 3:1 zu fehlenden. Nichts wird wertlos | 1 | 75K | – | Colour Blend | Komfort |
| Third Pocket · R6 | Drei Farben pro Kissen: Rezepte und Resonanz | 1 | 1,2M | 3 | Regulars | ★ Gefühl |
| Display Window · R6 | Ein Kissen ausstellen: Diese Sorte zahlt mehr, solange du wechselst | 4 | 1,2M → 5,9M | – | Neat Stitches II | ★ Gefühl |
| Bulk Order · R7 | Großauftrag über mehrere Nächte, der auch alte Farben braucht | 3 | 22M → 71M | – | Helping Paws | ★ Gefühl |
| Neat Stitches III · R8 | +17 % Verkaufspreis | 5 | 350M → 2,9B | – | Display Window | Zahl |
| Second Machine · R8 | Stopfen läuft während der nächsten Nacht weiter | 1 | 350M | 6 | Bulk Order | Komfort |
| Masterpiece · R9 | Sehr selten gelingt ein Meisterstück: verkaufen oder als dauerhafte Füllung behalten | 3 | 6B → 22B | 4 | Third Pocket | ★ Gefühl |
| Neat Stitches ∞ · R6 | +10 % Verkaufspreis, ohne Obergrenze | ∞ | 1,2M … ×2,1 | – | Neat Stitches II | Zahl |

### Frets (Gegner)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Restless Night · R2 | +14 % Gegner | 4 | 48 → 220 | – | Static Cling | Zahl |
| Big Frets · R3 | Starke Gegner erscheinen öfter; sie tragen Mondperlen | 3 | 520 → 1,7K | – | Restless Night | ★ Gefühl |
| Bunched Up · R4 | Gegner kommen in Knäueln, ideal für breite Schläge | 3 | 6K → 19K | – | Restless Night | ★ Gefühl |
| Thin Seams · R4 | Gegner haben 9 % weniger Leben | 4 | 6K → 29K | – | Big Frets | Zahl |
| Fret Parade · R5 | Einmal pro Nacht zieht eine Parade durchs Bild: dicht, bunt, lohnend | 1 | 75K | 2 | Bunched Up | ★ Gefühl |
| Restless Night II · R6 | +13 % Gegner | 4 | 1,2M → 5,9M | – | Fret Parade | Zahl |
| Loose Threads · R6 | Ein markierter Gegner reißt beim Platzen seine Nachbarn mit auf | 1 | 1,2M | 3 | Thin Seams | ★ Gefühl |
| Royal Chests · R7 | Große Truhen stehen jede Nacht wieder da: härter, reicher, und Frets eilen zur Verteidigung | 3 | 22M → 79M | 3 | Big Frets | ★ Gefühl |
| Tangle · R8 | Gegner verknoten sich: Schaden springt über den Faden | 3 | 350M → 1,3B | – | Loose Threads | ★ Gefühl |
| Restless Night III · R9 | +14 % Gegner | 4 | 6B → 35B | – | Restless Night II | Zahl |
| Rare Breeds · R9 | Seltene Varianten mit eigenem Verhalten und eigener Beute | 3 | 6B → 22B | 4 | Royal Chests | ★ Gefühl |
| Overcrowded · R10 | Kein Nachschub-Limit mehr: Wer schnell genug ist, bekommt immer mehr | 1 | 120B | 10 | Restless Night III | ★ Gefühl |

### Snooze (Risiko)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Snooze Button · R2 | Klingelt der Wecker: noch 5 s dranhängen? Beute ×1,5. Ein Treffer weckt dich: Snooze-Beute weg und 25 % der Nacht dazu | 1 | 48 | – | Deeper Breath | ★ Gefühl |
| Five More Minutes · R4 | Bis zu 2/3/4-mal hintereinander snoozen, Beute ×2, ×2,5, ×3 | 3 | 6K → 19K | – | Snooze Button | ★ Gefühl |
| Warm Side · R5 | Ein Snooze dauert +1 s | 3 | 75K → 240K | – | Five More Minutes | Zahl |
| Cold Side · R6 | Kissen umdrehen: Jeder Snooze lädt das nächste WHUMP sicher auf | 3 | 1,2M → 3,9M | – | Five More Minutes | ★ Gefühl |
| Alarm Punch · R6 | Wer den Wecker selbst trifft, löst einen Klingel-Stoß aus | 1 | 1,2M | 3 | Five More Minutes | ★ Gefühl |
| Overslept · R8 | Ab dem 3. Snooze können Starke doppelt tragen | 3 | 350M → 1,3B | – | Warm Side | ★ Gefühl |
| Sweet Spot · R8 | Genau beim letzten Klingeln aufwachen: ganze Nacht +15/20/25 % | 3 | 350M → 1,1B | – | Cold Side | ★ Gefühl |
| Deep Snooze · R10 | Der 4. Snooze öffnet ein Loch statt aufzuwecken | 1 | 120B | 10 | Overslept | ★ Gefühl |
<!-- /QUILT -->

## 6. Fall Deeper (Rebirth) und Night Sky
- Frei ab Ebene 20, im Modell nach 40 bis 60 Minuten. Vorschau zeigt immer Gewinn, Verlust und den nächsten Zielpunkt.
- Du legst dich **im Traum** schlafen. Die Decke wird zusammengefaltet, ihre Flicken steigen als Sterne auf.
- Gewinn: 6 + (Ebene − 20)^1,45 + Ebene ÷ 10. **Auf der Ziel-Ebene verdoppelt er sich.** Das Ziel ist immer die nächste noch nicht erreichte große Truhe. Es zählt nur Tiefe, nie Wartezeit.
- Jedes Mal wählst du einen von drei **Dream Twists** (z. B. „Alles springt“, „Kissen wächst bis zum Klingeln“), später zwei zugleich.
- **Tiefer starten:** Shortcut Hole, Night Express und Familiar Dreams addieren sich, aber nie weiter als bis zur zuletzt geschafften Ebene.
- Was bleibt und was geht, steht in Abschnitt 4 und genauso im Spiel vor dem Bestätigen.

<!-- SKY -->
| Upgrade | Wirkung | Level | Hush (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Muscle Memory | +45 % Schlagkraft für immer | 5 | 2 → 13 | – | Start | Zahl |
| Warm Bed | +3 s Schlaf für immer | 3 | 2 → 6 | – | Start | Zahl |
| Old Friends | +40 % Verkaufspreis für immer | 5 | 2 → 13 | – | Start | Zahl |
| Pre-Stitched | Decke startet mit allen Flicken der Ringe 1-2/3/4/5 auf Level 1, ohne Kosten | 4 | 4 → 23 | – | Old Friends | Komfort |
| Showpiece Rack | Zwei Prachtkissen pro Nacht, und eines darfst du verschenken: Stammkunden zahlen es später dreifach zurück | 1 | 4 | – | Old Friends | ★ Gefühl |
| Second Filling | Zwei Kissen ineinander tragen: beide Füllungen wirken | 1 | 8 | – | Muscle Memory | ★ Gefühl |
| Familiar Dreams | Start 1 Ebene tiefer je Level | 3 | 8 → 29 | – | Warm Bed | Komfort |
| Fluff Heirloom | +40 % Flausch für immer | 5 | 8 → 59 | – | Muscle Memory | Zahl |
| Body Pillow | Neues Kissen: lang, langsam, fegt den halben Bildschirm | 1 | 14 | – | Second Filling | ★ Gefühl |
| Pufferfish Pillow | Neues Kissen: bläht sich bei Treffern auf und platzt | 1 | 14 | – | Second Filling | ★ Gefühl |
| Moon Ladder | +50 % Mondperlen | 3 | 24 → 87 | – | Familiar Dreams | Zahl |
| Favourite Patch | Ein Flicken pro Level darf sein Maximum überschreiten | 3 | 24 → 120 | – | Pre-Stitched | ★ Gefühl |
| Lighter Sleeper | +12 % Gegner und Nachschub | 5 | 40 → 330 | – | Fluff Heirloom | Zahl |
| Snore Choir | Traumhelfer schnarchen im Takt; Schläge im Takt sind WHUMPs | 1 | 40 | – | Body Pillow | ★ Gefühl |
| Row Bonus | Fertige Flicken-Reihen geben doppelten Reihen-Bonus | 3 | 65 → 260 | – | Favourite Patch | ★ Gefühl |
| Bubble Pillow | Neues Kissen: fängt Gegner in Blasen, die andere mitnehmen | 1 | 65 | – | Pufferfish Pillow | ★ Gefühl |
| Slow Dawn | +0,8 s pro Sturz | 3 | 110 → 420 | – | Moon Ladder | Zahl |
| Keepsake Shelf | +1 Platz für Keepsakes | 3 | 110 → 510 | – | Moon Ladder | ★ Gefühl |
| Third Filling | Drei Kissen ineinander tragen: bis zu neun Farben auf einmal | 1 | 170 | – | Bubble Pillow | ★ Gefühl |
| Endless Hush | +18 % Schlagkraft und Preis, ohne Obergrenze | ∞ | 24 … ×1,35 | – | Fluff Heirloom | Zahl |
<!-- /SKY -->

## 7. Keepsakes: extrem seltene Fundstücke
Starke Frets können ein Fundstück tragen. Weicher Pechschutz ab dem Erwartungswert: Die Chance steigt gleichmäßig bis auf etwa das 13-fache, nach dem 2,5-fachen ist der Fund sicher. Ab Ebene 3 erscheint ein Starker je Ebene. Der Fortschritt ist als halb gestickter Umriss sichtbar. Doppelte Funde sticken einen Goldrand (+10 % Wirkung, höchstens fünfmal), danach werden sie zu Mondperlen. Zwei Plätze zum Tragen, später mehr. Ein Fund stoppt kurz die Musik und hat einen eigenen Ton.

<!-- KEEP -->
| Fundstück | Seltenheit | Chance je Starkem | sicher nach | Wirkung |
|---|---|---|---|---|
| Lost Left Sock | Odd | 1 : 60 | 150 | Sockodiles lassen doppelt Flausch fallen |
| Bent Safety Pin | Odd | 1 : 60 | 150 | Der erste Schlag jeder Nacht ist ein WHUMP |
| Night-Light Stub | Odd | 1 : 60 | 150 | Starke Gegner sind durch Wände und Nebel sichtbar, +10 % Mondperlen |
| Chewed Pencil | Odd | 1 : 60 | 150 | Kundenwünsche zeigen ihren besten Preis vorab |
| Warm Pebble | Odd | 1 : 60 | 150 | +3 s Schlaf in der ersten Ebene |
| Squeaky Duck | Odd | 1 : 60 | 150 | Treffer, die dich erwischen, schubsen alle Gegner weg |
| Marble of Marbles | Rare | 1 : 400 | 1.000 | Knöpfe rollen und schlagen Gegner um |
| Borrowed Umbrella | Rare | 1 : 400 | 1.000 | Flausch-Regen dauert doppelt so lang |
| Half a Whistle | Rare | 1 : 400 | 1.000 | Das Schaf kommt immer zu zweit |
| Unposted Letter | Rare | 1 : 400 | 1.000 | Jeder zehnte Kunde zahlt das Zehnfache |
| Tin Moon | Rare | 1 : 400 | 1.000 | Rundumschläge ziehen Beute aus dem ganzen Bild an |
| Tangled Kite | Rare | 1 : 400 | 1.000 | Der Rutscher hinterlässt eine Schnur, an der Gegner hängen bleiben |
<!-- /KEEP -->

## 8. Welten, soweit spoilerfrei

| Ebenen | Welt | Frets | Eigenheit |
|---|---|---|---|
| 1-5 | **The Sock Drawer:** Stoffhügel, Knöpfe, Wäscheklammern | Sockodile (springt vor und schnappt), Grumbun (rollt in Gruppen) | Stoffberge federn dich weiter |
| 6-10 | **Midnight Pantry:** Fliesen, Mondlicht aus dem Kühlschrank | zwei neue, dazu Mischgruppen | klebrige Pfützen bremsen alle, auch Gegner |
| 11-15 | **Flooded Classroom:** Pulte als Inseln, Kreideschrift | zwei neue | Flut hebt und senkt sich: mal weite Fläche, mal enge Inseln |
| 16+ | siehe Spoiler-Datei | | |

Jede Welt bringt zwei Frets, eine starke Variante, ein Material mit eigenem Kissen-Rezept, eine große Truhe und **eine** eigene Regel. Bosse gibt es nicht.

## 9. Die ersten 30 Minuten

Grundlage ist der Modelllauf „normal“, von Hand geglättet. Der erste echte Test entscheidet.

| Minute | Was der Spieler erlebt | Neu | Gefühl |
|---|---|---|---|
| 0:00 | Kein Menü. Nod fällt ins Bild, drei Grumbuns wackeln heran. Ein Mauszeiger mit Kissen, sonst kein Text | Laufen, Schlagen | „Ah, ich haue.“ |
| 0:20 | Wecker. Flausch fliegt in die Werkstatt, ein Klick, ein Kunde zahlt | Stopfen, Verkaufen | erste Winks klimpern |
| 0:30 | Decke: genau ein Flicken, und er ist schon bezahlbar | Firmer Stuffing | Nacht 2: weniger Schläge pro Fret |
| 1 | Erster WHUMP: dreifacher Schaden, Federwolke, kurzer Halt | **Corner Hit** | erster Aha-Moment |
| 1:30 | Ebene 2 geschafft, erster tiefer Fall | Neat Stitches | „Da geht es weiter runter!“ |
| 2 | Das beste Kissen verkaufen oder **selbst tragen**: Gegner fliegen und räumen andere ab | **First Filling** (Rose) | der Dreh des Spiels sitzt |
| 3-4 | Beute springt von weiter weg heran, Sockodile taucht auf | Static Cling, Quick Wrists, Deeper Breath, Long Pillowcase | |
| 5 | Ebene 3, der Wecker bekommt einen Knopf | **Snooze Button** | erste riskante Entscheidung |
| 7-9 | Mehr Gegner, mehr Tempo, längere Stürze | Soft Landing, Restless Night, Faster Needle, Slipper Skates | |
| 11-12 | Erste große Truhe auf Ebene 5, Mondperlen, zweite Welt, neues Material und neues Kissen-Rezept | **Colour Blend** (Honey) | Höhepunkt der Viertelstunde |
| 13 | Aufladen und Kreis freiräumen | **Big Windup** | |
| 14-17 | Seltener Knopf, freiwilliger Knoten, mehr Starke, durch Gegner rutschen | **Lucky Button, Perfect Knot, Big Frets, Blanket Dash** | |
| 18-20 | Flauschregen, Knäuel, Stammkunden | **Fluff Storm, Bunched Up, Regulars** | Ziele über mehrere Nächte |
| 21-24 | Zweite große Truhe auf Ebene 10, dritte Welt mit neuem Kissen-Rezept, Doppelschlag, Farbe wählen, mehrfach snoozen, Schlussspurt | **Double Tap, Colour Sense, Five More Minutes, Second Wind** | |
| 25-30 | Federn, Rutsch-Treffer, Druckwelle, Farbmühle, Parade | **Feather Burst, Sliding Smack, Thunderclap, Rag Mill, Fret Parade** | „Nur noch eine Nacht.“ |

Danach etwa **ein** neuer Mechanik-Flicken pro Minute bis zum ersten Neustart, dann seltener, dafür größer.

## 10. Stunde 1 bis Endgame

| Zeit | Tiefe (Modell „normal“) | Was trägt diese Phase |
|---|---|---|
| 0,5-0,7 h | 14 → 20 | vierte Welt, Helfer, Kissenwurf, Beuteball, drei Farben; Fall Deeper bei etwa 46 Minuten |
| 0,7-1,5 h | 20 → 35 | drei weitere Stürze, jeder holt die alte Tiefe in rund 15 Minuten ein; zweites Kissen, Fundstücke, Beutelawine |
| 1,5-3 h | 35 → 40 | erster spürbarer Widerstand; Kissentypen, zwei Füllungen, erste echte Builds; danach öffnet sich eine neue Ebene des Fortschritts (Spoiler-Datei) |
| 3-10 h | 40 → 57 | neue Regeln für Nächte, Fundstück-Sammlung wird zum Ziel |
| Woche 1 (10-20 h) | 57 → 82 | letzte neue Mechaniken, gemischte Welten, Wochen-Traum, erste Fabled-Funde |
| Woche 2-4 (20-40 h) | 82 → 106 | Builds für eigene Traumregeln, schwierigere Truhen, Goldränder |
| Endgame (40-100 h) | 106 → 118 | selbst gebaute Nächte, Once-in-a-Dream-Funde, persönliche Rekorde |

**Schwachstelle:** Zwischen Stunde 40 und 100 wächst die Tiefe nur noch langsam. Diese Zeit müssen Fundstücke, eigene Nächte und Builds tragen; das kann kein Modell beweisen. Der erste Kandidat für neue Inhalte liegt genau dort.

**Vier Ziele laufen immer gleichzeitig:** nächster Flicken (Minuten), nächste Ebene (eine Sitzung), nächster Neustart (30-60 Minuten), nächstes Fundstück (offen).

**Offline:** Helfer stopfen höchstens 2 Stunden vor, mit 25 % des letzten Verdiensts. Ein Bonus zum Wiederkommen, nie der beste Weg.

## 11. Simulation: Ergebnis und Grenzen

<!-- SIM -->
| Spielertyp | gemütlich | normal | geübt | hektisch |
|---|---|---|---|---|
| Käufe in 30 min | 85 | 108 | 123 | 108 |
| Ebene 2 (erster tiefer Fall) | 3,2 min | 1,5 min | 0,5 min | 1,5 min |
| Ebene 5 | 16,2 min | 10,8 min | 8,1 min | 10,8 min |
| Ebene 10 | 32,0 min | 22,8 min | 17,8 min | 22,8 min |
| Ebene 15 | 49,4 min | 37,3 min | 30,6 min | 37,3 min |
| erstes Fall Deeper (Ebene 20) | 59,0 min | 45,7 min | 40,2 min | 45,7 min |
| Zahl der Stürze in 60 h | 117 | 134 | 144 | 188 |
| längste Kaufpause bis 30 min | 1,2 min | 1,2 min | 1,2 min | 1,2 min |
| längste Kaufpause danach | 13,0 min | 12,2 min | 11,1 min | 5,5 min |
| längste Zeit ohne neue Mechanik | 3,1 h | 2,2 h | 2,2 h | 83,2 min |
| letzte neue Mechanik | 16,6 h | 13,8 h | 12,1 h | 9,7 h |
| Tiefe nach 5 / 20 / 60 h | 41 / 70 / 108 | 45 / 82 / 116 | 46 / 91 / 118 | 48 / 96 / 117 |
<!-- /SIM -->

- **Was das Modell nicht weiß:** Mechaniken wie Snowball oder Snooze stehen mit geschätzten Faktoren darin. Fundstücke, Füllungen, Twists und Reihen-Boni fehlen; das echte Spiel wird dadurch schneller. Der simulierte Spieler kauft außerdem fast perfekt.
- **Regel für den Bau:** Jede Balance-Änderung läuft durch `node design/check.mjs`. Grenzen für alle vier Spielertypen: 60 bis 170 Käufe in 30 Minuten; Kaufpause am Anfang höchstens 2,5 Minuten, später 16 (gemütlich 17); erster Neustart zwischen 30 Minuten und 2 Stunden; höchstens 4 Stunden ohne neue Mechanik; Neues mindestens bis Stunde 13 (geübt 10, hektisch 8); Tiefe wächst bis Stunde 60.
- **Der automatische Spieler im echten Spiel** hat vier Profile: gemütlich (reagiert nach 0,45 s), normal (0,3 s), geübt (0,2 s), hektisch (0,3 s, stürzt früh). Er läuft zum dichtesten Haufen, weicht angekündigten Angriffen aus und kauft immer das Billigste.
- **Die Grenzen sind nachträglich gesetzt.** Sie bewachen den heutigen Stand vor Verschlechterung. Sie beweisen nicht, dass das Spiel Spaß macht.

## 12. Übersicht trotz Chaos
1. Reihenfolge im Bild: Boden, Beute, Gegner, Effekte, **Nod mit hellem Rand, Angriffswarnungen**. Warnungen verdeckt nichts.
2. Höchstens 12 Zahlen gleichzeitig; der Rest wird zu einer großen zusammengefasst.
3. Der weiße Treffer-Blitz dauert höchstens 3 Bilder und verdeckt keine Gesichter. Höchstens 250 Teilchen. Darüber werden Effekte größer statt mehr.
4. Beute verklumpt ab 80 Stück.
5. Bei mehr als 40 Gegnern verlieren Effekte Deckkraft, Gegner nie.
6. Regler für Effekte, Wackeln, Blitze und Zahlen. Farben haben zusätzlich Muster.

## 13. Technik
- **Browser, ohne Installation und ohne laufende Kosten.** Reines JavaScript (ES-Module) und Canvas 2D, keine Pflicht-Bibliotheken. Figuren werden beim Start einmal vorgezeichnet: etwa 8 Posen × 3 Linienfassungen, Licht eingerechnet, dazu ein weißer Umriss. Live zeichnen wäre bei 200 Gegnern zu langsam.
- **Spielregeln getrennt vom Bild:** feste 60 Schritte pro Sekunde, Zufall mit Startwert. Tests können Nächte in Millisekunden durchspielen.
- **Eingabe als Absicht** (Richtung, Aufladen, Rutschen, Snooze). Maus, Tastatur, Controller und Finger liefern dasselbe. Handy: schwebender Stick unter dem linken Daumen, eigene Knöpfe rechts für Aufladen, Rutschen und Wurf. Am Wecker zählt nur ein neuer Druck, damit niemand aus Versehen snoozt. Knöpfe von Anfang an mindestens 44 px, nichts nur per Mouseover.
- **Zahlen:** normale JavaScript-Zahlen reichen bis etwa 10^308; ein Test prüft, dass 100 Stunden weit darunter bleiben.
- **Speichern:** nach jeder Nacht im Browser, drei Sicherungen im Wechsel, Export als Text, Versionsnummer mit Umwandlung alter Stände schon ab Phase 1.
- **Ton:** im Code erzeugt, daher keine fremden Dateien. Musik in Schichten: Mehr Kombo bringt mehr Instrumente.
- **Ziel:** 60 Bilder/s auf einem normalen Büro-PC bei 200 Gegnern und 250 Teilchen.
