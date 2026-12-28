# 03 · Kampf & Effekte
**Deine Dateien:** `game/fight/`, `game/sound/`, `game/test/bot.mjs`, neue Tests `game/test/fight.test.mjs`, `tasks/03-fight.md`. **Ausnahme:** In `game/core/stats.js` darfst du Kennungen in `BUILT` eintragen und benannte Werte am Ende von `derive` ergänzen, sonst nichts.
**Ziel:** Jede Nacht fühlt sich weich, wuchtig und fair an. Der genaue Text jedes Flickens steht in `game/core/data.js`; Spielregel und Text müssen übereinstimmen, je Flicken ein Test.

1. **Big Windup (w6):** `I.charge` halten lädt 0,7 s auf, Loslassen schlägt rundum. Feld `nod.charge` 0..1, Ereignisse `charge`, `spin {x,y,r}`.
2. **Blanket Dash (d5):** `I.dash` kurzer Rutscher durch Gegner, kurz unverwundbar, 1,4 s Pause. Feld `nod.dash`, Ereignis `dash`.
3. **Snooze Button (s1), s3:** Klingelt der Wecker und `s1` ist gekauft, kommt Phase `ring` (3 s, Ereignis `ring`). `I.snooze` hängt `S.snoozeTime` Sekunden an, Beute ×1,5 auf alles in der Snooze-Zeit, `N.snooze = { n, left, bag }`. Ein Treffer weckt: Beute der Snooze-Zeit weg und 25 % der Nacht dazu. Ereignisse `snooze`, `snoozeLost`, `snoozeWon`. Ohne Reaktion endet die Nacht normal.
4. **f3 Lucky Button** (Ereignis `lucky`), **n2 Big Frets**, **f5 Fluff Storm** (Ereignis `storm`), **n3 Bunched Up**, **w8 Double Tap**.
5. **Getragenes Kissen:** `N.wear` ist ein Material oder später eine Liste. Fluff wirkt schon. Sock: Treffer wickelt ein (Gegner kurz langsam), Wool: Fäden ziehen getroffene Gegner zusammen, dazu später Feather und Button. Regeln in `GAME_PLAN.md`.
6. **Frets je Art eigenes Verhalten** nach `GAME_PLAN.md`: bisher teilen alle denselben Ablauf mit anderen Zahlen.
7. **Treffergefühl:** Trefferhalt, Rückstoß, Serien. Keine Verzögerung der Steuerung, der Trefferhalt darf sich bei vielen Treffern nicht aufschaukeln.
8. **Ton:** Klänge weicher und satter, kein Piepsen, Wiederholungen leicht verändert. Ruhige Schlaflied-Musik im Code erzeugt, die mit der Tiefe Schichten dazubekommt; `S.music(level)`.
9. Der Automat (`bot.mjs`) nutzt die neuen Fähigkeiten. Ziel für Können 0,6: Ebene 6 nach 10–18 Minuten, Ebene 10 nach etwa 30. Meldet Abweichungen ehrlich, Preise und Leben ändert nur der Orchestrator.

## Stand (Kampf-Chat, fertig)
- [x] 1 Big Windup · [x] 2 Blanket Dash · [x] 3 Snooze Button mit Warm Side
- [x] 4 Lucky Button, Big Frets, Fluff Storm, Bunched Up, Double Tap
- [x] 5 Kissen Fluff, Sock, Wool, Feather, Button (auch mehrere zugleich)
- [x] 6 Eigenes Verhalten je Fret · [x] 7 Treffergefühl · [x] 8 Klänge und Schlaflied
- [x] 9 Automat nutzt Rundumschlag, Rutscher und Snooze (Tempo weicht ab, siehe unten)

### Geprüft
- `node --test game/test/*.test.mjs`: 45 Tests laufen (je Flicken und Kissen mindestens einer). `node design/check.mjs`: in Ordnung.
- Probeweise mit `claude/art-02` und `claude/home-04` (Zwischenstände) zusammengeführt: keine Konflikte, 54 Tests laufen, im Browser keine Fehler.
- Browser 1280x720 und 915x412: Start über den Titelknopf, Nacht, Knäuel, Klingeln, Snooze, Werkstatt.
- Regel-Schritt mit allen Flicken auf Ebene 24 (bis 70 Frets): im Mittel 0,025 ms, höchstens 0,5 ms.
- Klänge offline im Browser gerechnet: keine ungültigen Werte, alle zugleich Spitze 0,69 (kein Übersteuern).

### Nicht geprüft
- **Wie es klingt, habe ich nicht gehört.** Nur Pegel und Fehlerfreiheit sind gemessen.
- Kein echtes Handy, kein Controller, kein Mensch am Spiel: Gefühl von Trefferhalt, Aufladen und Rutscher ist ungetestet.

### Tempo, gemessen mit `bot.mjs`, Können 0,6, 7 Startwerte
| | Ziel | Median | Spanne |
|---|---|---|---|
| Ebene 6 | 10–18 min | 9,2 min | 8,7–11,5 |
| Ebene 10 | etwa 30 min | 21,6 min | 20,5–23,8 |

Ohne alle neuen Kampf-Flicken: Ebene 6 nach 8,9 min, Ebene 10 nach 25,6 min. Der Rundumschlag ist schon von 3- auf 2,2-fachen Schaden gesenkt. Mehr Leben hilft kaum (Ebene 10 mit 120 statt 55: 24,5 statt 21,9 min, Ebene 15 dann nicht mehr in 45 min).

### Entscheidungen
- „25 % der Nacht dazu“ ist eine Strafe: Beim Aufschrecken ist die Snooze-Beute weg und zusätzlich ein Viertel der übrigen Beute.
- Snooze: einmal je Nacht, Frets wilder, das Mauseloch bringt dabei keine Zeit, niemand springt direkt beim Aufwachen.
- Big Windup: zu früh loslassen tut nichts; beim Laden ruht der normale Schlag und Nod läuft langsamer.
- Sock und Wool: Aufgabe und Plan sagten Verschiedenes, beides ist drin. Sock wickelt ein (langsam) und zieht heran; Wool zieht Getroffene zusammen und reicht Schaden weiter.

### Felder und Ereignisse für Bild und Anzeige
- `nod.charge` 0..1, `nod.dash` 1→0 während des Rutschers, `nod.dashCd` Sekunden Pause
- `N.snooze` = `null` oder `{ n, left, bag, lost }`, `N.phase` neu: `ring`
- Fret: `slow` und `knotT` (Sekunden übrig), `knot` (Gruppe) · Beute: `lucky`, `rain`, `snz`
- `N.lint` = Fadenstücke am Boden `{ x, y, t }` (bremsen Nod)
- Ereignisse: `charge {full}`, `spin {x,y,r}`, `dash {x,y,dx,dy}`, `ring`, `snooze`, `snoozeWon`, `snoozeLost`, `alarm {late}`, `lucky`, `storm {secs}`, `double`, `combo {n}`, `wrap`, `thread {pts}`, `gust {x,y,f,len}`, `bounce {pts}`, `clank`, `flutter`

## Wünsche an den Orchestrator
1. **Tastatur kann nicht aufladen:** in `core/input.js` eine Taste für `charge` eintragen (z. B. `KeyF`).
2. **Tempo:** Ebene 10 kommt rund 8 Minuten zu früh. Hebel sind Preise oder nötige Frets, nicht das Leben.
3. **Musik-Regler** in der Pause: `set.music` (0..1), danach `app.sound.volume()` rufen (`core/pause.js`, Chat 04).
4. **Bild (Chat 02):** Noch ohne eigene Darstellung sind `thread`, `gust`, `bounce`, `wrap`/`slow` und `N.lint`. Den Faden sieht man bisher nur als kurze Staubwölkchen.
5. Für Second Pocket (t4) müssen `art/view.js` (`pillow-` + `N.wear`) und `core/main.js` eine Liste vertragen; die Kampfregeln können das schon.
