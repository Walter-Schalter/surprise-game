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
| Wecker | 1 Entscheidung | **Aufwachen** und alles sichern oder **Snooze**: 5 s dranhängen, wildere Gegner, mehr Beute. Ein Treffer weckt dich, dann ist die Snooze-Beute weg und 25 % der Nacht dazu |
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
| 1 | Tiny Pillow | 1 Fluff | 1 | 1,0 |
| 3 | Puffy Pillow | 3 Fluff | 4 | 1,3 |
| 6 | Sock Pillow | 3 Fluff + 1 Sock | 9 | 2,3 |
| 8 | Striped Bolster | 4 Fluff + 3 Sock | 22 | 3,1 |
| 11 | Knitted Pillow | 4 Fluff + 1 Sock + 2 Wool | 37 | 5,3 |
| 13 | Cable-Knit Cushion | 5 Fluff + 2 Sock + 4 Wool | 80 | 7,3 |
| 16 | Down Pillow | 2 Sock + 2 Wool + 4 Feather | 96 | 12,0 |
| 18 | Winter Duvet | 6 Fluff + 4 Wool + 6 Feather | 270 | 16,9 |
| 21 | Buttoned Cushion | 3 Sock + 3 Wool + 4 Feather + 2 Button | 330 | 27,5 |
| 23 | Royal Featherbed | 8 Fluff + 4 Sock + 4 Wool + 8 Feather + 4 Button | 1,1K | 39,3 |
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
**141 Flicken mit zusammen 433 Stufen**, dazu 4 endlose. **70** davon ändern das Spielgefühl (★). Neue Mechaniken je Welt: 35, 15, 10, 8, 6. Zum Vergleich: Im Vorbild sind 86 Skills belegt (RESEARCH.md).
<!-- /COUNT -->

Preis = Grundpreis der Ebene × Kostenfaktor^Level. „Ab“ ist die Ebene, die geschafft sein muss.

<!-- QUILT -->
### Wallop (Schlag)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Firmer Stuffing | Start | +25 % Schlagkraft | 5 | 15 → 76 | – | – | Zahl |
| Corner Hit | Start | 8 % Chance je Level auf „WHUMP“: dreifacher Schaden und Wölkchen | 4 | 24 → 120 | – | Firmer Stuffing | ★ Gefühl |
| First Filling | Start | Ein Kissen pro Nacht selbst tragen statt verkaufen. Sein Material bestimmt den Schlag. Fluff: Gegner fliegen weg und schaden allem, was sie rammen | 3 | 24 → 69 | – | Corner Hit | ★ Gefühl |
| Quick Wrists | Start | +8 % Schlagtempo | 4 | 15 → 61 | – | First Filling | Zahl |
| Long Pillowcase | 2 | +10 % Schlagbreite und Reichweite | 3 | 73 → 210 | – | Quick Wrists | Zahl |
| Big Windup | 4 | Maus halten lädt einen Rundumschlag; loslassen räumt den Kreis frei | 1 | 570 | 1 | Long Pillowcase | ★ Gefühl |
| Firmer Stuffing II | 7 | +25 % Schlagkraft | 5 | 3,3K → 17K | – | Firmer Stuffing | Zahl |
| Firmer Stuffing ∞ | 9 | +12 % Schlagkraft, ohne Obergrenze | ∞ | 14K … ×2 | – | Firmer Stuffing II | Zahl |
| Double Tap | 10 | Jeder 5./4./3. Schlag schlägt sofort ein zweites Mal zu | 3 | 46K → 130K | – | Firmer Stuffing II | ★ Gefühl |
| Feather Burst | 13 | WHUMP verschießt 4/6/8 Federn, die durch Gegner fliegen | 3 | 880K → 2,5M | 1 | Corner Hit | ★ Gefühl |
| Thunderclap | 13 | Rundumschlag hinterlässt eine Druckwelle, die Beute zu dir und Gegner weg drückt | 3 | 880K → 2,5M | – | Big Windup | ★ Gefühl |
| Quick Wrists II | 14 | +8 % Schlagtempo | 4 | 1,5M → 6M | – | Quick Wrists | Zahl |
| Firmer Stuffing III | 18 | +25 % Schlagkraft | 5 | 35M → 180M | – | Firmer Stuffing II | Zahl |
| Pillow Throw | 19 | Rechtsklick wirft das Kissen; es kommt zurück und trifft zweimal | 1 | 120M | 3 | First Filling | ★ Gefühl |
| Long Pillowcase II | 20 | +10 % Schlagbreite und Reichweite | 3 | 150M → 430M | – | Long Pillowcase | Zahl |
| Combo Yawn | 21 | Ab 15 Treffern ohne Pause gähnt Nod: Gegner ringsum schlafen kurz ein | 3 | 440M → 1,3B | – | Double Tap | ★ Gefühl |
| Twin Pillows | 27 | Zweites Kissen in der anderen Hand, aus eigenem Material, eigene Füllung | 1 | 28B | 6 | Pillow Throw | ★ Gefühl |
| Critical Fluff | 28 | WHUMP macht +60 % Schaden | 4 | 40B → 170B | – | Feather Burst | Zahl |
| Firmer Stuffing IV | 30 | +25 % Schlagkraft | 5 | 220B → 1,1T | – | Firmer Stuffing III | Zahl |
| Quick Wrists III | 38 | +8 % Schlagtempo | 4 | 76T → 310T | – | Quick Wrists II | Zahl |
| Second Filling | 40 | Zwei Kissen ineinander tragen: beide wirken | 1 | 360T | 8 | Third Pocket | ★ Gefühl |
| Firmer Stuffing V | 42 | +25 % Schlagkraft | 5 | 670T → 3,4Qa | – | Firmer Stuffing IV | Zahl |
| Long Pillowcase III | 45 | +10 % Schlagbreite und Reichweite | 3 | 3,4Qa → 9,8Qa | – | Long Pillowcase II | Zahl |
| Aftershock | 48 | WHUMP-Opfer platzen und treffen Nachbarn | 3 | 37Qa → 110Qa | – | Thunderclap | ★ Gefühl |
| Body Pillow | 51 | Neues Kissen: lang, langsam, fegt den halben Bildschirm | 1 | 260Qa | 10 | Aftershock | ★ Gefühl |
| Firmer Stuffing VI | 55 | +25 % Schlagkraft | 5 | 2,1Qi → 11Qi | – | Firmer Stuffing V | Zahl |
| Meteor Nap | 60 | Auf jeder neuen Ebene landet Nod als Einschlag | 1 | 80Qi | 10 | Twin Pillows | ★ Gefühl |
| Quick Wrists IV | 64 | +8 % Schlagtempo | 4 | 640Qi → 2,6Sx | – | Quick Wrists III | Zahl |
| Pufferfish Pillow | 67 | Neues Kissen: bläht sich bei Treffern auf und platzt | 1 | 5,6Sx | 13 | Body Pillow | ★ Gefühl |
| Firmer Stuffing VII | 68 | +25 % Schlagkraft | 5 | 6Sx → 30Sx | – | Firmer Stuffing VI | Zahl |
| Long Pillowcase IV | 72 | +10 % Schlagbreite und Reichweite | 3 | 50Sx → 150Sx | – | Long Pillowcase III | Zahl |
| Loose Lining | 73 | Das Material im Kissen wechselt bei jedem WHUMP | 1 | 140Sx | 12 | Long Pillowcase IV | ★ Gefühl |
| Echo Sleeper | 79 | Ein Echo wiederholt deine Schläge 2 s später | 3 | 4,4Sp → 13Sp | 6 | Loose Lining | ★ Gefühl |
| Firmer Stuffing VIII | 81 | +25 % Schlagkraft | 5 | 9,1Sp → 46Sp | – | Firmer Stuffing VII | Zahl |
| Bubble Pillow | 85 | Neues Kissen: fängt Gegner in Blasen, die andere mitnehmen | 1 | 160Sp | 17 | Pufferfish Pillow | ★ Gefühl |
| Quick Wrists V | 92 | +8 % Schlagtempo | 4 | 26Oc → 110Oc | – | Quick Wrists IV | Zahl |
| Firmer Stuffing IX | 94 | +25 % Schlagkraft | 5 | 130Oc → 640Oc | – | Firmer Stuffing VIII | Zahl |
| Long Pillowcase V | 100 | +10 % Schlagbreite und Reichweite | 3 | 11No → 31No | – | Long Pillowcase IV | Zahl |
| Third Filling | 101 | Drei Kissen ineinander tragen: alle wirken | 1 | 35No | 20 | Second Filling | ★ Gefühl |
| Firmer Stuffing X | 108 | +25 % Schlagkraft | 5 | 2,9Dc → 15Dc | – | Firmer Stuffing IX | Zahl |
| Pillow Fort | 112 | Kissen stapeln eine Burg, die mitwächst und mitschlägt | 1 | 66Dc | 20 | Body Pillow | ★ Gefühl |
| Every Pillow at Once | 116 | Jeder WHUMP wechselt den Kissentyp und behält das Material | 1 | 780Dc | 23 | Bubble Pillow | ★ Gefühl |

### Doze (Zeit & Bewegung)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Deeper Breath | Start | +2 s Schlaf pro Nacht | 4 | 15 → 61 | – | Firmer Stuffing | Zahl |
| Slipper Skates | 3 | +8 % Lauftempo | 3 | 160 → 410 | – | Deeper Breath | Zahl |
| Soft Landing | 3 | +0,7 s Schlaf bei jeder neuen Ebene | 3 | 160 → 410 | – | Slipper Skates | Zahl |
| Thick Pyjamas | 5 | Treffer kosten 12 % weniger Schlaf (Start: 1,5 s) | 4 | 780 → 3,2K | – | Soft Landing | Zahl |
| Blanket Dash | 6 | Leertaste: kurzer Rutscher durch Gegner hindurch | 1 | 2,6K | 1 | Thick Pyjamas | ★ Gefühl |
| Second Wind | 12 | Letzte 5 s: Nod wird schneller, die Musik auch | 3 | 330K → 950K | – | Blanket Dash | ★ Gefühl |
| Deeper Breath II | 12 | +2 s Schlaf pro Nacht | 4 | 210K → 840K | – | Deeper Breath | Zahl |
| Sliding Smack | 14 | Der Rutscher trifft alles auf dem Weg | 1 | 2,3M | 2 | Blanket Dash | ★ Gefühl |
| Shortcut Hole | 16 | Schon besiegte Ebenen überspringen: Start 4, dann 3 Ebenen vor der nächsten neuen | 2 | 13M → 22M | 2 | Sliding Smack | ★ Gefühl |
| Counting Sheep | 22 | Ein Schaf hüpft durchs Bild; triffst du es, gibt es Schlaf (im Mittel +0,6 s je Ebene und Level) | 3 | 820M → 2,4B | – | Shortcut Hole | ★ Gefühl |
| Sleepwalk | 23 | Drei Sekunden ohne Treffer: Nod gleitet und zieht Schlaftrunkene mit | 1 | 1,5B | 4 | Sliding Smack | ★ Gefühl |
| Snore Shield | 24 | Alle 12/10/8 s verpufft ein Treffer als Schnarch-Stoß | 3 | 2,8B → 8B | – | Sleepwalk | ★ Gefühl |
| Slipper Skates II | 26 | +8 % Lauftempo | 3 | 7,5B → 19B | – | Slipper Skates | Zahl |
| Deeper Breath III | 34 | +2 s Schlaf pro Nacht | 4 | 6,4T → 26T | – | Deeper Breath II | Zahl |
| Night Express | 53 | Start noch näher an der nächsten neuen Ebene, übersprungene Beute zu 60 % gutgeschrieben | 3 | 930Qa → 2,7Qi | 3 | Shortcut Hole | ★ Gefühl |
| Time Lint | 56 | Goldene Flusen lassen die Uhr 1 s stillstehen | 3 | 6,3Qi → 18Qi | – | Night Express | ★ Gefühl |
| Slipper Skates III | 58 | +8 % Lauftempo | 3 | 14Qi → 36Qi | – | Slipper Skates II | Zahl |
| Deeper Breath IV | 60 | +2 s Schlaf pro Nacht | 4 | 50Qi → 210Qi | – | Deeper Breath III | Zahl |
| Deeper Breath V | 87 | +2 s Schlaf pro Nacht | 4 | 490Sp → 2Oc | – | Deeper Breath IV | Zahl |
| Slipper Skates IV | 96 | +8 % Lauftempo | 3 | 580Oc → 1,5No | – | Slipper Skates III | Zahl |
| Hold the Alarm | 97 | Einmal pro Nacht den Wecker festhalten: Zeit steht, Schläge laden sich auf | 1 | 1,9No | 19 | Slipper Skates IV | ★ Gefühl |
| Dream Architect | 108 | Eigene Nächte bauen: Umgebung, Gegner und Regel wählen | 3 | 4,7Dc → 13Dc | – | Hold the Alarm | ★ Gefühl |

### Fluff (Beute)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Static Cling | Start | +22 % Sammelradius; weniger Beute bleibt liegen | 4 | 15 → 61 | – | Firmer Stuffing | Zahl |
| Fluffier Frets | 2 | +15 % Beute pro Gegner | 5 | 73 → 370 | – | Static Cling | Zahl |
| Lucky Button | 4 | Selten fällt ein Knopf: 10× Beute in einem Stück | 3 | 570 → 1,6K | – | Fluffier Frets | ★ Gefühl |
| Moonbead Eye | 6 | +25 % Mondperlen von Starken Gegnern | 3 | 1,6K → 4,1K | – | Lucky Button | Zahl |
| Fluff Storm | 7 | Alle 40 Besiegten regnet es 3 s lang Beute | 3 | 5,3K → 15K | – | Moonbead Eye | ★ Gefühl |
| Fluffier Frets II | 9 | +15 % Beute pro Gegner | 5 | 14K → 71K | – | Fluffier Frets | Zahl |
| Fluffier Frets ∞ | 9 | +10 % Beute, ohne Obergrenze | ∞ | 14K … ×2 | – | Fluffier Frets II | Zahl |
| Keen Nose | 11 | Wähle ein Material: Es fällt 25 % öfter | 3 | 120K → 360K | – | Fluffier Frets II | ★ Gefühl |
| Snowball | 18 | Beute rollt als Ball hinter Nod her, wächst und überrollt Gegner | 1 | 56M | 3 | Fluff Storm | ★ Gefühl |
| Fluffier Frets III | 20 | +15 % Beute pro Gegner | 5 | 150M → 760M | – | Fluffier Frets II | Zahl |
| Lucky Button II | 22 | Knöpfe fallen 25 % öfter | 4 | 510M → 2,1B | – | Lucky Button | Zahl |
| Bead String | 25 | Drei Starke in einer Nacht: eine Perle ist sicher | 3 | 5,1B → 15B | – | Moonbead Eye | ★ Gefühl |
| Golden Lint | 31 | 1 von 200 Gegnern ist golden, flieht und platzt in viel Beute | 3 | 820B → 2,4T | – | Bead String | ★ Gefühl |
| Lost & Found | 32 | Schaltet Keepsakes frei: sehr seltene Fundstücke mit eigener Wirkung | 1 | 1,9T | 6 | Bead String | ★ Gefühl |
| Fluffier Frets IV | 32 | +15 % Beute pro Gegner | 5 | 1,2T → 6T | – | Fluffier Frets III | Zahl |
| Moon Thread | 33 | Reine Perlen-Senke: +5 % Fundchance für Keepsakes je Level. Kostet 10 Perlen, danach je Level ×1,25 | ∞ | – | 10 … ×1,25 | Lost & Found | Komfort |
| Avalanche | 42 | Der Beuteball teilt sich und rollt eigene Bahnen | 3 | 1,1Qa → 3,1Qa | 3 | Snowball | ★ Gefühl |
| Fluffier Frets V | 44 | +15 % Beute pro Gegner | 5 | 2Qa → 10Qa | – | Fluffier Frets IV | Zahl |
| Finder's Itch | 50 | +15 % Fundchance für Keepsakes | 5 | 84Qa → 550Qa | – | Lost & Found | Zahl |
| Fluffier Frets VI | 57 | +15 % Beute pro Gegner | 5 | 7,5Qi → 38Qi | – | Fluffier Frets V | Zahl |
| Fluffier Frets VII | 70 | +15 % Beute pro Gegner | 5 | 17Sx → 88Sx | – | Fluffier Frets VI | Zahl |
| Fluffier Frets VIII | 83 | +15 % Beute pro Gegner | 5 | 30Sp → 150Sp | – | Fluffier Frets VII | Zahl |
| Keepsake Shelf | 88 | +1 Platz für Fundstücke | 3 | 1,7Oc → 5Oc | – | Lost & Found | ★ Gefühl |
| Fluffier Frets IX | 96 | +15 % Beute pro Gegner | 5 | 580Oc → 2,9No | – | Fluffier Frets VIII | Zahl |
| Fluffier Frets X | 110 | +15 % Beute pro Gegner | 5 | 11Dc → 55Dc | – | Fluffier Frets IX | Zahl |

### Stitchery (Werkstatt)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Neat Stitches | Start | +15 % Verkaufspreis | 5 | 15 → 76 | – | Firmer Stuffing | Zahl |
| Faster Needle | 3 | Kissen stopfen 20 % schneller | 4 | 160 → 660 | – | Neat Stitches | Zahl |
| Perfect Knot | 5 | Ein Prachtkissen pro Nacht: im richtigen Moment klicken für doppelten Preis. Freiwillig | 3 | 1,2K → 3,6K | – | Faster Needle | ★ Gefühl |
| Second Pocket | 6 | Das getragene Kissen wirkt mit zwei Materialien zugleich | 1 | 2,6K | – | Perfect Knot | ★ Gefühl |
| Neat Stitches II | 8 | +15 % Verkaufspreis | 5 | 6,8K → 35K | – | Neat Stitches | Zahl |
| Regulars | 9 | Stammkunden mit Wünschen; erfüllte Wünsche zahlen 2× | 4 | 23K → 110K | – | Neat Stitches II | ★ Gefühl |
| Neat Stitches ∞ | 9 | +10 % Verkaufspreis, ohne Obergrenze | ∞ | 14K … ×2 | – | Neat Stitches II | Zahl |
| Rag Mill | 15 | Macht überschüssiges Material von selbst 3:1 zu fehlendem. Nichts wird wertlos | 1 | 3,9M | – | Regulars | Komfort |
| Helping Paws | 16 | Ein Traumhelfer stopft allein; Level 2 verkauft auch | 2 | 8,1M → 14M | 1 | Rag Mill | Komfort |
| Third Pocket | 17 | Das getragene Kissen wirkt mit drei Materialien zugleich | 1 | 27M | 3 | Second Pocket | ★ Gefühl |
| Neat Stitches III | 19 | +15 % Verkaufspreis | 5 | 72M → 370M | – | Neat Stitches II | Zahl |
| Display Window | 20 | Ein Kissen ausstellen: Diese Sorte zahlt mehr, solange du wechselst | 4 | 240M → 1,2B | – | Neat Stitches III | ★ Gefühl |
| Bulk Order | 23 | Großauftrag über mehrere Nächte, der auch alte Materialien braucht | 3 | 1,5B → 4,4B | – | Regulars | ★ Gefühl |
| Neat Stitches IV | 31 | +15 % Verkaufspreis | 5 | 510B → 2,6T | – | Neat Stitches III | Zahl |
| Second Machine | 34 | Stopfen läuft während der nächsten Nacht weiter | 1 | 6,4T | 6 | Helping Paws | Komfort |
| Neat Stitches V | 43 | +15 % Verkaufspreis | 5 | 1,1Qa → 5,8Qa | – | Neat Stitches IV | Zahl |
| Masterpiece | 44 | Sehr selten gelingt ein Meisterstück: verkaufen oder als dauerhaft als Waffe behalten | 3 | 3,2Qa → 9,1Qa | 4 | Neat Stitches V | ★ Gefühl |
| Neat Stitches VI | 56 | +15 % Verkaufspreis | 5 | 4Qi → 20Qi | – | Neat Stitches V | Zahl |
| Showpiece Rack | 58 | Zwei Prachtkissen pro Nacht, eines darf ein Geschenk sein: Stammkunden zahlen es später dreifach zurück | 1 | 23Qi | 12 | Perfect Knot | ★ Gefühl |
| Neat Stitches VII | 69 | +15 % Verkaufspreis | 5 | 10Sx → 51Sx | – | Neat Stitches VI | Zahl |
| Favourite Patch | 76 | Ein Flicken pro Level darf sein Maximum überschreiten | 3 | 730Sx → 2,1Sp | – | Neat Stitches VII | ★ Gefühl |
| Row Bonus | 82 | Volle Flicken-Reihen geben doppelten Reihen-Bonus | 3 | 27Sp → 77Sp | – | Favourite Patch | ★ Gefühl |
| Neat Stitches VIII | 82 | +15 % Verkaufspreis | 5 | 17Sp → 84Sp | – | Neat Stitches VII | Zahl |
| Reversible Quilt | 91 | Die Decke umdrehen: zweites Muster mit eigenen Reihen-Boni | 1 | 19Oc | 15 | Neat Stitches VIII | ★ Gefühl |
| Neat Stitches IX | 95 | +15 % Verkaufspreis | 5 | 280Oc → 1,4No | – | Neat Stitches VIII | Zahl |
| Neat Stitches X | 109 | +15 % Verkaufspreis | 5 | 5,7Dc → 29Dc | – | Neat Stitches IX | Zahl |

### Frets (Gegner)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Restless Night | 3 | +12 % Gegner | 4 | 160 → 660 | – | Firmer Stuffing | Zahl |
| Big Frets | 5 | Starke Gegner erscheinen öfter; sie tragen Mondperlen | 3 | 1,2K → 3,6K | – | Restless Night | ★ Gefühl |
| Bunched Up | 8 | Gegner kommen in Knäueln, ideal für breite Schläge | 3 | 11K → 32K | – | Big Frets | ★ Gefühl |
| Thin Seams | 9 | Gegner haben 9 % weniger Leben | 4 | 14K → 58K | – | Bunched Up | Zahl |
| Fret Parade | 15 | Einmal pro Nacht zieht eine Parade durchs Bild: dicht, bunt, lohnend | 1 | 6,2M | 2 | Thin Seams | ★ Gefühl |
| Restless Night II | 17 | +12 % Gegner | 4 | 17M → 69M | – | Restless Night | Zahl |
| Loose Threads | 18 | Ein markierter Gegner reißt beim Platzen seine Nachbarn mit auf | 1 | 56M | 3 | Restless Night II | ★ Gefühl |
| Royal Chests | 25 | Truhen stehen jede Nacht wieder da: härter, reicher, und Frets eilen zur Verteidigung | 3 | 5,1B → 15B | 3 | Big Frets | ★ Gefühl |
| Tangle | 29 | Gegner verknoten sich: Schaden springt über den Faden | 3 | 150B → 440B | – | Loose Threads | ★ Gefühl |
| Restless Night III | 40 | +12 % Gegner | 4 | 230T → 930T | – | Restless Night II | Zahl |
| Rare Breeds | 46 | Seltene Varianten mit eigenem Verhalten und eigener Beute | 3 | 10Qa → 30Qa | 4 | Big Frets | ★ Gefühl |
| Overcrowded | 64 | Kein Nachschub-Limit mehr: Wer schnell genug ist, bekommt immer mehr | 1 | 1Sx | 10 | Restless Night II | ★ Gefühl |
| Restless Night IV | 66 | +12 % Gegner | 4 | 2Sx → 8,4Sx | – | Restless Night III | Zahl |
| Night Terror Pact | 94 | Freiwillige Erschwernisse wählen, jede erhöht die Beute | 5 | 200Oc → 1,7No | 8 | Restless Night IV | ★ Gefühl |
| Restless Night V | 98 | +12 % Gegner | 4 | 2,5No → 10No | – | Restless Night IV | Zahl |
| Unravel | 104 | Alle 100 Besiegten reißt ein Faden durchs Bild: alle Gegner hängen daran | 3 | 310No → 890No | 10 | Night Terror Pact | ★ Gefühl |

### Snooze (Risiko)

| Flicken | Ab | Wirkung | Level | Winks (erstes → letztes Level) | Perlen je Level | Braucht | Art |
|---|---|---|---|---|---|---|---|
| Snooze Button | 2 | Klingelt der Wecker: noch 5 s dranhängen? Beute ×1,5. Ein Treffer weckt dich: Snooze-Beute weg und 25 % der Nacht dazu | 1 | 120 | – | Firmer Stuffing | ★ Gefühl |
| Five More Minutes | 11 | Bis zu 2/3/4-mal hintereinander snoozen, Beute ×2, ×2,5, ×3 | 3 | 120K → 360K | – | Snooze Button | ★ Gefühl |
| Warm Side | 14 | Ein Snooze dauert +1 s | 3 | 1,5M → 3,7M | – | Five More Minutes | Zahl |
| Alarm Punch | 20 | Wer den Wecker selbst trifft, löst einen Klingel-Stoß aus | 1 | 240M | 3 | Five More Minutes | ★ Gefühl |
| Cold Side | 21 | Kissen umdrehen: Jeder Snooze lädt das nächste WHUMP sicher auf | 3 | 440M → 1,3B | – | Five More Minutes | ★ Gefühl |
| Overslept | 36 | Ab dem 3. Snooze können Starke doppelt tragen | 3 | 41T → 120T | – | Five More Minutes | ★ Gefühl |
| Sweet Spot | 38 | Genau beim letzten Klingeln aufwachen: ganze Nacht +15/20/25 % | 3 | 120T → 350T | – | Five More Minutes | ★ Gefühl |
| Deep Snooze | 62 | Der 4. Snooze öffnet das Mauseloch statt aufzuwecken | 1 | 290Qi | 10 | Overslept | ★ Gefühl |
| Snore Choir | 70 | Traumhelfer schnarchen im Takt; Schläge im Takt sind WHUMPs | 1 | 28Sx | 14 | Helping Paws | ★ Gefühl |
| False Morning | 120 | Selten ist der Wecker selbst nur geträumt: Die Nacht beginnt neu, Beute bleibt | 1 | 5,4e+3Dc | 25 | Snore Choir | ★ Gefühl |
<!-- /QUILT -->

## 6. Keepsakes: extrem seltene Fundstücke
Starke Frets können ein Fundstück tragen. Weicher Pechschutz ab dem Erwartungswert, nach dem 2,5-fachen ist der Fund sicher. Doppelte Funde sticken einen Goldrand (+10 % Wirkung, höchstens fünfmal), danach werden sie zu Mondperlen. Zwei Plätze zum Tragen, später mehr.

<!-- KEEP -->
| Fundstück | Seltenheit | Chance je Starkem | sicher nach | Wirkung |
|---|---|---|---|---|
| Lost Left Sock | Odd | 1 : 60 | 150 | Socklings lassen doppelt Beute fallen |
| Bent Safety Pin | Odd | 1 : 60 | 150 | Der erste Schlag jeder Nacht ist ein WHUMP |
| Night-Light Stub | Odd | 1 : 60 | 150 | Starke Gegner sind durch Wände und Nebel sichtbar, +10 % Mondperlen |
| Chewed Pencil | Odd | 1 : 60 | 150 | Kundenwünsche zeigen ihren besten Preis vorab |
| Warm Pebble | Odd | 1 : 60 | 150 | +3 s Schlaf in der ersten Ebene |
| Squeaky Duck | Odd | 1 : 60 | 150 | Treffer, die dich erwischen, schubsen alle Gegner weg |
| Marble of Marbles | Rare | 1 : 400 | 1.000 | Knöpfe rollen und schlagen Gegner um |
| Borrowed Umbrella | Rare | 1 : 400 | 1.000 | Beute-Regen dauert doppelt so lang |
| Half a Whistle | Rare | 1 : 400 | 1.000 | Das Schaf kommt immer zu zweit |
| Unposted Letter | Rare | 1 : 400 | 1.000 | Jeder zehnte Kunde zahlt das Zehnfache |
| Tin Moon | Rare | 1 : 400 | 1.000 | Rundumschläge ziehen Beute aus dem ganzen Bild an |
| Tangled Kite | Rare | 1 : 400 | 1.000 | Der Rutscher hinterlässt eine Schnur, an der Gegner hängen bleiben |
<!-- /KEEP -->

## 7. Die ersten 30 Minuten
Aus dem Modelllauf „normal“. Der erste echte Test entscheidet.

<!-- START -->
| Minute | Ebene geschafft | Neue Rezepte | Neue Mechaniken |
|---|---|---|---|
| 0-2 | 2 | Tiny Pillow, Puffy Pillow | – |
| 2-5 | 3 | – | Corner Hit, First Filling |
| 5-10 | 7 | Sock Pillow, Striped Bolster | Snooze Button |
| 10-15 | 9 | – | Lucky Button, Big Windup, Perfect Knot, Big Frets, Second Pocket |
| 15-20 | 9 | – | Blanket Dash, Fluff Storm |
| 20-25 | 12 | Knitted Pillow, Cable-Knit Cushion | Bunched Up, Regulars |
| 25-30 | 13 | – | Double Tap, Keen Nose |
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
| Käufe in 30 min | 77 | 111 | 131 |
| Ebene 2 geschafft | 5,4 min | 0,5 min | 0,5 min |
| Ebene 6 geschafft | 18,1 min | 9,5 min | 8,2 min |
| Ebene 11 geschafft | 38,1 min | 21,7 min | 14,4 min |
| Ebene 16 geschafft | 57,7 min | 36,9 min | 31,6 min |
| Ebene 21 geschafft | 84,5 min | 60,4 min | 50,4 min |
| Welt 1 geschafft (Ebene 25) | 1,9 h | 81,3 min | 69,6 min |
| Welt 2 geschafft (Ebene 50) | 9,0 h | 7,1 h | 6,1 h |
| Welt 3 geschafft (Ebene 75) | 17,3 h | 13,4 h | 11,3 h |
| Welt 4 geschafft (Ebene 100) | 27,1 h | 20,9 h | 17,7 h |
| Welt 5 geschafft (Ebene 125) | 38,7 h | 30,0 h | 25,2 h |
| längste Kaufpause bis 30 min | 1,0 min | 1,3 min | 1,2 min |
| längste Kaufpause bis Ebene 125 | 24,1 min | 18,4 min | 15,1 min |
| längste Zeit auf einer Ebene | 52,4 min | 43,4 min | 36,9 min |
| längste Zeit ohne neue Mechanik | 3,3 h | 2,1 h | 1,9 h |
| letzte neue Mechanik | 36,4 h | 28,1 h | 23,7 h |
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
