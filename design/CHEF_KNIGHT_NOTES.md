# Chef Knight: Auswertung des offiziellen Videomaterials

## Nachtrag 28.12.: echter Durchlauf (Video des Besitzers), gilt vor den älteren Angaben
Quelle: Bildschirmaufnahme des YouTube-Videos „Chef Knight any% Full Game Speedrun in 1:34:20“, 262,7 s, ab etwa 14,5 s doppelt so schnell und mit Sprüngen. Vier Agenten, jede Videosekunde mit vier Bildern, Schlüsselstellen Bild für Bild. Zeiten in echten Sekunden. Der Spieler ist sehr geübt. (S) = Schätzung.

**Kegel (von zwei Agenten gemessen und nachgeprüft):** Dauernd sichtbar. Ein blasser Bogen zeigt die Reichweite, ein dunkler Fächer wächst von der Figur dorthin, dann heller Blitz von 0,2 s = Schlag. Er lädt sofort neu und schlägt auch ins Leere. Takt am Anfang 1,33 s, später 0,8 bis 0,9 s. 55 bis 60 Grad, 2,1 Figurbreiten ab Mitte, nach dem ersten Kauf ein Drittel weiter. Ältere Angabe „nur kurz sichtbar“ ist falsch. Laufen mit Tasten oder linkem Stick, **zielen mit Maus oder rechtem Stick**; zwei Zusatzmodi (nur Maus; Zielen in Laufrichtung).

**Anfang:** 25 s Zeit, 6 Pilze ohne Nachschub, je 3 Schläge. In den ersten drei Läufen wird keine Ebene geschafft (14 Besiegte reichten nicht, 15 bis 16 (S)). Im allerersten Lauf beginnt die Uhr erst nach dem ersten Besiegten. Ebene 2 braucht 35 bis 45 (S).
**Erste Käufe (Gold):** Schaden 1→2 (5), Reichweite +33,5 % (5), Schaden 2→3 (15), Gegner kommen nach (10), Zeit 25→30 s (20), mehr Gegner +16,5 % (10), Lauftempo (15), Schlagtempo (20), Verkaufswert (5 und 1 roter Stein), Schaden 3→5 (50). Je Besuch zwei bis drei Käufe, jeder sofort spürbar.
**Gegnerzahl:** 6 → 11 bis 16 → um 30 → im zweiten Gebiet 17 bis 40, tief über 100 (dort unlesbar). Sie stehen locker verteilt und laufen niemandem nach.
**Gefahr:** Im ersten Gebiet keine Angriffe, Berühren schadet nie. Später wenige große Angreifer: Schild mit „!“ 0,6 s über dem Kopf, dann Ausfall in die vorher festgelegte Richtung, danach etwa 1 s offen. Oder roter wachsender Kreis am Boden, 0,7 bis 2 s Vorlauf. Ein Treffer kostet eine Mütze (Leben).
**Küche:** Zutaten strömen bei gehaltener Taste in 1 bis 2 s in den Kessel. **Danach läuft alles allein:** ein Gericht je 2 s, am Stand kauft je 1 bis 2 s ein Kunde. Währenddessen steht man schon im Skilltree und das Geld zählt hoch. Von Hand bleiben: einwerfen, Turm holen, hintragen. Erste Runde 25 s, später 13 s. Jede Station zeigt ihren Vorrat als Blase.
**Skillkarte:** Name, ein klarer Satz, „alt → neu“, Stufe x/y, Preis (rot = zu teuer). Sichtbar sind nur gekaufte und unmittelbar offene Knoten.
**Neues Rezept:** Schriftrolle fällt groß ins Bild, Lichtstrahlen hinter dem Gericht, „Unlocked!“, schrumpft dann in die Station.
**Nach dem Lauf:** Karte „Ingredients Collected“ mit Stückzahlen und Auftragsbalken, ein Knopf. Nächster Lauf immer durchs Tor, wieder ab Ebene 1.
**Aufträge („TASKS“, aus demselben Video):** Ein Zettel oben rechts in der Küche, immer nur einer. Gesehen: Gegner besiegen (14/20), Edelsteine sammeln (0/5, später 7,8K/15K und 478K/500K), 40 Gerichte kochen (13/40), 30 Gegner im Gebiet, 30 Stück eines bestimmten Gerichts (13/30). Lohn: roter Stein, der besondere Knoten im Skilltree bezahlt. Unser Gegenstück: `game/home/quests.js`, Lohn Mondperlen.
**Nicht erkennbar:** offene Luke und Abstieg, genaue Zahl je Ebene, Reaktion auf einen Treffer, spätes Ende.


Zweck: Prinzipien, Maße und Zeiten für unser eigenes Spiel (eigene Figuren, kein Kochspiel). Keine Bilder übernehmen.

## Quellen und Vorbehalte
- **T** = `tr/launch.mp4` (Launch-Trailer 45 s), Zeit in Sekunden. Geschnitten, oft gezoomt, teils beschleunigt.
- **C1/C2/C3** = Steam-Clips `142b…` (Skilltree), `e062…` (Kampf), `e805…` (Küche). Wirken wie ungeschnittenes Spiel, ohne Ton.
- **B1–B6** = Steam-Bilder 1920×1080. Echter Bildschirm ohne Zoom, daher **Hauptquelle für Maße**.
- „Schätzung“ = abgeschätzt oder gedeutet. Ton wurde nicht ausgewertet. Ein kompletter Lauf ist im Material **nicht** enthalten: nur kurze Ausschnitte.
- **B** (Breite) und **H** (Höhe) = Spielfigur mit Kochmütze. Dungeon (B5): B ≈ 68 px, H ≈ 93 px. Küche (B2): B ≈ 100 px, H ≈ 125 px.

## 1. Protokoll je Trailersekunde
| s | Bild | Spieler | Bewegung / Schnitt |
|---|---|---|---|
|0|Küche, nah: Wagen, Gerümpel unter Plane, Bank|läuft nach rechts|Kamera geht mit, Rauch, Staubwölkchen an den Füßen. Zoom ca. 2×|
|1|Kessel mit Rezeptblase „Pilz 0/1“, Buchtisch|läuft vorbei|Feuer glimmt, Figur wird am Feuer warm beleuchtet|
|2|Regal, Kartentafel (Skilltree), Fackel|läuft|Parallaxe nicht erkennbar|
|3|Tafel, Bogen zum Dungeon|geht zum Bogen|Abblende ins Schwarze (3,3)|
|4|Dungeon: ca. 75 Pilze, Truhe, Luke zu|kämpft|Kegel-Blitz 3,7 und 4,67; Gegner trippeln|
|5|wie 4, Schadenszahl „4“|läuft, schlägt|Beile fliegen; Kegel 5,63|
|6|Tomaten kommen dazu, Flächenschlag, Zahlen „644“|Sonderangriff (Ringwelle um 6,2)|Luke offen (Treppe sichtbar)|
|7|Zahlen „804“, Zutaten fliegen|sammelt, schlägt|Zeitbalken leert sich sehr schnell (beschleunigt: Schätzung)|
|8|Truhe, gefleckte Eier, „+40“ Buff, „2K“|schlägt|Loot mit weißem Schweif zur Figur|
|9|weiße Wolke|-|Übergang (Schnitt)|
|10|Kessel, Taste E gehalten|kocht|Pilze regnen in den Kessel, Schalen fliegen im Bogen auf die Bank|
|11|Zoom auf den Schalenstapel, Speed-Linien|trägt/stapelt|Trailer-Effekt|
|12|Küche: Turm aus Schalen über dem Kopf|läuft nach links|Turm biegt sich wie ein Seil|
|13|Kobolde kommen von links|läuft zum Wagen|Turm pendelt nach|
|14|Figur **hinter** dem Tresen, nur Mütze sichtbar, „E“|verkauft|Schalen hüpfen einzeln auf den Tresen|
|15|Schlange aus ca. 5 Kobolden; einer geht unten ab|hält E|Kobolde rücken nach|
|16|Geldtafel fährt ein, „+100“|verkauft|Zähler 530→806→1145→1546 in ca. 0,3 s, Funken|
|17|„6,424“, Münzen regnen|-|Münz-Übergang (17,9)|
|18|Skilltree, wenige Knoten|kauft|Knoten poppen auf (beschleunigt)|
|19|Kamera schwenkt nach links, größerer Ast|kauft|weiße Spritzer je Kauf|
|20|Baum herausgezoomt|-|Papier-Riss-Übergang (20,8)|
|21|Grünes Gebiet: Fische, Gemüsewesen, Truhe, lila Beutel|kämpft|viele weiße Umrisse|
|22|Nudelholz-Walze, „22K“ überall|Fähigkeit|Bild voller Effekte|
|23|grüne Kleckse|-|Übergang|
|24|Nah: Kobold-Helfer mit Kochmütze hinter der Bank|-|Zoom (Trailer)|
|25–27|Küche später: Mühle, Helfer, Kessel mit 3 Zutaten|hält E|Zutatenstrahl in den Kessel, Münz-Gerichte fliegen auf den Stapel; Speed-Linien (Trailer)|
|28|2 Helfer, „+9,000,000“ am Wagen|läuft, E|Wolken-Übergang (28,9)|
|29|Dschungel: Fangpflanze mit „!“-Blase|Wirbel-Angriff|weiße Wirbel|
|30–32|„2M“-Zahlen, grüne Edelsteine, „+240“-Buff, Ringschlag (31)|Wirbel, Schläge|Loot mit Schweif|
|33–34|Süßigkeiten-Gebiet, Blitze, über 100 Gegner|alles zugleich|kaum lesbar|
|35–36|erstes Gebiet spät: Kegel, Walzen, goldene Truhe|schlägt|Beute-Schwärme|
|37–38|Fische mit Blitzen; Dschungel mit Wirbel|schlägt||
|39|blaue Pilze + Tomaten: sauberer Kegel (39,4), Zahl „45“|schlägt|ruhigste, lesbarste Kampfszene|
|40|wie 39, Loot auf dem Kopf; ab 40,7 Kanalisation|schlägt, sammelt||
|41|Kanalisation mit Blitzkette|schlägt||
|42–44|weiß, dann Logo und „Wishlist“|-|Ende|

## 2. Der begehbare Ort (Küche)
**Reihenfolge von links nach rechts** (T 0–3, T 12–17, B2, B6):
Kiste mit Laterne → **Verkaufswagen** (Kunden davor) → **zweite Maschine** (am Anfang Gerümpel unter Plane, später Mühle) → **Ablagebank** → **Kessel** → Buchtisch → **Kartentafel** (Skilltree; Deutung nach dem Bild auf der Tafel) → Fackel → **Bogen zum Dungeon** → Fackel, Waffenständer, Kisten.

**Maße** (B2, Vielfache von B bzw. H):
| Ding | Größe |
|---|---|
|Verkaufswagen|ca. 5,8 B breit, 4 H hoch: das größte Objekt|
|Kessel|2,5 B × 2 H|
|Bank / Buchtisch|1,6 B breit|
|Kartentafel / Bogen (T 2,7)|je ca. 3 B breit; Bogen 2,7 H hoch|
|Abstände Mitte–Mitte|Wagen→Gerümpel 5,4 B; →Bank 3,9 B; →Kessel 2,4 B; →Buch 2,2 B; Buch→Tafel ca. 4,8 B; Tafel→Bogen ca. 4,6 B (letzte zwei aus gezoomtem T: Schätzung)|
|Gesamtweg Wagen→Bogen|ca. 23 B (Schätzung)|

- **Kamera:** Seitenansicht mit etwas Bodentiefe, folgt seitlich. Ein Bildschirm zeigt ca. 19 B (B2). Figur = ca. 11–12 % der Bildhöhe, im Dungeon ca. 9 %. **Küche ist also rund 1,35× näher als der Dungeon.**
- **Lauftempo:** ca. 5 B pro Sekunde (Schätzung aus T 1,0–2,7). Wagen→Bogen in ca. 4–5 s.
- **Ebene:** unteres Drittel ist Gehweg, oben dunkle Ziegelwand. Kaum Platz nach oben/unten: man läuft fast nur links/rechts.

**Was man an den Stationen tut**
- Hingehen → kleine Taste „E“ erscheint **unter** der Figur. Man **hält** sie (T 10, 25–27; C3). Farbe beige = bereit, gold = läuft, rot = nichts mehr möglich (Deutung).
- **Kessel:** Sprechblase zeigt das Rezept als Zutatenbilder mit Zahl (rot „0/1“ = fehlt, grün = Vorrat). Unten geht ein **Beutel** auf mit den Zutaten samt Anzahl (C3 0–2 s). Zutaten fliegen als dicht gedrängter Strahl in den Topf, Wasser spritzt, fertige Gerichte fliegen im Bogen auf die Bank (T 10,0–10,6: ca. 12 Schalen in 0,5 s; im Trailer evtl. beschleunigt).
- **Tragen:** Gerichte springen von der Bank auf den Kopf. Turm ohne sichtbare Grenze, höher als der Bildschirm, biegt sich beim Laufen und schwingt nach (T 11,9–12,5; B2). Stapel auf Bank und Maschine sehen gleich aus: flache Teile, je Teil gut zählbar.
- **Verkaufen:** hinter den Tresen stellen, E halten. Teile hüpfen einzeln vom Kopf auf den Tresen (T 14,2–14,8: ein Teil braucht ca. 0,5 s, neue folgen alle 0,1 s; in C3 2,8–3,5 noch dichter).
- **Kunden:** Kobolde, ca. 1,3 B breit, bilden unten links eine Schlange (3–5 sichtbar), nehmen ein Gericht, Sternchen-Funkeln, gehen nach **unten** aus dem Bild; die Schlange rückt nach (T 14–17; C3 6,5–7,5).
- **Geld:** „+100“ / „+800,000 (800K)“ in Gold steigt über dem Wagen auf. Große Geldtafel fährt oben rechts ein und zählt hoch, orange Funkenstrahlen (T 16–17). Dauerhaft oben links: Gold, grüne, rote Steine (C3, B2). Oben rechts Auftragszettel „TASKS“ mit Fortschritt und Belohnung.
- **Helfer:** Kobolde mit Kochmütze sitzen an Bank bzw. Mühle und stapeln mit (T 24–28). Erst später vorhanden. Mühle arbeitet allein, Kurbel dreht (C3).
- **Belohnungsmoment:** neues Gericht = Bild dunkel, großes Gericht mit Lichtstrahlen, grün „… Unlocked!“ (B6).
- **Am Anfang verdeckt:** Gerümpel/Plane mit Hammer und Nägeln steht, wo später die Mühle ist (T 0 gegen T 14; Deutung). Kessel am Anfang klein auf Ziegelofen (B6). „!“-Blase am Buch = Neuigkeit.

## 3. Dungeon
**Maße** (B5, 1920×1080):
| Ding | px | relativ |
|---|---|---|
|Raum mit Rahmen|1570×800|82 % × 74 % des Bildes|
|begehbarer Boden|ca. 1520×670|ca. 22 B × 7 H|
|Figur|68×93|3,5 % Breite, 8,6 % Höhe des Bildes|
|Pilz / Tomate|ca. 66×75 / 70×65|1 B × 0,8 H: **gleich breit, aber niedriger als der Held**|
|Truhe|120×90|1,8 B × 1 H, mit Lichthof|
|Luke|116×100|1,7 B × 1,1 H|
|Fangpflanze (B3)|ca. 110×130|1,6 B × 1,4 H|

- **Kamera steht fest, der ganze Raum ist immer sichtbar** (B1, B3, B5). Zooms im Trailer sind Schnitt. Quer durch den Raum: ca. 4–5 s (Schätzung aus dem Lauftempo).
- **Anzahl Gegner:** B5 (Ebene 2) ca. 22; B1/B3 ca. 25 (ohne die Beute); T 4,0 **ca. 75**, T 5,0 ca. 72 (Farbflächen gezählt); T 6 nach Flächenschlag ca. 48 Pilze plus neue Tomaten; T 33–34 weit über 100, nicht zählbar. Nachschub kommt sichtbar (Tomaten ab T 5,7).
- **Verteilung:** gleichmäßig locker über den ganzen Boden, meist einzeln oder zu zweit. Man ist **nie weit vom nächsten Gegner**.
- **Bewegung:** Gegner trippeln langsam in zufällige Richtungen (T 4,0→4,6: ca. 15 px bei 1280 Breite, etwa 0,5 B/s). **Kein Verfolgen erkennbar.** Sie haben Beine und Schatten, Tomaten flattern.
- **Angriffe der Gegner:** Im ganzen Material trifft **kein** Gegner sichtbar den Helden. Einziges Warnzeichen: rote „!“-Blase über der Fangpflanze (T 29,4–29,8). Ob Berührung schadet: nicht erkennbar. Leben = 2–4 Kochmützen oben links (B3, B5).
- **Luke:** Raummitte. Zu = Holzdeckel mit zwei Eisenbändern und Schloss (T 4). Offen = dunkles Loch mit Stufen (T 6,3; B5). Öffnet, wenn der **grüne Balken** oben rechts voll ist (B5 voll + offen, B3 teilvoll + zu). Daneben Treppen-Symbol und Ebene („2F“, „4F“ mit Krone).
- **Zeit:** gelber Balken mit Uhr oben links, getrennt vom Fortschritt. Laufdauer in Sekunden: **nicht erkennbar** (T ist beschleunigt oder gezoomt).
- **HUD:** alles **außerhalb** des Raums. Links gesammelte Zutaten mit Zahl und Buff-Symbole mit Restzeit; unten 2 Fähigkeiten (Maustasten, gesperrte mit Schloss) und der Beutel.
- **Truhe:** steht offen im Raum, ist selbst ein Ziel mit Lebenspunkten (T 22,0: goldene Truhe mit Lebensbalken). Dazu Gewürzbeutel mit Lichthof, gefleckte Eier.

## 4. Angriff
- **Fächer:** Kreisausschnitt vor der Figur, Öffnung **ca. 60°** (einmal gemessen: 58°), Reichweite **ca. 3 B** (≈ 2,3 H) bei T 39,4. Spitze in der Figur.
- **Farbe:** flaches Hellgrau, ca. 35 % Deckkraft (gemessen #777774 auf Boden #2c2a2b), ohne Rand. Später auch größere Fächer (T 35).
- **Sichtbarkeit:** **nur kurz je Schlag, 4 Bilder = 0,13 s**, dann weg. Nicht dauerhaft (B1–B5 zeigen keinen Fächer, nur eine dünne Bogenlinie).
- **Takt:** Beginn bei T 3,70 / 4,67 / 5,63 / 6,03 und 39,40 / 40,53: **ca. alle 1 s**; einmal 0,4 s (Grund nicht erkennbar).
- **Automatisch:** Schläge kommen in gleichem Takt, ohne sichtbare Taste, während die Figur läuft. Auf Bildschirm stehen nur Tasten für die zwei Sonderfähigkeiten. Also sehr wahrscheinlich automatisch (Schätzung).
- **Richtung:** wechselt von Schlag zu Schlag (T 40,5→40,6: unten rechts → rechts). Ob Maus oder Laufrichtung: nicht erkennbar.
- **Markierung:** Gegner in Reichweite bekommen einen **weißen Umriss** (ca. 2–3 px bei 1280), auch zwischen den Schlägen (T 4,2–4,8). In der Szene T 39,4 fehlt er; warum, nicht erkennbar.

**Trefferablauf** (T 39,40 ff., 30 B/s)
| t ab Fächer | was |
|---|---|
|0,00–0,10|Fächer sichtbar|
|0,10–0,20|Beile fliegen als Geschosse mit weißem Schweif hinein, dünne Bogenlinie zieht nach|
|0,27|erster Kontakt: weißer **4-Zacken-Stern**, Zahl erscheint über dem Ziel, Ziel blitzt rot/weiß|
|0,3–0,5|weitere Ziele nacheinander, nicht gleichzeitig; kleine weiße Spritzer|
|Zahl|weiß, dick, mit dunklem Rand; bleibt ca. 0,5–1 s, schrumpft weg. Gelb = Sondertreffer (Deutung)|
|Tod|weiße **Wolke** ca. 0,1 s, dann grau-weiße Kringel ca. 0,1 s, weg (T 40,43–40,65)|
|Beute|springt heraus, liegt kurz (1–3 Stück gebündelt), fliegt dann mit weißem Keil-Schweif zur Figur, hüpft kurz auf ihren Kopf, Zähler links steigt|

- Flächenschlag: zwei weiße Ellipsen-Ringe plus dicke Wolke, alle Getroffenen kurz als **rote Silhouette** mit Stern (T 6,1–6,3; T 31).
- Buff: grünes „+240“ mit Beil-Pfeil über der Figur.
- Weiße Zahlen, Gesundheitsbalken unter Gegnern (dunkelrot #a00000, Zahl darin) **erst nach dem ersten Treffer** bzw. in B5 an allen (uneinheitlich).

## 5. Skilltree
- Ganzer Bildschirm als **Pergament** (#d0bb93) mit blassen Skizzen und Ringmuster; Titel, Währungen oben links, Zurück-Pfeil oben rechts, Bedienhinweise unten rechts (Ziehen, Kaufen, Zoomen) (B4).
- Aufbau: Kreuz um die Mitte. Oben Waffe (mit zwei Geweih-Ästen für Nudelholz und Blitz), links Verkauf, rechts Dungeon/Zeit, unten Kochen. In B4 ca. 180 Knoten sichtbar (Schätzung).
- Zustände: **Gold** mit goldener Linie = gekauft; **Grün** mit gestricheltem Stufenring und grüner Linie = offen/teilweise; **Grau mit Schloss** und grauer Linie = gesperrt. Kleiner grüner/roter Stein am Rand = kostet diesen Stein (Deutung). Große Knoten = neuer Ast / neue Fähigkeit.
- Ablauf: Der Baum **beginnt winzig** (T 18,0: ca. 5 Knoten) und wächst. Kauf = weißer Spritzer auf dem Knoten, neue Nachbarn poppen auf, gesperrte zeigen sich schon eine Stufe voraus (T 18–20; C1).
- Knotenbilder sind reine Symbole: Beil, Fächer mit Pfeil (Reichweite/Winkel: Deutung), Sanduhr (Zeit), Hand, Pilz, Kessel, Stand, je mit kleinem Pfeil = „mehr“. Erklärtexte beim Überfahren: in keinem Material sichtbar.

## 6. Handschrift der Grafik
**Gemessene Farben** (häufigste Farbe im Ausschnitt)
| Wo | Farbe |
|---|---|
|Rahmen außerhalb des Raums|#0f0e0c|
|Gebiet 1 Boden / Wand|#3b3738 / #282225|
|Dschungel Boden / Gras / Wand|#39291c / #526025 / #2c2114|
|Kanalisation Boden|#3e594a|
|Küche Wand / Boden|#201a1a / #393131|
|Wagen Dach / Holz|#9a3c38 / #e1a769|
|Kessel / Wasser|#515549, #7a7466 / #7ea7bd|
|Held Mütze / Grün|#e2d5c2 (hellste Fläche) / #64761b|
|Kunde|#859b5b|
|Pilzhut / Tomate|#a95210 / #ca2c21|
|Zeit / Tür / Leben|#ac9201 / #48771f / #a00000|

- **Kontur:** dunkel, aber **farbig** (braun/oliv statt Schwarz), ca. 1,5 px bei Figur 100 px breit (≈ 1,5 % der Breite), an Kulisse gleich fein. Außenkontur etwas kräftiger als Innenlinien.
- **Schattierung:** flach, 2–3 Töne je Fläche, ein heller Fleck oben (Pilzhut-Tupfen), Schattenkante unten. Kaum Verläufe. Weiche ovale Bodenschatten.
- **Proportionen:** Held besteht zu ca. 2/3 aus Mütze und Helm, winzige Füße, keine sichtbaren Beine. Kunden: großer Kopf, riesige Ohren. Alles rund.
- **Werte-Trennung:** Hintergrund sehr dunkel und entsättigt; Figuren, Beute, Stationen satt und hell. Der Held trägt fast Weiß. Deshalb liest man alles auf einen Blick.
- **Licht:** warme Lichthöfe (Fackeln, Laterne, Feuer, Truhe, Beutel), Lichtkegel auf den Küchenboden, Vignette zum Rand, schwebende Staubpunkte.
- **Unregelmäßigkeit:** jeder Ziegel eigene Breite und Ton, Risse, Spinnweben, Ranken, Moos, herumliegender Hammer, Nägel, Sack, Feder im Tintenfass, Bild an der Wagenwand, Glas mit Münzen. Gebiet-Wechsel tauscht Bodenfarbe plus 2–3 Bewuchsarten.
- **Detaildichte:** viel an Stationen und Wand, **fast nichts auf dem Kampfboden**.
- **Bewegung:** Gehen = kleines Wippen und Fußwechsel plus Staubwölkchen (T 2,0–2,4; Stauchen dabei kaum messbar). Turm schwingt nach. Wolken, Spritzer und Schweife sind gezeichnete Formen mit harten Kanten, keine weichen Partikel. Alles fliegt in **Bögen**.
- **Warum handgemacht:** (1) keine zwei Ziegel gleich, (2) jedes Objekt eigens gezeichnet mit kleiner Geschichte, (3) farbige Konturen und gemalte Glanzflecken, (4) gezeichnete Effektformen, (5) echtes Licht aus echten Quellen, (6) Teile sind einzelne Dinge (Schalen, Zutaten), keine Zahlen.

## 7. Die 15 wichtigsten Erkenntnisse für unser Spiel
1. **Eigener seitlicher Ort** zum Ablaufen mit Verkauf, Verarbeitung, Ablage, Skill-Tafel und Tor nach draußen, ca. 25 Figurenbreiten, Kamera folgt, näher als im Dungeon.
2. **Alles ist anfassbar:** verarbeiten, stapeln, tragen, verkaufen. Jeweils hinstellen und eine Taste halten; jedes Teil fliegt einzeln und sichtbar.
3. **Turm auf dem Kopf** ohne enge Grenze, biegt sich und schwingt. Das ist der sichtbare Ertrag des Laufs.
4. **Kunden als Schlange**, nehmen Stück für Stück, gehen ab; Geld steigt auf und Zähler rollt hoch.
5. **Dungeon = ein Raum, komplett im Bild, feste Kamera**, ca. 22 × 7 Figuren. Keine Ecken, die man nicht sieht.
6. **Viele, langsame, locker verteilte Gegner** (Start mind. 20–30, mit Upgrades 70+) mit Nachschub. Immer etwas in Reichweite. Sie jagen (sichtbar) nicht.
7. **Gegner höchstens so groß wie der Held** (eher niedriger), klar lesbar; nur wenige große Sondergegner.
8. **Automatischer Schlag im ca.-1-s-Takt** mit 60°-Fächer, ca. 3 Figurenbreiten. Original blitzt ihn nur 0,13 s; für unseren Wunsch „Timing sehen“: blassen Fächer dauerhaft zeigen und bis zum Schlag füllen (**eigene Ergänzung**, so nicht im Original).
9. **Weißer Umriss** um alles, was der nächste Schlag trifft.
10. **Trefferkette:** Stern → Zahl → Rotblitz → Wolke → Beute springt → fliegt mit Schweif zum Helden. Ziele nacheinander, nicht gleichzeitig.
11. **Jeder Gegnerangriff braucht ein Zeichen** („!“ mit Vorlauf); im Original wird kaum angegriffen. Druck kommt vor allem von der Uhr.
12. **Zwei getrennte Balken** (Zeit links, Ebenen-Fortschritt rechts) und eine **Luke in der Mitte**, die man von überall schnell erreicht.
13. **Skilltree auf Papier**, startet winzig, wächst beim Kaufen, drei klare Zustände (gold/grün/Schloss), Symbole mit Pfeil. Wir ergänzen Klartext je Knoten (Nutzer verstand Skills nicht).
14. **Dunkler ruhiger Hintergrund, helle satte Figuren**, farbige feine Kontur, 2–3 Töne, warme Lichtinseln, Vignette, HUD außerhalb des Spielfelds.
15. **Handgemacht durch Unikate:** unregelmäßige Steine, Krimskrams mit Sinn, Stationen, die von Gerümpel zu Maschine werden, Helfer, die später einziehen.

**Nicht übernehmen:** das späte Effekt-Chaos (T 33–34, 37: Held kaum zu finden).

## Offen / nicht erkennbar
Echte Lauf- und Ebenendauer, Spawn-Regeln, Tür-Anforderung in Stück, ob Gegnerberührung schadet, Steuerung des Fächers, Erklärtexte im Baum, Kosten je Skill, Ton, Tutorial/erster Start, Bildschirm nach Laufende. Dafür bräuchte es ein langes Spielvideo oder die Demo/das Spiel selbst.
Der Ableger „Desktop Adventures“ (`desk.mp4`): schmale Leiste am unteren Bildschirmrand, Kochbuch- und Talentfenster; für uns ohne Belang.
