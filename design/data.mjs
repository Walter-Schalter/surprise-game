// Einzige Quelle für alle Upgrade-Zahlen. GAME_PLAN.md-Tabellen und die Simulation lesen beide hier.
// Zeile: id|Name|Bereich|Stufe(Tier)|max. Level|Kostenfaktor pro Level|Mondperlen pro Level|braucht|Modellwirkung pro Level|Marke|Wirkung
// Marke: S = verändert das Spielgefühl, Z = Zahl, K = Komfort, X = Spoiler (nur design/SPOILERS.md)
// Modellwirkung: Schlüssel:Wert. "x" = multiplikativ (1+Wert)^Level, "+" = additiv. Mechaniken sind im Modell geschätzt.
export const TIER_COST = [0, 15, 48, 520, 6000, 7.5e4, 1.2e6, 2.2e7, 3.5e8, 6e9, 1.2e11, 3e12, 8e13];
export const BRANCHES = { W:'Wallop (Schlag)', D:'Doze (Zeit & Bewegung)', F:'Fluff (Beute)', T:'Stitchery (Werkstatt)', N:'Frets (Gegner)', S:'Snooze (Risiko)', U:'Unterfutter (spät)' };

const Q = `
w1|Firmer Stuffing|W|1|5|1.55|0|-|xdmg:.25|Z|+25 % Schlagkraft
w2|Quick Wrists|W|1|4|1.7|0|w1|xaspd:.12|Z|+12 % Schlagtempo
w3|Long Pillowcase|W|2|3|1.9|0|w1|xarea:.18|Z|+18 % Schlagbreite und Reichweite
w4|Corner Hit|W|1|4|1.9|0|w1|xdmg:.09|S|8 % Chance je Level auf „WHUMP“: dreifacher Schaden und Federwolke
w5|First Filling|W|1|3|2.2|0|w1|xarea:.07|S|Ein Kissen pro Nacht selbst tragen statt verkaufen. Füllung Rose: Gegner fliegen weg und schaden allem, was sie rammen
w6|Big Windup|W|3|1|1|1|w4|xdmg:.18|S|Maus halten lädt einen Rundumschlag; loslassen räumt den Kreis frei
w7|Firmer Stuffing II|W|4|5|1.55|0|w4|xdmg:.25|Z|+25 % Schlagkraft
w8|Double Tap|W|4|3|1.8|0|w2|xaspd:.10|S|Jeder 5./4./3. Schlag schlägt sofort ein zweites Mal zu
w9|Feather Burst|W|5|3|1.8|1|w5|xarea:.12|S|WHUMP verschießt 4/6/8 Federn, die durch Gegner fliegen
w10|Thunderclap|W|5|3|1.8|0|w6|xarea:.08|S|Rundumschlag hinterlässt eine Druckwelle, die Beute zu dir und Gegner weg drückt
w11|Firmer Stuffing III|W|6|5|1.6|0|w7|xdmg:.28|Z|+28 % Schlagkraft
w12|Pillow Throw|W|6|1|1|3|w9|xaspd:.15|S|Rechtsklick wirft das Kissen; es kommt zurück und trifft zweimal
w13|Combo Yawn|W|6|3|1.8|0|w8|xdmg:.10|S|Ab 15 Treffern ohne Pause gähnt Nod: Gegner ringsum schlafen kurz ein
w14|Twin Pillows|W|8|1|1|6|w12,w13|xaspd:.35|S|Zweites Kissen in der anderen Hand, eigene Füllung
w15|Critical Fluff|W|8|4|1.7|0|w9|xdmg:.16|Z|WHUMP macht +60 % Schaden
w16|Aftershock|W|9|3|1.9|0|w10|xarea:.12|S|WHUMP-Opfer platzen und treffen Nachbarn
w17|Meteor Nap|W|10|1|1|10|w14|xdmg:.30|S|Nach einem Sturz in die nächste Ebene landet Nod als Einschlag
f16|Moon Thread|F|8|999|1|10|f12|xkeep:.05|K|Reine Perlen-Senke: +5 % Fundchance für Keepsakes je Level. Kostet 10 Perlen, danach je Level ×1,25
w18|Firmer Stuffing ∞|W|6|999|2.1|0|w11|xdmg:.12|Z|+12 % Schlagkraft, ohne Obergrenze
d1|Deeper Breath|D|1|5|1.6|0|w1|+time:2|Z|+2 s Schlaf pro Nacht
d2|Slipper Skates|D|2|4|1.6|0|d1|xmove:.09|Z|+9 % Lauftempo
d3|Soft Landing|D|2|3|1.8|0|d1|+ftime:.7|Z|+0,7 s Schlaf bei jedem Sturz in eine tiefere Ebene
d4|Thick Pyjamas|D|3|4|1.6|0|d2|+safe:.12|Z|Treffer kosten 12 % weniger Schlaf (Start: 1,5 s)
d5|Blanket Dash|D|3|1|1|1|d2|xmove:.12|S|Leertaste: kurzer Rutscher durch Gegner hindurch
d6|Second Wind|D|4|3|1.8|0|d3|xmove:.05|S|Letzte 5 s: Nod wird schneller, die Musik auch
d7|Deeper Breath II|D|5|5|1.6|0|d6|+time:2.5|Z|+2,5 s Schlaf pro Nacht
d8|Sliding Smack|D|5|1|1|2|d5|xarea:.10|S|Der Rutscher trifft alles auf dem Weg
d9|Shortcut Hole|D|5|2|2|2|d3|+start:1|S|Schon besiegte Ebenen überspringen: Start 4, dann 3 Ebenen vor der nächsten neuen
d10|Counting Sheep|D|6|3|1.8|0|d7|+ftime:.6|S|Ein Schaf hüpft durchs Bild; triffst du es, gibt es Schlaf (im Mittel +0,6 s je Ebene und Level)
d11|Sleepwalk|D|7|1|1|4|d8|xmove:.15|S|Drei Sekunden ohne Treffer: Nod gleitet und zieht Schlaftrunkene mit
d12|Snore Shield|D|7|3|1.8|0|d4|+safe:.10|S|Alle 12/10/8 s verpufft ein Treffer als Schnarch-Stoß
d13|Deeper Breath III|D|8|4|1.8|0|d10|+time:3|Z|+3 s Schlaf pro Nacht
d14|Night Express|D|9|3|1.9|3|d9|+start:1|S|Start noch 1 Ebene tiefer je Level, übersprungene Beute zu 60 % gutgeschrieben
d15|Time Lint|D|9|3|1.9|0|d13|+ftime:.5|S|Goldene Flusen lassen die Uhr 1 s stillstehen
f1|Static Cling|F|1|4|1.6|0|w1|xfluff:.10|Z|+22 % Sammelradius; weniger Beute bleibt liegen
f2|Fluffier Frets|F|2|5|1.6|0|f1|xfluff:.18|Z|+18 % Flausch pro Gegner
f3|Lucky Button|F|3|3|1.8|0|f2|xfluff:.09|S|Selten fällt ein Knopf: 10× Flausch in einem Stück
f4|Moonbead Eye|F|3|3|1.9|0|f2|xbead:.25|Z|+25 % Mondperlen von Starken Gegnern
f5|Fluff Storm|F|4|3|1.8|0|f3|xfluff:.10|S|Alle 40 Besiegten regnet es 3 s lang Flausch
f6|Colour Sense|F|4|3|1.8|0|f2|xvalue:.08|S|Wähle eine Farbe: Sie fällt 25 % öfter
f7|Fluffier Frets II|F|5|5|1.6|0|f5|xfluff:.18|Z|+18 % Flausch pro Gegner
f8|Snowball|F|6|1|1|3|f5|xfluff:.15|S|Beute rollt als Ball hinter Nod her, wächst und überrollt Gegner
f9|Lucky Button II|F|6|4|1.7|0|f3|xfluff:.08|Z|Knöpfe fallen 25 % öfter
f10|Bead String|F|7|3|1.9|0|f4|xbead:.25|S|Drei Starke in einer Nacht: eine Perle ist sicher
f11|Golden Lint|F|8|3|1.9|0|f9|xfluff:.14|S|1 von 200 Gegnern ist golden, flieht und platzt in Flausch
f12|Lost & Found|F|8|1|1|6|f10|xvalue:.10|S|Schaltet Keepsakes frei: sehr seltene Fundstücke mit eigener Wirkung
f13|Avalanche|F|9|3|1.9|3|f8|xfluff:.16|S|Der Beuteball teilt sich und rollt eigene Bahnen
f14|Fluffier Frets ∞|F|6|999|2.1|0|f7|xfluff:.11|Z|+11 % Flausch, ohne Obergrenze
f15|Finder's Itch|F|10|5|1.8|5|f12|xkeep:.15|Z|+15 % Fundchance für Keepsakes
t1|Neat Stitches|T|1|5|1.6|0|w1|xvalue:.15|Z|+15 % Verkaufspreis
t2|Faster Needle|T|2|4|1.6|0|t1|xcraft:.20|Z|Kissen stopfen 20 % schneller
t3|Colour Blend|T|3|1|1|0|t1|xvalue:.20|S|Zwei Farben mischen: neue Sorten, und beide Farben wirken, wenn Nod das Kissen trägt
t4|Perfect Knot|T|3|3|1.8|0|t2|xvalue:.08|S|Ein Prachtkissen pro Nacht: im richtigen Moment klicken für doppelten Preis. Freiwillig
t5|Regulars|T|4|4|1.7|0|t3|xvalue:.10|S|Stammkunden mit Wünschen; erfüllte Wünsche zahlen 2×
t6|Neat Stitches II|T|5|5|1.6|0|t4|xvalue:.18|Z|+18 % Verkaufspreis
t7|Helping Paws|T|5|2|2|1|t2|xcraft:.5|K|Ein Traumhelfer stopft allein; Level 2 verkauft auch
t8|Rag Mill|T|5|1|1|0|t3|xvalue:.05|K|Macht überschüssige Farben von selbst 3:1 zu fehlenden. Nichts wird wertlos
t9|Third Pocket|T|6|1|1|3|t5|xvalue:.18,xdmg:.12|S|Drei Farben pro Kissen: Rezepte und Resonanz
t10|Display Window|T|6|4|1.7|0|t6|xvalue:.09|S|Ein Kissen ausstellen: Diese Sorte zahlt mehr, solange du wechselst
t11|Bulk Order|T|7|3|1.8|0|t7|xvalue:.10|S|Großauftrag über mehrere Nächte, der auch alte Farben braucht
t12|Neat Stitches III|T|8|5|1.7|0|t10|xvalue:.17|Z|+17 % Verkaufspreis
t13|Second Machine|T|8|1|1|6|t11|xcraft:.6,xvalue:.10|K|Stopfen läuft während der nächsten Nacht weiter
t14|Masterpiece|T|9|3|1.9|4|t9|xvalue:.12|S|Sehr selten gelingt ein Meisterstück: verkaufen oder als dauerhafte Füllung behalten
t15|Neat Stitches ∞|T|6|999|2.1|0|t6|xvalue:.10|Z|+10 % Verkaufspreis, ohne Obergrenze
n1|Restless Night|N|2|4|1.65|0|f1|xspawn:.14|Z|+14 % Gegner
n2|Big Frets|N|3|3|1.8|0|n1|xbead:.20,xfluff:.05|S|Starke Gegner erscheinen öfter; sie tragen Mondperlen
n3|Bunched Up|N|4|3|1.8|0|n1|xspawn:.08,xarea:.06|S|Gegner kommen in Knäueln, ideal für breite Schläge
n4|Thin Seams|N|4|4|1.7|0|n2|xdmg:.10|Z|Gegner haben 9 % weniger Leben
n5|Fret Parade|N|5|1|1|2|n3|xspawn:.12|S|Einmal pro Nacht zieht eine Parade durchs Bild: dicht, bunt, lohnend
n6|Restless Night II|N|6|4|1.7|0|n5|xspawn:.13|Z|+13 % Gegner
n7|Loose Threads|N|6|1|1|3|n4|xarea:.15|S|Ein markierter Gegner reißt beim Platzen seine Nachbarn mit auf
n8|Royal Chests|N|7|3|1.9|3|n2|xbead:.30|S|Große Truhen stehen jede Nacht wieder da: härter, reicher, und Frets eilen zur Verteidigung
n9|Tangle|N|8|3|1.9|0|n7|xarea:.13|S|Gegner verknoten sich: Schaden springt über den Faden
n10|Restless Night III|N|9|4|1.8|0|n6|xspawn:.14|Z|+14 % Gegner
n11|Rare Breeds|N|9|3|1.9|4|n8|xfluff:.12|S|Seltene Varianten mit eigenem Verhalten und eigener Beute
n12|Overcrowded|N|10|1|1|10|n10|xspawn:.25|S|Kein Nachschub-Limit mehr: Wer schnell genug ist, bekommt immer mehr
s1|Snooze Button|S|2|1|1|0|d1|xfluff:.14|S|Klingelt der Wecker: noch 5 s dranhängen? Beute ×1,5. Ein Treffer weckt dich: Snooze-Beute weg und 25 % der Nacht dazu
s2|Five More Minutes|S|4|3|1.8|0|s1|xfluff:.06|S|Bis zu 2/3/4-mal hintereinander snoozen, Beute ×2, ×2,5, ×3
s3|Warm Side|S|5|3|1.8|0|s2|xfluff:.05|Z|Ein Snooze dauert +1 s
s4|Cold Side|S|6|3|1.8|0|s2|xdmg:.07|S|Kissen umdrehen: Jeder Snooze lädt das nächste WHUMP sicher auf
s5|Alarm Punch|S|6|1|1|3|s2|xarea:.08|S|Wer den Wecker selbst trifft, löst einen Klingel-Stoß aus
s6|Overslept|S|8|3|1.9|0|s3|xfluff:.09|S|Ab dem 3. Snooze können Starke doppelt tragen
s7|Sweet Spot|S|8|3|1.8|0|s4|xvalue:.08|S|Genau beim letzten Klingeln aufwachen: ganze Nacht +15/20/25 %
s8|Deep Snooze|S|10|1|1|10|s6|xfluff:.22|S|Der 4. Snooze öffnet ein Loch statt aufzuwecken
u1|Loose Lining|U|10|1|1|12|w17|xdmg:.35|X|Kissenfüllung wechselt bei jedem WHUMP zur nächsten Farbe
u2|Echo Sleeper|U|10|3|1.9|6|u1|xaspd:.18|X|Ein Echo wiederholt deine Schläge 2 s später
u3|Night Terror Pact|U|11|5|1.8|8|u2|xfluff:.25|X|Freiwillige Erschwernisse wählen, jede erhöht die Beute
u4|Reversible Quilt|U|11|1|1|15|u2|xvalue:.40|X|Die Decke umdrehen: zweites Muster mit eigenen Reihen-Boni
u5|Unravel|U|11|3|1.9|10|u3|xdmg:.30|X|Alle 100 Besiegten löst sich die Szene kurz auf: alle Gegner auf einem Faden
u6|Pillow Fort|U|12|1|1|20|u4|xarea:.30|X|Kissen stapeln eine Burg, die mitwächst und mitschlägt
u7|False Morning|U|12|1|1|25|u5|xfluff:.50|X|Selten ist der Wecker selbst nur geträumt: Die Nacht beginnt neu, Beute bleibt
`;
// Night Sky: bleibt nach „Fall Deeper“ (Rebirth). Währung Hush.
const H = `
h1|Muscle Memory|H|1|5|1.6|0|-|xdmg:.45|Z|+45 % Schlagkraft für immer
h2|Warm Bed|H|1|3|1.8|0|-|+time:3|Z|+3 s Schlaf für immer
h3|Old Friends|H|1|5|1.6|0|-|xvalue:.4|Z|+40 % Verkaufspreis für immer
h4|Pre-Stitched|H|2|4|1.8|0|h3|+pre:1|K|Decke startet mit allen Flicken der Ringe 1-2/3/4/5 auf Level 1, ohne Kosten
h5|Showpiece Rack|H|2|1|1|0|h3|xvalue:.2|S|Zwei Prachtkissen pro Nacht, und eines darfst du verschenken: Stammkunden zahlen es später dreifach zurück
h6|Second Filling|H|3|1|1|0|h1|xdmg:.35|S|Zwei Kissen ineinander tragen: beide Füllungen wirken
h7|Familiar Dreams|H|3|3|1.9|0|h2|+start:1|K|Start 1 Ebene tiefer je Level
h8|Fluff Heirloom|H|3|5|1.65|0|h1|xfluff:.4|Z|+40 % Flausch für immer
h9|Body Pillow|H|4|1|1|0|h6|xarea:.35|S|Neues Kissen: lang, langsam, fegt den halben Bildschirm
h10|Pufferfish Pillow|H|4|1|1|0|h6|xdmg:.35|S|Neues Kissen: bläht sich bei Treffern auf und platzt
h11|Moon Ladder|H|5|3|1.9|0|h7|xbead:.5|Z|+50 % Mondperlen
h12|Favourite Patch|H|5|3|2.2|0|h4|xdmg:.2,xvalue:.2|S|Ein Flicken pro Level darf sein Maximum überschreiten
h13|Lighter Sleeper|H|6|5|1.7|0|h8|xspawn:.12|Z|+12 % Gegner und Nachschub
h14|Snore Choir|H|6|1|1|0|h9|xarea:.3|S|Traumhelfer schnarchen im Takt; Schläge im Takt sind WHUMPs
h15|Row Bonus|H|7|3|2|0|h12|xvalue:.3,xfluff:.3|S|Fertige Flicken-Reihen geben doppelten Reihen-Bonus
h16|Bubble Pillow|H|7|1|1|0|h10|xaspd:.4|S|Neues Kissen: fängt Gegner in Blasen, die andere mitnehmen
h17|Slow Dawn|H|8|3|2|0|h11|+ftime:.8|Z|+0,8 s pro Sturz
h18|Keepsake Shelf|H|8|3|2.2|0|h11|xvalue:.25|S|+1 Platz für Keepsakes
h19|Third Filling|H|9|1|1|0|h16|xdmg:.6|S|Drei Kissen ineinander tragen: bis zu neun Farben auf einmal
h20|Endless Hush|H|5|999|1.35|0|h8|xdmg:.18,xvalue:.18|Z|+18 % Schlagkraft und Preis, ohne Obergrenze
`;
const parse = s => s.trim().split('\n').map(l => {
  const [id,name,br,tier,max,g,beads,req,sim,mark,text] = l.split('|');
  return { id,name,br,tier:+tier,max:+max,g:+g,beads:+beads,req:req==='-'?[]:req.split(','),mark,text,
    sim: sim.split(',').map(e => { const [k,v]=e.split(':'); return { op:k[0], key:k.slice(1), v:+v }; }) };
});
export const QUILT = parse(Q), SKY = parse(H);
export const HUSH_COST = [0, 2, 4, 8, 14, 24, 40, 65, 105, 170];
const nice = x => { if (x < 10) return Math.round(x); const p = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / p) * p; };
const baseCost = n => n.id === 'f16' ? 0 : (n.br === 'L' ? LUCID_COST : n.br === 'H' ? HUSH_COST : TIER_COST)[n.tier];
export const cost = (n, lvl) => nice(baseCost(n) * n.g ** lvl);
for (const set of [QUILT, SKY]) { const ids = new Set(set.map(n => n.id)); for (const n of set) for (const r of n.req) if (!ids.has(r)) throw Error(n.id + ' braucht unbekannt ' + r); }
// Zweite Rebirth-Ebene (Spoiler). Währung Lucidity.
const L = `
l1|Remember the Dream|L|1|3|2|0|-|xdmg:1,xvalue:1|X|Schlagkraft und Preis ×2 für immer
l2|Unfold Slowly|L|1|1|1|0|-|+pre:4|X|Die Decke startet immer mit allen Flicken bis Ring 5
l3|Night Keeper|L|2|1|1|0|l1|xhush:.5|X|+50 % Hush; ein Helfer kauft im Himmel nach deiner Wunschliste
l4|Two Dreams at Once|L|2|1|1|0|l2|xfluff:1|X|Zwei Traumwelten verschmelzen: Gegner und Farben beider
l5|Hold the Alarm|L|3|1|1|0|l3|+time:8|X|Einmal pro Nacht den Wecker festhalten: Zeit steht, Schläge laden sich auf
l6|Dream Architect|L|3|3|2|0|l4|xfluff:.5|X|Eigene Nächte bauen: Welt, Starke und Regel wählen
l7|Every Pillow at Once|L|4|1|1|0|l5|xdmg:3|X|Jeder WHUMP wechselt den Kissentyp und behält die Füllung
l8|Keepsake Echo|L|4|3|2|0|l6|xvalue:.6|X|Fundstücke wirken doppelt, wenn ihre Heimatwelt verschmolzen ist
l9|Endless Lucidity|L|3|999|1.32|0|l3|xdmg:.6,xvalue:.6|X|+60 % Schlagkraft und Preis, ohne Obergrenze
`;
export const LUCID = parse(L);
export const LUCID_COST = [0, 1, 2, 4, 8];
// Keepsakes: Chance je besiegtem Starken. Weicher Pechschutz ab dem Erwartungswert, sicher beim 2,5-fachen.
export const RARITY = { 'Odd':60, 'Rare':400, 'Fabled':3000, 'Once in a Dream':20000 };
export const KEEPSAKES = `
Lost Left Sock|Odd|Sockodiles lassen doppelt Flausch fallen
Bent Safety Pin|Odd|Der erste Schlag jeder Nacht ist ein WHUMP
Night-Light Stub|Odd|Starke Gegner sind durch Wände und Nebel sichtbar, +10 % Mondperlen
Chewed Pencil|Odd|Kundenwünsche zeigen ihren besten Preis vorab
Warm Pebble|Odd|+3 s Schlaf in der ersten Ebene
Squeaky Duck|Odd|Treffer, die dich erwischen, schubsen alle Gegner weg
Marble of Marbles|Rare|Knöpfe rollen und schlagen Gegner um
Borrowed Umbrella|Rare|Flausch-Regen dauert doppelt so lang
Half a Whistle|Rare|Das Schaf kommt immer zu zweit
Unposted Letter|Rare|Jeder zehnte Kunde zahlt das Zehnfache
Tin Moon|Rare|Rundumschläge ziehen Beute aus dem ganzen Bild an
Tangled Kite|Rare|Der Rutscher hinterlässt eine Schnur, an der Gegner hängen bleiben
Third Slipper|Fabled|Du darfst zweimal direkt hintereinander rutschen
Upside-Down Clock|Fabled|Die letzten 3 Sekunden jeder Nacht laufen doppelt so lang
Grandmother's Thimble|Fabled|Ein Prachtkissen gelingt immer beim ersten Kissen
Button of Everything|Fabled|Knöpfe zählen als alle Farben zugleich
Snoring Seashell|Fabled|Alle 10 s zieht eine Welle Gegner zu einem Haufen
Cloud on a String|Fabled|Eine Wolke folgt dir und wiederholt jeden fünften Schlag
The Last Yawn|Once in a Dream|WHUMP gähnt durch das ganze Bild: Gegner schlafen ein, der nächste Schlag trifft alle
Feather That Fell Up|Once in a Dream|Federn kehren um und treffen beliebig oft
Patch from Nowhere|Once in a Dream|Ein Flicken auf der Decke zählt als jeder Nachbar
`.trim().split('\n').map(l => { const [name, rarity, text] = l.split('|'); return { name, rarity, text }; });

// Ringe der Decke: wann ein Flicken überhaupt sichtbar werden kann. floor = tiefste je geschaffte Ebene, falls = Fall Deeper bisher.
export const RING = { 1:{ floor:0 }, 2:{ floor:1 }, 3:{ floor:5 }, 4:{ floor:7 }, 5:{ floor:10 }, 6:{ floor:12 }, 7:{ floor:15 }, 8:{ falls:1 }, 9:{ falls:3 }, 10:{ falls:6 } };
const LATE = { u1:1, u2:1, u3:2, u4:2, u5:3, u6:4, u7:5 }; // nötige Wake Ups
export const open = (n, st) => n.br === 'U' ? st.wakes >= LATE[n.id] : st.ever >= (RING[n.tier].floor || 0) && st.falls >= (RING[n.tier].falls || 0);
export const beadCost = (n, lvl) => n.id === 'f16' ? Math.ceil(10 * 1.25 ** lvl) : n.beads;
export const KEEPS = ['d9', 't3', 't7', 't8', 't13', 'f12', 's1']; // einmal gekauft, bleibt für immer (Level 1)

// Grundwerte des Spiels: sleep = Schlaf in s, hp/hpG = Leben eines Frets und Wachstum je Ebene, val = Winks je Flausch, lootG = mehr Beute je Ebene, worldG = teureres Kissen je Welt (alle 5 Ebenen),
// spawn = Frets/s, dmg/aspd = Schlagkraft und Schläge/s, quota/quotaG = nötige Frets für das Loch (Ebene 1, + je weitere Ebene), craft = Werkstatt in s.
export const M = { sleep:20, hp:7, hpG:1.52, val:.8, lootG:1.2, worldG:1.87, spawn:2.6, reach:.95, dmg:4, aspd:2.2, craft:6, maxNight:60, quota:7, quotaG:3, fallFrom:20, wakeFrom:40, strong:.22 };
export const PILLOW = { fluff:5, price:4, tip:3 }; // 5 Flausch = 1 Kissen = 4 Winks auf Ebene 1; der allererste Kunde gibt 3 Winks Trinkgeld
// Lage der Decke: w1 in der Mitte, jeder der sechs Bereiche füllt einen Sechstel-Fächer nach Ringen von innen nach außen. Je fünf Flicken eines Bereichs sind eine Reihe.
export const LAYOUT = (() => { const dir = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], out = { w1:{ q:0, r:0, row:null } };
  ['W','D','F','T','N','S'].forEach((br, k) => { const a = dir[k], b = dir[(k + 2) % 6]; let d = 1, i = 0;
    QUILT.filter(n => n.br === br && n.id !== 'w1').sort((x, y) => x.tier - y.tier).forEach((n, j) => { out[n.id] = { q:a[0] * d + b[0] * i, r:a[1] * d + b[1] * i, row:br + (Math.floor(j / 5) + 1) }; if (++i === d) { d++; i = 0; } }); }); return out; })();
