# ART STYLE – Thump Till Dawn

**Leitsatz:** Ein altes Bilderbuch bei Kerzenlicht. Runde, ruhige Figuren aus einem Guss, jede mit genau einer Idee.

Probe: `art-probe/index.html`, `art-probe/nod.html` über einen lokalen Server öffnen. Bilder: `figures.png`, `preview.png`, `nod.png`. Verworfen wurde am 28.12.2026 der frühere Stil: zu kantig, zu bunt, zu zusammengewürfelt.

## 1. Farben
| Rolle | Regel |
|---|---|
| Figuren | 2-3 gedämpfte Farben, nie Neon |
| Konturen | dunkler Ton der **eigenen** Farbe, nie Schwarz, nie eine Farbe für alles |
| Boden und Wände | dunkles, warmes Holz, wenig Kontrast; Figuren sind immer heller als ihr Untergrund |
| Licht | Kerzengelb `#ffdf8e`. So hell leuchten nur Nods Augen, Kerzen und der Ausgang |
| Nod | Mütze `#74608a`, Mantel `#7f7091`, Schal `#d08f45`, Rand `#cdbba3`, Gesicht `#2a2236` |

## 2. Formen
- Aufgebaut aus runden, einfachen Körpern. Gleichmäßige, dünne Kontur von etwa 3 px bei Spielgröße.
- **Ein Umriss, eine Idee.** Teile, die zusammengehören, sind eine Form. Ein Mützenzipfel wächst aus der Mütze und wird nicht angesetzt.
- Genau eine Schattenfläche unten rechts, genau ein Glanzpunkt oben links.
- Gegner haben kleine Punktaugen und höchstens einen kleinen Mund. Sie sind niedlich, nicht gruselig.

## 3. Nod, der müde Wanderer
Gesicht im Schatten der Mütze, schwere Lider, leuchtende Augen, geflickte violette Zipfelmütze, orange gestreifter Schal, der nach hinten weht, Streifenkissen. **Mütze 6a gilt** („okay“), der Feinschliff folgt im Design-Chat. In `figures.png` und `preview.png` ist noch der alte Held zu sehen. Zipfel und Schal hinken jeder Bewegung nach. Müde schaut er immer; bei WHUMP reißt er kurz die Augen auf.

## 4. Frets
Dust Bunny, Sockling, Woolly, Downling, Buttonbug sind abgenommen („süß“) und bleiben. Stärkere Fassungen behalten Umriss und Farbe und bekommen kleine Zusätze: Flicken, Mützchen, Schramme, dunklerer Ton, bis 15 % größer. Neue Frets müssen neben diesen fünf aussehen wie Geschwister.

## 5. Bewegung

| Moment | Zeit | Regel |
|---|---|---|
| Schlag | 0,40 s: 30 % ausholen, 20 % durchziehen, 50 % nachschwingen | Körper lehnt sich mit |
| Treffer | Halt 0,06 s, WHUMP 0,13 s | weißer Umriss, Quetschung 25-34 %, Rückstoß, Federn |
| Zahl | 0,8 s, WHUMP 1,15 s | springt auf 134 %, steigt, verblasst |
| Platzen | Wolken 0,5-0,8 s | erst wachsen, dann schrumpfen, nie nur ausblenden |
| Beute | Bogen 0,34 s, liegen, dann Flug 0,42 s zu Nod | nacheinander im Abstand von 0,055 s, Zähler hüpft |
| Bildwackeln | 6 px, WHUMP 15 px | klingt in 0,2 s ab, abschaltbar |

## 6. Schrift
Runde, dicke Zahlen mit dunkler Kontur. Längere Texte in einer gut lesbaren Schrift, mindestens 16 px.

## 7. Verboten
Zackige Formen, Neonfarben, weiche Verläufe auf Figuren, Emojis als Bilder, zusammengesteckte Einzelteile, mehr als eine Idee pro Figur, Effekte über Nods Gesicht.

## 8. Ehrliches Urteil
- **Gut:** Figuren wirken wie aus einer Hand, bleiben auch bei 70 Gegnern lesbar, sind auf jeder Auflösung scharf.
- **Offen:** Bisher sind es Standbilder und eine einfache Szene. Lauf- und Schlagbewegungen des neuen Nod, Werkstatt und Decke gibt es noch nicht als Bild.
- **Eigenständigkeit:** Dunkles Gesicht mit leuchtenden Augen gibt es auch bei anderen Spielfiguren. Schwere Lider, Zipfelmütze, Schal und Kissen halten Abstand; ein spitzer Zauberhut ist deshalb tabu.

## 9. Gemini-Prompts (freiwillig)
Vor jeden Prompt setzen:
> 2D game art, old storybook by candlelight, round simple shapes, thin even outline in a darker tone of each object's own color, muted palette with 2-3 colors per character, exactly one flat shadow shape on the lower right and one small highlight on the upper left. No gradients on characters, no neon, no text, no logos, original characters only.

1. **Titelbild (16:9):** „A tiny sleepy wanderer, face hidden in dark shadow with two half-closed glowing yellow eyes, slouchy patched purple nightcap with a pale pompom, orange striped scarf blowing behind him, holding a big cream pillow with light-blue stripes. Around him small cute dust bunnies, a sock creature and a yarn ball creature. Dark wooden bedroom floor seen from mouse height, warm candles, glowing mousehole in the skirting board. Calm empty area in the upper third for a title.“
2. **Kunden-Porträts (1:1):** „Bust portrait of a sleepless night customer: [an elderly owl lady with curlers and a teacup / a lanky baker in a nightshirt / a small child hugging a lamp]. Tired kind eyes, isolated on flat magenta background #ff00ff, full silhouette visible.“
3. **Werkstatt (16:9):** „Cozy night workshop inside an opened sewing box, wooden counter across the lower third, shelves with fabric rolls and thread spools, one warm candle, muted browns and purples, empty counter, no characters.“
