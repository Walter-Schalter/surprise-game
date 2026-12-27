# GAME PLAN – Thump Till Dawn

Alle Zahlen sind Startwerte aus `design/data.mjs`, nachgerechnet mit `node design/sim.mjs`. Späte Inhalte stehen spoilergetrennt in `design/SPOILERS.md`.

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

**Name:** „Thump Till Dawn“. Die Websuche fand kein Spiel mit diesem Namen, nur ähnliche Titel wie das Kartenspiel „Till Dawn“ und den Prototyp „Type Till Dawn!“. Das ist keine Markenprüfung; Steam und itch.io ließen sich nicht direkt durchsuchen. „One More Snooze“ fiel weg, weil es [ein Jam-Spiel](https://itch.io/jam/gamezanga14/rate/4904323) so gibt.
**Nächster Nachbar:** [Pillow Punk](https://store.steampowered.com/app/4320880), ein 3D-Kissen-Actionspiel. Anderer Blickwinkel, keine Werkstatt und keine Zeitrunden laut Suchauszug.

## 2. Das Spiel in einem Absatz
Du bist **Nod**, ein kleiner Nachtwächter mit viel zu langer Zipfelmütze und einem Kissen, das größer ist als er. Jede Nacht springst du in den Traum eines Schlaflosen und verhaust die **Frets**, bunte Sorgen mit Beinen. Sie platzen zu Traumflausch. Klingelt der Wecker, stopfst du daraus Kissen, verkaufst sie und nähst mit dem Erlös neue Flicken auf deine Decke. Die Decke ist dein Skilltree. Dann springst du zurück und fällst tiefer.

## 3. Der Kreislauf

| Abschnitt | Dauer | Was passiert |
|---|---|---|
| Nacht | 20 s am Anfang, höchstens 95 s | Maus führt Nod, er schlägt selbst zu, sobald etwas in Reichweite ist. Genug Frets besiegt: Ein Loch öffnet sich, du **fällst** eine Ebene tiefer und bekommst +2 s Schlaf |
| Wecker | 1 Entscheidung | **Aufwachen** und alles sichern oder **Snooze**: 5 s dranhängen, wildere Gegner, +50 % Beute. Ein Treffer im Snooze halbiert nur die Snooze-Beute |
| Werkstatt | 13 s, später unter 3 s | Flausch in Kissen stopfen, Knoten im richtigen Moment klicken, Kunden kaufen. Wird Stück für Stück automatisch |
| Decke | beliebig | Flicken aufnähen, sofort sichtbare Wirkung, weiter mit einem Klick |

**Es gibt keine Lebenspunkte.** Treffer kosten Schlaf (1,5 s). Eine Leiste statt zwei, und kein Lauf endet mit leeren Händen.

### Der Dreh: Dein Produkt ist deine Waffe
Jedes Kissen lässt sich verkaufen **oder** mit einer Füllung selbst tragen. Die Farben bestimmen, wie es schlägt:

| Farbe | Aus Welt | Füllung |
|---|---|---|
| Rose | 1 | Gegner prallen ab und werden selbst zu Geschossen |
| Honey | 2 | Treffer kleben Gegner zusammen; der Klumpen teilt Schaden |
| Tide | 3 | Jeder dritte Schlag schickt eine Welle nach vorn |
| drei weitere | später | siehe Spoiler-Datei |

Ab Third Pocket gelten drei Farben zugleich: Bei 6 Farben sind das 56 Mischungen. **Resonanz:** drei gleiche verstärken die Farbe extrem, drei verschiedene lösen eine eigene Kombi aus. Geplant sind 12 ausgearbeitete Kombis, die übrigen Mischungen addieren sich nur. Beispiel: Rose + Honey + Tide = Der geklebte Klumpen surft auf der Welle durch alle anderen.

## 4. Rohstoffe: keiner wird nutzlos, keiner blockiert

| Rohstoff | Herkunft | Verwendung | Was gegen Sackgassen hilft |
|---|---|---|---|
| Flausch (je Welt eine Farbe) | jeder Fret | Kissen, Füllungen, Großaufträge | Rag Mill tauscht 3:1; Großaufträge verlangen immer eine alte Farbe |
| Winks | Verkauf | Flicken | endlose Flicken nehmen immer etwas an |
| Mondperlen | Starke Frets, Herrscher | Mechanik-Flicken | **Auftrennen ist jederzeit kostenlos** und gibt 100 % zurück; jeder Herrscher gibt sicher 1; Überschuss tauscht der Nachtmarkt gegen Fundstück-Chancen |
| Hush | Fall Deeper | Night Sky | Umverteilen kostenlos, Vorschau vor jedem Neustart |

**Nachtlicht:** Bleibt jemand im ersten Durchlauf drei Nächte auf derselben Ebene, sinkt die nötige Zahl Gegner um 10 % je Nacht, höchstens um 50 %. Das wird nicht als Schwäche angezeigt, nur Nods Laterne leuchtet heller.

## 5. Die Decke (Skilltree)
Kein Baum mit Linien, sondern eine Flickendecke, die von der Mitte aus wächst. Gekaufte Flicken werden sichtbar angenäht, benachbarte schlagen auf. Fertige Fünfer-Reihen geben +5 % auf den Wert ihres Bereichs. Am Anfang ist genau **ein** Flicken sichtbar; nach dem ersten Kauf zeigen sich seine sechs Nachbarn. Pro Nacht wird höchstens **ein** neuer Mechanik-Flicken aufgedeckt. „Was kann ich kaufen?“ leuchtet, Rechtsklick trennt auf, die Ansicht merkt sich Zoom und Ort.

<!-- COUNT -->
**83** Flicken auf der Decke und **20** Sterne im Himmel, davon **59** mit verändertem Spielgefühl (★). Dazu 21 Fundstücke und spätere Upgrades in der Spoiler-Datei.
<!-- /COUNT -->

Kosten-Regel: Preis = Grundpreis × Kostenfaktor^Level. „Braucht“ bedeutet mindestens Level 1.

<!-- QUILT -->
### Wallop (Schlag)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Firmer Stuffing | +25 % Schlagkraft | 5 | 15 → 87 | – | Start | Zahl |
| Quick Wrists | +12 % Schlagtempo | 4 | 15 → 74 | – | Firmer Stuffing | Zahl |
| Long Pillowcase | +18 % Schlagbreite und Reichweite | 3 | 48 → 170 | – | Firmer Stuffing | Zahl |
| Corner Hit | 8 % Chance je Level auf „WHUMP“: dreifacher Schaden und Federwolke | 4 | 15 → 100 | – | Firmer Stuffing | ★ Gefühl |
| Bounce Back | Getroffene Gegner fliegen weg und schaden allem, was sie rammen | 3 | 48 → 160 | – | Long Pillowcase | ★ Gefühl |
| Big Windup | Maus halten lädt einen Rundumschlag; loslassen räumt den Kreis frei | 1 | 520 | 1 | Corner Hit | ★ Gefühl |
| Heavy Down | +25 % Schlagkraft | 5 | 5K → 29K | – | Corner Hit | Zahl |
| Double Tap | Jeder 5./4./3. Schlag schlägt sofort ein zweites Mal zu | 3 | 5K → 16K | – | Quick Wrists | ★ Gefühl |
| Feather Burst | WHUMP verschießt 4/6/8 Federn, die durch Gegner fliegen | 3 | 48K → 160K | 1 | Bounce Back | ★ Gefühl |
| Thunderclap | Rundumschlag hinterlässt eine Druckwelle, die Beute zu dir und Gegner weg drückt | 3 | 48K → 160K | – | Big Windup | ★ Gefühl |
| Leaden Dreams | +28 % Schlagkraft | 5 | 600K → 3,9M | – | Heavy Down | Zahl |
| Pillow Throw | Rechtsklick wirft das Kissen; es kommt zurück und trifft zweimal | 1 | 600K | 3 | Feather Burst | ★ Gefühl |
| Combo Yawn | Ab 15 Treffern ohne Pause gähnt Nod: Gegner ringsum schlafen kurz ein | 3 | 600K → 1,9M | – | Double Tap | ★ Gefühl |
| Twin Pillows | Zweites Kissen in der anderen Hand, eigene Füllung | 1 | 160M | 6 | Pillow Throw + Combo Yawn | ★ Gefühl |
| Critical Fluff | WHUMP macht +60 % Schaden | 4 | 160M → 790M | – | Feather Burst | Zahl |
| Aftershock | WHUMP-Opfer platzen und treffen Nachbarn | 3 | 3,2B → 12B | – | Thunderclap | ★ Gefühl |
| Meteor Nap | Nach einem Sturz in die nächste Ebene landet Nod als Einschlag | 1 | 70B | 10 | Twin Pillows | ★ Gefühl |
| Endless Stuffing | +12 % Schlagkraft, ohne Obergrenze | ∞ | 3,2B … ×2,1 | – | Leaden Dreams | Zahl |

### Doze (Zeit & Bewegung)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Deeper Breath | +2 s Schlaf pro Nacht | 5 | 15 → 98 | – | Firmer Stuffing | Zahl |
| Slipper Skates | +9 % Lauftempo | 4 | 48 → 200 | – | Deeper Breath | Zahl |
| Soft Landing | +0,7 s Schlaf bei jedem Sturz in eine tiefere Ebene | 3 | 48 → 160 | – | Deeper Breath | Zahl |
| Thick Pyjamas | Treffer kosten 12 % weniger Schlaf (Start: 1,5 s) | 4 | 520 → 2,1K | – | Slipper Skates | Zahl |
| Blanket Dash | Leertaste: kurzer Rutscher durch Gegner hindurch | 1 | 520 | 1 | Slipper Skates | ★ Gefühl |
| Second Wind | Letzte 5 s: Nod wird schneller, die Musik auch | 3 | 5K → 16K | – | Soft Landing | ★ Gefühl |
| Lullaby | +2,5 s Schlaf pro Nacht | 5 | 48K → 310K | – | Second Wind | Zahl |
| Sliding Smack | Der Rutscher trifft alles auf dem Weg | 1 | 48K | 2 | Blanket Dash | ★ Gefühl |
| Shortcut Hole | Schon besiegte Ebenen überspringen: Start bis zu 2 Ebenen vor der tiefsten | 2 | 48K → 96K | 2 | Soft Landing | ★ Gefühl |
| Counting Sheep | Ein Schaf hüpft durchs Bild; triffst du es, gibt es +1 s Schlaf | 3 | 600K → 1,9M | – | Lullaby | ★ Gefühl |
| Sleepwalk | Drei Sekunden ohne Treffer: Nod gleitet und zieht Schlaftrunkene mit | 1 | 9M | 4 | Sliding Smack | ★ Gefühl |
| Snore Shield | Alle 12/10/8 s verpufft ein Treffer als Schnarch-Stoß | 3 | 9M → 29M | – | Thick Pyjamas | ★ Gefühl |
| Dead of Night | +3 s Schlaf pro Nacht | 4 | 160M → 930M | – | Counting Sheep | Zahl |
| Night Express | Start noch 1 Ebene tiefer je Level, übersprungene Beute zu 60 % gutgeschrieben | 3 | 3,2B → 12B | 3 | Shortcut Hole | ★ Gefühl |
| Time Lint | Goldene Flusen lassen die Uhr 1 s stillstehen | 3 | 3,2B → 12B | – | Dead of Night | ★ Gefühl |

### Fluff (Beute)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Static Cling | +22 % Sammelradius; weniger Beute bleibt liegen | 4 | 15 → 61 | – | Firmer Stuffing | Zahl |
| Fluffier Frets | +18 % Flausch pro Gegner | 5 | 48 → 310 | – | Static Cling | Zahl |
| Lucky Button | Selten fällt ein Knopf: 10× Flausch in einem Stück | 3 | 520 → 1,7K | – | Fluffier Frets | ★ Gefühl |
| Moonbead Eye | +25 % Mondperlen von Starken Gegnern | 3 | 520 → 1,9K | – | Fluffier Frets | Zahl |
| Fluff Storm | Alle 40 Besiegten regnet es 3 s lang Flausch | 3 | 5K → 16K | – | Lucky Button | ★ Gefühl |
| Colour Sense | Wähle eine Farbe: Sie fällt 25 % öfter | 3 | 5K → 16K | – | Fluffier Frets | ★ Gefühl |
| Thick Pile | +18 % Flausch pro Gegner | 5 | 48K → 310K | – | Fluff Storm | Zahl |
| Snowball | Beute rollt als Ball hinter Nod her, wächst und überrollt Gegner | 1 | 600K | 3 | Fluff Storm | ★ Gefühl |
| Button Jar | Knöpfe fallen 25 % öfter | 4 | 600K → 2,9M | – | Lucky Button | Zahl |
| Bead String | Drei Starke in einer Nacht: eine Perle ist sicher | 3 | 9M → 32M | – | Moonbead Eye | ★ Gefühl |
| Golden Lint | 1 von 200 Gegnern ist golden, flieht und platzt in Flausch | 3 | 160M → 580M | – | Button Jar | ★ Gefühl |
| Lost & Found | Schaltet Keepsakes frei: sehr seltene Fundstücke mit eigener Wirkung | 1 | 160M | 6 | Bead String | ★ Gefühl |
| Avalanche | Der Beuteball teilt sich und rollt eigene Bahnen | 3 | 3,2B → 12B | 3 | Snowball | ★ Gefühl |
| Endless Pile | +11 % Flausch, ohne Obergrenze | ∞ | 3,2B … ×2,1 | – | Thick Pile | Zahl |
| Finder's Itch | +15 % Fundchance für Keepsakes | 5 | 70B → 730B | 5 | Lost & Found | Zahl |

### Stitchery (Werkstatt)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Neat Stitches | +15 % Verkaufspreis | 5 | 15 → 98 | – | Firmer Stuffing | Zahl |
| Faster Needle | Kissen stopfen 20 % schneller | 4 | 48 → 200 | – | Neat Stitches | Zahl |
| Colour Blend | Zwei Farben mischen: neue Sorten und die erste eigene Füllung für Nod | 1 | 520 | – | Neat Stitches | ★ Gefühl |
| Perfect Knot | Im richtigen Moment klicken: Prachtkissen für doppelten Preis | 3 | 520 → 1,7K | – | Faster Needle | ★ Gefühl |
| Regulars | Stammkunden mit Wünschen; erfüllte Wünsche zahlen 2× | 4 | 5K → 25K | – | Colour Blend | ★ Gefühl |
| Lavender Lining | +18 % Verkaufspreis | 5 | 48K → 310K | – | Perfect Knot | Zahl |
| Helping Paws | Ein Traumhelfer stopft allein; Level 2 verkauft auch | 2 | 48K → 96K | 1 | Faster Needle | Komfort |
| Rag Mill | Tauscht jede Farbe 3:1 in jede andere. Nichts wird wertlos | 1 | 48K | – | Colour Blend | Komfort |
| Third Pocket | Drei Farben pro Kissen und damit alle Füllungs-Kombinationen | 1 | 600K | 3 | Regulars | ★ Gefühl |
| Display Window | Ein Kissen ausstellen: Diese Sorte zahlt mehr, solange du wechselst | 4 | 600K → 2,9M | – | Lavender Lining | ★ Gefühl |
| Bulk Order | Großauftrag über mehrere Nächte, der auch alte Farben braucht | 3 | 9M → 29M | – | Helping Paws | ★ Gefühl |
| Night Market | +17 % Verkaufspreis | 5 | 160M → 1,3B | – | Display Window | Zahl |
| Second Machine | Stopfen läuft während der nächsten Nacht weiter | 1 | 160M | 6 | Bulk Order | Komfort |
| Masterpiece | Sehr selten gelingt ein Meisterstück: verkaufen oder als dauerhafte Füllung behalten | 3 | 3,2B → 12B | 4 | Third Pocket | ★ Gefühl |
| Endless Demand | +10 % Verkaufspreis, ohne Obergrenze | ∞ | 3,2B … ×2,1 | – | Night Market | Zahl |

### Frets (Gegner)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Restless Night | +14 % Gegner | 4 | 48 → 220 | – | Static Cling | Zahl |
| Big Frets | Starke Gegner erscheinen öfter; sie tragen Mondperlen | 3 | 520 → 1,7K | – | Restless Night | ★ Gefühl |
| Bunched Up | Gegner kommen in Knäueln, ideal für breite Schläge | 3 | 5K → 16K | – | Restless Night | ★ Gefühl |
| Thin Seams | Gegner haben 9 % weniger Leben | 4 | 5K → 25K | – | Big Frets | Zahl |
| Fret Parade | Einmal pro Nacht zieht eine Parade durchs Bild: dicht, bunt, lohnend | 1 | 48K | 2 | Bunched Up | ★ Gefühl |
| Crowded Bed | +13 % Gegner | 4 | 600K → 2,9M | – | Fret Parade | Zahl |
| Loose Threads | Ein markierter Gegner reißt beim Platzen seine Nachbarn mit auf | 1 | 600K | 3 | Thin Seams | ★ Gefühl |
| Dream Bosses | Traumherrscher lassen sich erneut herausfordern, schwerer und reicher | 3 | 9M → 32M | 3 | Big Frets | ★ Gefühl |
| Tangle | Gegner verknoten sich: Schaden springt über den Faden | 3 | 160M → 580M | – | Loose Threads | ★ Gefühl |
| Sleepless City | +14 % Gegner | 4 | 3,2B → 19B | – | Crowded Bed | Zahl |
| Rare Breeds | Seltene Varianten mit eigenem Verhalten und eigener Beute | 3 | 3,2B → 12B | 4 | Dream Bosses | ★ Gefühl |
| Overcrowded | Kein Nachschub-Limit mehr: Wer schnell genug ist, bekommt immer mehr | 1 | 70B | 10 | Sleepless City | ★ Gefühl |

### Snooze (Risiko)

| Upgrade | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Snooze Button | Klingelt der Wecker: noch 5 s dranhängen? Gegner wilder, Beute +50 %. Ein Treffer halbiert nur die Snooze-Beute | 1 | 48 | – | Deeper Breath | ★ Gefühl |
| Five More Minutes | Bis zu 2/3/4-mal hintereinander snoozen, Beute steigt jedes Mal | 3 | 5K → 16K | – | Snooze Button | ★ Gefühl |
| Warm Side | Ein Snooze dauert +1 s | 3 | 48K → 160K | – | Five More Minutes | Zahl |
| Cold Side | Kissen umdrehen: Jeder Snooze lädt das nächste WHUMP sicher auf | 3 | 600K → 1,9M | – | Five More Minutes | ★ Gefühl |
| Alarm Punch | Wer den Wecker selbst trifft, löst einen Klingel-Stoß aus | 1 | 600K | 3 | Five More Minutes | ★ Gefühl |
| Overslept | Ab dem 3. Snooze können Starke doppelt tragen | 3 | 160M → 580M | – | Warm Side | ★ Gefühl |
| Sweet Spot | Genau beim letzten Klingeln aufwachen: ganze Nacht +15/20/25 % | 3 | 160M → 520M | – | Cold Side | ★ Gefühl |
| Deep Snooze | Der 5. Snooze öffnet ein Loch statt aufzuwecken | 1 | 70B | 10 | Overslept | ★ Gefühl |
<!-- /QUILT -->

## 6. Fall Deeper (Rebirth) und Night Sky
- Frei ab Ebene 15, im Modell lohnend nach knapp 2 Stunden. Vorschau zeigt immer: „Jetzt +36 Hush, eine Ebene tiefer +42“.
- Du legst dich **im Traum** schlafen. Die Decke wird zusammengefaltet, ihre Flicken steigen als Sterne auf.
- Gewinn: 5 + 1,6 × (Ebene − 15)^1,45 + Ebene ÷ 5. Es zählt nur Tiefe, nie Wartezeit.
- Jedes Mal wählst du einen von drei **Dream Twists** (z. B. „Alles springt“, „Kissen wächst bis zum Klingeln“). So spielt sich kein Durchlauf wie der letzte.
- Zurück bleiben: Farben, Rezepte, Fundstücke, Kissentypen, gelernte Automatik.

<!-- SKY -->
| Upgrade | Wirkung | Level | Hush (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|
| Muscle Memory | +45 % Schlagkraft für immer | 5 | 2 → 13 | – | Start | Zahl |
| Warm Bed | +3 s Schlaf für immer | 3 | 2 → 6 | – | Start | Zahl |
| Old Friends | +40 % Verkaufspreis für immer | 5 | 2 → 13 | – | Start | Zahl |
| Pre-Stitched | Decke startet mit allen Flicken der Stufen 1-2/3/4/5 auf Level 1 | 4 | 4 → 23 | – | Old Friends | Komfort |
| Keep the Needle | Helping Paws bleibt für immer | 1 | 4 | – | Old Friends | Komfort |
| Second Filling | Zwei Füllungen gleichzeitig aktiv | 1 | 8 | – | Muscle Memory | ★ Gefühl |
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
| Third Filling | Drei Füllungen gleichzeitig: alle Resonanzen offen | 1 | 170 | – | Bubble Pillow | ★ Gefühl |
| Endless Hush | +18 % Schlagkraft und Preis, ohne Obergrenze | ∞ | 24 … ×1,35 | – | Fluff Heirloom | Zahl |
<!-- /SKY -->

## 7. Keepsakes: extrem seltene Fundstücke
Starke Frets können ein Fundstück tragen. Weicher Pechschutz ab dem Erwartungswert: Die Chance steigt gleichmäßig, beim 2,5-fachen ist es sicher. Der Fortschritt ist als halb gestickter Umriss sichtbar. Doppelte Funde sticken einen Goldrand (+10 % Wirkung, höchstens fünfmal), danach werden sie zu Mondperlen. Zwei Plätze zum Tragen, später mehr. Ein Fund stoppt kurz die Musik und hat einen eigenen Ton.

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

Jede Welt bringt zwei Frets, einen Starken, einen Herrscher, eine Farbe und **eine** eigene Regel. Herrscher warten auf jeder fünften Ebene. Der erste Kampf dauert etwa 12 s und lässt sich an einer Bewegung erkennen.

## 9. Die ersten 30 Minuten

Grundlage ist der Modelllauf „normal“, von Hand geglättet. Der erste echte Test entscheidet.

| Minute | Was der Spieler erlebt | Neu | Gefühl |
|---|---|---|---|
| 0:00 | Kein Menü. Nod fällt ins Bild, drei Grumbuns wackeln heran. Ein Mauszeiger mit Kissen, sonst kein Text | Laufen, Schlagen | „Ah, ich haue.“ |
| 0:20 | Wecker. Flausch fliegt in die Werkstatt, ein Kunde wartet schon | Stopfen, Verkaufen | erste Winks klimpern |
| 0:35 | Decke: genau ein Flicken, und er ist schon bezahlbar | Firmer Stuffing | Nacht 2: weniger Schläge pro Fret |
| 1-2 | Zwei bis drei Nächte, jede mit einem Kauf | Neat Stitches | |
| 2 | Erster WHUMP: dreifacher Schaden, Federwolke, kurzer Halt | **Corner Hit** | erster Aha-Moment |
| 3-4 | Beute springt von weiter weg heran, Sockodile taucht auf | Static Cling, Quick Wrists | |
| 5-6 | Ebene 2 geschafft, erster tiefer Fall | Long Pillowcase, Fluffier Frets | „Da geht es weiter runter!“ |
| 7 | Gegner fliegen und räumen andere ab | **Bounce Back** | zielen lohnt sich |
| 8 | Der Wecker bekommt einen Knopf | **Snooze Button** | erste riskante Entscheidung |
| 9-11 | Ebene 3, mehr Gegner, mehr Tempo | Restless Night, Slipper Skates, Faster Needle | |
| 13-14 | Erster Herrscher auf Ebene 5, erste Mondperle | Mondperlen | Höhepunkt der Viertelstunde |
| 15 | Neue Welt, zweite Farbe, Kissen mischen und **selbst tragen** | **Colour Blend**, Füllungen | das Spiel wird doppelt so groß |
| 17 | Aufladen und Kreis freiräumen | **Big Windup** | |
| 18-20 | Seltener Knopf, Knoten im richtigen Moment, Starke Frets | **Lucky Button, Perfect Knot, Big Frets** | |
| 21-24 | Durch Gegner rutschen, Gegner in Knäueln, Flauschregen | **Blanket Dash, Bunched Up, Fluff Storm** | |
| 25-28 | Stammkunden mit Wünschen, Farbe wählen, mehrfach snoozen | **Regulars, Colour Sense, Five More Minutes** | Ziele über mehrere Nächte |
| 29-30 | Jeder fünfte Schlag trifft doppelt; Schlussspurt mit schneller Musik | **Double Tap, Second Wind** | „Nur noch eine Nacht.“ |

Danach etwa **ein** neuer Mechanik-Flicken pro Minute bis Minute 60, dann seltener, dafür größer.

## 10. Stunde 1 bis Endgame

| Zeit | Tiefe (Modell) | Was trägt diese Phase |
|---|---|---|
| 0,5-1 h | 10 → 20 | dritte und vierte Welt, Helfer übernehmen das Stopfen, Kissenwurf, zweites Kissen |
| 1-2 h | 20 → 24 | Fundstücke, Beutelawine, erster spürbarer Widerstand; Fall Deeper bei etwa 1,9 h |
| 2-4 h | 24 → 35 | zweiter und dritter Durchlauf holen die alte Tiefe in rund 25 Minuten auf; Kissentypen und zwei Füllungen |
| 4-6 h | 35 → 38 | erste echte Builds; danach öffnet sich eine neue Ebene des Fortschritts (Spoiler-Datei) |
| 6-10 h | 38 → 47 | neue Regeln für Nächte, Fundstück-Sammlung wird zum Ziel |
| Woche 1 (10-20 h) | 47 → 56 | gemischte Welten, Wochen-Traum mit fester Regel, erste Fabled-Funde |
| Woche 2-4 (20-40 h) | 56 → 80 | Builds für eigene Traumregeln, Herrscher-Varianten, Goldränder |
| Endgame (40-100 h) | 80 → 110 | endlose Tiefe, selbst gebaute Nächte, Once-in-a-Dream-Funde, persönliche Rekorde |

**Vier Ziele laufen immer gleichzeitig:** nächster Flicken (Minuten), nächste Ebene (eine Sitzung), nächster Neustart (30-60 Minuten), nächstes Fundstück (offen).

**Offline:** Helfer stopfen höchstens 2 Stunden vor, mit 25 % des letzten Verdiensts. Ein Bonus zum Wiederkommen, nie der beste Weg.

## 11. Simulation: Ergebnis und Grenzen

<!-- SIM -->
| Spielertyp | gemütlich | normal | geübt |
|---|---|---|---|
| Käufe in 30 min | 71 | 98 | 117 |
| Ebene 5 | 27 min | 14 min | 12 min |
| Ebene 10 | 56 min | 33 min | 24 min |
| Ebene 15 | 68 min | 41 min | 33 min |
| erster Neustart | 2,3 h | 1,9 h | 1,9 h |
| alte Tiefe zurück nach | 34 min | 24 min | 21 min |
| längste Kaufpause bis 30 min | 1,2 min | 1,4 min | 1,6 min |
| längste Kaufpause danach | 4,8 min | 4,8 min | 4,8 min |
| Tiefe nach 10 / 20 / 40 h | 43 / 53 / 71 | 47 / 56 / 80 | 47 / 57 / 82 |
<!-- /SIM -->

- **Was das Modell nicht weiß:** Mechaniken wie Snowball oder Snooze stehen mit geschätzten Faktoren darin. Fundstücke, Füllungen, Twists und Reihen-Boni fehlen; das echte Spiel wird dadurch schneller. Der simulierte Spieler kauft außerdem fast perfekt.
- **Regel für den Bau:** Jede Balance-Änderung läuft durch dieselbe Simulation. Grenzen: nie mehr als 6 Minuten ohne Kauf, erster Neustart zwischen 1,5 und 3 Stunden, 60 bis 130 Käufe in den ersten 30 Minuten.

## 12. Übersicht trotz Chaos
1. Reihenfolge im Bild: Boden, Beute, Gegner, Effekte, **Nod mit hellem Rand, Angriffswarnungen**. Warnungen verdeckt nichts.
2. Höchstens 12 Zahlen gleichzeitig; der Rest wird zu einer großen zusammengefasst.
3. Höchstens 250 Teilchen. Darüber werden Effekte größer statt mehr.
4. Beute verklumpt ab 80 Stück.
5. Bei mehr als 40 Gegnern verlieren Effekte Deckkraft, Gegner nie.
6. Regler für Effekte, Wackeln, Blitze und Zahlen. Farben haben zusätzlich Muster.

## 13. Technik
- **Browser, ohne Installation und ohne laufende Kosten.** Reines JavaScript (ES-Module) und Canvas 2D, keine Pflicht-Bibliotheken. Figuren werden beim Start gezeichnet und als Bilder zwischengespeichert.
- **Spielregeln getrennt vom Bild:** feste 60 Schritte pro Sekunde, Zufall mit Startwert. Tests können Nächte in Millisekunden durchspielen.
- **Eingabe als Absicht** (Richtung, Aufladen, Rutschen, Snooze). Maus, Tastatur, Controller und Finger liefern dasselbe. Handy: Ziehen zum Laufen, Loslassen nach Halten löst den Rundumschlag aus, Wischen rutscht. Knöpfe von Anfang an mindestens 44 px, nichts nur per Mouseover.
- **Zahlen:** eigener Typ aus Vorfaktor und Zehnerpotenz, damit nach Hunderten Stunden nichts überläuft.
- **Speichern:** nach jeder Nacht im Browser, drei Sicherungen im Wechsel, Export als Text, Versionsnummer mit Umwandlung alter Stände.
- **Ton:** im Code erzeugt, daher keine fremden Dateien. Musik in Schichten: Mehr Kombo bringt mehr Instrumente.
- **Ziel:** 60 Bilder/s auf einem normalen Büro-PC bei 200 Gegnern und 250 Teilchen.
