# Umbau Dachboden, Bilder (Chat 02) – Zweig `claude/art-02`
Lies zuerst: Feedback oben in `WISHES.md`, `REWORK.md` Schritt 1a und 1c, `design/CHEF_KNIGHT_NOTES.md` Abschnitte 2 und 6. Der Besitzer findet unsere Designs zu wenig handgemacht. Das hier ist sein neuer Hauptort, er muss großartig aussehen. **Prinzipien übernehmen, nichts nachzeichnen.** Keine fremden Bilder laden oder speichern, alles entsteht im Code wie bisher.
Deine Datei: neu `game/art/loft.js` (gern aufgeteilt in `loft-*.js`) und eine Probeseite `art-probe/loft.html`. Sonst nichts ändern. Vorhandene Figuren (Nod, Gäste aus `home/guests.js`, Helfer) nutzen.

Der Dachboden ist eine Seitenansicht, **2200 × 720** Einheiten groß, die Kamera zeigt davon je nach Gerät rund 1000 bis 1300 × 560. Nod ist hier rund 130 Einheiten hoch. Der Gehweg liegt bei y = 560 bis 640, die Füße meist bei y = 600.
Schnittstelle (2D-Canvas, Ursprung einer Station = Boden in ihrer Mitte):
- `drawLoft(c)` zeichnet den festen Hintergrund einmal: Dachbalken, Bretterwand, Boden, Fenster mit Mond, Krimskrams. Jedes Brett anders.
- `SPOTS = { stall:300, junk:640, bench:930, sewer:1190, quilt:1560, bed:1960 }` (x-Mitten, genau so ausführen)
- `drawStall(c, t)`, `drawStallFront(c, t)` (Tresen, vor Nod), `drawJunk(c, t, stage)` (0 = Gerümpel unter einer Plane, 1 = fertige Packkiste), `drawBench(c)`, `drawSewer(c, t, work)` (work 0..1 = wie stark sie rattert), `drawQuilt(c, t, news)` (Decke an der Wand, news = etwas ist kaufbar), `drawBed(c, t)`
- `drawFront(c)` für wenige dunkle Dinge ganz vorn, `drawLight(c, t)` für Lichtinseln, Staub und dunkle Ränder
- `pillowFlat(c, name)`: ein Kissen flach von der Seite, etwa 64 × 18, gut stapelbar und je Rezept unterscheidbar (mindestens die ersten vier Rezepte eigens, Rest aus den Farben der Stoffe)
Stil: gleiche Handschrift wie Nod (feine **farbige** Kontur, zwei bis drei Töne, runde Formen), dunkler ruhiger Hintergrund, helle satte Stationen, warmes Licht aus echten Quellen, jede Station mit kleiner Geschichte, nichts gerade wie mit dem Lineal. Der Marktstand ist das größte und einladendste Ding.
**Schnell zuerst:** Nach dem ersten brauchbaren Stand aller Funktionen sofort pushen und melden, damit ich einbauen kann, danach verfeinern. Eigene Bilder in 915×412 und 1280×720 kritisch ansehen und überarbeiten. Bewegtes muss flüssig bleiben: Festes nur einmal zeichnen.
