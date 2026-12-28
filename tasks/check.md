# Prüfbericht „Thump Till Dawn“

Geprüft: Stand `6cea875` (Zweig `claude/inspiring-einstein-0i56pt`), Chromium ohne Grafikchip, 1280×720 und 915×412×2 mit Fingerbedienung. Automatische Tests: 54 von 54 grün. Am Spiel wurde nichts geändert.

**So wurde geprüft:** Weil F1 die Bedienung sperrt, wurden alle Funde ab F2, die Knöpfe oder Finger brauchen, mit einer nur im Testbrowser eingefügten Umgehung geprüft (`#screen{pointer-events:none} #screen>*{pointer-events:auto}`). Nächte 1–10 spielte der Automat (`test/play.js`, Können 0,55, dreifaches Tempo), Flicken wurden über die echten Knöpfe gekauft.

Schwere: **blockiert**, **stört**, **klein**.

## Funde

### F1 – blockiert – core
**Am Handy kann man nicht laufen; Pause, Kampfknöpfe und Weckerknopf reagieren weder auf Finger noch Maus.**
Schritte: neuer Stand → „Losziehen“ → in der Nacht Daumen aufs Bild legen und ziehen, oder Pause oben rechts antippen/anklicken.
Gesehen: kein Daumen-Stick, Pause bleibt aus. Am PC außerdem: Maus halten lädt nicht auf (`charge` bleibt 0), Rechtsklick wird nicht abgefangen, Klick auf „Noch 5 Minuten!“ tut nichts. Die Maussteuerung der Richtung, Tastatur (Esc, Leertaste) gehen.
Ursache (nachgeprüft mit `elementFromPoint`): die leere Ebene `#screen` liegt über `#stage` und `#hud` und fängt alle Zeiger ab (`game/style.css:5`). Seit dem ersten Stand so; Tests mit dem Automaten merken es nicht.

### F2 – stört (Ausnutzung) – fight
**Solange die große Truhe steht, läuft die Uhr nicht: endlose Nacht, endlose Beute.**
Schritte: Ebene 5 zum ersten Mal erreichen, Quote füllen, Truhe nicht anfassen.
Gesehen: Anzeige bleibt stehen („20 s“, Balken „Truhe!“). Im Spielregel-Durchlauf 600 s, 630 Besiegte, 830 Fluff, Nacht läuft weiter. „Pause → Aufwachen“ setzt nur „0 s“, die Nacht endet trotzdem nicht. `fight/night.js:95`.
Vermutung: Treffer in dieser Zeit können die Anzeige ins Minus bringen (mit erzwungenem Wert „-4 s“ gesehen, von selbst nicht erreicht).

### F3 – stört – home
**Nach Ebene 5 beginnt jede Nacht weiter bei Ebene 1.**
Schritte: Ebene 5 oder höher schaffen → Decke ansehen.
Gesehen: unten „ab Ebene 1“, obwohl „ab Ebene 6“ möglich ist. Wer den kleinen Pfeil nicht bemerkt, spielt immer wieder die ersten Ebenen. `home/quilt-ui.js:39` (Wert 1 ist immer „gültig“, wird nie angehoben).

### F4 – stört – home
**First Filling gekauft, aber die nächste Nacht ändert sich nichts.**
Schritte: First Filling auf der Decke kaufen → „Nächste Nacht“.
Gesehen: getragen wird weiter das alte Kissen. Die Auswahl „Heute Nacht trägst du“ gibt es nur in der Werkstatt, also erst **nach** der nächsten Nacht, ohne Hinweis beim Kauf. Außerdem erklärt das Spiel nur die Wirkung von Fluff; bei Sock, Wool, Feather, Button stehen nur Name und Preis. Stufe 2 und 3 zeigen keine Zeile, was sich verbessert.

### F5 – stört – home
**Schnelles Doppeltippen überspringt ganze Bildschirme.**
a) „Zur Decke“ doppelt tippen/klicken: „Nächste Nacht“ liegt an derselben Stelle, die Nacht startet sofort, die Decke sieht man nie.
b) Werkstatt mit Perfect Knot: einmal tippen zum Überspringen, 0,12 s später noch einmal → Knoten ist sofort verspielt („Der Knoten hält. Verkauft zum normalen Preis.“).

### F6 – stört – core
**Hochformat hält die Nacht nicht an.**
Schritte: in der Nacht Gerät hochkant drehen (Fenster 412×915).
Gesehen: „Bitte quer halten“ verdeckt alles, die Nacht läuft darunter weiter (nach 3 s: Spielzeit +3 s, nicht pausiert).

### F7 – stört – home
**Am Handy verdeckt die Kissenauswahl das Prachtkissen.**
Schritte: 915×412, First Filling und Perfect Knot gekauft, Werkstatt abwarten.
Gesehen: „Heute Nacht trägst du“ und die Knöpfe liegen quer über dem Fadenring, dessen untere Hälfte fehlt. Gleichzeitig ist in der Rechnung der zweite Kundenwunsch abgeschnitten.

### F8 – stört – home (Text in core)
**Flickentexte passen nicht zum Spiel.**
- Perfect Knot: „für doppelten Preis“. Gesehen: +19 bei 237 Winks Einnahmen, also 8 % je Stufe der ganzen Nacht (oder ein Kissenpreis, je nachdem was mehr ist), so auch die Karte „+8 %“.
- Faster Needle: „Kissen stopfen 20 % schneller“ (aus dem Code gelesen): beschleunigt nur die höchstens 6 s lange Werkstatt-Szene, die man wegtippen kann. Man bezahlt für nichts Spürbares.
- Big Windup: „Maus halten“, Blanket Dash: „Leertaste“. Am Handy sind es Knöpfe.

### F9 – stört (zäh) – core
**Nacht 2 bis 10 bieten wenig Neues.**
Gesehen: erreichte Ebene nach Nacht 1–10: 1, 2, 2, 3, 3, 3, 4, 4, 4, 5. In den Nächten 1–9 nur Dust Bunnies, ab Ebene 3 fast nur Puffy Pillow, fünfmal „Guten Morgen“ ohne Fortschritt. Neue Gegner und Rezept erst in Nacht 10. Reine Nachtzeit bis dahin rund 6 Minuten. Der Automat ist kein Mensch, die Werte sind ein Anhaltspunkt.

### F10 – klein – core
**Meldungen liegen mitten im Spielfeld und über anderen Bildschirmen.**
Gesehen: „Neuer Fret“ und „Nod folgt deiner Maus“ gestapelt über Mauseloch und Gegnern, ein Warnzeichen lugte dahinter hervor; „Hochgeschreckt!“ über den Flicken der Decke, „Ausgeschlafen!“ über der Werkstatt.

### F11 – klein – art
**Warnzeichen der Gegner ist sehr klein.** Am Handy (Ebene 21) ein schmales gelbes „!“ von etwa 15 Bildpunkten Höhe; zwischen Zahlen, Lebensbalken und warmem Licht leicht zu übersehen. Eine Angriffsrichtung zeigt nichts.

### F12 – klein – core
**Neu laden mitten in der Nacht kostet das Kissen.**
Schritte: Kissen wählen, 100 Winks, Nacht starten (99), Seite neu laden.
Gesehen: 99 Winks, keine Nacht gezählt, Beute weg.

### F13 – klein – core
**Fensterwechsel ohne Verstecken pausiert nicht.** Nur ein verborgener Tab pausiert; bei bloßem Fokusverlust (Klick in ein anderes Fenster) läuft die Nacht weiter. Geprüft mit künstlichem `blur`-Ereignis.

### F14 – klein – core
**„Aufwachen“ beim Rutschen ins Mauseloch wirkt nicht.** Pause drücken, während Nod ins Loch gleitet → „Aufwachen“: nächste Ebene beginnt mit 1,7 s statt Ende. `core/pause.js:13`, `fight/night.js:81`.

### F15 – klein – core
**Kaputter Speicher wird stumm zum neuen Spiel.** Alle drei Sicherungen unlesbar → Titel „Losziehen“, keine Meldung. Kein Absturz.

### F16 – klein – core
**Nach „Code laden“ während einer Nacht** bleibt der Nacht-Zustand halb an (`#stage.play`, Eingabe aktiv): Leertaste auf „Nächste Nacht“ tut nichts.

### F17 – klein – home / core
**Tastatur:** Im Titel tun Enter und Leertaste nichts (erst Tab). Auf der Decke ebenso. Einstellungen: nach Klick neben das Fenster schließt Esc nicht mehr.

### F18 – klein – home
**Rechtschreibung und Sprache:** „Noch 1 Winks bis …“ (`home/quilt-ui.js:80`). Nur im noch nicht gebauten Masterpiece: „oder als dauerhaft als Waffe behalten“ (`core/data.js:93`). Flickentexte sagen „Level“, sonst heißt es Stufe. „Winks“ und „Mondperlen“ werden nirgends vorgestellt.

### F19 – klein – art / home
**Bild:** In der Werkstatt schweben Nods Hände als zwei lose Kugeln vor dem Tisch, deutlich getrennt vom Körper. Nach der Szene sind Regal und große Flächen leer. Bei absurd großen Zahlen (1,2e66) steht „1,2345000000000001e+27Dd“ im Geldbeutel (im echten Spiel wohl nie erreicht).

## Verständlichkeit für neue Spieler, Nacht 1–10
- **Nacht 1:** Hinweis „folgt deiner Maus / Daumen auflegen“, „Er haut von selbst zu“ und „Mauseloch ist offen“ reichen. Die zwei Balken oben haben keine Beschriftung; dass links die Zeit und rechts das Ziel ist, muss man erraten. Wer nichts tut, bekommt „Noch zu wenig Beute“ plus Trinkgeld, der erste Flicken ist trotzdem bezahlbar (gut).
- **Werkstatt/Decke 1:** Klar. Genau ein Flicken, ein Knopf.
- **Nacht 2–4:** Neue Flicken zeigen nur Symbole; den Namen sieht man erst nach Antippen. First Filling wirkt scheinbar nicht (F4).
- **Nacht 5–9:** zäh (F9). Truhe wird mit einer Meldung erklärt; Mondperlen tauchen unerklärt auf.
- **Wecker:** Es gibt nur „dranhängen“; dass Nichtstun nach 3 s Aufwachen heißt, zeigt nur der schrumpfende Balken. Am Handy derzeit nicht antippbar (F1).
- **Nacht 10:** Sockling-Meldung kommt gut. Danach Start weiter bei Ebene 1 (F3).

## Ohne Befund
Code kopieren und laden (auch mit Zeilenumbrüchen; abgeschnittener Code wird abgelehnt, Ersetzen fragt nach), Esc-Pause, Finger-Stick und Aufladen gleichzeitig sowie Snooze per Finger (mit Umgehung), Größe zurück auf quer, große Stände ohne Absturz, keine Fehlermeldungen in der Konsole.

## Nicht geprüft
Echtes Handy, echtes Tempo/Ruckeln (kein Grafikchip), Ton, Gamepad, Abgleich über claude.ai, Zwei-Finger-Zoom der Decke, Balance über Nacht 10 hinaus.

## Runde 2

Geprüft: Stand `8cc3020`, Chromium ohne Grafikchip, 915×412×2 nur mit echten Berührungen (ohne die Umgehung aus Runde 1) und 1280×720. Tests: 95 von 95 grün, `design/check.mjs` „Alles in Ordnung“. Am Spiel wurde nichts geändert.

### Alte Funde nachgeprüft

- **Weg:** F1 (Stick, Pause, die drei Kampfknöpfe, Laden beim Laufen, Weckerknopf), F2, F3, F4, F5, F6, F7, F10, F11, F12, F13, F14, F15, F16, F17, F19.
- **F9 (Tempo):** deutlich besser. Automat (Können 0,6, drei Zufallswerte): nach 3 min Ebene 3, nach 5 min Ebene 4, nach 10 min Ebene 7–8, nach 20 min Ebene 12, nach 30 min Ebene 14. Bei zwei von drei Läufen steht er von Minute 10 bis 15 auf Ebene 8.
- **F8:** nur zum Teil weg, siehe R1.
- **F18:** „Wink/Winks“ stimmt. „als dauerhaft als“ steht noch im Text von „Masterpiece“ (`core/data.js`, Flicken noch nicht gebaut, im Spiel nicht zu sehen).

### Neue Funde

#### R1 – stört – home
**Am Handy erklären Flicken die Bedienung mit Maus und Tastatur.**
Schritte: Handy-Format, Spielstand mit diesen Flicken (z. B. `run()` bis Ebene 25), auf der Decke „Big Windup“, „Pillow Throw“ oder „Blanket Dash“ antippen.
Gesehen: „Maus halten lädt einen Rundumschlag …“ und „Rechtsklick wirft das Kissen …“ (beide im Browser gesehen). „Blanket Dash“: „Leertaste: …“ (nur im Datentext gelesen, die Karte zeigt ihn unverändert). Am Handy gibt es dafür Knöpfe.

#### R2 – stört – art / fight
**Ab etwa Ebene 19 findet man Nod im Getümmel kaum.**
Schritte: Spielstand mit `run()` bis Ebene 20 oder 23, eine Nacht spielen.
Gesehen: Ringe, Sterne, Schadenszahlen und Frets liegen übereinander, Nod und die Warnzeichen sind darunter nur schwer zu erkennen (1280×720, Bildschirmfoto). Das ist eine Sicht-Einschätzung, gespielt hat der Automat.

#### R3 – klein – home
**„Auftrennen“ rutscht auf der First-Filling-Karte aus dem Bild.**
Schritte: 915×412, First Filling zum ersten Mal aufnähen (noch kein Flicken dahinter).
Gesehen: Von „Auftrennen“ sind 18 von 44 Bildpunkten Höhe sichtbar. Die Karte lässt sich schieben, nichts weist darauf hin.

#### R4 – klein – home
**Am Handy sieht man Wünsche und Großauftrag in der Werkstatt nicht.**
Schritte: 915×412, Stand mit Ebene 25, Nacht spielen, in der Werkstatt die Abrechnung ansehen.
Gesehen: Sichtbar sind 229 Bildpunkte, 596 weitere liegen darunter. Neue Wünsche und der Stand des Großauftrags stehen unten, ohne Hinweis zum Schieben.

#### R5 – klein – home
**Am Handy verdeckt die Auswahlleiste (Kissen, Fenster, Spürnase) den Werktisch.**
Schritte: wie R4, nach den Prachtkissen.
Gesehen: Die Leiste liegt über Nods Körper und den Werkstatt-Helfern; vom Traumhelfer schaut nur der Kopf hervor.

#### R6 – klein – home
**Jeder Besuch der Decke ohne Tastendruck lässt Reste im Speicher.**
Schritte: am Handy mehrere Nächte nacheinander, nie eine Taste drücken; im Browser die Lauscher am Fenster zählen.
Gesehen: je Nacht ein `keydown`-Lauscher mehr (4 → 28 nach 24 Nächten), dazu rund 52 Seitenelemente und 32 Lauscher; Speicher 6,0 statt 5,6 MB. Ein einziger Tastendruck räumt alles weg. Stelle: `home/quilt-ui.js`, `hot` wird nur beim nächsten `keydown` entfernt. Bei normaler Spieldauer nicht spürbar.

### Ohne Befund (Runde 2)

- Spielstände bis Ebene 5, 8, 12, 16, 19, 23, 25: Titelbild, Decke, Nacht, Werkstatt ohne Seitenfehler. In den Nächten ausgelöst u. a.: Rundumschlag, Rutscher, Wurf, Federn, Snooze, kalte Seite, Alarm Punch, Parade, Kettengähnen, Schäfchen, Schneeball, Schnarch-Schild, alle fünf Kissenmaterialien, Truhe.
- Werkstatt: Traumhelfer, Lumpenmühle, Schaufenster, Spürnase, mehrere Taschen, Wünsche, neuer und laufender Großauftrag.
- 17 Nächte Titel → Nacht → Werkstatt → Decke am Handy-Format mit Berührungen (in mehreren Läufen über denselben Spielstand; die Nacht steuerte der Automat).
- 60 gespielte Nächte am Stück im Zeitraffer (1280×720, je Nacht ein Tastendruck, siehe R6): Speicher 6,1 → 6,3 MB ab Nacht 10, Seitenelemente 303 → 318, Lauscher gleich (115), Spielstand 4,7 → 5,0 Tsd. Zeichen, gleichbleibend 120 Bildaufrufe je Sekunde, keine Seitenfehler.

### Nicht geprüft

Echtes Handy (Daumen, Bildrate, Ton, Wärme), Safari/iPhone, Controller, Spielgefühl durch einen Menschen. Einmal brach mein Testskript beim Kaufen ab, weil der Kaufknopf keine Fläche hatte; nicht wiederholbar, daher kein Fund.
