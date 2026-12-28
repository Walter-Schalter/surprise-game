# Thump Till Dawn – für alle, die hier bauen

Start: `python3 -m http.server` in `game/`, dann `index.html`. Zusätze: `?new` frischer Stand, `?bench` Gerätetest, `?speed=3` schneller.
Tests: `node --test game/test/*.test.mjs` und `node design/check.mjs`. Tempo im echten Spiel: `node game/test/bot.mjs 30 0.6` (Minuten, Können). Automat im Browser: `import('./test/play.js').then(m => m.start(app))`.

## Grenzen zwischen den Teilen
| Ordner | Inhalt | Kennt |
|---|---|---|
| `core/` | Daten, Werte, Speichern, Eingabe, Grafikchip, Ablauf | alles. Ändert nur der Orchestrator |
| `fight/` | Regeln einer Nacht, **kein Bild, kein DOM, kein Math.random** (nur `N.rnd`) | `core/data`, `core/rng` |
| `art/` | Figuren, Räume, Darstellung | liest `N`, ändert es nie |
| `home/` | Werkstatt, Decke. Regeln in `workshop.js`, Bild in `*-ui.js` | `core/`, `art/` für Symbole |
| `sound/` | Töne, alle im Code erzeugt | nur Ereignisse |

- **Ereignisse:** Der Kampf meldet alles über `N.ev.push({ k:'name', x, y, … })`. Bild (`V.events`), Ton (`sound.events`) und Anzeige reagieren darauf. Unbekannte Namen werden ignoriert, deshalb können Teile unabhängig voneinander entstehen.
- **Werte:** Flicken wirken nur über `derive()` in `core/stats.js`. Gekaufte Stufe eines Flickens: `S.has.w6 || 0`. Ein Flicken erscheint erst, wenn seine Kennung in `BUILT` steht. Der Test verlangt, dass jeder gebaute Flicken etwas verändert.
- **Figuren** werden einmal ins Sammelbild gezeichnet (`art/sprites.js`) und danach nur bewegt. Nie je Bild neu zeichnen. Ursprung = Boden zwischen den Füßen.
- **Maße:** Spielfläche 1280 × 720, Figuren mit 0,84. Der Raum reicht über die Spielfläche hinaus (`EDGE`).
- **Texte** deutsch, Eigennamen englisch. Einfache Wörter. Keine Emojis als Bilder. Knöpfe mindestens 44 px, alles muss mit Finger und Maus gehen.
- **Prüfen:** 1280×720 und 915×412 (Handy quer). Bilder selbst kritisch ansehen, Maßstab ist `ART_STYLE.md`.
