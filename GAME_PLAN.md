# GAME PLAN – Thump Till Dawn

Stand 28.12.2026. **Ohne Neustart, ohne Bosse.** Alle Zahlen sind Startwerte aus `design/data.mjs`, nachgerechnet mit `node design/sim.mjs`. Späte Inhalte stehen getrennt in `design/SPOILERS.md`.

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

**Warum die Kissen-Idee gewinnt:** Der Wecker erklärt den Zeitdruck ohne ein Wort. „Noch fünf Minuten“ kennt jeder und wird zur Kernfrage jeder Runde. Träume dürfen alles sein, also gehen Welten, Regeln und Builds nie aus.

**Name:** „Thump Till Dawn“. Die Websuche fand kein Spiel mit diesem Namen, nur ähnliche Titel wie das Kartenspiel „Till Dawn“ und den Prototyp „Type Till Dawn!“. Auch die Steam-Suche liefert dafür 0 Treffer. Das ist keine Markenprüfung, und itch.io ließ sich nicht direkt durchsuchen. „One More Snooze“ fiel weg, weil es [ein Jam-Spiel](https://itch.io/jam/gamezanga14/rate/4904323) so gibt.
**Nächster Nachbar:** [Pillow Punk](https://store.steampowered.com/app/4320880), ein 3D-Kissen-Actionspiel. Anderer Blickwinkel, keine Werkstatt und keine Zeitrunden laut Suchauszug.

## 2. Das Spiel in einem Absatz
Du bist **Nod**, ein müder kleiner Wanderer. Sein Gesicht liegt im Schatten einer geflickten Zipfelmütze, nur zwei schläfrige Augen leuchten. Jede Nacht zieht er mit seinem Kissen los und verhaut die **Frets**, kleine Sorgen aus Alltagsdingen. Sie lassen Material fallen. Klingelt der Wecker, nähst du daraus Kissen, verkaufst sie und nähst mit dem Geld neue Flicken auf deine Decke. Die Decke ist der Skilltree. Dann geht es stärker zurück und eine Ebene weiter.

## 3. Der Kreislauf

| Abschnitt | Dauer | Was passiert |
|---|---|---|
| Nacht | 20 s am Anfang, höchstens 60 s | Nod läuft, wohin du zeigst, und schlägt von selbst zu. Genug Frets besiegt: Das **Mauseloch** öffnet sich, dahinter liegt die nächste Ebene, +2 s Schlaf. Schlaf über 60 s wird zu mehr Beute |
| Wecker | sofort | Der Wecker klingelt, die Nacht ist vorbei. Kein Nachschlag |
| Werkstatt | höchstens 6 s | Ein Klick näht und verkauft alles nach dem besten Rezept. Freiwillig: ein Prachtkissen knoten oder ein Kissen selbst tragen |
| Decke | beliebig | Flicken kaufen, Wirkung sofort sichtbar, weiter mit einem Klick |

**Es gibt keine Lebenspunkte.** Treffer kosten Schlaf (1,5 s).

### Was wann neu ist
| Wo | Neu |
|---|---|
| jede Ebene | dieselben Frets, etwas stärker, mehr Beute, kleine sichtbare Änderungen (Flicken, Mützchen, Schrammen, kräftigere Farbe) |
| alle 2-3 Ebenen | **ein neues Rezept** |
| alle 5 Ebenen | **ein neuer Fret kommt dazu**, die alten bleiben. Er bringt ein neues Material. Außerdem eine **große Truhe**: Mondperlen und ein neuer Startpunkt |
| alle 25 Ebenen | **eine neue Welt** mit eigener Umgebung, Musik, Regel und fünf neuen Frets |
| fast jede Ebene am Anfang, später alle 2-4 | mindestens ein neuer Flicken, der das Spielgefühl ändert |

Fünf Welten sind 125 Ebenen. Danach geht es endlos weiter. Eine neue Dimension mit anderem Setting ist als spätere Erweiterung vorgemerkt und bewusst noch nicht geplant.

### Rezepte von Welt 1
Jedes Rezept baut auf den vorigen auf. Ein größeres Kissen bringt **mehr Geld je Material**, deshalb lohnt sich Sammeln und altes Material bleibt gefragt.

<!-- RECIPES -->
| Ab Ebene | Rezept | Zutaten | Preis | je Material |
|---|---|---|---|---|
| 1 | Tiny Pillow | 1 Fluff | 3 | 3,0 |
| 3 | Puffy Pillow | 3 Fluff | 10 | 3,3 |
| 6 | Sock Pillow | 3 Fluff + 1 Sock | 23 | 5,8 |
| 8 | Striped Bolster | 4 Fluff + 3 Sock | 56 | 8,0 |
| 11 | Knitted Pillow | 4 Fluff + 1 Sock + 2 Wool | 92 | 13,1 |
| 13 | Cable-Knit Cushion | 5 Fluff + 2 Sock + 4 Wool | 200 | 18,2 |
| 16 | Down Pillow | 2 Sock + 2 Wool + 4 Feather | 240 | 30,0 |
| 18 | Winter Duvet | 6 Fluff + 4 Wool + 6 Feather | 670 | 41,9 |
| 21 | Buttoned Cushion | 3 Sock + 3 Wool + 4 Feather + 2 Button | 820 | 68,3 |
| 23 | Royal Featherbed | 8 Fluff + 4 Sock + 4 Wool + 8 Feather + 4 Button | 2,7K | 96,4 |
| 26 | Linen Pillow | 3 Linen | 470 | 156,7 |
| 28 | Embroidered Cushion | 2 Button + 5 Linen | 1,5K | 214,3 |
| 31 | Popcorn Pillow | 2 Linen + 4 Popcorn | 2,2K | 366,7 |
| 33 | Movie Night Bolster | 3 Linen + 2 Wool + 5 Popcorn | 5K | 500,0 |
| 36 | Lavender Sachet | 2 Linen + 4 Lavender | 4,9K | 816,7 |
| 38 | Sweet Dreams Cushion | 4 Linen + 4 Feather + 5 Lavender | 15K | 1153,8 |
| 41 | Cork Headrest | 3 Linen + 2 Lavender + 4 Cork | 17K | 1888,9 |
| 43 | Picnic Bolster | 3 Sock + 4 Linen + 4 Popcorn + 4 Cork | 39K | 2600,0 |
| 46 | Honeycomb Pillow | 3 Linen + 3 Cork + 4 Beeswax | 43K | 4300,0 |
| 48 | Midnight Feast Bed | 6 Fluff + 6 Linen + 4 Popcorn + 4 Lavender + 4 Cork + 6 Beeswax | 180K | 6000,0 |
| 51 | Sponge Pillow | 4 Sponge | 39K | 9750,0 |
| 53 | Bath Time Bolster | 3 Linen + 5 Sponge | 110K | 13750,0 |
| 56 | Chalk Stripe Cushion | 3 Linen + 2 Sponge + 4 Chalk | 200K | 22222,2 |
| 58 | Blackboard Bolster | 4 Wool + 4 Sponge + 5 Chalk | 410K | 31538,5 |
| 61 | Origami Pillow | 3 Chalk + 5 Paper | 410K | 51250,0 |
| 63 | Love Letter Cushion | 3 Lavender + 3 Chalk + 6 Paper | 860K | 71666,7 |
| 66 | Satchel Seat | 4 Sponge + 3 Paper + 4 Leather | 1,3M | 118181,8 |
| 68 | Reading Nook Bolster | 5 Feather + 5 Paper + 5 Leather | 2,5M | 166666,7 |
| 71 | Sailcloth Pillow | 4 Sponge + 3 Leather + 5 Canvas | 3,2M | 266666,7 |
| 73 | Grand Voyage Bed | 6 Feather + 6 Sponge + 4 Chalk + 4 Paper + 4 Leather + 7 Canvas | 12M | 387096,8 |
| 76 | Leaf Pile Pillow | 5 Leaves | 3,1M | 620000,0 |
| 78 | Autumn Nap Bolster | 4 Wool + 6 Leaves | 8,6M | 860000,0 |
| 81 | Dandelion Cushion | 3 Leaves + 5 Seed Down | 11M | 1375000,0 |
| 83 | Daydream Duvet | 5 Feather + 4 Leaves + 6 Seed Down | 29M | 1933333,3 |
| 86 | Kite Tail Pillow | 3 Seed Down + 5 Sailcloth | 26M | 3250000,0 |
| 88 | Windy Day Bolster | 4 Canvas + 4 Seed Down + 6 Sailcloth | 63M | 4500000,0 |
| 91 | Hammock Pillow | 4 Leaves + 3 Sailcloth + 5 Rope | 88M | 7333333,3 |
| 93 | Treehouse Bed | 5 Cork + 5 Leaves + 4 Sailcloth + 6 Rope | 210M | 10500000,0 |
| 96 | Bouncy Cushion | 3 Sailcloth + 4 Rope + 5 Rubber | 200M | 16666666,7 |
| 98 | Endless Summer Bed | 6 Lavender + 6 Leaves + 5 Seed Down + 5 Sailcloth + 5 Rope + 8 Rubber | 820M | 23428571,4 |
| 101 | Pocket Spring Pillow | 5 Springs | 190M | 38000000,0 |
| 103 | Tick-Tock Bolster | 4 Button + 6 Springs | 540M | 54000000,0 |
| 106 | Chimney Cushion | 3 Springs + 5 Velvet | 710M | 88750000,0 |
| 108 | Rooftop Recliner | 5 Leather + 4 Springs + 6 Velvet | 1,8B | 120000000,0 |
| 111 | Jingle Pillow | 3 Velvet + 5 Bells | 1,6B | 200000000,0 |
| 113 | Midnight Chime Duvet | 4 Beeswax + 4 Velvet + 6 Bells | 3,9B | 278571428,6 |
| 116 | Silk Moth Pillow | 4 Springs + 3 Bells + 5 Silk | 5,5B | 458333333,3 |
| 118 | Skylight Bed | 5 Paper + 5 Velvet + 4 Bells + 6 Silk | 13B | 650000000,0 |
| 121 | First Light Cushion | 3 Bells + 4 Silk + 5 Starthread | 13B | 1083333333,3 |
| 123 | The Morning Bed | 6 Rubber + 6 Springs + 5 Velvet + 5 Bells + 5 Silk + 8 Starthread | 51B | 1457142857,1 |
<!-- /RECIPES -->

- **Verkauf ist automatisch klug:** Die Werkstatt näht zuerst das wertvollste Rezept, dann mit dem Rest das nächste. Niemand muss rechnen.
- **Welt 2 bis 5** folgen demselben Muster und verwenden in jedem zweiten Rezept auch ein Material aus einer früheren Welt.

### Der Dreh: Dein Produkt ist deine Waffe
Ab Ebene 1 darfst du jede Nacht ein Kissen verkaufen **oder** selbst tragen. Sein wichtigstes Material bestimmt den Schlag:

| Material | Wirkung |
|---|---|
| Fluff | Gegner fliegen weg und schaden allem, was sie rammen |
| Sock | Schläge ziehen Gegner heran |
| Wool | Ein Faden verknotet Getroffene, der Knoten teilt den Schaden |
| Feather | Jeder dritte Schlag schickt einen Federstoß nach vorn |
| Button | Knöpfe springen von Gegner zu Gegner |

Später wirken zwei und drei Materialien zugleich.

## 4. Rohstoffe: keiner wird nutzlos, keiner blockiert

| Rohstoff | Herkunft | Verwendung | Gegen Sackgassen |
|---|---|---|---|
| Material (5 je Welt) | Frets | Kissen, Waffe, Großaufträge | Rag Mill tauscht Überschuss von selbst 3:1; neue Rezepte brauchen auch altes Material |
| Winks (Geld) | Verkauf | Flicken | drei endlose Flicken nehmen immer etwas an |
| Mondperlen | starke Frets, große Truhen | besondere Flicken | Auftrennen ist jederzeit kostenlos und gibt alles zurück; Überschuss fließt in Moon Thread |

**Nachtlicht:** Wer acht Nächte lang nicht weiterkommt, bekommt es danach jede Nacht 4 % leichter, bis die Ebene geschafft ist. Angezeigt wird das nur durch eine hellere Kerze.

## 5. Die Decke (Skilltree)
Eine Flickendecke, die von der Mitte nach außen wächst. Sechs Bereiche, jeder ein eigener Fächer. Am Anfang ist genau **ein** Flicken sichtbar, danach zeigen sich immer nur die nächsten Nachbarn. So bleibt auch eine riesige Decke übersichtlich. Je fünf Flicken eines Bereichs bilden eine Reihe; ist sie voll, leuchtet sie und gibt +5 %. Bezahlbares leuchtet, die Ansicht merkt sich Zoom und Ort.

<!-- COUNT -->
**187 Flicken mit zusammen 798 Stufen**, dazu 4 endlose. **111** davon ändern das Spielgefühl (★). Neue Mechaniken je Welt: 32, 32, 24, 8, 20. Zum Vergleich: Im Vorbild sind 86 Skills belegt (RESEARCH.md).
<!-- /COUNT -->

Preis = Grundpreis der Ebene × Kostenfaktor^Level. „Ab“ ist die Ebene, die geschafft sein muss.

<!-- QUILT -->
### Wallop (Schlag)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Firmer Stuffing | Start | Du haust 50 % fester. Frets brauchen weniger Schläge | 4 | 9 → 44 | – | – | Zahl |
| Corner Hit | Start | Manche Schläge werden zum „WHUMP“: dreifacher Schaden. Chance +8 % | 4 | 14 → 71 | – | Firmer Stuffing | ★ Gefühl |
| First Filling | Start | Trag nachts ein eigenes Kissen. Je nach Füllung kann dein Schlag etwas anderes. Mit Fluff fliegen Frets weg und rammen andere | 3 | 14 → 42 | – | Corner Hit | ★ Gefühl |
| Quick Wrists | Start | Du schlägst 8 % schneller zu | 4 | 9 → 37 | – | First Filling | Zahl |
| Long Pillowcase | 2 | Dein Schlag reicht 10 % weiter | 3 | 53 → 150 | – | Quick Wrists | Zahl |
| Big Windup | 3 | Halte gedrückt (Maus, F oder Kringel-Knopf) und lass los: ein Schlag rund um dich herum | 1 | 200 | 1 | Long Pillowcase | ★ Gefühl |
| Firmer Stuffing II | 7 | +25 % Schlagkraft | 5 | 2,3K → 12K | – | Firmer Stuffing | Zahl |
| Firmer Stuffing ∞ | 9 | +12 % Schlagkraft, ohne Obergrenze | ∞ | 7,3K … ×2 | – | Firmer Stuffing II | Zahl |
| Double Tap | 10 | Jeder 5. Schlag trifft doppelt. Mit jeder Stufe öfter: 5., 4., 3. | 3 | 21K → 60K | – | Firmer Stuffing II | ★ Gefühl |
| Feather Burst | 13 | Ein WHUMP verschießt Federn (4, 6, 8), die weitere Frets treffen | 3 | 110K → 320K | 1 | Corner Hit | ★ Gefühl |
| Thunderclap | 13 | Dein Rundumschlag zieht Beute heran und stößt Frets weg | 3 | 110K → 320K | – | Big Windup | ★ Gefühl |
| Quick Wrists II | 14 | +8 % Schlagtempo | 4 | 120K → 490K | – | Quick Wrists | Zahl |
| Firmer Stuffing III | 18 | +25 % Schlagkraft | 5 | 1,7M → 8,6M | – | Firmer Stuffing II | Zahl |
| Pillow Throw | 19 | Wirft das Kissen (Rechtsklick oder Kissen-Knopf); es kommt zurück und trifft zweimal | 1 | 5,5M | 3 | First Filling | ★ Gefühl |
| Long Pillowcase II | 20 | +10 % Schlagfläche | 3 | 6,9M → 20M | – | Long Pillowcase | Zahl |
| Combo Yawn | 21 | Ab 15 Treffern ohne Pause gähnt Nod: Frets ringsum schlafen kurz ein | 3 | 21M → 62M | – | Double Tap | ★ Gefühl |
| Twin Pillows | 27 | Zweites Kissen in der anderen Hand, aus eigenem Material, eigene Füllung | 1 | 1,1B | 6 | Pillow Throw | ★ Gefühl |
| Critical Fluff | 28 | WHUMP macht +60 % Schaden | 4 | 1,3B → 5,3B | – | Feather Burst | Zahl |
| Firmer Stuffing IV | 30 | +25 % Schlagkraft | 5 | 4,7B → 24B | – | Firmer Stuffing III | Zahl |
| Quick Wrists III | 38 | +8 % Schlagtempo | 4 | 680B → 2,8T | – | Quick Wrists II | Zahl |
| Second Filling | 40 | Zwei Kissen ineinander tragen: beide wirken | 1 | 3,5T | 8 | Third Pocket | ★ Gefühl |
| Firmer Stuffing V | 42 | +25 % Schlagkraft | 8 | 7,2T → 120T | – | Firmer Stuffing IV | Zahl |
| Long Pillowcase III | 45 | +10 % Schlagfläche | 3 | 42T → 120T | – | Long Pillowcase II | Zahl |
| Aftershock | 48 | WHUMP-Opfer platzen und treffen Nachbarn | 3 | 870T → 2,5Qa | – | Thunderclap | ★ Gefühl |
| Body Pillow | 51 | Neues Kissen: lang, langsam, fegt den halben Bildschirm | 1 | 8,7Qa | 10 | Aftershock | ★ Gefühl |
| Firmer Stuffing VI | 55 | +25 % Schlagkraft | 12 | 60Qa → 2,4Qi | – | Firmer Stuffing V | Zahl |
| Sharp Corners | 57 | Spitze Ecken am Kissen: Chance auf WHUMP +2 % | 5 | 320Qa → 1,6Qi | – | Firmer Stuffing V | ★ Gefühl |
| Meteor Nap | 60 | Auf jeder neuen Ebene landet Nod als Einschlag | 1 | 1,9Qi | 10 | Twin Pillows | ★ Gefühl |
| Quick Wrists IV | 64 | +8 % Schlagtempo | 4 | 25Qi → 100Qi | – | Quick Wrists III | Zahl |
| Feather Duster | 66 | Nod fegt Beute zusammen: Sammelradius +15 % | 4 | 190Qi → 630Qi | – | Sharp Corners | ★ Gefühl |
| Pufferfish Pillow | 67 | Neues Kissen: bläht sich bei Treffern auf und platzt | 1 | 400Qi | 13 | Body Pillow | ★ Gefühl |
| Firmer Stuffing VII | 68 | +25 % Schlagkraft | 12 | 530Qi → 94Sx | – | Firmer Stuffing VI | Zahl |
| Snore Choir | 70 | Traumhelfer schnarchen im Takt; Schläge im Takt sind WHUMPs | 1 | 3,9Sx | 14 | Helping Paws | ★ Gefühl |
| Long Pillowcase IV | 72 | +10 % Schlagfläche | 3 | 11Sx → 32Sx | – | Long Pillowcase III | Zahl |
| Loose Lining | 73 | Das Material im Kissen wechselt bei jedem WHUMP | 1 | 38Sx | 12 | Long Pillowcase IV | ★ Gefühl |
| Echo Sleeper | 79 | Ein Echo wiederholt deine Schläge 2 s später | 3 | 310Sx → 900Sx | 6 | Loose Lining | ★ Gefühl |
| Firmer Stuffing VIII | 80 | +25 % Schlagkraft | 12 | 230Sx → 40Sp | – | Firmer Stuffing VII | Zahl |
| Bubble Pillow | 85 | Jeder vierte Treffer fängt einen Fret in einer Blase, die andere mitnimmt | 1 | 79Sp | 17 | Pufferfish Pillow | ★ Gefühl |
| Quick Wrists V | 92 | +8 % Schlagtempo | 4 | 670Oc → 2,7No | – | Quick Wrists IV | Zahl |
| Firmer Stuffing IX | 92 | +25 % Schlagkraft | 12 | 670Oc → 120No | – | Firmer Stuffing VIII | Zahl |
| Long Pillowcase V | 100 | +10 % Schlagfläche | 3 | 40No → 120No | – | Long Pillowcase IV | Zahl |
| Third Filling | 101 | Drei Kissen ineinander tragen: alle wirken | 1 | 230No | 20 | Second Filling | ★ Gefühl |
| Firmer Stuffing X | 104 | +25 % Schlagkraft | 12 | 6,4Dc → 1,1e+3Dc | – | Firmer Stuffing IX | Zahl |
| Sharper Corners | 107 | Noch spitzere Ecken: Chance auf WHUMP +2 % | 5 | 460Dc → 2,3e+3Dc | – | Feather Duster | ★ Gefühl |
| Pillow Fort | 112 | Kissen stapeln eine Burg, die mitwächst und mitschlägt | 1 | 5,7e+4Dc | 20 | Body Pillow | ★ Gefühl |
| Every Pillow at Once | 116 | Jeder WHUMP wechselt den Kissentyp und behält das Material | 1 | 4,2e+5Dc | 23 | Bubble Pillow | ★ Gefühl |
| Firmer Stuffing XI | 116 | +25 % Schlagkraft | 12 | 2,6e+5Dc → 4,6e+7Dc | – | Firmer Stuffing X | Zahl |
| Big Finish | 117 | WHUMP trifft 30 % härter | 5 | 7,0e+5Dc → 3,5e+6Dc | – | Sharper Corners | ★ Gefühl |

### Doze (Zeit & Bewegung)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Deeper Breath | Start | Jede Nacht dauert 2 s länger | 4 | 9 → 37 | – | Firmer Stuffing | Zahl |
| Slipper Skates | 3 | Du läufst 8 % schneller | 3 | 130 → 320 | – | Deeper Breath | Zahl |
| Soft Landing | 3 | Jede neue Ebene schenkt dir 0,7 s Schlaf | 3 | 130 → 320 | – | Slipper Skates | Zahl |
| Thick Pyjamas | 5 | Ein Treffer kostet 12 % weniger Schlaf (am Anfang 1,5 s) | 4 | 740 → 3K | – | Soft Landing | Zahl |
| Blanket Dash | 6 | Rutsche ein Stück durch Frets hindurch (Leertaste oder Schuh-Knopf) | 1 | 2,1K | 1 | Thick Pyjamas | ★ Gefühl |
| Second Wind | 12 | In den letzten 5 Sekunden der Nacht läufst du schneller | 3 | 63K → 180K | – | Blanket Dash | ★ Gefühl |
| Deeper Breath II | 12 | +2 s Schlaf pro Nacht | 4 | 40K → 160K | – | Deeper Breath | Zahl |
| Sliding Smack | 14 | Beim Rutschen triffst du alles, was im Weg steht | 1 | 190K | 2 | Blanket Dash | ★ Gefühl |
| Shortcut Hole | 16 | Du darfst tiefer anfangen: 4 Ebenen vor deinem Rekord, auf Stufe 2 nur 3 davor | 2 | 680K → 1,1M | 2 | Sliding Smack | ★ Gefühl |
| Counting Sheep | 22 | Ein Schaf hüpft durchs Bild; triffst du es, gibt es Schlaf (im Mittel +0,6 s je Ebene und Level) | 3 | 42M → 120M | – | Shortcut Hole | ★ Gefühl |
| Sleepwalk | 23 | Drei Sekunden ohne Treffer: Nod gleitet und zieht Schlaftrunkene mit | 1 | 81M | 4 | Sliding Smack | ★ Gefühl |
| Snore Shield | 24 | Alle 12/10/8 s verpufft ein Treffer als Schnarch-Stoß | 3 | 160M → 450M | – | Sleepwalk | ★ Gefühl |
| Slipper Skates II | 26 | +8 % Lauftempo | 3 | 360M → 920M | – | Slipper Skates | Zahl |
| Attic Slippers | 27 | Nod flitzt 12 % schneller über den Dachboden | 5 | 1,1B → 3,6B | – | Slipper Skates II | ★ Gefühl |
| Deeper Breath III | 34 | +2 s Schlaf pro Nacht | 4 | 61B → 250B | – | Deeper Breath II | Zahl |
| Night Express | 53 | Start noch näher an der nächsten neuen Ebene, übersprungene Beute zu 60 % gutgeschrieben | 3 | 29Qa → 84Qa | 3 | Shortcut Hole | ★ Gefühl |
| Time Lint | 56 | Goldene Flusen lassen die Uhr 1 s stillstehen | 3 | 170Qa → 510Qa | – | Night Express | ★ Gefühl |
| Slipper Skates III | 58 | +8 % Lauftempo | 3 | 360Qa → 930Qa | – | Slipper Skates II | Zahl |
| Deeper Breath IV | 60 | +2 s Schlaf pro Nacht | 4 | 1,2Qi → 4,9Qi | – | Deeper Breath III | Zahl |
| Moon Lamp | 61 | Eine Mondlampe am Bett: Nod schläft 1 s länger | 4 | 4,1Qi → 14Qi | – | Deeper Breath IV | ★ Gefühl |
| Deep Breath | 70 | Tief durchatmen nach jeder Ebene: 0,3 s Schlaf zurück | 4 | 3,9Sx → 13Sx | – | Moon Lamp | ★ Gefühl |
| Deeper Breath V | 87 | +2 s Schlaf pro Nacht | 4 | 1,5Oc → 6Oc | – | Deeper Breath IV | Zahl |
| Slipper Skates IV | 96 | +8 % Lauftempo | 3 | 5,2No → 13No | – | Slipper Skates III | Zahl |
| Hold the Alarm | 97 | Einmal pro Nacht hält Nod den Wecker von selbst fest: Zeit steht, Schläge laden sich auf | 1 | 14No | 19 | Slipper Skates IV | ★ Gefühl |
| Dream Architect | 108 | Eigene Nächte bauen: Umgebung, Frets und Regel wählen | 3 | 1,6e+3Dc → 4,7e+3Dc | – | Hold the Alarm | ★ Gefühl |
| Star Lamp | 110 | Sterne um die Mondlampe: Nod schläft 1 s länger | 4 | 2,1e+4Dc → 7,0e+4Dc | – | Deep Breath | ★ Gefühl |
| Fresh Air | 121 | Ein Fenster bleibt offen: noch 0,3 s Schlaf zurück je Ebene | 4 | 1,1e+7Dc → 3,7e+7Dc | – | Star Lamp | ★ Gefühl |

### Fluff (Beute)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Static Cling | Start | Beute fliegt dir aus 22 % mehr Entfernung zu | 4 | 9 → 37 | – | Firmer Stuffing | Zahl |
| Fluffier Frets | 2 | Jeder Fret lässt 15 % mehr Beute fallen | 5 | 53 → 270 | – | Static Cling | Zahl |
| Lucky Button | 4 | Manchmal fällt ein Glücksknopf: zehnmal so viel Beute auf einmal | 3 | 490 → 1,4K | – | Fluffier Frets | ★ Gefühl |
| Moonbead Eye | 6 | +25 % Mondperlen von starken Frets | 3 | 1,3K → 3,4K | – | Lucky Button | Zahl |
| Fluff Storm | 7 | Nach je 40 besiegten Frets regnet es 3 s lang Beute | 3 | 3,7K → 11K | – | Moonbead Eye | ★ Gefühl |
| Fluffier Frets II | 9 | +15 % Beute pro Fret | 5 | 7,3K → 37K | – | Fluffier Frets | Zahl |
| Fluffier Frets ∞ | 9 | +10 % Beute, ohne Obergrenze | ∞ | 7,3K … ×2 | – | Fluffier Frets II | Zahl |
| Keen Nose | 11 | Such dir ein Material aus. Es fällt 25 % öfter | 3 | 36K → 100K | – | Fluffier Frets II | ★ Gefühl |
| Snowball | 18 | Beute rollt als Ball hinter Nod her, wächst und überrollt Frets | 1 | 2,7M | 3 | Fluff Storm | ★ Gefühl |
| Fluffier Frets III | 20 | +15 % Beute pro Fret | 5 | 6,9M → 35M | – | Fluffier Frets II | Zahl |
| Lucky Button II | 22 | Knöpfe fallen 25 % öfter | 4 | 42M → 170M | – | Lucky Button | ★ Gefühl |
| Bead String | 25 | Drei Starke in einer Nacht: eine Perle ist sicher | 3 | 300M → 880M | – | Moonbead Eye | ★ Gefühl |
| Loose Change | 27 | Kunden verlieren Winks auf dem Dachboden. Lauf darüber, dann gehören sie dir | 6 | 1,1B → 4,9B | – | Bead String | ★ Gefühl |
| Golden Lint | 31 | 1 von 200 Frets ist golden, flieht und platzt in viel Beute | 3 | 14B → 41B | – | Bead String | ★ Gefühl |
| Lost & Found | 32 | Ab jetzt lassen starke Frets seltene Fundstücke mit eigener Wirkung fallen | 1 | 27B | 6 | Bead String | ★ Gefühl |
| Fluffier Frets IV | 32 | +15 % Beute pro Fret | 5 | 17B → 85B | – | Fluffier Frets III | Zahl |
| Moon Thread | 33 | +5 % Fundchance für Fundstücke je Stufe, kostet nur Mondperlen | ∞ | – | 10 … ×1,25 | Lost & Found | Komfort |
| Pearl Tea | 35 | Jeder fünfte erfüllte Wunsch bringt eine Mondperle extra, später öfter | 3 | 180B → 390B | – | Loose Change | ★ Gefühl |
| Best Friends | 40 | Stammkunden mit fünf Herzen erzählen es weiter: Jeder hebt deinen Verkaufspreis um 1 % | 5 | 3,5T → 12T | – | Pearl Tea | ★ Gefühl |
| Avalanche | 42 | Der Beuteball teilt sich und rollt eigene Bahnen | 3 | 11T → 33T | 3 | Snowball | ★ Gefühl |
| Fluffier Frets V | 44 | +15 % Beute pro Fret | 8 | 23T → 400T | – | Fluffier Frets IV | Zahl |
| Finder's Itch | 50 | +15 % Fundchance für Fundstücke | 5 | 3Qa → 20Qa | – | Lost & Found | Zahl |
| Piggy Bank | 54 | Spart jeden Morgen 4 % extra, platzt nach fünf | 6 | 53Qa → 280Qa | – | Best Friends | ★ Gefühl |
| Hot Streak | 56 | Deine beste Trefferserie der Nacht spricht sich herum: je 10 Treffer 1 % mehr Verkaufspreis | 6 | 170Qa → 940Qa | – | Piggy Bank | ★ Gefühl |
| Fluffier Frets VI | 63 | +15 % Beute pro Fret | 12 | 12Qi → 480Qi | – | Fluffier Frets V | Zahl |
| Pet Treats | 62 | Ein voller Napf: Verkaufspreis +1 % je Mitbewohner | 5 | 8,8Qi → 34Qi | – | Fetch! | ★ Gefühl |
| Fluffier Frets VII | 76 | +15 % Beute pro Fret | 12 | 130Sx → 22Sp | – | Fluffier Frets VI | Zahl |
| Lost Pearls | 73 | Bei verlorenen Winks liegt manchmal eine Mondperle | 4 | 38Sx → 130Sx | – | Pet Treats | ★ Gefühl |
| Fluffier Frets VIII | 88 | +15 % Beute pro Fret | 12 | 8Oc → 1,4No | – | Fluffier Frets VII | Zahl |
| Keepsake Shelf | 88 | Je Level steht ein Fundstück auf dem Nähtisch und lockt Kunden an: +15 % Verkaufspreis, für seltene +25 % | 3 | 13Oc → 37Oc | – | Lost & Found | ★ Gefühl |
| Fluffier Frets IX | 100 | +15 % Beute pro Fret | 12 | 40No → 7Dc | – | Fluffier Frets VIII | Zahl |
| Fat Piggy | 103 | Ein dickeres Sparschwein: jeden Morgen 4 % mehr | 6 | 2,9Dc → 16Dc | – | Lost Pearls | ★ Gefühl |
| Shiny Winks | 109 | Verlorene Winks glänzen heller und sind die Hälfte mehr wert | 6 | 5,8e+3Dc → 3,1e+4Dc | – | Fat Piggy | ★ Gefühl |
| Fluffier Frets X | 112 | +15 % Beute pro Fret | 12 | 3,5e+4Dc → 6,2e+6Dc | – | Fluffier Frets IX | Zahl |
| Roaring Streak | 114 | Je 10 Treffer in Folge noch 0,5 % mehr Verkaufspreis | 5 | 1,5e+5Dc → 5,9e+5Dc | – | Shiny Winks | ★ Gefühl |
| Old Friends | 118 | Jeder gute Freund hebt den Verkaufspreis um noch 1 % | 5 | 1,2e+6Dc → 4,4e+6Dc | – | Roaring Streak | ★ Gefühl |
| Fluffier Frets XI | 124 | +15 % Beute pro Fret | 12 | 6,4e+7Dc → 1,1e+10Dc | – | Fluffier Frets X | Zahl |

### Stitchery (Werkstatt)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Neat Stitches | Start | Kunden zahlen 15 % mehr | 5 | 9 → 46 | – | Firmer Stuffing | Zahl |
| Faster Needle | 3 | Aus derselben Beute werden 8 % mehr Kissen | 4 | 130 → 520 | – | Neat Stitches | Zahl |
| Perfect Knot | 5 | Ein teures Kissen wird zum Prachtkissen. Tippe im richtigen Moment und es bringt doppelt so viel. Je Stufe eins mehr | 3 | 1,2K → 3,4K | – | Faster Needle | ★ Gefühl |
| Second Pocket | 6 | Dein getragenes Kissen bekommt eine zweite Füllung. Beide wirken zugleich | 1 | 2,1K | – | Perfect Knot | ★ Gefühl |
| Neat Stitches II | 8 | +15 % Verkaufspreis | 5 | 4,1K → 21K | – | Neat Stitches | Zahl |
| Regulars | 9 | Ein Kunde mehr darf sich etwas wünschen. Wünsche zahlen viel besser als der normale Verkauf | 4 | 12K → 58K | – | Neat Stitches II | ★ Gefühl |
| Neat Stitches ∞ | 9 | +10 % Verkaufspreis, ohne Obergrenze | ∞ | 7,3K … ×2 | – | Neat Stitches II | Zahl |
| Rag Mill | 15 | Zu viel von einem Material? 3 davon werden zu 1, das dir fehlt | 1 | 210K | – | Regulars | Komfort |
| Helping Paws | 16 | Ein Helfer näht für dich mit. Auf Stufe 2 verkauft er auch | 2 | 420K → 720K | 1 | Rag Mill | Komfort |
| Third Pocket | 17 | Das getragene Kissen wirkt mit drei Materialien zugleich | 1 | 1,4M | 3 | Second Pocket | ★ Gefühl |
| Neat Stitches III | 19 | +15 % Verkaufspreis | 5 | 3,4M → 17M | – | Neat Stitches II | Zahl |
| Display Window | 20 | Ein Kissen ausstellen: Diese Sorte zahlt mehr, solange du wechselst | 4 | 11M → 54M | – | Neat Stitches III | ★ Gefühl |
| Bulk Order | 23 | Großauftrag über mehrere Nächte, der auch alte Materialien braucht | 3 | 81M → 230M | – | Regulars | ★ Gefühl |
| Armful | 26 | Auf dem Dachboden greift Nod gleich mehrere Kissen oder Stoffe auf einmal | 4 | 580M → 1,4B | – | Bulk Order | ★ Gefühl |
| Tip Jar | 28 | Auf dem Tresen steht ein Trinkgeldglas. Ist alles verkauft, kippst du es aus: +5 % der Einnahmen | 8 | 2,1B → 17B | – | Armful | ★ Gefühl |
| Twin Needle | 29 | Die Nähmaschine macht mehrere Kissen gleichzeitig fertig | 3 | 3,9B → 7,7B | – | Armful | ★ Gefühl |
| Guest Book | 31 | Stammkunden können ein Herz mehr sammeln. Jedes Herz: 5 % mehr Lohn für ihre Wünsche | 3 | 14B → 28B | – | Tip Jar | ★ Gefühl |
| Neat Stitches IV | 31 | +15 % Verkaufspreis | 5 | 8,9B → 45B | – | Neat Stitches III | Zahl |
| Smooth Pedal | 32 | Die Nähmaschine surrt: Sie näht 25 % schneller | 5 | 27B → 89B | – | Twin Needle | ★ Gefühl |
| Big Backpack | 33 | Der Helfer trägt zwei Kissen mehr und läuft schneller | 5 | 51B → 170B | – | Twin Needle | ★ Gefühl |
| Second Machine | 34 | Stopfen läuft während der nächsten Nacht weiter | 1 | 61B | 6 | Helping Paws | Komfort |
| Golden Thread | 36 | Jeden Morgen ist ein Kissen aus Goldfaden. Es bringt 5 % der Einnahmen extra | 6 | 330B → 1,5T | – | Guest Book | ★ Gefühl |
| Regulars II | 39 | Noch ein Kunde mehr darf sich etwas wünschen | 2 | 1,9T → 3,3T | – | Guest Book | ★ Gefühl |
| Dinner Bell | 37 | Ein kleines Glöckchen am Tresen: Kunden greifen 25 % schneller zu | 5 | 600B → 2T | – | Golden Thread | ★ Gefühl |
| Second Helper | 38 | Ein zweiter kleiner Bär zieht ein und trägt mit | 1 | 1,1T | 4 | Big Backpack | ★ Gefühl |
| Neat Stitches V | 43 | +15 % Verkaufspreis | 8 | 13T → 220T | – | Neat Stitches IV | Zahl |
| Night Porter | 42 | Was beim Schlafengehen noch herumliegt, nähen und verkaufen die Helfer für dich | 1 | 7,2T | 4 | Second Helper | Komfort |
| Rush Hour | 43 | Liegen viele Kissen auf dem Tresen, kaufen mehrere Kunden auf einmal | 3 | 21T → 40T | – | Golden Thread | ★ Gefühl |
| Masterpiece | 44 | Sehr selten gelingt ein Meisterstück: verkaufen oder dauerhaft als Waffe behalten | 3 | 37T → 110T | 4 | Neat Stitches V | ★ Gefühl |
| Full Counter | 46 | Bunte Auswahl: Ab der fünften Kissensorte zahlen alle je Sorte 3 % mehr | 6 | 160T → 710T | – | Rush Hour | ★ Gefühl |
| Market Day | 51 | Jeder fünfte Morgen ist Markttag: Preise +25 % | 4 | 8,7Qa → 24Qa | – | Regulars II | ★ Gefühl |
| Gift Ribbon | 52 | Wünsche mit Schleife: Stammkunden zahlen +10 % | 6 | 16Qa → 86Qa | – | Market Day | ★ Gefühl |
| Neat Stitches VI | 58 | +15 % Verkaufspreis | 12 | 360Qa → 15Qi | – | Neat Stitches V | Zahl |
| Showpiece Rack | 58 | Zwei Prachtkissen pro Nacht, eines als Geschenk: Stammkunden zahlen es später dreifach | 1 | 580Qa | 12 | Perfect Knot | ★ Gefühl |
| Early Bird | 60 | Die ersten fünf Käufer legen zusammen 4 % drauf | 6 | 1,9Qi → 10Qi | – | Gift Ribbon | ★ Gefühl |
| Master's Touch | 69 | Meisterstücke gelingen öfter: Chance +2 % je Nacht | 4 | 1,8Sx → 6,2Sx | – | Masterpiece + Early Bird | ★ Gefühl |
| Neat Stitches VII | 72 | +15 % Verkaufspreis | 12 | 11Sx → 2Sp | – | Neat Stitches VI | Zahl |
| Thank-You Cards | 71 | Dankeskarten: Jedes Herz ist 1 % mehr Lohn wert | 5 | 8,4Sx → 32Sx | – | Master's Touch | ★ Gefühl |
| Favourite Patch | 76 | Je Level ein Liebling: Ein voller Flicken mit Zahlenwert darf zwei Stufen über sein Maximum | 3 | 200Sx → 590Sx | – | Neat Stitches VII | ★ Gefühl |
| Row Bonus | 82 | Jede volle Reihe gibt je Level +2 % Beute und Verkaufspreis. Fünf Flicken eines Bereichs sind eine Reihe, volle leuchten golden | 3 | 480Sx → 1,4Sp | – | Favourite Patch | ★ Gefühl |
| Neat Stitches VIII | 84 | +15 % Verkaufspreis | 12 | 9Sp → 1,6Oc | – | Neat Stitches VII | Zahl |
| Reversible Quilt | 91 | Jede volle Reihe gibt +2 % mehr. Und du kannst die Decke umdrehen: Hinten geben die Reihen Schlagkraft statt Beute und Verkaufspreis | 1 | 640Oc | 15 | Neat Stitches VIII | ★ Gefühl |
| Neat Stitches IX | 96 | +15 % Verkaufspreis | 12 | 5,2No → 910No | – | Neat Stitches VIII | Zahl |
| Grand Market | 101 | Der Markttag kommt öfter: erst jeden vierten, dann jeden dritten, dann jeden zweiten Morgen | 3 | 230No → 510No | – | Thank-You Cards | ★ Gefühl |
| Royal Visit | 106 | Jeden siebten Morgen legt hoher Besuch 30 % drauf | 5 | 130Dc → 500Dc | – | Grand Market | ★ Gefühl |
| Neat Stitches X | 108 | +15 % Verkaufspreis | 12 | 1000Dc → 1,8e+5Dc | – | Neat Stitches IX | Zahl |
| Golden Scissors | 111 | Jedes Goldkissen bringt noch 1 % der Einnahmen mehr | 6 | 3,4e+4Dc → 1,8e+5Dc | – | Royal Visit | ★ Gefühl |
| Silver Spoon | 115 | Klingt im Trinkgeldglas: noch 3 % der Einnahmen | 6 | 2,6e+5Dc → 1,4e+6Dc | – | Golden Scissors | ★ Gefühl |
| Rainbow Counter | 119 | Noch 1 % mehr je Sorte ab der fünften | 6 | 2,4e+6Dc → 1,3e+7Dc | – | Silver Spoon | ★ Gefühl |
| Neat Stitches XI | 120 | +15 % Verkaufspreis | 12 | 3,2e+6Dc → 5,7e+8Dc | – | Neat Stitches X | Zahl |

### Frets (Gegner)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Loose Hinges | 1 | Die Falltür geht früher auf: 6 % weniger Frets nötig | 5 | 22 → 180 | – | Firmer Stuffing | Zahl |
| Restless Night | 3 | Es kommen 12 % mehr Frets. Mehr Frets, mehr Beute | 4 | 130 → 520 | – | Firmer Stuffing | Zahl |
| Big Frets | 5 | Starke Frets kommen öfter. Nur sie tragen Mondperlen | 3 | 1,2K → 3,4K | – | Restless Night | ★ Gefühl |
| Bunched Up | 8 | Frets kommen in kleinen Gruppen. So triffst du viele mit einem Schlag | 3 | 6,6K → 19K | – | Big Frets | ★ Gefühl |
| Loose Hinges II | 8 | Die Falltür geht früher auf: 6 % weniger Frets nötig | 5 | 4,1K → 35K | – | Loose Hinges | Zahl |
| Thin Seams | 9 | Frets halten 9 % weniger aus | 4 | 7,3K → 30K | – | Bunched Up | Zahl |
| Fret Parade | 15 | Einmal pro Nacht zieht eine lange Reihe bunter Frets vorbei. Viel Beute auf einen Haufen | 1 | 340K | 2 | Thin Seams | ★ Gefühl |
| Loose Hinges III | 18 | Die Falltür geht früher auf: 6 % weniger Frets nötig | 4 | 1,7M → 8,4M | – | Loose Hinges II | Zahl |
| Restless Night II | 17 | Es kommen 12 % mehr Frets. Ist das Zimmer voll, lässt jeder mehr Beute fallen | 4 | 850K → 3,5M | – | Restless Night | Zahl |
| Loose Threads | 18 | Ein markierter Fret reißt alle neben sich mit, wenn er platzt | 1 | 2,7M | 3 | Restless Night II | ★ Gefühl |
| Royal Chests | 25 | Truhen stehen jede Nacht wieder da: härter, reicher, und Frets eilen zur Verteidigung | 3 | 300M → 880M | 3 | Big Frets | ★ Gefühl |
| Tangle | 29 | Frets verknoten sich: Schaden springt über den Faden | 3 | 3,9B → 11B | – | Loose Threads | ★ Gefühl |
| Odd Jobs | 30 | Jede erledigte Aufgabe bringt eine Mondperle mehr | 3 | 7,5B → 16B | – | Royal Chests | ★ Gefühl |
| Restless Night III | 40 | +12 % Frets. Ab dem Doppelten lässt jeder mehr Beute fallen | 4 | 2,2T → 9T | – | Restless Night II | Zahl |
| Fetch! | 44 | Deine Mitbewohner sammeln verlorene Winks ein. Jeder ist ein Drittel mehr wert | 4 | 37T → 92T | – | Restless Night III + Loose Change | ★ Gefühl |
| Rare Breeds | 46 | Seltene Varianten mit eigenem Verhalten und eigener Beute | 3 | 160T → 460T | 4 | Big Frets | ★ Gefühl |
| Wanted Poster | 55 | Jede fünfte Aufgabe zahlt je Stufe einen Lohn mehr | 3 | 96Qa → 220Qa | – | Odd Jobs | ★ Gefühl |
| Overcrowded | 64 | Viel mehr Frets auf einmal: Wer schnell genug ist, bekommt immer mehr | 1 | 40Qi | 10 | Restless Night II | ★ Gefühl |
| Crooked Seams | 65 | Kissen laufen öfter davon. Gefangen bringen sie mehr | 4 | 87Qi → 240Qi | – | Wanted Poster | ★ Gefühl |
| Restless Night IV | 66 | +12 % Frets. Ab dem Doppelten lässt jeder mehr Beute fallen | 4 | 120Qi → 470Qi | – | Restless Night III | Zahl |
| Night Terror Pact | 94 | Freiwillige Erschwernisse wählen, jede erhöht die Beute | 5 | 3No → 25No | 8 | Restless Night IV | ★ Gefühl |
| Restless Night V | 98 | +12 % Frets. Ab dem Doppelten lässt jeder mehr Beute fallen | 4 | 14No → 59No | – | Restless Night IV | Zahl |
| Unravel | 104 | Alle 100 Besiegten (höhere Stufen: früher) reißt ein Faden durchs Bild: alle Frets hängen daran | 3 | 10Dc → 30Dc | 10 | Night Terror Pact | ★ Gefühl |
| Bounty Board | 105 | Aufgaben zahlen auch Winks: 20 % eines üblichen Morgens | 4 | 36Dc → 120Dc | – | Crooked Seams | ★ Gefühl |
| Extra Shifts | 122 | Jede erledigte Aufgabe bringt noch eine Mondperle mehr | 3 | 2,3e+7Dc → 5,2e+7Dc | – | Bounty Board | ★ Gefühl |
<!-- /QUILT -->

## 6. Keepsakes: extrem seltene Fundstücke
Starke Frets können ein Fundstück tragen. Weicher Pechschutz ab dem Erwartungswert, nach dem 2,5-fachen ist der Fund sicher. Doppelte Funde sticken einen Goldrand (+10 % Wirkung, höchstens fünfmal), danach werden sie zu Mondperlen. Zwei Plätze zum Tragen, später mehr.

<!-- KEEP -->
| Fundstück | Seltenheit | Chance je Starkem | sicher nach | Wirkung |
|---|---|---|---|---|
| Lost Left Sock | Odd | 1 : 60 | 150 | Socklings lassen doppelt Beute fallen |
| Bent Safety Pin | Odd | 1 : 60 | 150 | Der erste Schlag jeder Nacht ist ein WHUMP |
| Night-Light Stub | Odd | 1 : 60 | 150 | Starke Frets lassen 10 % mehr Mondperlen fallen |
| Chewed Pencil | Odd | 1 : 60 | 150 | Kundenwünsche zeigen ihren besten Preis vorab |
| Warm Pebble | Odd | 1 : 60 | 150 | +3 s Schlaf in der ersten Ebene |
| Squeaky Duck | Odd | 1 : 60 | 150 | Treffer, die dich erwischen, schubsen alle Frets weg |
| Marble of Marbles | Rare | 1 : 400 | 1.000 | Knöpfe rollen und schlagen Frets um |
| Borrowed Umbrella | Rare | 1 : 400 | 1.000 | Beute-Regen dauert doppelt so lang |
| Half a Whistle | Rare | 1 : 400 | 1.000 | Das Schaf kommt immer zu zweit |
| Unposted Letter | Rare | 1 : 400 | 1.000 | Jeder zehnte Kunde zahlt das Vierfache |
| Tin Moon | Rare | 1 : 400 | 1.000 | Rundumschläge ziehen Beute aus dem ganzen Bild an |
| Tangled Kite | Rare | 1 : 400 | 1.000 | Der Rutscher hinterlässt eine Schnur, an der Frets hängen bleiben |
<!-- /KEEP -->

## 7. Die ersten 30 Minuten
Aus dem Modelllauf „normal“. Der erste echte Test entscheidet.

<!-- START -->
| Minute | Ebene geschafft | Neue Rezepte | Neue Mechaniken |
|---|---|---|---|
| 0-2 | 1 | Tiny Pillow | Corner Hit, First Filling |
| 2-5 | 3 | Puffy Pillow | – |
| 5-10 | 7 | Sock Pillow, Striped Bolster | Big Windup, Lucky Button, Perfect Knot |
| 10-15 | 8 | – | Second Pocket, Big Frets, Fluff Storm, Blanket Dash, Bunched Up |
| 15-20 | 9 | – | Regulars |
| 20-25 | 12 | Knitted Pillow, Cable-Knit Cushion | Double Tap, Keen Nose, Second Wind |
| 25-30 | 14 | – | Feather Burst, Thunderclap, Sliding Smack |
<!-- /START -->

Die allererste Minute ohne Menü und Text: Nod steht im Zimmer, drei Dust Bunnies wackeln heran, ein Klick genügt. Nach 20 Sekunden klingelt der Wecker, das erste Kissen wird verkauft, und genau ein Flicken ist schon bezahlbar.

## 8. Welt 1: The Old Bedroom (Ebene 1-25)
Ein altes Kinderzimmer bei Nacht, aus Sicht eines Winzlings: Dielen, Teppich, Kerzen, Bücherstapel, Mauseloch in der Fußleiste.

| Ab Ebene | Neuer Fret | Material | Verhalten | Raum verändert sich |
|---|---|---|---|---|
| 1 | Dust Bunny | Fluff | hüpft in kleinen Gruppen | Teppich und Kerzen |
| 6 | Sockling | Sock | duckt sich und springt vor | unter dem Bett: niedrig, dunkler, Hausschuhe |
| 11 | Woolly | Wool | rollt in gerader Linie, Faden bremst | Nähecke: Garnrollen, Stoffbahnen |
| 16 | Downling | Feather | flattert, weicht aus, landet kurz | auf der Kommode: Spiegel, Mondlicht |
| 21 | Buttonbug | Button | gepanzert, von hinten weich | Spielzeugkiste: Klötze, Blechspielzeug |

Weitere Welten: `design/SPOILERS.md`.

## 9. Tempo laut Simulation

<!-- SIM -->
Reine Spielzeit je Spielertyp:

| | gemütlich | normal | geübt |
|---|---|---|---|
| Käufe in 30 min | 108 | 156 | 171 |
| Ebene 2 geschafft | 5,8 min | 2,5 min | 1,9 min |
| Ebene 6 geschafft | 13,9 min | 8,6 min | 6,2 min |
| Ebene 11 geschafft | 38,1 min | 22,6 min | 17,1 min |
| Ebene 16 geschafft | 70,5 min | 31,5 min | 26,4 min |
| Ebene 21 geschafft | 1,9 h | 63,7 min | 46,3 min |
| Welt 1 geschafft (Ebene 25) | 2,2 h | 69,9 min | 50,3 min |
| Welt 2 geschafft (Ebene 50) | 3,6 h | 1,8 h | 85,7 min |
| Welt 3 geschafft (Ebene 75) | 4,3 h | 2,4 h | 2,0 h |
| Welt 4 geschafft (Ebene 100) | 4,6 h | 2,7 h | 2,3 h |
| Welt 5 geschafft (Ebene 125) | 5,0 h | 3,0 h | 2,6 h |
| längste Kaufpause bis 30 min | 1,1 min | 1,5 min | 1,5 min |
| längste Kaufpause bis Ebene 125 | 4,9 min | 2,7 min | 2,6 min |
| längste Zeit auf einer Ebene | 14,2 min | 13,8 min | 11,4 min |
| längste Zeit ohne neue Mechanik | 14,2 min | 13,8 min | 10,5 min |
| letzte neue Mechanik | 6,1 h | 4,5 h | 4,1 h |
<!-- /SIM -->

- **Was das Modell nicht weiß:** Mechaniken stehen mit geschätzten Faktoren darin. Material-Wirkungen, Fundstücke und Reihen-Boni fehlen, das echte Spiel wird dadurch eher schneller. Der simulierte Spieler kauft fast perfekt und spielt ohne Pause.
- **Leben und Preise** sind auf Zielzeiten geeicht (`node design/tune.mjs`). Das beweist gleichmäßiges Tempo, nicht Spaß.
- **Schwachstelle:** Hinter Ebene 125 kommt nichts grundsätzlich Neues mehr. Dort setzt später die neue Dimension an.
- **Offline:** Helfer nähen höchstens 2 Stunden vor, mit 25 % des letzten Verdiensts.

## 10. Übersicht trotz Chaos
1. Reihenfolge im Bild: Boden, Beute, Gegner, Effekte, **Nod mit hellem Rand, Angriffswarnungen**. Warnungen verdeckt nichts.
2. Höchstens 12 Zahlen gleichzeitig; der Rest wird zu einer großen zusammengefasst.
3. Der weiße Treffer-Blitz dauert höchstens 3 Bilder und verdeckt keine Gesichter. Höchstens 250 Teilchen. Darüber werden Effekte größer statt mehr.
4. Beute verklumpt ab 80 Stück.
5. Bei mehr als 40 Gegnern verlieren Effekte Deckkraft, Gegner nie.
6. Regler für Effekte, Wackeln, Blitze und Zahlen. Farben haben zusätzlich Muster.

## 11. Technik
- **PC und Handy von Anfang an**, im Querformat. PC: Maus oder Tastatur. Handy: Daumen-Stick links, Knöpfe rechts, alle mindestens 44 px. Nichts funktioniert nur per Mauszeiger.
- **Flüssigkeit zuerst.** Alle Figuren werden einmal scharf vorgezeichnet und danach vom Grafikchip bewegt (WebGL). In der Grafik-Probe brauchte die Berechnung mit 200 Gegnern 2,1 ms von 16,7 ms je Bild. Gemessen auf einem Rechner ohne Grafikchip, **nicht auf einem echten Handy**.
- **Web-App zuerst, APK später möglich.** Eine APK würde dasselbe Spiel nur einpacken und liefe nicht von selbst schneller. Phase 1 enthält einen Test mit 200 Gegnern auf dem echten Handy. Fällt er schlecht aus, wird die Technik geändert, bevor viel gebaut ist.
- **Spielstand auf beiden Geräten:** Stufe 1 kostenlos und ohne Konto: Code oder Datei vom einen Gerät aufs andere. Stufe 2 automatisch: braucht einen kostenlosen Online-Dienst mit eigenem Konto, das nur der Besitzer anlegen kann. Das Speicherformat ist ab Phase 1 darauf vorbereitet. Bei zwei verschiedenen Ständen wird immer gefragt, nie still überschrieben.
- **Speichern:** nach jeder Nacht, drei Sicherungen im Wechsel, Versionsnummer mit Umwandlung alter Stände.
- **Spielregeln getrennt vom Bild:** 60 feste Schritte je Sekunde, Zufall mit Startwert. Tests spielen Nächte in Millisekunden durch.
- **Ton:** im Code erzeugt, keine fremden Dateien. **Zahlen:** ein Test prüft, dass sie auch nach 100 Stunden weit unter der Rechengrenze bleiben.
