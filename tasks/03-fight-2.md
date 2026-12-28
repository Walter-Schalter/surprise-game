# 03 · Kampf & Effekte, zweiter Teil: Welt 1 bis Ebene 25
Dateien und Regeln wie in `tasks/03-fight.md`. Teil 1 ist abgenommen und zusammengeführt. Zuerst `claude/inspiring-einstein-0i56pt` einmischen.

**Flicken, Text = Regel, je ein Test, danach in `BUILT`:** w9 Feather Burst, w10 Thunderclap, d8 Sliding Smack, s2 Five More Minutes, d6 Second Wind, d7, w11, n5 Fret Parade, d9 Shortcut Hole (nur die Regel „welche Start-Ebenen gibt es“, als reine Funktion `starts(best, q)` in `game/fight/starts.js`), n6, n7 Loose Threads, f8 Snowball, w12, w13 Pillow Throw (`I.throw`; Feld `nod.away` = Kissen unterwegs `{x,y,r}`, solange haut Nod nicht), s4 Alarm Punch, w14, f9, w16 Combo Yawn, s5 Cold Side, d10 Counting Sheep, f11, d11 Sleepwalk, d12 Snore Shield, f7 Keen Nose (`N.nose` = Material, kommt als Vorgabe von `createNight`), f6, w7, f10 und die Endlos-Flicken bis Ebene 24.
Zahl-Flicken (Zeichen Z) brauchen nur `BUILT`, sofern ihr Wert schon wirkt.

**Danach**
1. Automat nutzt Wurf und mehrfaches Snoozen.
2. Leistung: Regel-Schritt mit 90 Frets, Snowball und Federn zugleich unter 1 ms.
3. Neue Ereignisse und Felder für die Darstellung unten in dieser Datei auflisten.
4. Messung mit Können 0,6: Zeit bis Ebene 10, 15, 20, 25 bei drei Startwerten, höchstens 180 Spielminuten. Nur melden, nicht an Preisen drehen.

## Stand (Kampf-Chat, fertig)
- [x] Alle genannten Flicken gebaut, je mindestens ein Test, in `BUILT`
- [x] 1 Automat wirft, snoozt mehrmals, nimmt Wecker und Schaf mit, rutscht durch Grüppchen
- [x] 2 Leistung · [x] 3 Liste unten · [x] 4 Messung unten

**Wichtig vor dem Veröffentlichen:** Vieles davon ist im Bild noch unsichtbar (Wunsch 1). Der Text auf der Karte stimmt, man sieht es nur nicht.

### Geprüft
- `node --test game/test/*.test.mjs`: 76 Tests laufen. `node design/check.mjs` meldet dieselben fünf Tempo-Zeilen wie der Grundzweig (bekannt, `STATUS.md`) und endet deshalb mit Fehlercode.
- Regel-Schritt mit 90 Frets, Snowball und Federn (`fight-perf.test.mjs`): im Mittel 0,13 ms, 99 % unter 0,7 ms, höchstens 1,4 ms.
- 12 volle Nächte mit allen Flicken im Automaten: jede neue Mechanik löst aus, keine kaputten Werte.
- Browser 1280x720 und 915x412x2t mit allen Flicken (auch probeweise mit `claude/art-02` zusammengeführt): keine Fehler in der Konsole.

### Nicht geprüft
- Kein Mensch am Spiel, kein echtes Handy: Wurf, Schaf, Wecker und Gleiten sind nur gerechnet, nicht gefühlt.
- Die neuen Klänge sind gemessen, nicht gehört.

### Dabei gefundene Fehler, behoben
- Wollfaden: ein Rundumschlag ins Knäuel vervielfachte den Schaden mit der Zahl der Verknoteten (hunderttausende Treffer). Jetzt je Fret höchstens ein Mitschaden je Schritt.
- f11 ist in den Daten Zeichen Z und gab heimlich +8 % Beute je Stufe. Laut Karte fallen nur Knöpfe öfter; `fight/hit.js` rechnet die Zahl wieder heraus.

### Messung, Können 0,6, höchstens 180 Spielminuten (Minuten bis Ebene)
| Automat | Startwert | 10 | 15 | 20 | 25 | weiteste |
|---|---|---|---|---|---|---|
| kauft das Günstigste | 1 | 21,5 | 39,5 | 98,2 | nicht | 22 |
| kauft das Günstigste | 2 | 21,9 | 44,1 | 107,9 | nicht | 22 |
| kauft das Günstigste | 3 | 21,8 | 40,0 | 108,2 | nicht | 22 |
| spart auf neue Mechanik | 1 | 18,5 | 56,5 | 138,2 | nicht | 21 |
| spart auf neue Mechanik | 2 | 22,3 | 58,3 | 135,6 | nicht | 22 |
| spart auf neue Mechanik | 3 | 17,1 | 60,3 | 137,9 | nicht | 21 |

- **Ebene 25 wird in 3 Stunden nicht erreicht**, ab Ebene 21 steht der Automat an.
- **w13, s4, w16, s5, d10, f11, d11, d12, n7, f8 werden in keiner Messung gekauft:** sie kosten 56 Mio. bis 2,8 Mrd., am Ende liegen rund 15 Mio. bereit. Der Automat misst diese Mechaniken also nicht mit.
- Die neuen Flicken sind nicht die Ursache der Wand: ohne sie kam Ebene 20 erst nach rund 110–125 min, Ebene 25 auch nicht.
- Sparen: `node game/test/bot.mjs 180 0.6 1 1`. Gleicher Startwert gibt jetzt gleiche Zahlen (auch die Stammkunden-Wünsche kommen aus dem Startwert). An Preisen wurde nichts gedreht.

### Entscheidungen
- s2: Stufe 1/2/3 erlaubt 2/3/4 Snoozes; die Beute zählt beim 1.–4. Mal 1,5 / 2 / 2,5 / 3-fach. Wer aufschreckt, verliert alle Snooze-Beute und ein Viertel.
- s4: In jedem Snooze steht ein Wecker im Zimmer; ihn treffen löst den Stoß aus.
- s5: Stufe = Zahl der sicheren WHUMPs je Snooze.
- d10: ein Schaf je Ebene, 0,75 s Schlaf je Stufe bei Treffer (im Mittel etwa 0,6); im Snooze nichts.
- w13: Solange das Kissen fliegt, kein Schlag und kein Aufladen.
- f7: ohne Wahl das neueste Material. n7: Nachbarn im Umkreis 130 bekommen 120 % des Lebens des Markierten.
- n5: einmal je Nacht (nach 5–9 s) 22 Frets, doppelte Beute, 60 % Leben, greifen nie an.
- d11 zieht Betäubte, Schlafende und Ruhende mit. d12 ist zu Beginn geladen.

### Neue Felder für die Darstellung
| Feld | Inhalt | gehört zu |
|---|---|---|
| `nod.away` | `null` oder `{x,y,r}` (`r` = Drehung): Kissen fliegt, **nicht mehr in Nods Hand zeichnen** | w13 |
| `N.shots` | Federn `{x,y,px,py,a,t}` | w9 |
| `N.wave` | `null` oder `{x,y,t,r}`: Welle kommt gleich | w10 |
| `N.sheep` | `null` oder `{x,y,px,py,f,p}` | d10 |
| `N.clock` | `null` oder `{x,y}`: Wecker **im Zimmer** (nicht die Glocke über Nod) | s4 |
| `N.ball` | `null` oder `{x,y,px,py,r,rot}` | f8 |
| Fret `mark` | trägt den losen Faden | n7 |
| Fret `sleep` | Sekunden Schlaf übrig | w16 |
| Fret `par` | läuft in der Parade | n5 |
| `nod.shield` | Schild geladen | d12 |
| `nod.glide` | Nod gleitet | d11 |
| `N.wind` | letzte Sekunden, schneller | d6 |
| `N.sure` | sichere WHUMPs übrig | s5 |

### Neue Ereignisse
`throw {x,y,dx,dy}`, `catch`, `feathers {x,y,n}`, `clap {x,y,r}`, `yawn {x,y,r}`, `sheep`, `sheepHit {secs}`, `clock`, `punch {x,y,r}`, `parade {x,y,dir}`, `ball`, `snore {x,y,r}`, `glide {on}`, `wind {on}`, `cold {n}`, `mark {x,y,id}`, `rip {x,y,pts}`. `hit.src` neu: `slide`, `throw`, `feather`, `ball`, `punch`, `rip`. `ring.n` und `snooze.n` zählen 1–4. Alle haben schon einen Klang.

## Wünsche an den Orchestrator
1. **Bild (Chat 02), vor dem Veröffentlichen.** Ohne Zeichnung kaum spielbar: `N.sheep` (d10), `N.clock` (s4), `mark` (n7). Unsichtbar, aber wirksam: `nod.away` (w13), `N.shots` (w9), `N.ball` (f8), `nod.shield`, `clap`, `yawn`/`sleep`, `rip`, `punch`, `snore`, `glide`, `wind`, `par`. Falls das nicht rechtzeitig kommt: diese Kennungen aus der `BUILT`-Zeile nehmen.
2. **d9 wirkt noch nicht:** die Decke baut ihre Start-Ebenen selbst. In `home/quilt-ui.js` `starts(st.best, st.q)` aus `fight/starts.js` verwenden, sonst kauft man den Flicken umsonst.
3. **f7:** eine Materialwahl in der Werkstatt, in `core/main.js` als `nose` an `createNight` geben.
4. **f11** in `core/data.js` auf Zeichen S stellen; das Herausrechnen in `fight/hit.js` schaltet sich dann von selbst ab.
5. **Tempo ab Ebene 20:** siehe Messung. Entweder neue Mechaniken viel günstiger oder mehr Einkommen, damit sie in Welt 1 überhaupt gekauft werden.
