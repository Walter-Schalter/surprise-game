# ART STYLE – Thump Till Dawn

**Leitsatz:** Ein handgenähtes Bilderbuch bei Nacht. Der Boden schläft, die Figuren sind wach.

Probe ansehen: `art-probe/index.html` über einen lokalen Server öffnen (`python3 -m http.server` im Ordner). `?t=5.1&still` hält ein Bild an.

## 1. Farben

| Rolle | Farbe | Regel |
|---|---|---|
| Tinte (alle Konturen) | `#1e1630` | dunkles Violett, nie reines Schwarz |
| Boden | `#6b6588`, `#655f83`, `#6f6489`, `#696690`, im Spiel 30 % Tinte darüber | matt, wenig Kontrast, höchstens 25 % Sättigung |
| Mütze / Mond | `#ffbe2e`, Streifen `#f0832e`, Mond `#fff3a8` | Senfgelb gehört **nur** Nod, der Uhr und großen Zahlen |
| Mantel / Schal | `#4a63c4` / `#e8574e` | |
| Kissen | `#fff6e2`, Streifen `#6fa8d8` | hellste Fläche im Bild |
| Sockodile | `#ff5f4a` mit `#fff0cf`, Bund `#1fb5a8` | |
| Grumbun | `#25c9bd`, Ohren `#ff8fb0` | |
| Beute Rose | `#ff7fa6`, Schatten `#d0628f` | jede Welt genau eine Beutefarbe plus eigenes Muster |
| Schatten auf Figuren | Violett oder Rosa, multipliziert | nie Grau oder Schwarz |

Gegner nutzen kräftige Farben ab 70 % Sättigung, der Boden nie. Probe: In Graustufen muss jede Figur noch vom Boden abstehen.

## 2. Konturen
- Pinselstrich mit wechselnder Stärke: oben links dünn, unten rechts dick. Bei Figuren 5-6 px, innen 2,5-4 px (bei 1280 × 720).
- Die Linie „atmet“: Alle 1/7 s wechselt sie zwischen drei leicht verschiedenen Fassungen. Abschaltbar.
- Boden und Deko haben dünnere, blassere Linien. Vordergrund bekommt 9 px und bleibt dunkel.

## 3. Formen
- Ein Umriss, ein Gedanke. Jede Figur muss als schwarzer Fleck erkennbar sein.
- **Nod:** kleiner Körper, viel zu lange Zipfelmütze mit Mond, Kissen größer als er. Der Zipfel hinkt jeder Bewegung nach.
- **Frets** sind Alltagsdinge, die schlecht geträumt haben: Strumpf mit Knopfaugen und Wäscheklammer-Beinen, Staubknäuel mit Hasenohren. Nie allgemeine Schleime, Pilze oder Skelette.
- Kein reiner Kreis, kein gerades Rechteck. Alles wirkt genäht, gestopft oder geschnitzt.

## 4. Licht
- Zwei harte Stufen: Grundfarbe und Schattenkante unten rechts, dazu ein schmales Licht oben links. Keine weichen Verläufe auf Figuren.
- Warmer Lichtkreis um Nod, dunkelvioletter Bildrand. Jeder Körper hat einen Bodenschatten mit ein paar Schraffuren.

## 5. Schrift
- Eigene, aus Strichen gezeichnete Buchstaben: runde Enden, leicht verdreht, dicke Tintenkontur, zwei Farbstufen. Zahlen weiß, WHUMP gelb-orange.
- Längere Texte in einer gut lesbaren Systemschrift, mindestens 16 px.

## 6. Bewegung

| Moment | Zeit | Regel |
|---|---|---|
| Schlag | 0,40 s: 30 % ausholen, 20 % durchziehen, 50 % nachschwingen | Körper lehnt sich mit |
| Treffer | Halt 0,06 s, WHUMP 0,13 s | weißer Umriss, Quetschung 25-34 %, Rückstoß, Federn |
| Zahl | 0,8 s, WHUMP 1,15 s | springt auf 134 %, steigt, verblasst |
| Platzen | Wolken 0,5-0,8 s | erst wachsen, dann schrumpfen, nie nur ausblenden |
| Beute | Bogen 0,34 s, liegen, dann Flug 0,42 s zu Nod | nacheinander im Abstand von 0,055 s, Zähler hüpft |
| Bildwackeln | 6 px, WHUMP 15 px | klingt in 0,2 s ab, abschaltbar |

## 7. Verboten
Verläufe als Lückenfüller, Emojis als Bilder, gleichmäßig dicke Linien, graue Schatten, halb durchsichtige Figuren, Effekte über Nods Gesicht, mehr als zwei knallige Farben pro Gegner.

## 8. Ehrliches Urteil zur Probe
- **Reicht für das Spiel:** Figuren, Treffer, Beute, Boden und Anzeigen funktionieren als Code-Grafik und bleiben auf jeder Auflösung scharf. Für den Bau sind keine Bilddateien nötig.
- **Stärker als erwartet:** Silhouetten, Federwolke, Stoffwelt.
- **Schwächer als von Hand gemalt:** Kunden-Porträts, große Herrscher und das Titelbild. Dort hilft ein gemaltes Bild am meisten. Prompts stehen unten; sie sind freiwillig.
- **Vergleich mit Chef Knight:** Am 28.12.2026 mit allen sechs [Steam-Bildern](https://store.steampowered.com/app/4304930/Chef_Knight/) verglichen.
  - **Mindestens gleichauf:** Konturen, Silhouetten, Farbkontrast, Treffer-Wucht, eigener Charakter der Figuren.
  - **Das Vorbild war besser:** Der dunklere Boden lässt Gegner stärker leuchten. Die Figuren sind viel kleiner (Held rund 9 % der Bildhöhe), dadurch passt eine Menge ins Bild. Die Küche ist reich eingerichtet; unsere Werkstatt gibt es noch gar nicht.
  - **Daraus gemacht:** `art-probe/crowd.html` zeigt Nod mit 24 Gegnern in echter Spielgröße (Körper und Mütze rund 16 % der Bildhöhe) auf dunklerem Boden. Alles bleibt gut lesbar. **Diese Größe und dieser Boden gelten für das Spiel**, die große Szene nur für Nahaufnahmen.
  - **Noch nicht bewiesen:** viele Gegner in Bewegung mit allen Effekten sowie Werkstatt und Decke als Bild. Verglichen wurden Standbilder, kein Video.

## 9. Gemini-Prompts (freiwillig, nur für diese vier Bildarten)

Vor jeden Prompt setzen:
> Hand-drawn 2D game art, storybook night mood, bold dark-violet brush outlines (#1e1630) with varying thickness, thicker on the lower right. Flat colors with exactly one hard shadow step in violet and a thin highlight on the upper left. Everything looks sewn, stuffed or carved. No gradients on characters, no text, no logos, original characters only.

1. **Titelbild (16:9):** „A tiny night watchman with a round peach face, a far too long mustard-yellow striped nightcap ending in a small crescent moon, a cobalt-blue coat and red scarf, leaps from the left swinging a huge cream pillow with light-blue stripes. Facing him: an angry coral-and-cream striped sock monster whose teal cuff is a toothy mouth, with two mismatched button eyes and clothespin legs. White feathers burst between them. Matte dusty-violet patchwork cloth floor, giant sock drawer in the background. Empty calm area in the upper third for a title.“
2. **Kunden-Porträts (1:1, einfarbiger Hintergrund #ff00ff):** „Bust portrait of a sleepless night-market customer: [an elderly owl lady with curlers and a teacup / a lanky baker with flour on his nightshirt / a small ghost child hugging a lamp]. Tired heavy eyelids, kind expression, three-quarter view, isolated on flat magenta background #ff00ff, full silhouette visible, no cropping.“
3. **Herrscher von Welt 1 (1:1, Hintergrund #ff00ff):** „A huge laundry-basket creature, top-down three-quarter view, woven wicker body, a mouth full of tangled striped socks, two washing-machine-door eyes, small bent clothes-hanger arms, coral and teal accents, isolated on flat magenta background #ff00ff, full silhouette, readable when small.“
4. **Werkstatt-Hintergrund (16:9):** „Cozy night workshop inside an opened sewing box, seen from slightly above. Wooden counter across the lower third, shelves with fabric rolls and thread spools, one warm lantern, crescent moon through a round window, muted violet and brown palette, empty counter and calm center, no characters.“
