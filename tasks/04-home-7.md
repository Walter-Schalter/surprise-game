# Aufgabe 04, Teil 7: Werkstatt für Welt 5
Nur für Entwickler, dem Besitzer nichts davon erzählen. Hinter `TTD_WORLDS=5`, `WORLDS` unverändert.

- [x] Flicken T und F ab Ebene 100: nur `t26` und `f25`, beide reine Zahl-Flicken. Sie wirkten schon, neu ist nur ein Test.
- [x] Fünf Kunden (`home/guests.js`), einer je fünf Ebenen ab 100.
- [x] Fünf Stücke (`home/decor.js`): 105 Wetterhahn, 110 Taschenuhr, 115 Ladenglocke, 120 Seidenlaterne, 125 Erstes Licht.
- [x] Album: Stoffseiten, je 25 Ebenen fünf Stoffe und das größte Kissen (`clothOf`).
- [x] Stoff-Texte und First-Filling-Karte für Springs, Velvet, Bells, Silk, Starthread (`dmg`, `more`).
- [x] Entwurf für das Ende: `tasks/ende.md`.

## Entscheidungen
- Der Tisch ist voll. Deshalb stehen nur zwei Stücke darauf, eins hängt am Regal, zwei sind im Fenster zu sehen. Das Fenster erzählt so, dass es Morgen wird.
- Album-Seiten zu Stoffen gab es noch nicht. Sie zeigen nur Bekanntes, spätere Seiten fehlen ganz. Sie könnten auch früher kommen: In `clothOf` steht die Grenze `worlds < 5`.
- `home7.test.mjs` rechnete noch mit dem Zehnfachen und schlug auf dem Hauptzweig fehl. Test und Werkstatt-Zeile sagen jetzt das Vierfache.

## Geprüft
- Alle Tests mit zwei, drei, vier und fünf Welten. Ab vier schlägt nur der Kampf-Test „leafling“ fehl.
- Werkstatt und Album angesehen bei 1280×720, 915×412 und 740×360, mit Platzhaltern für die neuen Frets.
- Nicht geprüft: Nacht in Welt 5, neue Kunden im laufenden Verkauf (nur einzeln gezeichnet), echtes Handy, Klang.

## Wünsche
- **Kampf:** Velvet zeigt auf der Karte „Dämpfung“ aus `dmg` und `more`. Ist damit etwas anderes gemeint, bitte melden.
- **Bilder:** `FABRIC` und Beutestücke der fünf Stoffe fehlen noch, bis dahin schlichte Kissen.
