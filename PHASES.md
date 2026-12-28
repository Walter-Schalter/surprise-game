# PHASES – Bauplan

**Regeln für jede Phase:** Alle bisherigen Tests bleiben grün. Neues wird im echten Browser gespielt und per Screenshot geprüft. Danach sichern und veröffentlichen. Feedback geht immer vor.
**Kennungen** wie „w5“ verweisen auf Upgrades in `design/data.mjs`. `node design/check.mjs` prüft, dass jedes Upgrade genau einmal vorkommt und nie vor seiner Voraussetzung gebaut wird. Jedes Upgrade bekommt beim Bau seine echten Spielwerte und einen Test, der sie mit dem Text vergleicht. Die Modellwirkung in den Daten dient nur der Tempo-Rechnung.
**Kontrollpunkte ⛳:** Stand gegen WISHES.md und Simulation prüfen, nur mit bereits gebauten Teilen. Ob es sich gut anfühlt, entscheidet hier das Feedback; ohne Feedback entscheidet ein eigener, kompletter Durchlauf mit Notizen.
**Späte Inhalte** sind neutral benannt; Details in `design/SPOILERS.md`.

## Phase 1: Eine Nacht, die Spaß macht
**Ziel:** Ein kleiner, vollständiger Kreislauf mit dem Dreh des Spiels, den man freiwillig zehnmal spielt.

**Aufgaben**
1. Spielfläche, fester 60er-Takt, Zufall mit Startwert, Eingabe als Absicht (Richtung, Aufladen, Rutschen, Wurf, Bestätigen).
2. Figurengröße und Boden wie in `art-probe/crowd.html`. Figuren der Grafik-Probe werden beim Start einmal in Bilder vorgezeichnet (Posen × 3 Linienfassungen, dazu weißer Umriss). Im Spiel werden nur noch diese Bilder bewegt, gedreht und gequetscht.
3. Nod läuft zur Maus und schlägt selbst; Grumbun und Sockodile mit je einem klaren Angriff.
4. Treffer: kurzer Halt, weißer Umriss, Zahl, Federwolke, Rückstoß. Beute fliegt zu Nod.
5. 20 Sekunden Nacht mit Wecker, Loch in die nächste Ebene, Ebenen 1 bis 3.
6. Werkstatt mit einem Klick: alles stopfen, alles verkaufen, höchstens 6 Sekunden.
7. Sobald First Filling genäht ist, die erste Wahl: das beste Kissen verkaufen **oder selbst tragen**.
8. Decke in fester Lage (`LAYOUT`) mit den sieben Flicken von Ring 1: `w1`, `w2`, `w4`, `w5`, `d1`, `f1`, `t1`.
9. Sechs Töne, Stummschalter, Speichern nach jeder Nacht mit Versionsnummer und Umwandlung alter Stände.

**Tests:** Spielregeln ohne Bild (Schaden, Zeit, Kauf, Speichern, beschädigter Stand). Der automatische Spieler mit vier Profilen (GAME_PLAN, Abschnitt 11) schafft je 12 Nächte ohne Fehler. 200 Gegner und 250 Teilchen mit höchstens 8 ms Rechenzeit je Bild. Selbst gespielt mit Screenshots von Nacht, Werkstatt und Decke.

**Fertig, wenn:** Der erste Treffer kommt unter 5 Sekunden nach dem Laden, der erste Kauf vor Sekunde 45, der erste WHUMP vor Minute 2, Ebene 2 vor Minute 5. Nacht 12 besiegt mindestens 1,5-mal so viele Gegner wie Nacht 1. Kein Bildschirm enthält Platzhalter.

## A · Das Gefühl festigen (Ring 1-2)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 2 | **Schlag perfektionieren** `w3` | Ausholen, Treffer, Nachschwung; Halt und Wackeln einstellbar; Zielhilfe zum dichtesten Haufen | Treffer genau im sichtbaren Bogen | Bogen und Wirkung in 100 Schlägen übereinstimmen |
| 3 | **Beute und Sammeln** `f2` | Flugkurven, Verklumpen ab 80, steigende Tonhöhe | Kein Flausch geht verloren; 500 Stück unter 8 ms | jedes Stück in unter 1,5 s ankommt |
| 4 | **Wecker und Snooze** `s1` | Monduhr, letzte 5 s mit Ton und Licht, Wahl nur per neuem Tastendruck, Risiko in Zahlen gezeigt | Uhr stimmt auf 1/60 s; Erwartungswert bei 0-100 % Trefferrisiko berechnet | weder Immer-Snoozen noch Nie-Snoozen gewinnt |
| 5 | **Falling** `d3` | Loch, Sturz, Landung, Ebenen 1-5 | Übergang höchstens 1,1 s; kein Treffer im Sturz | Sturz eigenen Ton, Wind und Landestoß hat |
| 6 | **Werkstatt mit Tempo** `t2` | Ein-Klick-Verkauf, Kundenreihe, Klang je Verkauf | Erlös = Anzeige; 1 oder 1.000 Kissen gleich schnell | die Werkstatt höchstens 6 s dauert |
| 7 | **Die Decke** `d2` `n1` | Zoom, Annähen, Reihen-Bonus, Kaufbares leuchtet, kostenlos auftrennen, alles per Klick nachnähen | Kauf und Auftrennen ergeben exakt denselben Stand; Ansicht bleibt | ein Neukauf höchstens 2 Klicks braucht |
| 8 | **⛳ Erste 10 Minuten** | Ringe 1-2, Nachtlicht | Echte Zeiten gegen Simulation, Abweichung höchstens 25 % | alle vier Spielertypen Ebene 2 vor Minute 5 schaffen |

## B · Erste echte Entscheidungen (Ring 3)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 9 | **Große Truhe und Mondperlen** | Truhe auf Ebene 5 aufschlagen, Uhr steht, 2 sichere Perlen, Weg in die nächste Welt | Öffnen, Abbrechen, erneutes Öffnen; Rückgabe zu 100 % | das Öffnen höchstens 8 s dauert und einen eigenen Fund-Moment hat |
| 10 | **Midnight Pantry** | Zweite Welt, zwei Frets, Material mit sofortigem Kissen-Rezept, klebrige Pfützen | In Graustufen lesbar; Rechenzeit unter 8 ms | beide Frets andere Bewegungen verlangen |
| 11 | **Farben mischen** `t3` | Zwei Taschen, Sorten, Rezeptbuch füllt sich selbst, Füllung Honey | Alle Mischungen haben Preis und Wirkung | beide Farben im Testlauf andere Trefferbilder ergeben |
| 12 | **Big Windup** `w6` | Halten lädt, Loslassen räumt den Kreis | Halten über Rundenende; Fenster verliert den Fokus | er ab 5 Gegnern besser ist als normale Schläge, darunter nicht |
| 13 | **Blanket Dash** `d4` `d5` | Rutscher durch Gegner, kurzer Schutz | Nicht durch Wände; Abklingzeit sichtbar | man damit jedem Angriff ausweichen kann |
| 14 | **Starke Frets** `n2` `f4` | Größere Frets mit Perlen, einer je Ebene ab Ebene 3 | Häufigkeit über 10.000 Ebenen | Perlen-Einnahmen zur Simulation passen |
| 15 | **Knopf und Prachtkissen** `f3` `t4` | Seltener Fund; ein freiwilliger Knoten je Nacht | Zeitfenster bei 30 und 144 Hz gleich | Überspringen nie bestraft wird |
| 16 | **⛳ Erste 20 Minuten** | Ringe 1-3 | Eigener Durchlauf; Kaufpausen unter 2,5 min | jede Minute ein Kauf oder etwas Neues kommt |

## C · Mehr Tempo (Ring 4)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 17 | **Stammkunden** `t5` `f6` | Sechs gezeichnete Kunden, Wünsche über mehrere Nächte | Jeder Wunsch mit Offenem erfüllbar | kein Wunsch eine Pflicht ist |
| 18 | **Flauschregen und Knäuel** `f5` `n3` | Beute-Regen, dichte Gruppen | Gegnerzahl gedeckelt; faire Lücken | Knäuel mit einem Schlag spürbar mehr geben |
| 19 | **Doppelschlag und Schlussspurt** `w8` `d6` | Zweiter Schlag, schnelle letzte 5 s | Takt bei jedem Schlagtempo richtig | jeder zweite Schlag ein eigenes Bild und einen eigenen Ton hat |
| 20 | **Mehrfach-Snooze** `s2` | ×1,5 bis ×3, Risiko sichtbar | Erwartungswert je Stufe | die beste Zahl vom Können abhängt |
| 21 | **Werte von Ring 4** `w7` `n4` | Wachsende Flicken-Familien sichtbar größer nähen | Kosten und Wirkung laut Daten | aus II sichtbar mehr wird als aus I |
| 22 | **Design-Runde Welt 1 und 2** | Jeder Fret bekommt mehr Posen, kräftigere Fassungen je Ebene, Boden und Deko reicher | Screenshots von Ebene 1 bis 10 nebeneinander | jede Ebene sichtbar kräftiger wirkt als die davor |
| 23 | **Klang und Musik** | Musik in Schichten, Varianten je Ton, höchstens 12 zugleich | Kein Übersteuern bei 200 Treffern | Musik auf Kombo und Restzeit reagiert |
| 24 | **⛳ Erste 30 Minuten** | Ringe 1-4 | Zeiten gegen Simulation | 60 bis 170 Käufe gemessen sind |

## D · Dritte Welt und Helfer (Ring 5)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 25 | **Flooded Classroom** | Dritte Welt, zwei Frets, Flut in zwei Ständen | Nie gefangen; Wege immer frei | die Flut 3 s vorher angekündigt wird |
| 26 | **Füllung Tide** | Jeder dritte Schlag schickt eine Welle | Stärke jeder Füllung ±30 % | jede Farbe eine beste Lage hat |
| 27 | **Federn, Druckwelle, Rutsch-Treffer** `w9` `w10` `d8` | Drei sichtbare Effekte | Effekt-Limit 250 | jeder Effekt im Standbild erkennbar ist |
| 28 | **Fret Parade** `n5` | Zug durchs Bild, einmal je Nacht | Erscheint genau einmal | sie auf Handy und PC lesbar bleibt |
| 29 | **Rag Mill** `t8` | Automatischer Tausch überschüssiger Farben, abschaltbar | Kein Gewinn durch Hin- und Hertauschen | keine Farbe über 1.000 ungenutzt bleibt |
| 30 | **Helping Paws** `t7` | Helfer stopft, Level 2 verkauft; bleibt für immer | Erlös wie von Hand | ab hier kein Pflicht-Klick mehr nötig ist |
| 31 | **Shortcut Hole** `d9` | Tiefer starten; bleibt für immer | Nie weniger Ertrag als zu Fuß | alte Ebenen nicht mehr aufhalten |
| 32 | **Werte von Ring 5** `f7` `t6` `d7` `s3` | Familien II, längerer Snooze | Kosten und Wirkung laut Daten | Simulation im Rahmen bleibt |
| 33 | **Design-Runde Welt 3** | Posen, Licht, Wasser, Material- und Kissenbild | In Graustufen und bei vollem Effekt lesbar | die Welt ohne Text sofort erkennbar ist |
| 34 | **⛳ Erste 35 Minuten** | Ringe 1-5, Ebenen bis 15 | Eigener Durchlauf mit Notizen | alle Notizen behoben oder bewusst verworfen sind |

## E · Build-Stücke (Ring 6)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 35 | **Third Pocket** `t9` | Drei Farben, Resonanz, Rezepte 1-6 | Alle Dreier-Mischungen gültig | jede Kombi eine eigene Animation hat |
| 36 | **Pillow Throw** `w12` | Wurf mit Rückkehr | Kissen geht nie verloren | Werfen gegen Einzelne, Schlagen gegen Gruppen besser ist |
| 37 | **Snowball** `f8` | Beuteball wächst und überrollt | Höchstens ein Fünftel des Bildes | man ihn lenken kann |
| 38 | **Loose Threads** `n7` | Kettenplatzen | Ketten enden; höchstens 40 Sprünge | das Ziel vorher markiert ist |
| 39 | **Snooze-Tricks** `s4` `s5` | Kissen umdrehen, Wecker schlagen | Zusammen mit Mehrfach-Snooze | ein Snooze-Build möglich ist |
| 40 | **Kombo und Schaf** `w13` `d10` | Gähnen ab 15 Treffern, Schlaf-Schaf | Kombo endet fair | beides aktives Spielen belohnt |
| 41 | **Endlose Flicken und Werte** `t10` `w11` `w18` `f14` `t15` `f9` `n6` | Sicherheitsnetz gegen Sackgassen, Schaufenster | Simulation: kein Spielertyp bleibt je hängen | `check.mjs` alles bestätigt |
| 42 | **Übersicht im Chaos** | Reihenfolge, Zahlen bündeln, Transparenz, Warnungen oben | Stresstest mit 40 Screenshots | Nod in jedem unverdeckt ist |
| 43 | **Einstellungen** | Effekte, Wackeln, Blitze, Farbmuster, Tasten, Deutsch/Englisch | Alles per Tastatur; bleibt gespeichert | jeder Effekt abschaltbar ist |
| 44 | **Vierte Welt** | Ebenen 16-20, zwei Frets, Regel, Farbe, Rezepte 7-8 | Lesbarkeit; Rechenzeit | ihre Regel in keiner anderen Welt vorkommt |
| 45 | **Design-Runde Welt 4** | Posen, Licht, große Truhe als Schlussbild vor Fall Deeper | Screenshots, Graustufen | kein Teil nach Kopie einer früheren Welt aussieht |

## F · Der erste Neustart (Ring 7)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 46 | **Gleiten und Schnarch-Schutz** `d11` `d12` | Belohnung für sauberes Spiel | Schutz sichtbar; keine Unverwundbarkeit | trefferfreie Nächte messbar mehr bringen |
| 47 | **Royal Chests** `n8` `f10` | Truhen jede Nacht wieder da, Frets verteidigen sie; sichere Perle | Belohnung höchstens einmal je Nacht | drei Stufen klar verschieden aussehen |
| 48 | **Bulk Order** `t11` | Großaufträge mit alten Farben | Nur Offenes verlangt | jede Farbe regelmäßig gebraucht wird |
| 49 | **Fall Deeper** | Ritual, Vorschau, Ziel-Ebene mit doppeltem Gewinn | 100 Neustarts am Stück; es bleibt genau die Liste im Plan | die Vorschau Gewinn und Verlust vollständig zeigt |
| 50 | **Night Sky** `h1` `h2` `h3` `h8` | Sternkarte, kostenlose Umverteilung | Alle Sterne erreichbar und wirksam | mindestens zwei erste Käufe sinnvoll sind |
| 51 | **Schneller Wiederaufstieg** `h4` `h5` `h7` | Alles nachnähen für 10 % der Kosten, tiefer starten | Alte Tiefe in höchstens 30 min laut Modell | Nachkaufen ein Klick ist |
| 52 | **Dream Twists** | Zwölf Regeln, Wahl aus drei; später zwei zugleich | Jede mit jedem Build schaffbar | keine in über der Hälfte der Testläufe die beste ist |
| 53 | **⛳ Erster Sturz** | Vom Start bis zum zweiten Neustart | Eigener Durchlauf; Zeiten gegen Simulation | nach dem Neustart in 5 min etwas Neues kommt |

## G · Builds und Sammeln (Ring 8)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 54 | **Twin Pillows** `w14` | Zweite Hand mit eigener Füllung | Füllungen lösen getrennt aus | alle Farbpaare funktionieren |
| 55 | **Tangle** `n9` | Schaden springt über Fäden | Höchstens 40 Sprünge | Fäden sichtbar vor dem Schlag sind |
| 56 | **Golden Lint und starke WHUMPs** `f11` `w15` | Goldener Gegner flieht | Immer erreichbar | Ton und Farbe ihn sofort verraten |
| 57 | **Werkstatt läuft mit** `t12` `t13` | Stopfen während der Nacht; bleibt für immer | Kein doppelter Erlös | zwischen zwei Nächten unter 4 s liegen |
| 58 | **Snooze-Meister** `d13` `s6` `s7` | Starke im Snooze, Sweet Spot | Fenster fair bei 30 Hz | das Fenster 0,25 s misst und der automatische Spieler es je nach Profil unterschiedlich oft trifft |
| 59 | **Keepsakes: Technik** `f12` `f16` | Chancen, Pechschutz, Stick-Fortschritt, Moon Thread | 1 Mio. Würfe treffen die Tabelle | Perlen immer ein Ziel haben |
| 60 | **Keepsakes: Odd und Rare** | Zwölf Fundstücke, Fund-Moment | Jede Wirkung einzeln | jedes das Spielen sichtbar ändert |
| 61 | **Fünfte Welt** | Ebenen 21-25, zwei Frets, Regel, Farbe, Rezepte 9-10 | Lesbarkeit; Rechenzeit | ihre Regel eigene Taktik verlangt |
| 62 | **Design-Runde Welt 5** | Posen, Licht, Truhe, Material- und Kissenbild | Screenshots, Graustufen | die Welt ohne Text sofort erkennbar ist |
| 63 | **Kissentypen und zweite Füllung** `h6` `h9` `h10` | Body Pillow, Pufferfish Pillow, zwei Füllungen | Stärke je Typ ±30 % | jeder Typ eigene Bewegungen hat |
| 64 | **⛳ Build-Vielfalt** | Fünf Builds im Vergleich | Automatischer Spieler mit je 50 Nächten | der schwächste 70 % des besten erreicht |

## H · Eskalation (Ring 9-10)

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 65 | **Lawine und Nachbeben** `f13` `w16` | Beutebälle teilen sich, WHUMP platzt weiter | Effekt-Limit hält | das Bild trotz 40 Treffern/s lesbar bleibt |
| 66 | **Masterpiece** `t14` | Seltenes Meisterstück als dauerhafte Füllung | Wahl umkehrbar | Verkaufen und Behalten beide sinnvoll sind |
| 67 | **Rare Breeds und volle Nächte** `n10` `n11` | Seltene Frets mit eigenem Verhalten | Erscheinen auch bei voller Arena | jede Art einen eigenen Trick hat |
| 68 | **Zeit-Tricks** `d14` `d15` | Nachtzug, Uhr anhalten | Uhr nie über 60 s plus Snooze | keine endlose Nacht möglich ist |
| 69 | **Sechste Welt** | Ebenen 26-30, zwei Frets, Regel, Farbe, Rezepte 11-12 | Lesbarkeit; Rechenzeit | die Gegnerdichte messbar über jeder früheren Welt liegt |
| 70 | **Design-Runde Welt 6** | Posen, Licht, Truhe, Abschluss des ersten Bogens | Screenshots, Graustufen | nach der letzten Truhe sofort ein neues Ziel sichtbar ist |
| 71 | **Meteor Nap und Overcrowded** `w17` `n12` | Einschlag nach dem Sturz, kein Nachschub-Limit | 200 Gegner unter 8 ms | die Gegnerdichte ohne Ruckeln steigt |
| 72 | **Deep Snooze und Finder's Itch** `s8` `f15` | Vierter Snooze öffnet ein Loch | Kein endloser Snooze | er selten und bewusst gelingt |
| 73 | **Night Sky II** `h11` `h12` `h13` `h15` `h18` | Lieblings-Flicken, Reihen, mehr Plätze | Bonus stimmt nach Auftrennen | fertige Reihen sichtbar leuchten |
| 74 | **Night Sky III** `h14` `h16` `h17` `h19` `h20` | Schnarch-Chor, Bubble Pillow, dritte Füllung | Alle Paare automatisch getestet | alle zwölf Kombis im Album stehen |
| 75 | **Album, Goldränder, Erfolge** | Frets, Rezepte, Funde, 40 Ziele | Zählt richtig nach Neustart | nichts verpassbar ist und keiner bloß wartet |
| 76 | **⛳ Erste 5 Stunden** | Alles bis hier | Zeitraffer in vier Spielertypen, Schlüsselstellen gespielt | nie mehr als 2,5 h ohne neue Mechanik vergehen |

## I · Langzeit

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 77 | **Endlose Tiefe** | Gemischte Welten, 24 Regeln | 1.000 zufällige Nächte ohne Fehler | keine Regel-Kombi unlösbar ist |
| 78 | **Zweite Fortschritts-Ebene** `l1` `l2` `l3` | Ritual, Währung, Kaufhelfer | Bleibt und verschwindet genau nach Plan | sie mindestens eine Regel ändert |
| 79 | **Späte Flicken I** `u1` `u2` | Rückseite der Decke | Effekt-Limit; alle Builds | beide im Standbild erkennbar sind |
| 80 | **Späte Flicken II** `u3` `u4` | Freiwillige Erschwernisse, zweites Muster | Jede Erschwernis einzeln und paarweise | Belohnung und Risiko zusammenpassen |
| 81 | **Späte Flicken III** `u5` `u6` `u7` | Die größten Eskalationen | Rechenzeit unter 8 ms | sie auch nach Stunde 15 Neues bringen |
| 82 | **Eigene Nächte** `l4` `l6` | Baukasten aus Welt, Regel, Starken | Keine Endlos-Ausbeute | jede gebaute Nacht spielbar ist |
| 83 | **Späte Meister** `l5` `l7` `l8` `l9` | Rest der zweiten Fortschritts-Ebene | Zusammenspiel mit fünf Builds | Tiefe im Modell weiter wächst |
| 84 | **Wochen-Traum** | Feste Regel je Kalenderwoche, ohne Server | Gleiche Woche = gleiche Nacht; nachholbar | Verpassen nichts kostet |
| 85 | **Fabled und Once in a Dream** | Neun späte Fundstücke | Extremfälle mit allen Builds | jeder Fund ein neues Build ermöglicht |
| 86 | **Offline-Helfer** | Höchstens 2 h Vorrat mit 25 % | Uhr verstellen bringt nichts | aktives Spielen immer besser ist |
| 87 | **Weitere Welten und Geschichte** | Zusatzwelten, Kundenszenen, freiwilliges Ende | Jede Szene überspringbar | das Endlosspiel offen bleibt |
| 88 | **⛳ 100-Stunden-Prüfung** | Volle Simulation, Grenzen nachziehen | `check.mjs` mit gemessenen Werten | Tiefe zwischen Stunde 60 und 100 weiter wächst |

## J · Handy und Abschluss

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 89 | **Fingersteuerung** | Schwebender Stick links; Knöpfe für Aufladen, Rutschen, Wurf rechts | Emulierte Handys hochkant und quer; Loslassen löst nie versehentlich aus | ein kompletter Kreislauf ohne Maus klappt |
| 90 | **Kleine Bildschirme** | Decke, Werkstatt, Einstellungen fürs Handy | Ab 360 px Breite; Knöpfe ab 44 px | kein Text unter 14 px bleibt |
| 91 | **Controller** | Alle Absichten, Sprung zum nächsten kaufbaren Flicken | Vollständige Runde ohne Maus | jeder Flicken in höchstens 5 Eingaben erreichbar ist |
| 92 | **Installierbar und offline** | Startbild-Symbol, läuft ohne Netz | Offline-Start; Aktualisierung ohne Verlust | der Spielstand jede Aktualisierung übersteht |
| 93 | **Feinschliff** | Titelbild, Übergänge, leere Zustände, Texte | Jeder Bildschirm als Screenshot geprüft | ART_STYLE.md überall eingehalten ist |
| 94 | **Endprüfung** | Frischer Durchlauf, alte Stände, mehrere Browser | Alle Tests | die Fehlerliste leer ist |

