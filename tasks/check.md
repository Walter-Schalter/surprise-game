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

## Runde 3

Geprüft: Stand `d067dd0`, Chromium ohne Grafikchip, 915×412×2 mit echten Berührungen und 1280×720 mit Maus. Tests: 197 von 197 grün, `design/check.mjs` „Alles in Ordnung“. Am Spiel wurde nichts geändert. In den Nächten steuerte der Automat; „Neuling“ heißt hier: neuer Spielstand, Bildschirme und Hinweise wie ein Neuer angesehen.

### R1 bis R6 nachgeprüft

- **R3, R4, R5, R6:** weg (R6: 12 Nächte ohne Tastendruck, Lauscher bleiben gleich).
- **R1:** weitgehend weg. Die Flicken nennen jetzt auch die Knöpfe („… oder Schuh-Knopf“). Am Handy steht „Maus“, „F“, „Leertaste“ aber weiter dabei.
- **R2:** nur teilweise. Nod hat einen hellen Rand, ist in dichten Momenten ab etwa Ebene 26 trotzdem schwer zu finden (Sicht-Einschätzung).

### Neue Funde

#### S1 – stört – core
**Am Handy verschwindet Nod unter den Kampfknöpfen.**
Schritte: 915×412, Stand mit Rutscher und Wurf, in der Nacht Nod ganz nach unten rechts laufen (geprüft durch Setzen an diese Stelle).
Gesehen: Nod ist von den drei runden Knöpfen fast ganz verdeckt. Die Stelle liegt innerhalb des Spielfelds.

#### S2 – stört – core
**Der Truhen-Hinweis erklärt das Falsche.**
Schritte: neuer Stand, erste Truhe (Ebene 3).
Gesehen: „Räum die Ebene frei, dann geht sie auf.“ Sie geht aber nicht von selbst auf: Ist genug besiegt, muss man sie aufschlagen (`fight/hit.js`, `hitChest`).

#### S3 – stört – core / home (Neuling)
**Uhr, Loch-Anzeige und „Winks“ werden nie erklärt.**
Gesehen: Oben stehen „19 s“ und „0 / 6“ nur mit kleinem Bild. Dass die Uhr der Schlaf ist und die Zahl besiegte Frets bis zum Mauseloch, sagt nichts; das Mauseloch wird erst erklärt, wenn es offen ist. „Noch 5 Winks bis …“ taucht auf der Decke auf, ohne dass gesagt wird, dass Winks die Münzen sind. „Fret“ wird nirgends als Gegner eingeführt. Das ist eine Einschätzung aus den Bildschirmen, kein Test mit einem Menschen.

#### S4 – klein – core
**Der Hinweis bei Speicherfehler nennt einen Knopf, den es nicht gibt.**
Gesehen (im Text, `core/main.js`): „Sichere deinen Stand über Pause → Übertragen.“ Der Bereich heißt „Auf ein anderes Gerät mitnehmen“, der Knopf „Code kopieren“, außerhalb der Nacht heißt das Fenster „Einstellungen“.

#### S5 – klein – home
**Sehr große Zahlen heißen „aa“.**
Schritte: Stand mit Ebene 50.
Gesehen: „4,46aa“ Winks, Preis „6,1aa“. Davor „B“ und „T“; „B“ liest man auf Deutsch leicht als „Billion“.

#### S6 – klein – home
**Zwei Album-Seiten lassen sich nicht voll sammeln.**
Gesehen (im Code): „Chewed Pencil“ (Odd) und „Unposted Letter“ (Rare) stehen auf den Seiten, fehlen aber in `KEEP_BUILT` und können nie fallen.

#### S7 – klein – core
**Texte, die anders sind als die Regel (im Code gelesen).**
- „Sweet Spot“: „Genau beim letzten Klingeln aufwachen“. Man muss den Snooze-Knopf drücken, also gerade weiterschlafen (`fight/snooze.js`, `ringing`).
- „Long Pillowcase“ und die zwei gleichartigen Flicken: „+10 % … Reichweite“, die Reichweite wächst nur um etwa 5 % je Stufe (`fight/moves.js`, `Math.sqrt(N.area)`), die Karte zeigt 10 %.
- Fundstück „Night-Light Stub“: „durch Wände und Nebel sichtbar“; dafür fand ich keinen Code, nur die +10 % Mondperlen (Vermutung: fehlt).

#### S8 – klein – core / home
**Schwer verständliche oder schiefe Sätze.**
- Snooze Button: „… und 25 % der Nacht dazu“ klingt nach Gewinn; gemeint ist, dass zusätzlich 25 % der restlichen Zeit verloren gehen. Gleich im Hinweis „Hochgeschreckt!“.
- Thunderclap: „die Beute zu dir und Gegner weg drückt“ (Beute wird gezogen; „wegdrückt“ in einem Wort).
- Shortcut Hole: „Start 4, dann 3 Ebenen vor der nächsten neuen“ ist kein verständlicher Satz.
- Erste Nacht am Handy: „Daumen auflegen und ziehen / Er haut von selbst zu.“ – „Er“ klingt nach dem Daumen.
- Begriffe wechseln: „Gegner“/„Frets“, „Keepsakes“/„Fundstücke“, „Perlen“/„Mondperlen“ („Perlen-Senke“ ist Entwicklersprache), „Fenster“/„Schaufenster“.

#### S9 – klein – art
**Die Ansage besonderer Ebenen liegt ohne Hintergrund über der Wanddeko.**
Gesehen: „Huddle“, „Parade“, „Golden Lint“, „Quiet Night“ samt Untertitel stehen über Gläsern, Popcorn-Eimer und Mauseloch; der kleine Untertitel ist am Handy schwer zu lesen.

### Ohne Befund (Runde 3)

- Spielstände aus `8cc3020` (Ebene 8, 19, 26) laden mit gleichem Stand (Münzen, Ebene), Nacht und Werkstatt laufen.
- Übertragen: Code kopieren, in leerem Stand mitten in der Nacht über Pause laden (mit Rückfrage), nach Neuladen noch da.
- Neue Stände bis Ebene 25, 32, 38, 44, 50, 51: Decke, Nacht, Werkstatt ohne Seitenfehler. Übergang 25 → 26 mit Truhe. Alle vier besonderen Ebenen erschienen. Ebene 51 sieht nicht kaputt aus.
- Meisterstück: „Verkaufen“ und „Behalten“ wirken. Album (erste Seite) öffnet und schließt.
- Neuling am Handy (9 Nächte) und am PC (3 Nächte): keine Seitenfehler, kein Hänger, immer ein klarer nächster Knopf.

### Nicht geprüft

Volle 10 Minuten am Stück mit einem Menschen; echtes Handy, iPhone, Ton, Spielgefühl. Zweites Kissen nur als eingeschaltete Fähigkeit (nicht am Bild nachgewiesen), übrige Album-Seiten nicht durchgeblättert. Das Ende einer Nacht auf Ebene 51 (192 Frets) hat der Automat nicht erreicht.

## Runde 4

Geprüft: Stand `f8510d2`, Chromium ohne Grafikchip, 915×412×2 und 740×360×2 mit Berührungen, 1280×720 mit Maus. Tests: 226 von 226 grün, mit `TTD_WORLDS=3` 225 von 225. Am Spiel wurde nichts geändert. In den Nächten steuerte der Automat.

### Alte Funde nachgeprüft

- **S1:** weg. Steht Nod unten rechts, werden die Knöpfe durchsichtig (30 %), Nod ist zu sehen.
- **S2:** weg („… und hau sie dann auf“).
- **S3:** weg. Zwei Hinweise in der ersten Nacht und der Winks-Zettel in der Werkstatt erscheinen. Rest siehe T3.
- **S6:** weg.
- **S9:** besser, „Golden Lint“ & Co. haben jetzt einen lesbaren Schatten. Rest siehe T4.

### Kampfknöpfe am Handy (Punkt 4)

Sie blieben sichtbar bei: Daumen bewegen, Daumen still halten, Knopf halten, Pause, Drehen, Mausereignis ohne Bewegung. Ausnahme siehe T1.

### Neue Funde

#### T1 – stört (Vermutung für echte Handys) – core
**Ein einziges Mausereignis mit Bewegung nimmt mitten im Ziehen die Knöpfe und den Stick weg.**
Schritte: 915×412, Nacht, Daumen länger als 0,9 s liegen lassen, im Testbrowser ein Mausereignis an anderer Stelle einspeisen.
Gesehen: Eingabe springt auf „Maus“, alle drei Knöpfe verschwinden. Weiterziehen mit demselben Finger ändert nichts, erst neu Aufsetzen holt sie zurück. `core/input.js`: die 0,9 s zählen ab dem letzten Aufsetzen, nicht ab der letzten Fingerbewegung. Ob ein echtes Handy solche Ereignisse schickt, ist nicht geprüft.

#### T2 – klein – home / core
**Hinweis-Kästen liegen am kleinen Handy über den Knöpfen und der Raummitte.**
Schritte: 740×360, `?worlds=3`, Stand ab Ebene 60 mit Abkürzung, Nacht starten.
Gesehen: „2 Ebenen im Schlaf geschafft“ verdeckt zwei der drei Knöpfe; zwei Kästen übereinander füllen das halbe Spielfeld. Der Abkürzungs-Hinweis kommt in jeder solchen Nacht wieder.

#### T3 – klein – home
**Wer sofort „Zur Decke“ tippt, sieht die Winks-Erklärung nie.**
Schritte: neuer Stand, erste Werkstatt, nach etwa 1,5 s „Zur Decke“.
Gesehen: kein Zettel, auch später nicht (`hello` in `home/workshop-ui.js` überspringt ab der zweiten Werkstatt). Wartet man, erscheint er.

#### T4 – klein – art
**„Die Flut kommt!“ ist über dem Wasser schlecht zu lesen.**
Schritte: `?worlds=3`, Ebene 63 oder 74, auf die Flut warten.
Gesehen: goldene Überschrift und kleiner Untertitel gehen in Wasser, Wanddeko und Treffer-Effekten unter.

#### T5 – klein – fight
**„Tiny Frets“ bringt in späten Ebenen nicht doppelt so viele Frets.**
Schritte: Ebene 51, Twist wählen, Nacht starten.
Gesehen: höchstens 150 statt 95 Frets gleichzeitig (`SWARM = 150`), Ziel 287 statt 192. Der Text sagt „Doppelt so viele“.

#### T6 – klein – core / home
**Während der Nacht steht nirgends, welcher Twist läuft.**
Gesehen: Die Wahl bleibt über Nächte und Neuladen bestehen, im Nachtbild gibt es kein Zeichen dafür. Wer sie vergisst, wundert sich. Einschätzung.

### Ohne Befund (Runde 4)

- Welt 3 (`?worlds=3`): Ebenen 50, 52, 57, 63, 68, 74, 75, 76 in den drei Größen, dazu der Übergang 50 → 51 im Spiel: keine Seitenfehler. Flut, Werkstatt, Decke, Album mit neuen Stoffseiten. Die Stofftexte passen zu den Werten in `fight/pillow.js`.
- Dream Twists: Auswahl, „Kein Twist“, alle sechs je eine Nacht (Werte bzw. Ereignisse kamen an), Neuladen mitten in der Nacht (Wahl bleibt, Münzen unverändert).
- Sehr alter Spielstand (Code `6cea875`): lädt, Nacht und Werkstatt laufen, der Twist-Knopf erscheint ab hoher Ebene.

### Nicht geprüft

Echtes Handy, iPhone, Ton, Spielgefühl, Tempo in Welt 3. Die hohen Ebenen wurden zum Teil erreicht, indem die höchste Ebene eines Spielstands von Ebene 57 im Test angehoben wurde.

## Runde 5

Geprüft: Stand `194dbaf` mit `?worlds=5`, Chromium ohne Grafikchip, 915×412×2 und 740×360×2 mit Berührungen, Ebenen am Rechner auch 1280×720. Tests: 275 von 278 grün, 0 Fehler (3 übersprungen); mit `TTD_WORLDS=5` 277 von 277. Am Spiel wurde nichts geändert. Tempo und Schwierigkeit nicht bewertet.

**Nichts blockiert, kein einziger Seitenfehler.**

### Funde

#### U1 – stört – home / core
**Traumbestellung wird nirgends erklärt.**
Schritte: Stand ab Ebene 126 mit zwei Kissen-Taschen, Werkstatt nach einer Nacht.
Gesehen: Es entsteht eine Bestellung (`st.visions.open`), aber keine Karte und kein Satz. Nur zwei Stoffknöpfe tragen ein kleines Mondzeichen; der Text „Für die Traumbestellung“ steht nur im Tooltip, am Handy also unsichtbar. Erst nach dem Erfüllen erscheint eine Karte.

#### U2 – stört – home
**Flickenkarte schneidet Text rechts ab.**
Schritte: Werkstatt → Decke, Karte „Showpiece Rack“ (915×412 und 740×360).
Gesehen: „Zweites Prachtkissen: nein → verkaufen ode…“ läuft aus der Karte; bei 740×360 ragt auch der Preis am Knopf „Aufnähen“ über den Rand.

#### U3 – stört – core
**Regeltext in der Nacht liegt am kleinen Handy unter den Beute-Feldern.**
Schritte: 740×360, Ebene 131 mit „Mirror Nod“, Nacht starten.
Gesehen: Der Anfang des langen Satzes liegt hinter bzw. zwischen den Feldern links oben und ist schlecht lesbar. Auch bei 915×412 geht der kleine, einzeilige Text im Hintergrund fast unter.

#### U4 – stört – fight / home
**Mehrere Texte sagen nicht, was passiert** (von einem Helfer gemessen, die Ursachen 1–3 am Code nachgesehen).
1. Pact „Full House“ („Mehr Frets auf einmal“): beschleunigt nur den Nachschub, die Höchstzahl bleibt. Mit Restless Night ausgebaut kein messbarer Unterschied, die +25 % Beute sind dann geschenkt (`fight/night.js:165`, Ebene 99: 158,1 gegen 158,8).
2. „Tiny Frets“: Grenze 150; ohne Regel sind mit Restless Night mehr möglich (etwa 190). Mit Regel dann **weniger** Frets (215 → 176).
3. „Restless Night“ verspricht „+12 % Frets“ und die Karte z. B. „861 % → 965 %“; wirksam ist höchstens das Doppelte (Ebene 99: V bringt nichts mehr).
4. „Deeper Breath“ als Liebling: Karte zeigt „60 s → 62 s“, die Nacht bleibt bei 60 s (`core/stats.js:40`).
5. „Keepsake Shelf“ nennt „+15 bis +60 %“; fallen können nur Odd und Rare, also +15 oder +25 % (nur gelesen).

#### U5 – klein – core
**Beute-Felder links laufen unten aus dem Bild.**
Schritte: 740×360, Ebene ab 126 (zwei Welten, 9 bis 11 Materialien).
Gesehen: Die Spalte reicht über die ganze Höhe, das unterste Feld ist halb abgeschnitten und liegt dort, wo der linke Daumen zieht.

#### U6 – klein – fight
**Weitere ungenaue Texte** (vom Helfer am Code gelesen, nicht im Spiel nachgestellt): „Backwards Day“ zieht nur bei Schlag und Rundumschlag heran; „Silent Night“: Frets wachen nach 10 s von selbst auf; „Hold the Alarm“ klingt wie ein Knopf, passiert von selbst; „False Morning“ füllt nur die Uhr, die Ebene beginnt nicht neu; „Bubble Pillow“ ist kein neues Kissen; „Unravel“ braucht ab Stufe 2 weniger als 100; bei Border Patrol, Backwards Day und Copycats machen Clockmoths nicht mit.

#### U7 – klein – home
**„Traum bauen“: Frets haben am Handy keine Namen.** Nur Bilder; der Name erscheint erst nach dem Antippen oben. Einschätzung.

### Ohne Befund (Runde 5)

- Ebenen 75–141 in Stichproben (75, 76, 80, 88, 95, 100, 101, 110, 113, 125, 126, 130, 131, 135, 136, 138, 140) mit den Übergängen 75→76, 100→101, 125→126 und dem Gruppenwechsel 130→131 mitten in der Nacht.
- Werkstatt und Decke mit sehr großen Zahlen, Meisterstück, Wandteppich-Karte, Album mit neuen Seiten, Fenster mit Traumregel, Dream Twist, Pact und Traum bauen.
- Traumbestellung erfüllen: Traumbild wird gespeichert, neue Bestellung folgt.
- Ende: Hinlegen, Noch nicht, ganz durchgesehen, Snooze, Escape, „Weniger Bewegung“; Neuladen mittendrin (Kissen liegt danach noch im Regal und lässt sich erneut starten).
- Alter Stand (Ebene 37, Code `8cc3020`) lädt; Code von Ebene 130 darüber geladen: Rückfrage, dann alle geprüften Felder gleich.

### Nicht geprüft

Echtes Handy, iPhone, Ton, Spielgefühl. Die hohen Ebenen wurden erreicht, indem ein Stand von Ebene 57 im Test angehoben wurde. First-Filling-Karten und Rezeptkarten der hohen Welten erschienen im Testlauf nicht. Der Wandteppich nach weiteren 25 echten Ebenen. Gruppenwechsel nur 130→131 und 140→141.

## Auftrag Runde 6: Endabnahme
Stand: Hauptzweig, mit `?worlds=5` und `TTD_WORLDS=5`. Inhalte nur für Entwickler, dem Besitzer nichts verraten.
1. **Als neuer Spieler** die ersten 30 Minuten auf 915×412 mit Berührungen: verständlich, nichts verdeckt, kein toter Moment? Dasselbe kurz am PC (1280×720, Tastatur und Maus) und im Hochformat (Hinweis zum Drehen?).
2. **Alle Funde der Runden 1 bis 5** noch einmal kurz nachsehen: wirklich behoben?
3. **Neu seit Runde 5:** `e.doomed` und Warnpfeile fair? Flicken alle vier Ebenen ab 68, drei neue ab 121 (Bild, Text, Lage auf der Decke). Overcrowded, Full House, Restless Night: Text gleich Wirkung. Traumbestellung als Zettel.
4. **Dauerlauf:** Automat im Browser 20 Minuten am Stück über mehrere Nächte: Seitenfehler, Speicher wächst, Bilder je Sekunde fallen ab?
5. **Speichern:** Neuladen in der Nacht, in der Werkstatt, mitten im Verkauf. Nichts geht verloren, nichts wird doppelt gutgeschrieben.
6. **Zahlen:** Kaufen, Auftrennen, Übertragen bei sehr großen Werten (über 1e40) auf Ebene 200 und 400: keine NaN, keine Unendlichkeit, lesbare Anzeige.
Nur prüfen, nichts ändern. Bericht darunter als „Runde 6“, die fünf wichtigsten Funde melden.

## Runde 6

Geprüft: Stand `874f9eb` mit `?worlds=5`; danach `125e042` eingemischt (Daten und ein Test) und die Tests wiederholt: **295 von 295 grün**. Auf `874f9eb` war im Standardbau ein Test rot („Kein Sprung bei 125 → 126“), das ist mit `125e042` weg. Chromium ohne Grafikchip. Am Spiel wurde nichts geändert. Die Browserprüfungen liefen auf `874f9eb`.

**Urteil: nichts blockiert, keine Seitenfehler.** Offen sind Kampf-Feinheiten rund um `e.doomed` und ein paar Texte.

### Funde

#### V1 – stört – fight
**Der Warnpfeil kann viel kürzer sein als der echte Satz** (Helfer, headless gemessen).
`fight/frets.js:122` (`launch`) rechnet die Länge beim Absprung neu, der Pfeil zeigt den Stand beim Festlegen der Richtung. Buttonbug, Ebene 90, Dash nach dem Festlegen: Pfeil 212 px, Satz 388 px, Nod bei 326 px wäre getroffen.

#### V2 – stört – fight / art
**Nach einem Rundumschlag verschwindet ab Ebene 41 die Warnung, der Angriff läuft weiter** (Helfer, gemessen).
Die Druckwelle (`fight/air.js:52`) betäubt auch ausholende Frets; `art/crowd.js` zeichnet bei `stun > 0` weder Pfeil noch Licht. Ebene 90: 0,32 s Pfeil, 0,4 s nichts, dann Sprung.

#### V3 – stört – fight
**„WHUMP-Opfer platzen“ (Aftershock) wirkt ab Ebene 41 nicht bei Frets, die gerade ausholen oder stürmen** (Helfer, gemessen).
Sie werden nur `doomed` und sterben später ohne `whump`. Normaler Fret: 1 Nachplatzer, doomed: 0.

#### V4 – stört – core
**Besondere Ansage überschreibt den Text der Traumregel** (Helfer, im Browser gesehen).
Ebene 131: „Parade“ ersetzt „Mirror Nod“ sofort; die Regel liest man dann nicht.

#### V5 – stört – home / core (Rest von U4 und U2)
- „Deeper Breath“ als Liebling: Karte „60 s → 62 s“, die Nacht bleibt 60 s.
- „Keepsake Shelf“: Text „+15 bis +60 %“, möglich sind höchstens +25 %.
- „Restless Night II–V“: „Ist das Zimmer voll, bringt jeder mehr Fluff“ gilt erst über 200 % Andrang (`core/stats.js`); gemeint ist die ganze Beute, „Fluff“ ist auch ein Stoff.
- „Overcrowded“: „Kein Nachschub-Limit mehr“, es gibt weiter eine Höchstzahl (höchstens 240).
- „Showpiece Rack“ bei 740×360: Das Ende der Beschreibung ist weggeblendet.

#### V6 – klein – art (Vermutung)
`doomed` Frets sind blau mit Rissen und sehen eher besiegt als gefährlich aus, greifen aber noch an (nur am Code gelesen).

#### V7 – klein – core / home
**Neuladen mitten in der Nacht verwirft die ganze Nacht.** Ebene 52 → 54 gespielt, neu geladen: höchste Ebene 52, Münzen, Truhen, Nächte unverändert. Nichts wird doppelt gezählt. Falls so gewollt, erledigt; am Handy kann ein weggeräumter Tab die Nacht kosten.

#### V8 – klein – fight
Verknotete Nachbarn eines `doomed` Fret bekommen den Schaden zweimal (Helfer, gemessen: 25 + 25).

#### Weitere Reste alter Funde – klein
R1 (am Handy stehen „Maus“, „F“, „Leertaste“ weiter auf den Karten), S5 („aa“, „aj“; bewusst?), S4 („über Pause“, außerhalb der Nacht heißt das Fenster „Einstellungen“), S8 („Perlen“ statt „Mondperlen“), F18 („Mondperlen“ werden nirgends eingeführt), U4.2 („Tiny Frets“ bringt mit ausgebauter Restless Night nicht mehr Frets als ohne).

### Alte Funde (Runden 1 bis 5)

Von einem Helfer nachgeprüft, teils im Browser, teils nur am Code: F1–F8, F10–F17, F19, R2–R6, S1–S3, S6, S7, S9, T1–T6, U1, U3, U5–U7 behoben. F9 (Tempo): Automat (Können 0,6, drei Zufallswerte) erreicht nach 3 min Ebene 3–4, nach 10 min 8, nach 30 min 14–15; wie in Runde 2.

### Ohne Befund (Runde 6)

- **Neuer Spieler** 915×412: Erklärungen in der ersten Nacht und zu „Winks“ kommen, nichts Wichtiges verdeckt, 42 Nächte ohne Hänger (Automat, rund 29 Spielminuten; dieser einfache Automat kauft wenig und kam nur bis Ebene 12).
- **PC** 1280×720: WASD, Pfeiltasten, Maus, Esc für Pause, Enter durch Werkstatt und Decke. **Hochformat:** „Bitte quer halten“ erscheint.
- **Neue Flicken** ab 116: liegen ohne Überschneidung auf der Decke, Bild und Karte bei „Firmer Stuffing XI“ gesehen. **Traumbestellung-Zettel** in beiden Handygrößen gut lesbar.
- **Dauerlauf** 20 min, Ebene 57–59, 16+ Nächte: keine Fehler, Speicher 8,2 → 10,5 MB (flacht ab), 57–60 Bilder/s ohne Abfall, Lauscher gleich.
- **Speichern:** Neuladen in Werkstatt und mitten im Verkauf (0,05 / 0,9 / 3 / 9 s, je zweimal): nichts verloren, nichts doppelt.
- **Zahlen:** Ebene 200 und 400 mit 1e48 Münzen (danach 9e57), Stoffe 3e44: Verkauf, Kauf, Auftrennen, Code, Neuladen ohne NaN oder Unendlich, Anzeige lesbar.

### Nicht geprüft

Echtes Handy, iPhone, Ton, Spielgefühl. Hohe Ebenen wurden durch Anheben eines Teststands erreicht. Bilder pro Sekunde ohne Grafikchip sagen nichts über ein echtes Gerät. Von den neuen Flicken wurde nur ein Teil angesehen.
