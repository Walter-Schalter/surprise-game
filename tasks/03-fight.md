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
