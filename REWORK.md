# REWORK – Umbau nach dem ersten Ausprobieren (28.12.2026)

Grundlage: Feedback oben in `WISHES.md`, Beobachtungen in `design/CHEF_KNIGHT_NOTES.md` (nur offizielles Material, kein ganzer Durchlauf). Prinzipien übernehmen, keine Bilder, Figuren oder Texte.

**Erst Schritt 1 mit Ebene 1 bis 10 richtig gut, der Besitzer probiert es aus, dann erst weiter.**

## Schritt 1a: Der Dachboden, ein Ort zum Laufen (ersetzt den Werkstatt-Bildschirm)
Seitenansicht, Nod läuft links und rechts, Kamera folgt, rund 1,35-mal näher als nachts. Weg etwa 23 Figurenbreiten, 4 bis 5 s.
Von links nach rechts: **Marktstand** mit Kundenschlange, **Gerümpel unter einer Plane** (wird später die Packkiste mit Helfer), **Ablagebank**, **Nähmaschine**, **Decke an der Wand** (Skilltree), **Bett** (Start der Nacht).
1. Nähmaschine: hinstellen, Knopf halten. Stoffe fliegen einzeln aus dem Sack hinein, fertige Kissen landen als Stapel auf der Bank.
2. Bank: halten, die Kissen springen auf Nods Kopf. Der Turm biegt sich beim Laufen und schwingt nach.
3. Marktstand: halten, Kissen hüpfen auf den Tresen, Kunden nehmen sie und gehen, Winks steigen auf, der Zähler rollt hoch.
4. Decke ansehen, Flicken kaufen, ins Bett. Eine Runde darf anfangs 15 bis 25 s dauern, das Halten wird beim Halten schneller. Vorhandene Helfer-Flicken nehmen später Handgriffe ab.
Bedienung: Handy Daumen links laufen, großer Knopf rechts zum Halten. PC Pfeile oder A/D und E oder Maus. Die Verkaufsregeln in `workshop.js` bleiben, nur der Ablauf wird gespielt.

## Schritt 1b: Der Kampf
- **Kegel:** blass vor Nod, dauernd sichtbar, füllt sich bis zum Schlag. Der Schlag kommt von selbst, am Anfang etwa jede Sekunde. Wer im Kegel steht, bekommt einen weißen Rand. Kein Treffer außerhalb des Kegels.
- **Raum:** ganzer Raum im Bild, kleiner im Verhältnis zu Nod, quer in höchstens 4 s. Mauseloch in der **Mitte**.
- **Menge:** gleich zu Beginn 20 bis 30 langsame Frets, locker verteilt, mit Nachschub. Nötige Frets steigen deutlich, eigene Flicken senken sie. Eine Ebene ist am Anfang schwer und wird mit Flicken immer leichter.
- **Angriffe:** wenige Angreifer gleichzeitig, großes „!“ und Fläche am Boden mit genug Vorlauf. Ein Treffer zeigt, wer ihn gemacht hat.

## Schritt 1c: Verständlichkeit und Optik
- Jeder Flicken sagt in einem einfachen Satz, was er tut, mit Vorher und Nachher.
- Handgemacht: Unikate statt Muster, farbige feine Konturen, zwei bis drei Töne, warme Lichtinseln, ruhiger dunkler Boden, Anzeigen neben statt über dem Spielfeld. Spätes Effekt-Chaos vermeiden.

## Danach, erst nach dem Ausprobieren
Tempo neu eichen (alle Werte ab Ebene 1 ändern sich), die übrigen Räume und Welten auf denselben Stand bringen, die späteren Werkstatt-Sachen (Helfer, Aufträge, Prachtkissen) auf den Dachboden holen.

## Festlegungen nach dem Video (28.12.)
- **Kegel** wie gemessen, Grundtakt 1,3 s. PC: Maus zielt. Handy: linker Daumen läuft, Kegel zeigt in Laufrichtung; wer rechts zieht, zielt frei.
- **Erste Nacht:** Raum mit rund 10 Sorgen, wenig Nachschub, jede braucht 3 Schläge, keine Angriffe auf Ebene 1 und 2. Die Uhr beginnt nach der ersten Besiegten.
- **Nötige Besiegte:** Ebene 1: 16, 2: 24, 3: 30, 4: 36, 5: 42, danach +3 je Ebene bis 60. Flicken senken die Zahl und bringen mehr Sorgen in den Raum: Am Anfang bleibt man hängen, später rauscht man durch.
- **Erste Flicken:** Kraft (3 → 2 → 1 Schläge), Reichweite, Nachschub, Zeit, Anzahl. Preise so, dass jeder Besuch 1 bis 3 Käufe bringt.
- **Dachboden als kleine Fabrik:** Stoff einwerfen geht schnell, die Maschine näht dann allein, am Tresen kaufen die Kunden allein. Das läuft auch weiter, während man an der Decke steht.
- **Neues Rezept** wird groß gefeiert (eigene Gestaltung: ein Kissen plumpst ins Bild).
