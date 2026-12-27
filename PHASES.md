# PHASES – Bauplan in 84 Schritten

**Regeln für jede Phase:** Alle bisherigen Tests bleiben grün. Neues wird im echten Browser gespielt und per Screenshot geprüft. Neue Upgrades kommen nur aus `design/data.mjs`. Danach sichern und veröffentlichen. Kommt Feedback, geht es vor.
**Kontrollpunkte ⛳:** Hier wird der Stand mit WISHES.md verglichen. Passt er nicht, wird erst verbessert.
**Späte Inhalte** sind hier nur neutral benannt; Details in `design/SPOILERS.md`.

## Phase 1: Eine Nacht, die Spaß macht
**Ziel:** Ein kleiner, vollständiger Kreislauf, den man freiwillig zehnmal spielt.

**Aufgaben**
1. Seite mit Spielfläche, fester 60er-Takt, Zufall mit Startwert, Eingabe als Absicht.
2. Nod läuft zur Maus und schlägt selbst; Grumbun und Sockodile mit je einem klaren Angriff.
3. Treffer: kurzer Halt, weißer Umriss, Zahl, Federwolke, Rückstoß, Quetschen. Beute fliegt zu Nod.
4. 20 Sekunden Nacht mit Wecker, Loch in die nächste Ebene, Ebenen 1 bis 3.
5. Einfache Werkstatt: Flausch wird zu Kissen, ein Kunde kauft.
6. Decke mit sieben Flicken: Firmer Stuffing, Quick Wrists, Neat Stitches, Static Cling, Deeper Breath, Corner Hit, Long Pillowcase.
7. Sechs Töne: Schlag, WHUMP, Platzen, Sammeln, Kasse, Wecker. Speichern nach jeder Nacht. Knopf für stumm.

**Tests:** Spielregeln ohne Bild (Schaden, Zeit, Kauf, Speichern und Laden). Ein automatischer Spieler schafft 10 Nächte ohne Fehler. Selbst durchgespielt mit Screenshots von Nacht, Werkstatt und Decke. 60 Bilder/s bei 60 Gegnern.

**Fertig, wenn:** Vom Laden bis zum ersten Treffer vergehen unter 5 Sekunden, die erste Nacht braucht keinen Text, der erste Kauf kommt vor 45 Sekunden, Nacht 5 fühlt sich spürbar stärker an als Nacht 1, und nichts sieht nach Platzhalter aus.

## A · Das Spielgefühl festigen

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 2 | **Schlag perfektionieren** | Ausholen, Treffer, Nachschwung; Halt und Wackeln einstellbar; Zielhilfe zum dichtesten Haufen | Treffer genau im sichtbaren Bogen; 100 Schläge ohne Aussetzer | Schläge ohne Zahlen und Ton trotzdem wuchtig wirken |
| 3 | **Beute und Sammeln** | Flugkurven, Verklumpen ab 80, steigende Tonhöhe beim Sammeln | Kein Flausch geht verloren; 500 Stück ohne Ruckler | Sammeln allein schon Freude macht |
| 4 | **Wecker und Zeitdruck** | Uhr als Mond am Bildrand, letzte 5 Sekunden mit Ton und Licht | Uhr stimmt auf 1/60 s; Pause hält alles an | man die Restzeit fühlt, ohne hinzusehen |
| 5 | **Falling** | Loch, Sturz, Landung; +2 s Schlaf; Ebenen 1-5 | Übergang unter 1,1 s; kein Treffer im Sturz | der Sturz der beste Moment der Nacht ist |
| 6 | **Werkstatt mit Tempo** | Stopfen, Kundenreihe, Klang je Verkauf, alles überspringbar | Erlös = Anzeige; 1 oder 1.000 Kissen brauchen gleich lang | die Werkstatt höchstens 13 s dauert und nicht nervt |
| 7 | **Die Decke** | Zoom, Ziehen, Annähen, Kaufbares leuchtet, kostenlos auftrennen | Kauf und Auftrennen ergeben exakt denselben Stand; Ansicht bleibt | Kaufen sich wie Annähen anfühlt |
| 8 | **⛳ Erste 10 Minuten** | Alle Flicken der Stufen 1-2, Nachtlicht, Tempo aus dem Modell | Echte Zeiten gegen Simulation, Abweichung höchstens 25 % | zwei Durchläufe hintereinander nicht langweilen |

## B · Erste echte Entscheidungen

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 9 | **Bounce Back** | Gegner als Geschosse, Kettentreffer | Keine Gegner außerhalb der Welt; Energie endet | man bewusst Gegner auf Gegner zielt |
| 10 | **Snooze Button** | Wahl am Wecker, Beute sichern, Treffer halbiert nur Snooze-Beute | Grundbeute nie verringert; Tastatur und Maus | die Wahl fair und jedes Mal spannend ist |
| 11 | **Erster Herrscher** | Arena auf Ebene 5, drei erkennbare Angriffe, sichere Mondperle | Automatischer Spieler gewinnt und verliert; keine Sackgasse | man nach einer Niederlage weiß, warum |
| 12 | **Mondperlen** | Perlen-Flicken, Anzeige, Starke Frets | Rückgabe zu 100 %; nie negativ | Perlen sich wertvoll, aber nie blockierend anfühlen |
| 13 | **Big Windup** | Halten lädt, Loslassen räumt den Kreis | Halten über Rundenende; Verlust des Fokus | beide Schlagarten ihren Platz haben |
| 14 | **Blanket Dash** | Rutscher durch Gegner, kurzer Schutz | Nicht durch Wände; Abklingzeit sichtbar | Ausweichen und Angreifen eins werden |
| 15 | **Knoten im Moment** | Perfect Knot mit klarem Zeitfenster | Fenster bei 30 und 144 Hz gleich | der Klick wie ein Trommelschlag sitzt |
| 16 | **⛳ Erste 20 Minuten** | Alle Flicken bis Stufe 3 außer Farben | Neuling-Test ohne Hinweise; Kaufpausen unter 2 min | jede Minute etwas passiert |

## C · Farben, Füllungen, zweite Welt

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 17 | **Midnight Pantry** | Boden, zwei Frets, Starker, klebrige Pfützen | Lesbarkeit in Graustufen; 60 Bilder/s | die Welt auf den ersten Blick anders ist |
| 18 | **Farben mischen** | Zwei Taschen, Sorten, Preise, Rezeptbuch, das sich selbst füllt | Alle Mischungen haben einen Preis; keine doppelt | Ausprobieren belohnt wird |
| 19 | **Eigene Füllung** | Rose und Honey als Waffe, Wechsel vor jeder Nacht | Wirkung je Farbe einzeln geprüft | beide Farben sich klar verschieden spielen |
| 20 | **Stammkunden** | Wünsche über mehrere Nächte, sechs gezeichnete Kunden | Jeder Wunsch erfüllbar mit dem, was offen ist | man sich auf Kunden freut |
| 21 | **Flauschregen und Knopf** | Fluff Storm, Lucky Button, eigene Töne | Häufigkeit über 10.000 Gegner geprüft | seltene Momente herausstechen |
| 22 | **Knäuel und Paraden** | Bunched Up, Fret Parade | Gegnerzahl gedeckelt; faire Lücken | dichte Haufen wie ein Geschenk wirken |
| 23 | **Zweiter Herrscher** | Neue Regel statt mehr Leben | Sieg mit jeder Füllung möglich | er sich anders spielt als der erste |
| 24 | **⛳ Erste 35 Minuten** | Alle Flicken bis Stufe 4 | Kompletter eigener Durchlauf mit Notizen | man nach 35 Minuten weiterspielen will |

## D · Dritte Welt und Automatik

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 25 | **Flooded Classroom** | Inseln, Flut in zwei Ständen, zwei Frets | Nie gefangen; Wege immer frei | Flut Taktik statt Ärger bringt |
| 26 | **Füllung Tide und Resonanz** | Welle, drei gleiche Farben | Schaden im Rahmen des Modells | man seine erste Lieblingsmischung hat |
| 27 | **Helping Paws** | Helfer stopft, später verkauft | Gleicher Erlös wie von Hand ohne Knoten-Bonus | Automatik entlastet, ohne die Hand wertlos zu machen |
| 28 | **Rag Mill** | Tausch 3:1, Vorschau | Kein Gewinn durch Hin- und Hertauschen | keine Farbe mehr übrig bleibt |
| 29 | **Federn und Druckwelle** | Feather Burst, Thunderclap, Sliding Smack | Effekte halten das 250er-Limit | Upgrades sichtbar das Bild verändern |
| 30 | **Third Pocket** | Drei Farben, erste vier Kombis | Alle Mischungen mit drei Farben gültig | Mischen zum Tüfteln einlädt |
| 31 | **Dritter Herrscher** | Nutzt die Flut | Lesbar bei vollem Effekt-Chaos | er den ersten Bogen würdig abschließt |
| 32 | **⛳ Erste Stunde** | Alle Flicken bis Stufe 6 | Echte Zeiten gegen Modell; Kaufpause unter 3 min | die Stunde sich wie 20 Minuten anfühlt |

## E · Klang, Klarheit, Sicherheit

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 33 | **Musik in Schichten** | Ruhige Werkstatt, treibende Nacht, Kombo bringt Instrumente | Kein Knacken; Übergänge im Takt | man mit Ton besser spielt als ohne |
| 34 | **Klangbild** | Varianten je Ton, Lautstärken, höchstens 12 zugleich | Pegel unter Übersteuerung bei 200 Treffern | nach 30 Minuten nichts nervt |
| 35 | **Übersicht im Chaos** | Reihenfolge, Zahlen bündeln, Transparenz, Warnungen oben | Stresstest: Nod in jedem Bild erkennbar | man Nod in einem Standbild unter 1 s findet |
| 36 | **Einstellungen** | Effekte, Wackeln, Blitze, Farbmuster, Tasten, Sprache Deutsch/Englisch | Alles mit Tastatur bedienbar; bleibt gespeichert | jeder störende Effekt abschaltbar ist |
| 37 | **Sichere Spielstände** | Drei Sicherungen, Export, Umwandlung alter Stände | Beschädigte und alte Stände laden sauber | kein Absturz Fortschritt kostet |
| 38 | **Große Zahlen** | Eigener Zahlentyp, kurze Schreibweise | Rechnen von 1 bis 10^10.000 | nichts überläuft |
| 39 | **Leistung** | Bilder-Speicher, Objekte wiederverwenden, Gitter für Treffer | 200 Gegner, 250 Teilchen, 10 min ohne Anstieg des Speichers | 60 Bilder/s stabil sind |

## F · Build-Stücke

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 40 | **Pillow Throw** | Wurf mit Rückkehr | Kissen geht nie verloren | Werfen und Schlagen sich abwechseln |
| 41 | **Snowball** | Beuteball wächst und überrollt | Wächst höchstens auf ein Fünftel des Bildes | man den Ball absichtlich lenkt |
| 42 | **Loose Threads und Tangle** | Kettenplatzen, Schaden über Fäden | Ketten enden immer; höchstens 40 Sprünge | ein Schlag das halbe Bild leeren kann |
| 43 | **Snooze-Zweig** | Five More Minutes bis Sweet Spot | Erwartungswert je Snooze berechnet | mutig und vorsichtig beide lohnen |
| 44 | **Sleepwalk und Snore Shield** | Gleiten, Schutz, Mitziehen | Schutz sichtbar; keine Unverwundbarkeit | sauberes Spielen belohnt wird |
| 45 | **Twin Pillows** | Zweite Hand mit eigener Füllung | Beide Füllungen lösen getrennt aus | das Spiel spürbar eine Stufe steigt |
| 46 | **Werkstatt-Ausbau** | Display Window, Bulk Order, Night Market | Großaufträge verlangen nur Offenes | Verkaufen eigene Strategie bekommt |
| 47 | **Shortcut Hole und Night Express** | Tiefer starten, Beute gutschreiben | Nie weniger Ertrag als zu Fuß | alte Ebenen nicht mehr aufhalten |
| 48 | **⛳ Build-Vielfalt** | Fünf verschiedene Builds im Vergleich | Schwächster schafft mindestens 70 % des besten | zwei Freunde zwei Builds verteidigen könnten |

## G · Neustart

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 49 | **Fall Deeper** | Ritual, Vorschau, Zurücksetzen | Es bleibt genau, was bleiben soll; 100 Neustarts am Stück | der erste Neustart ein Geschenk ist |
| 50 | **Night Sky** | Sternkarte, kostenlose Umverteilung | Alle Sterne erreichbar und wirksam | man vor dem Neustart schon Pläne hat |
| 51 | **Schneller Wiederaufstieg** | Pre-Stitched, Kaufhelfer, Familiar Dreams | Alte Tiefe im Modell in 20-35 min | Wiederholung sich wie Macht anfühlt |
| 52 | **Dream Twists** | Zwölf Regeln, Wahl aus drei | Jede mit jedem Build schaffbar | jeder Durchlauf eine eigene Geschichte hat |
| 53 | **Kissentypen** | Body Pillow und Pufferfish Pillow | Schaden je Typ im Rahmen; eigene Animation | ein Wechsel das ganze Spielen ändert |
| 54 | **Mehrere Füllungen** | Second Filling, acht weitere Kombis | Alle Paare automatisch durchgetestet | Kombis überraschen |
| 55 | **Reihen-Boni** | Fertige Reihen, Favourite Patch | Bonus stimmt nach Auftrennen | die Decke selbst zum Rätsel wird |
| 56 | **⛳ Erste 4 Stunden** | Drei Neustarts komplett | Eigener Zeitraffer-Lauf plus gespielte Schlüsselstellen | nach jedem Neustart etwas Neues lockt |

## H · Sammeln

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 57 | **Keepsakes: Technik** | Chancen, Pechschutz, Stick-Fortschritt | 1 Mio. Würfe treffen die Tabelle; Garantie greift | die Regeln fair und sichtbar sind |
| 58 | **Keepsakes: Odd und Rare** | Zwölf Fundstücke, Regal, Fund-Moment | Jede Wirkung einzeln geprüft | ein Fund den Puls hebt |
| 59 | **Goldränder** | Doppelte Funde verstärken, Rest wird Perlen | Kein Fund je wertlos | Doppelte freuen statt nerven |
| 60 | **Rare Breeds** | Seltene Frets mit eigenem Verhalten | Erscheinen auch bei voller Arena | man ihnen spontan nachjagt |
| 61 | **Traum-Album** | Frets, Rezepte, Funde, Rekorde | Zählt richtig nach Neustart | Lücken zum Sammeln reizen |
| 62 | **Erfolge** | 40 Ziele, die Spielweisen anstoßen | Alle erreichbar, keiner verpassbar | keiner bloß Warten verlangt |

## I · Spätere Welten

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 63 | **Vierte Welt** | Boden, zwei Frets, Regel, Farbe | Lesbarkeit; Modell | sie die ersten drei nicht kopiert |
| 64 | **Vierter Herrscher und Kombis** | Herrscher, Mischungen mit vierter Farbe | Alle Dreier-Mischungen | die neue Farbe alte Builds aufmischt |
| 65 | **Fünfte Welt** | Boden, zwei Frets, Regel, Farbe | Lesbarkeit; Modell | die Regel eigene Taktik braucht |
| 66 | **Fünfter Herrscher und Kombis** | Herrscher, Mischungen mit fünfter Farbe | Alle Dreier-Mischungen | der Kampf in Erinnerung bleibt |
| 67 | **Sechste Welt** | Boden, zwei Frets, Regel, Farbe | Lesbarkeit; Modell | sie wie ein Finale wirkt |
| 68 | **Sechster Herrscher** | Finale des ersten großen Bogens | Mit jedem Kissentyp schaffbar | man danach erst recht weiterspielt |
| 69 | **Endlose Tiefe** | Gemischte Welten, 24 Regeln | 1.000 zufällige Nächte ohne Fehler | Ebene 40 noch überrascht |
| 70 | **⛳ Erste 10 Stunden** | Gesamte Kurve prüfen | Drei Spielertypen im Modell, Stichproben gespielt | keine Stunde ohne neues Ziel bleibt |

## J · Langzeit

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 71 | **Späte Flicken I** | Erste Hälfte der Rückseite | Jede Wirkung einzeln; Effekt-Limit | sie wirklich anders spielen lassen |
| 72 | **Späte Flicken II** | Zweite Hälfte der Rückseite | Zusammenspiel mit den fünf Builds | Eskalation sichtbar explodiert |
| 73 | **Zweite Fortschritts-Ebene** | Ritual, Währung, Upgrades | Bleibt und verschwindet genau nach Plan | sie Regeln ändert, nicht nur Zahlen |
| 74 | **Eigene Nächte** | Baukasten aus Welt, Regel, Starken | Keine unlösbare Nacht; keine Endlos-Ausbeute | man eigene Lieblingsnächte baut |
| 75 | **Wochen-Traum** | Feste Regel je Kalenderwoche, ohne Server | Gleiche Woche = gleiche Nacht; nachholbar | er lockt, aber nichts Verpasstes bestraft |
| 76 | **Fabled und Once in a Dream** | Neun späte Fundstücke | Extremfälle mit allen Builds | jeder Fund ein neues Build eröffnet |
| 77 | **Weitere Welten und Geschichte** | Zusatzwelten, Kundenszenen, freiwilliges Ende | Überspringbar; Endlosspiel bleibt offen | die Geschichte berührt, ohne aufzuhalten |
| 78 | **⛳ 100-Stunden-Prüfung** | Volle Simulation, Grenzen nachziehen | Kaufpause höchstens 6 min; Tiefe wächst stetig | auch Stunde 100 ein Ziel hat |

## K · Handy und Abschluss

| Nr. | Ziel | Aufgaben | Tests | Fertig, wenn … |
|---|---|---|---|---|
| 79 | **Fingersteuerung** | Ziehen, Halten, Wischen; Daumen verdeckt Nod nicht | Emulierte Handys hochkant und quer | Handy-Spieler gleich weit kommen wie am PC |
| 80 | **Kleine Bildschirme** | Decke, Werkstatt, Einstellungen fürs Handy | Ab 360 px Breite; Knöpfe ab 44 px | nichts gezoomt werden muss |
| 81 | **Controller** | Alle Absichten, schnelle Decken-Navigation | Vollständige Runde ohne Maus | die Decke flott bedienbar ist |
| 82 | **Installierbar und offline** | Startbild-Symbol, läuft ohne Netz | Offline-Start; Aktualisierung ohne Verlust | es sich wie eine App anfühlt |
| 83 | **Feinschliff** | Titelbild, Übergänge, leere Zustände, Texte | Jeder Bildschirm als Screenshot geprüft | kein Bildschirm abfällt |
| 84 | **Endprüfung** | Frischer Durchlauf, alte Stände, mehrere Browser | Alle Tests; Fehlerliste leer | ein Fremder ohne Hilfe eine Stunde spielt |

