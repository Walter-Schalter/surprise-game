// Einzige Quelle für alle Zahlen. Plan-Tabellen und Simulation lesen beide hier.
// Zeile: id|Name|Bereich|ab geschaffter Ebene|max. Level|Kostenfaktor je Level|Mondperlen je Level|braucht|Modellwirkung je Level|Marke|Wirkung
// Marke: S = verändert das Spielgefühl, Z = Zahl, K = Komfort. Modellwirkung: x = (1+Wert)^Level, + = additiv. Mechaniken sind geschätzt.
export const BRANCHES = { W:'Wallop (Schlag)', D:'Doze (Zeit & Bewegung)', F:'Fluff (Beute)', T:'Stitchery (Werkstatt)', N:'Frets (Gegner)' };
const parse = s => s.trim().split('\n').map(l => { const [id,name,br,floor,max,g,beads,req,sim,mark,text] = l.split('|'); return { id,name,br,floor:+floor,max:+max,g:+g,beads:+beads,req:req === '-' ? [] : req.split(','),mark,text,moon:name === 'Moon Thread',sim:sim.split(',').map(e => { const [k,v] = e.split(':'); return { op:k[0], key:k.slice(1), v:+v }; }) }; });
export const QUILT = parse(`
w1|Firmer Stuffing|W|0|4|1.7|0|-|xdmg:.5|Z|Du haust 50 % fester. Frets brauchen weniger Schläge
w2|Corner Hit|W|0|4|1.7|0|w1|xdmg:0.09|S|Manche Schläge werden zum „WHUMP“: dreifacher Schaden. Chance +8 %
w3|First Filling|W|0|3|1.7|0|w2|xarea:0.07|S|Trag nachts ein eigenes Kissen. Je nach Füllung kann dein Schlag etwas anderes. Mit Fluff fliegen Frets weg und rammen andere
w4|Quick Wrists|W|0|4|1.6|0|w3|xaspd:.08|Z|Du schlägst 8 % schneller zu
d1|Deeper Breath|D|0|4|1.6|0|w1|+time:2|Z|Jede Nacht dauert 2 s länger
t1|Neat Stitches|T|0|5|1.5|0|w1|xvalue:.15|Z|Kunden zahlen 15 % mehr
n0|Loose Hinges|N|1|5|1.7|0|w1|xquota:-.06|Z|Die Falltür geht früher auf: 6 % weniger Frets nötig
f1|Static Cling|F|0|4|1.6|0|w1|xfluff:0.1|Z|Beute fliegt dir aus 22 % mehr Entfernung zu
w5|Long Pillowcase|W|2|3|1.7|0|w4|xarea:.10|Z|Dein Schlag reicht 10 % weiter
f2|Fluffier Frets|F|2|5|1.5|0|f1|xfluff:.15|Z|Jeder Fret lässt 15 % mehr Beute fallen
d2|Slipper Skates|D|3|3|1.6|0|d1|xmove:.08|Z|Du läufst 8 % schneller
n1|Restless Night|N|3|4|1.6|0|w1|xspawn:.12|Z|Es kommen 12 % mehr Frets. Mehr Frets, mehr Beute
t2|Faster Needle|T|3|4|1.6|0|t1|xcraft:0.2|Z|Aus derselben Beute werden 8 % mehr Kissen
d3|Soft Landing|D|3|3|1.6|0|d2|+ftime:0.7|Z|Jede neue Ebene schenkt dir 0,7 s Schlaf
f3|Lucky Button|F|4|3|1.7|0|f2|xfluff:0.09|S|Manchmal fällt ein Glücksknopf: zehnmal so viel Beute auf einmal
w6|Big Windup|W|3|1|1|1|w5|xdmg:0.18|S|Halte gedrückt (Maus, F oder Kringel-Knopf) und lass los: ein Schlag rund um dich herum
t3|Perfect Knot|T|5|3|1.7|0|t2|xvalue:0.08|S|Ein teures Kissen wird zum Prachtkissen. Tippe im richtigen Moment und es bringt doppelt so viel. Je Stufe eins mehr
n2|Big Frets|N|5|3|1.7|0|n1|xbead:0.2,xfluff:0.05|S|Starke Frets kommen öfter. Nur sie tragen Mondperlen
d4|Thick Pyjamas|D|5|4|1.6|0|d3|+safe:0.12|Z|Ein Treffer kostet 12 % weniger Schlaf (am Anfang 1,5 s)
d5|Blanket Dash|D|6|1|1|1|d4|xmove:0.12|S|Rutsche ein Stück durch Frets hindurch (Leertaste oder Schuh-Knopf)
t4|Second Pocket|T|6|1|1|0|t3|xvalue:0.2|S|Dein getragenes Kissen bekommt eine zweite Füllung. Beide wirken zugleich
f4|Moonbead Eye|F|6|3|1.6|0|f3|xbead:0.25|Z|+25 % Mondperlen von starken Frets
f5|Fluff Storm|F|7|3|1.7|0|f4|xfluff:0.1|S|Nach je 40 besiegten Frets regnet es 3 s lang Beute
w7|Firmer Stuffing II|W|7|5|1.5|0|w1|xdmg:.25|Z|+25 % Schlagkraft
n3|Bunched Up|N|8|3|1.7|0|n2|xspawn:0.08,xarea:0.06|S|Frets kommen in kleinen Gruppen. So triffst du viele mit einem Schlag
t5|Neat Stitches II|T|8|5|1.5|0|t1|xvalue:.15|Z|+15 % Verkaufspreis
n30|Loose Hinges II|N|8|5|1.7|0|n0|xquota:-.06|Z|Die Falltür geht früher auf: 6 % weniger Frets nötig
t6|Regulars|T|9|4|1.7|0|t5|xvalue:0.1|S|Ein Kunde mehr darf sich etwas wünschen. Wünsche zahlen viel besser als der normale Verkauf
f6|Fluffier Frets II|F|9|5|1.5|0|f2|xfluff:.15|Z|+15 % Beute pro Fret
n4|Thin Seams|N|9|4|1.6|0|n3|xdmg:0.1|Z|Frets halten 9 % weniger aus
w15|Firmer Stuffing ∞|W|9|99999|2|0|w7|xdmg:.12|Z|+12 % Schlagkraft, ohne Obergrenze
f10|Fluffier Frets ∞|F|9|99999|2|0|f6|xfluff:.10|Z|+10 % Beute, ohne Obergrenze
t12|Neat Stitches ∞|T|9|99999|2|0|t5|xvalue:.10|Z|+10 % Verkaufspreis, ohne Obergrenze
w8|Double Tap|W|10|3|1.7|0|w7|xaspd:0.1|S|Jeder 5. Schlag trifft doppelt. Mit jeder Stufe öfter: 5., 4., 3.
f7|Keen Nose|F|11|3|1.7|0|f6|xvalue:0.08|S|Such dir ein Material aus. Es fällt 25 % öfter
d6|Second Wind|D|12|3|1.7|0|d5|xmove:0.05|S|In den letzten 5 Sekunden der Nacht läufst du schneller
d7|Deeper Breath II|D|12|4|1.6|0|d1|+time:2|Z|+2 s Schlaf pro Nacht
w9|Feather Burst|W|13|3|1.7|1|w2|xarea:0.12|S|Ein WHUMP verschießt Federn (4, 6, 8), die weitere Frets treffen
w10|Thunderclap|W|13|3|1.7|0|w6|xarea:0.08|S|Dein Rundumschlag zieht Beute heran und stößt Frets weg
d8|Sliding Smack|D|14|1|1|2|d5|xarea:0.1|S|Beim Rutschen triffst du alles, was im Weg steht
w11|Quick Wrists II|W|14|4|1.6|0|w4|xaspd:.08|Z|+8 % Schlagtempo
n5|Fret Parade|N|15|1|1|2|n4|xspawn:0.12|S|Einmal pro Nacht zieht eine lange Reihe bunter Frets vorbei. Viel Beute auf einen Haufen
n31|Loose Hinges III|N|18|4|1.7|0|n30|xquota:-.06|Z|Die Falltür geht früher auf: 6 % weniger Frets nötig
t7|Rag Mill|T|15|1|1|0|t6|xvalue:0.05|K|Zu viel von einem Material? 3 davon werden zu 1, das dir fehlt
t8|Helping Paws|T|16|2|1.7|1|t7|xcraft:0.5|K|Ein Helfer näht für dich mit. Auf Stufe 2 verkauft er auch
d9|Shortcut Hole|D|16|2|1.7|2|d8|xvalue:.01|S|Du darfst tiefer anfangen: 4 Ebenen vor deinem Rekord, auf Stufe 2 nur 3 davor
t9|Third Pocket|T|17|1|1|3|t4|xvalue:0.18,xdmg:0.12|S|Das getragene Kissen wirkt mit drei Materialien zugleich
n6|Restless Night II|N|17|4|1.6|0|n1|xspawn:.12|Z|Es kommen 12 % mehr Frets. Ist das Zimmer voll, lässt jeder mehr Beute fallen
n7|Loose Threads|N|18|1|1|3|n6|xarea:0.15|S|Ein markierter Fret reißt alle neben sich mit, wenn er platzt
f8|Snowball|F|18|1|1|3|f5|xfluff:0.15|S|Beute rollt als Ball hinter Nod her, wächst und überrollt Frets
w12|Firmer Stuffing III|W|18|5|1.5|0|w7|xdmg:.25|Z|+25 % Schlagkraft
w13|Pillow Throw|W|19|1|1|3|w3|xaspd:0.15|S|Wirft das Kissen (Rechtsklick oder Kissen-Knopf); es kommt zurück und trifft zweimal
t10|Neat Stitches III|T|19|5|1.5|0|t5|xvalue:.15|Z|+15 % Verkaufspreis
t11|Display Window|T|20|4|1.7|0|t10|xvalue:0.09|S|Ein Kissen ausstellen: Diese Sorte zahlt mehr, solange du wechselst
w14|Long Pillowcase II|W|20|3|1.7|0|w5|xarea:.10|Z|+10 % Schlagfläche
f9|Fluffier Frets III|F|20|5|1.5|0|f6|xfluff:.15|Z|+15 % Beute pro Fret
w16|Combo Yawn|W|21|3|1.7|0|w8|xdmg:0.1|S|Ab 15 Treffern ohne Pause gähnt Nod: Frets ringsum schlafen kurz ein
d10|Counting Sheep|D|22|3|1.7|0|d9|+ftime:0.6|S|Ein Schaf hüpft durchs Bild; triffst du es, gibt es Schlaf (im Mittel +0,6 s je Ebene und Level)
f11|Lucky Button II|F|22|4|1.6|0|f3|xfluff:0.08|S|Knöpfe fallen 25 % öfter
t13|Bulk Order|T|23|3|1.7|0|t6|xvalue:0.1|S|Großauftrag über mehrere Nächte, der auch alte Materialien braucht
d11|Sleepwalk|D|23|1|1|4|d8|xmove:0.15|S|Drei Sekunden ohne Treffer: Nod gleitet und zieht Schlaftrunkene mit
d12|Snore Shield|D|24|3|1.7|0|d11|+safe:0.1|S|Alle 12/10/8 s verpufft ein Treffer als Schnarch-Stoß
f12|Bead String|F|25|3|1.7|0|f4|xbead:0.25|S|Drei Starke in einer Nacht: eine Perle ist sicher
n8|Royal Chests|N|25|3|1.7|3|n2|xbead:0.3|S|Truhen stehen jede Nacht wieder da: härter, reicher, und Frets eilen zur Verteidigung
d13|Slipper Skates II|D|26|3|1.6|0|d2|xmove:.08|Z|+8 % Lauftempo
d30|Attic Slippers|D|27|5|1.35|0|d13|xvalue:.01|S|Nod flitzt 12 % schneller über den Dachboden
w17|Twin Pillows|W|27|1|1|6|w13|xaspd:0.35|S|Zweites Kissen in der anderen Hand, aus eigenem Material, eigene Füllung
t30|Armful|T|26|4|1.35|0|t13|xvalue:.01|S|Auf dem Dachboden greift Nod gleich mehrere Kissen oder Stoffe auf einmal
f30|Loose Change|F|27|6|1.35|0|f12|xvalue:.02|S|Kunden verlieren Winks auf dem Dachboden. Lauf darüber, dann gehören sie dir
w18|Critical Fluff|W|28|4|1.6|0|w9|xdmg:0.16|Z|WHUMP macht +60 % Schaden
t31|Tip Jar|T|28|8|1.35|0|t30|xvalue:.05|S|Auf dem Tresen steht ein Trinkgeldglas. Ist alles verkauft, kippst du es aus: +5 % der Einnahmen
n9|Tangle|N|29|3|1.7|0|n7|xarea:0.13|S|Frets verknoten sich: Schaden springt über den Faden
t32|Twin Needle|T|29|3|1.4|0|t30|xcraft:.1|S|Die Nähmaschine macht mehrere Kissen gleichzeitig fertig
w19|Firmer Stuffing IV|W|30|5|1.5|0|w12|xdmg:.25|Z|+25 % Schlagkraft
n33|Odd Jobs|N|30|3|1.45|0|n8|xbead:.1|S|Jede erledigte Aufgabe bringt eine Mondperle mehr
t33|Guest Book|T|31|3|1.4|0|t31|xvalue:.02|S|Stammkunden können ein Herz mehr sammeln. Jedes Herz: 5 % mehr Lohn für ihre Wünsche
f13|Golden Lint|F|31|3|1.7|0|f12|xfluff:0.14|S|1 von 200 Frets ist golden, flieht und platzt in viel Beute
t14|Neat Stitches IV|T|31|5|1.5|0|t10|xvalue:.15|Z|+15 % Verkaufspreis
f14|Lost & Found|F|32|1|1|6|f12|xvalue:0.1|S|Ab jetzt lassen starke Frets seltene Fundstücke mit eigener Wirkung fallen
f15|Fluffier Frets IV|F|32|5|1.5|0|f9|xfluff:.15|Z|+15 % Beute pro Fret
f16|Moon Thread|F|33|999|1|10|f14|xkeep:0.05|K|+5 % Fundchance für Fundstücke je Stufe, kostet nur Mondperlen
t41|Smooth Pedal|T|32|5|1.35|0|t32|xcraft:.1|S|Die Nähmaschine surrt: Sie näht 25 % schneller
t34|Big Backpack|T|33|5|1.35|0|t32|xcraft:.1|S|Der Helfer trägt zwei Kissen mehr und läuft schneller
t15|Second Machine|T|34|1|1|6|t8|xcraft:0.6,xvalue:0.1|K|Stopfen läuft während der nächsten Nacht weiter
d14|Deeper Breath III|D|34|4|1.6|0|d7|+time:2|Z|+2 s Schlaf pro Nacht
f31|Pearl Tea|F|35|3|1.45|0|f30|xbead:.1|S|Jeder fünfte erfüllte Wunsch bringt eine Mondperle extra, später öfter
t35|Golden Thread|T|36|6|1.35|0|t33|xvalue:.05|S|Jeden Morgen ist ein Kissen aus Goldfaden. Es bringt 5 % der Einnahmen extra
w20|Quick Wrists III|W|38|4|1.6|0|w11|xaspd:.08|Z|+8 % Schlagtempo
t40|Regulars II|T|39|2|1.7|0|t33|xvalue:0.1|S|Noch ein Kunde mehr darf sich etwas wünschen
t42|Dinner Bell|T|37|5|1.35|0|t35|xvalue:.01|S|Ein kleines Glöckchen am Tresen: Kunden greifen 25 % schneller zu
t36|Second Helper|T|38|1|1|4|t34|xcraft:.2|S|Ein zweiter kleiner Bär zieht ein und trägt mit
w21|Second Filling|W|40|1|1|8|t9|xdmg:0.35|S|Zwei Kissen ineinander tragen: beide wirken
n10|Restless Night III|N|40|4|1.6|0|n6|xspawn:.12|Z|+12 % Frets. Ab dem Doppelten lässt jeder mehr Beute fallen
f32|Best Friends|F|40|5|1.35|0|f31|xvalue:.05|S|Stammkunden mit fünf Herzen erzählen es weiter: Jeder hebt deinen Verkaufspreis um 1 %
f17|Avalanche|F|42|3|1.7|3|f8|xfluff:0.16|S|Der Beuteball teilt sich und rollt eigene Bahnen
w22|Firmer Stuffing V|W|42|8|1.5|0|w19|xdmg:.25|Z|+25 % Schlagkraft
t16|Neat Stitches V|T|43|8|1.5|0|t14|xvalue:.15|Z|+15 % Verkaufspreis
t37|Night Porter|T|42|1|1|4|t36|xvalue:.01|K|Was beim Schlafengehen noch herumliegt, nähen und verkaufen die Helfer für dich
t38|Rush Hour|T|43|3|1.4|0|t35|xvalue:.01|S|Liegen viele Kissen auf dem Tresen, kaufen mehrere Kunden auf einmal
t17|Masterpiece|T|44|3|1.7|4|t16|xvalue:0.12|S|Sehr selten gelingt ein Meisterstück: verkaufen oder dauerhaft als Waffe behalten
f18|Fluffier Frets V|F|44|8|1.5|0|f15|xfluff:.15|Z|+15 % Beute pro Fret
n34|Fetch!|N|44|4|1.35|0|n10,f30|xvalue:.02|S|Deine Mitbewohner sammeln verlorene Winks ein. Jeder ist ein Drittel mehr wert
w23|Long Pillowcase III|W|45|3|1.7|0|w14|xarea:.10|Z|+10 % Schlagfläche
n11|Rare Breeds|N|46|3|1.7|4|n2|xfluff:0.12|S|Seltene Varianten mit eigenem Verhalten und eigener Beute
t39|Full Counter|T|46|6|1.35|0|t38|xvalue:.05|S|Bunte Auswahl: Ab der fünften Kissensorte zahlen alle je Sorte 3 % mehr
w24|Aftershock|W|48|3|1.7|0|w10|xarea:0.12|S|WHUMP-Opfer platzen und treffen Nachbarn
f19|Finder's Itch|F|50|5|1.6|0|f14|xkeep:0.15|Z|+15 % Fundchance für Fundstücke
w25|Body Pillow|W|51|1|1|10|w24|xarea:0.35|S|Neues Kissen: lang, langsam, fegt den halben Bildschirm
t43|Market Day|T|51|4|1.4|0|t40|xvalue:.05|S|Jeder fünfte Morgen ist Markttag: Preise +25 %
t44|Gift Ribbon|T|52|6|1.4|0|t43|xvalue:.03|S|Wünsche mit Schleife: Stammkunden zahlen +10 %
d15|Night Express|D|53|3|1.7|3|d9|xvalue:.01|S|Start noch näher an der nächsten neuen Ebene, übersprungene Beute zu 60 % gutgeschrieben
f33|Piggy Bank|F|54|6|1.4|0|f32|xvalue:.05|S|Spart jeden Morgen 4 % extra, platzt nach fünf
w26|Firmer Stuffing VI|W|55|12|1.4|0|w22|xdmg:.25|Z|+25 % Schlagkraft
n35|Wanted Poster|N|55|3|1.5|0|n33|xbead:.05|S|Jede fünfte Aufgabe zahlt je Stufe einen Lohn mehr
d16|Time Lint|D|56|3|1.7|0|d15|+ftime:0.5|S|Goldene Flusen lassen die Uhr 1 s stillstehen
f34|Hot Streak|F|56|6|1.4|0|f33|xvalue:.05|S|Deine beste Trefferserie der Nacht spricht sich herum: je 10 Treffer 1 % mehr Verkaufspreis
w44|Sharp Corners|W|57|5|1.5|0|w22|xdmg:.04|S|Spitze Ecken am Kissen: Chance auf WHUMP +2 %
t18|Neat Stitches VI|T|58|12|1.4|0|t16|xvalue:.15|Z|+15 % Verkaufspreis
f20|Fluffier Frets VI|F|63|12|1.4|0|f18|xfluff:.15|Z|+15 % Beute pro Fret
t19|Showpiece Rack|T|58|1|1|12|t3|xvalue:0.2|S|Zwei Prachtkissen pro Nacht, eines als Geschenk: Stammkunden zahlen es später dreifach
d17|Slipper Skates III|D|58|3|1.6|0|d13|xmove:.08|Z|+8 % Lauftempo
w27|Meteor Nap|W|60|1|1|10|w17|xdmg:0.3|S|Auf jeder neuen Ebene landet Nod als Einschlag
d18|Deeper Breath IV|D|60|4|1.6|0|d14|+time:2|Z|+2 s Schlaf pro Nacht
t45|Early Bird|T|60|6|1.4|0|t44|xvalue:.04|S|Die ersten fünf Käufer legen zusammen 4 % drauf
d31|Moon Lamp|D|61|4|1.5|0|d18|+time:1|S|Eine Mondlampe am Bett: Nod schläft 1 s länger
f35|Pet Treats|F|62|5|1.4|0|n34|xvalue:.02|S|Ein voller Napf: Verkaufspreis +1 % je Mitbewohner
n12|Overcrowded|N|64|1|1|10|n6|xspawn:0.25|S|Viel mehr Frets auf einmal: Wer schnell genug ist, bekommt immer mehr
w28|Quick Wrists IV|W|64|4|1.6|0|w20|xaspd:.08|Z|+8 % Schlagtempo
n36|Crooked Seams|N|65|4|1.4|0|n35|xvalue:.02|S|Kissen laufen öfter davon. Gefangen bringen sie mehr
n13|Restless Night IV|N|66|4|1.6|0|n10|xspawn:.12|Z|+12 % Frets. Ab dem Doppelten lässt jeder mehr Beute fallen
w45|Feather Duster|W|66|4|1.5|0|w44|xfluff:.02|S|Nod fegt Beute zusammen: Sammelradius +15 %
w29|Pufferfish Pillow|W|67|1|1|13|w25|xdmg:0.35|S|Neues Kissen: bläht sich bei Treffern auf und platzt
w30|Firmer Stuffing VII|W|68|12|1.6|0|w26|xdmg:.25|Z|+25 % Schlagkraft
t46|Master's Touch|T|69|4|1.5|0|t17,t45|xvalue:.04|S|Meisterstücke gelingen öfter: Chance +2 % je Nacht
t20|Neat Stitches VII|T|72|12|1.6|0|t18|xvalue:.15|Z|+15 % Verkaufspreis
s9|Snore Choir|W|70|1|1|14|t8|xarea:0.3|S|Traumhelfer schnarchen im Takt; Schläge im Takt sind WHUMPs
d32|Deep Breath|D|70|4|1.5|0|d31|+ftime:0.3|S|Tief durchatmen nach jeder Ebene: 0,3 s Schlaf zurück
t47|Thank-You Cards|T|71|5|1.4|0|t46|xvalue:.03|S|Dankeskarten: Jedes Herz ist 1 % mehr Lohn wert
f21|Fluffier Frets VII|F|76|12|1.6|0|f20|xfluff:.15|Z|+15 % Beute pro Fret
w31|Long Pillowcase IV|W|72|3|1.7|0|w23|xarea:.10|Z|+10 % Schlagfläche
w32|Loose Lining|W|73|1|1|12|w31|xdmg:0.35|S|Das Material im Kissen wechselt bei jedem WHUMP
f36|Lost Pearls|F|73|4|1.5|0|f35|xbead:.1|S|Bei verlorenen Winks liegt manchmal eine Mondperle
t21|Favourite Patch|T|76|3|1.7|0|t20|xdmg:0.2,xvalue:0.2|S|Je Level ein Liebling: Ein voller Flicken mit Zahlenwert darf zwei Stufen über sein Maximum
w33|Echo Sleeper|W|79|3|1.7|6|w32|xaspd:0.18|S|Ein Echo wiederholt deine Schläge 2 s später
w34|Firmer Stuffing VIII|W|80|12|1.6|0|w30|xdmg:.25|Z|+25 % Schlagkraft
t22|Row Bonus|T|82|3|1.7|0|t21|xvalue:0.3,xfluff:0.3|S|Jede volle Reihe gibt je Level +2 % Beute und Verkaufspreis. Fünf Flicken eines Bereichs sind eine Reihe, volle leuchten golden
t23|Neat Stitches VIII|T|84|12|1.6|0|t20|xvalue:.15|Z|+15 % Verkaufspreis
f22|Fluffier Frets VIII|F|88|12|1.6|0|f21|xfluff:.15|Z|+15 % Beute pro Fret
w35|Bubble Pillow|W|85|1|1|17|w29|xaspd:0.4|S|Jeder vierte Treffer fängt einen Fret in einer Blase, die andere mitnimmt
d19|Deeper Breath V|D|87|4|1.6|0|d18|+time:2|Z|+2 s Schlaf pro Nacht
f23|Keepsake Shelf|F|88|3|1.7|0|f14|xvalue:0.25|S|Je Level steht ein Fundstück auf dem Nähtisch und lockt Kunden an: +15 % Verkaufspreis, für seltene +25 %
t24|Reversible Quilt|T|91|1|1|15|t23|xvalue:0.4|S|Jede volle Reihe gibt +2 % mehr. Und du kannst die Decke umdrehen: Hinten geben die Reihen Schlagkraft statt Beute und Verkaufspreis
w36|Quick Wrists V|W|92|4|1.6|0|w28|xaspd:.08|Z|+8 % Schlagtempo
n14|Night Terror Pact|N|94|5|1.7|8|n13|xfluff:0.25|S|Freiwillige Erschwernisse wählen, jede erhöht die Beute
w37|Firmer Stuffing IX|W|92|12|1.6|0|w34|xdmg:.25|Z|+25 % Schlagkraft
t25|Neat Stitches IX|T|96|12|1.6|0|t23|xvalue:.15|Z|+15 % Verkaufspreis
d20|Slipper Skates IV|D|96|3|1.6|0|d17|xmove:.08|Z|+8 % Lauftempo
f24|Fluffier Frets IX|F|100|12|1.6|0|f22|xfluff:.15|Z|+15 % Beute pro Fret
d21|Hold the Alarm|D|97|1|1|19|d20|+time:8|S|Einmal pro Nacht hält Nod den Wecker von selbst fest: Zeit steht, Schläge laden sich auf
n15|Restless Night V|N|98|4|1.6|0|n13|xspawn:.12|Z|+12 % Frets. Ab dem Doppelten lässt jeder mehr Beute fallen
w38|Long Pillowcase V|W|100|3|1.7|0|w31|xarea:.10|Z|+10 % Schlagfläche
w39|Third Filling|W|101|1|1|20|w21|xdmg:0.6|S|Drei Kissen ineinander tragen: alle wirken
t48|Grand Market|T|101|3|1.5|0|t47|xvalue:.06|S|Der Markttag kommt öfter: erst jeden vierten, dann jeden dritten, dann jeden zweiten Morgen
f37|Fat Piggy|F|103|6|1.4|0|f36|xvalue:.05|S|Ein dickeres Sparschwein: jeden Morgen 4 % mehr
n16|Unravel|N|104|3|1.7|10|n14|xdmg:0.3|S|Alle 100 Besiegten (höhere Stufen: früher) reißt ein Faden durchs Bild: alle Frets hängen daran
d22|Dream Architect|D|108|3|1.7|0|d21|xfluff:0.5|S|Eigene Nächte bauen: Umgebung, Frets und Regel wählen
w40|Firmer Stuffing X|W|104|12|1.6|0|w37|xdmg:.25|Z|+25 % Schlagkraft
n37|Bounty Board|N|105|4|1.5|0|n36|xvalue:.03|S|Aufgaben zahlen auch Winks: 20 % eines üblichen Morgens
t49|Royal Visit|T|106|5|1.4|0|t48|xvalue:.04|S|Jeden siebten Morgen legt hoher Besuch 30 % drauf
w46|Sharper Corners|W|107|5|1.5|0|w45|xdmg:.04|S|Noch spitzere Ecken: Chance auf WHUMP +2 %
t26|Neat Stitches X|T|108|12|1.6|0|t25|xvalue:.15|Z|+15 % Verkaufspreis
f38|Shiny Winks|F|109|6|1.4|0|f37|xvalue:.05|S|Verlorene Winks glänzen heller und sind die Hälfte mehr wert
d33|Star Lamp|D|110|4|1.5|0|d32|+time:1|S|Sterne um die Mondlampe: Nod schläft 1 s länger
t50|Golden Scissors|T|111|6|1.4|0|t49|xvalue:.05|S|Jedes Goldkissen bringt noch 1 % der Einnahmen mehr
f25|Fluffier Frets X|F|112|12|1.6|0|f24|xfluff:.15|Z|+15 % Beute pro Fret
w41|Pillow Fort|W|112|1|1|20|w25|xarea:0.3|S|Kissen stapeln eine Burg, die mitwächst und mitschlägt
f39|Roaring Streak|F|114|5|1.4|0|f38|xvalue:.04|S|Je 10 Treffer in Folge noch 0,5 % mehr Verkaufspreis
t51|Silver Spoon|T|115|6|1.4|0|t50|xvalue:.03|S|Klingt im Trinkgeldglas: noch 3 % der Einnahmen
w42|Every Pillow at Once|W|116|1|1|23|w35|xdmg:.8|S|Jeder WHUMP wechselt den Kissentyp und behält das Material
w43|Firmer Stuffing XI|W|116|12|1.6|0|w40|xdmg:.25|Z|+25 % Schlagkraft
w47|Big Finish|W|117|5|1.5|0|w46|xdmg:.1|S|WHUMP trifft 30 % härter
f40|Old Friends|F|118|5|1.4|0|f39|xvalue:.05|S|Jeder gute Freund hebt den Verkaufspreis um noch 1 %
t52|Rainbow Counter|T|119|6|1.4|0|t51|xvalue:.05|S|Noch 1 % mehr je Sorte ab der fünften
t27|Neat Stitches XI|T|120|12|1.6|0|t26|xvalue:.15|Z|+15 % Verkaufspreis
d34|Fresh Air|D|121|4|1.5|0|d33|+ftime:0.3|S|Ein Fenster bleibt offen: noch 0,3 s Schlaf zurück je Ebene
n38|Extra Shifts|N|122|3|1.5|0|n37|xbead:.05|S|Jede erledigte Aufgabe bringt noch eine Mondperle mehr
f26|Fluffier Frets XI|F|124|12|1.6|0|f25|xfluff:.15|Z|+15 % Beute pro Fret
`);
// Grundpreis eines Flickens nach der Ebene, ab der es ihn gibt (Stützstellen, dazwischen gleichmäßig wachsend). Aus der Simulation geeicht: design/tune.mjs
export const PRICE = {"0":9,"5":740,"10":13000,"15":210000,"20":6900000,"25":190000000,"35":1.15e+11,"45":4.2e+13,"50":3e+15,"60":1.2e+18,"75":1.1e+23,"82":3e+23,"90":2.4e+29,"100":4e+31,"110":1.3e+37,"118":7.2e+38,"125":1.35e+41,"150":1.3e+48};
// Leben eines Frets nach Ebene, ebenfalls geeicht. Hinter der letzten Stütze wächst es wie davor weiter.
export const HP = {"1":26,"3":30,"5":48,"10":693.0,"15":9750.0,"20":158000.0,"25":285000.0,"35":9750000.0,"45":30000000.0,"50":615000000.0,"60":1950000000.0,"75":735000000000.0,"90":150000000000000.0,"100":2850000000000000.0,"110":1.2e+18,"125":6.52e+19,"150":4.2e+23};
const curve = (T, f) => { const k = Object.keys(T).map(Number), i = Math.min(k.length - 2, Math.max(0, k.findLastIndex(x => x <= f))), a = k[i], b = k[i + 1]; return T[a] * (T[b] / T[a]) ** ((f - a) / (b - a)); };
export const hpAt = f => curve(HP, f), at = f => curve(PRICE, f);
// Nötige Frets fürs Mauseloch, Andrang (Vielfaches von M.spawn) und Gedränge. Lieber viele, die schnell platzen, als wenige zähe.
export const QUOTA = [16, 24, 30, 36, 42], quotaAt = f => QUOTA[f - 1] ?? Math.min(60, QUOTA[4] + 3 * (f - 5)); // nach dem Video festgelegt
export const crowd = f => Math.min(7, 1 + .12 * (f - 1)), capAt = f => Math.min(36, 13 + Math.round(f * 1.4)); // locker verteilt, der Raum ist nie leer
export const nice = x => { if (x < 10) return Math.max(1, Math.round(x)); const p = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / p) * p; };
// Endlos-Flicken: bis Stufe DEEP.from verdoppelt sich der Preis. Ab Ebene DEEP.floor rechnet endless() unten
export const DEEP = { from:120, g:1.27, floor:125, k:1.2, soft:1.3 };
export const cost = (n, lvl) => n.moon ? 0 : nice(at(n.floor) * (n.mark === 'S' ? 1.6 : 1) * (n.max > 99 ? n.g ** Math.min(lvl, DEEP.from) * DEEP.g ** Math.max(0, lvl - DEEP.from) : n.g ** lvl));
// Ab Ebene 125: Zu jeder Ebene gehört eine Stufe (pace), genau so viele, wie die Frets zäher werden. Eine Stufe auf dieser Höhe kostet einen festen Teil eines Morgens.
// Wer zurückliegt, zahlt weniger, wer vorauskauft, mehr. norm = üblicher Morgen ohne die Endlos-Stufen für Beute und Preis, so lohnen sich diese beiden weiter. Weder Mauer noch Durchmarsch
export const LEAD = Math.log(hpAt(151) / hpAt(150)) / Math.log(1.12), pace = best => DEEP.from + LEAD * Math.max(0, best - DEEP.floor);
export const endless = (lvl, best, norm) => nice(DEEP.k * norm * 1.21 ** (pace(best) - DEEP.from) * DEEP.soft ** (lvl - pace(best)));
export const open = (n, best) => best >= n.floor;
export const beadCost = (n, lvl) => n.moon ? Math.ceil(10 * 1.25 ** lvl) : n.beads;
// Grundwerte: sleep Schlaf in s, lootG Beute je Ebene, priceG Kissenpreis je Ebene (in Stufen durch neue Rezepte),
// spawn Frets/s, dmg/aspd Schlagkraft und Schläge/s, quota/quotaG nötige Frets fürs Mauseloch, craft Werkstatt in s, strong Chance auf Perle je Starkem.
export const M = { sleep:22, val:2.5, lootG:1.1, priceG:1.18, spawn:1.5, reach:.95, dmg:9, aspd:.85, craft:6, maxNight:60, quota:6, quotaG:1.5, quotaMax:75, strong:.22, last:125 };
// Rezepte von Welt 1: ab Ebene | Name | Zutaten. Jede Zutat stammt von den Frets, die es bis dahin gibt.
// Gebaute Welten. Erst erhöhen, wenn Frets, Räume und Wirkungen der Welt fertig sind.
// Zum Entwickeln umschaltbar: TTD_WORLDS=3 vor node, ?worlds=3 im Browser.
export const WORLDS = +(globalThis.process?.env?.TTD_WORLDS || new URLSearchParams(globalThis.location?.search).get('worlds') || 5);
// Material | Fret | ab Ebene | Kennung des Frets in fight/ und art/
export const ALL_MATERIALS = [['Fluff', 'Dust Bunny', 1, 'bunny'], ['Sock', 'Sockling', 6, 'sock'], ['Wool', 'Woolly', 11, 'wool'], ['Feather', 'Downling', 16, 'down'], ['Button', 'Buttonbug', 21, 'button'],
  ['Linen', 'Towelin', 26, 'towelin'], ['Popcorn', 'Popper', 31, 'popper'], ['Lavender', 'Lavendling', 36, 'lavendling'], ['Cork', 'Corky', 41, 'corky'], ['Beeswax', 'Waxbee', 46, 'waxbee'],
  ['Sponge', 'Spongle', 51, 'spongle'], ['Chalk', 'Chalkie', 56, 'chalkie'], ['Paper', 'Paperduck', 61, 'paperduck'], ['Leather', 'Satchel Snail', 66, 'satchel'], ['Canvas', 'Atlas Crab', 71, 'atlas'],
  ['Leaves', 'Leafling', 76, 'leafling'], ['Seed Down', 'Dandel', 81, 'dandel'], ['Sailcloth', 'Kitebat', 86, 'kitebat'], ['Rope', 'Ropeworm', 91, 'ropeworm'], ['Rubber', 'Balloony', 96, 'balloony'],
  ['Springs', 'Cogling', 101, 'cogling'], ['Velvet', 'Sootpuff', 106, 'sootpuff'], ['Bells', 'Bellbug', 111, 'bellbug'], ['Silk', 'Clockmoth', 116, 'clockmoth'], ['Starthread', 'Dawnling', 121, 'dawnling']];
export const MATERIALS = ALL_MATERIALS.slice(0, WORLDS * 5);
export const RECIPES = [[1, 'Tiny Pillow', { Fluff:1 }], [3, 'Puffy Pillow', { Fluff:3 }], [6, 'Sock Pillow', { Fluff:3, Sock:1 }], [8, 'Striped Bolster', { Fluff:4, Sock:3 }], [11, 'Knitted Pillow', { Fluff:4, Sock:1, Wool:2 }], [13, 'Cable-Knit Cushion', { Fluff:5, Sock:2, Wool:4 }], [16, 'Down Pillow', { Sock:2, Wool:2, Feather:4 }], [18, 'Winter Duvet', { Fluff:6, Wool:4, Feather:6 }], [21, 'Buttoned Cushion', { Sock:3, Wool:3, Feather:4, Button:2 }], [23, 'Royal Featherbed', { Fluff:8, Sock:4, Wool:4, Feather:8, Button:4 }],
  [26, 'Linen Pillow', { Linen:3 }], [28, 'Embroidered Cushion', { Button:2, Linen:5 }], [31, 'Popcorn Pillow', { Linen:2, Popcorn:4 }], [33, 'Movie Night Bolster', { Linen:3, Wool:2, Popcorn:5 }], [36, 'Lavender Sachet', { Linen:2, Lavender:4 }], [38, 'Sweet Dreams Cushion', { Linen:4, Feather:4, Lavender:5 }], [41, 'Cork Headrest', { Linen:3, Lavender:2, Cork:4 }], [43, 'Picnic Bolster', { Sock:3, Linen:4, Popcorn:4, Cork:4 }], [46, 'Honeycomb Pillow', { Linen:3, Cork:3, Beeswax:4 }], [48, 'Midnight Feast Bed', { Fluff:6, Linen:6, Popcorn:4, Lavender:4, Cork:4, Beeswax:6 }],
  [51, 'Sponge Pillow', { Sponge:4 }], [53, 'Bath Time Bolster', { Linen:3, Sponge:5 }], [56, 'Chalk Stripe Cushion', { Linen:3, Sponge:2, Chalk:4 }], [58, 'Blackboard Bolster', { Wool:4, Sponge:4, Chalk:5 }], [61, 'Origami Pillow', { Chalk:3, Paper:5 }], [63, 'Love Letter Cushion', { Lavender:3, Chalk:3, Paper:6 }], [66, 'Satchel Seat', { Sponge:4, Paper:3, Leather:4 }], [68, 'Reading Nook Bolster', { Feather:5, Paper:5, Leather:5 }], [71, 'Sailcloth Pillow', { Sponge:4, Leather:3, Canvas:5 }], [73, 'Grand Voyage Bed', { Feather:6, Sponge:6, Chalk:4, Paper:4, Leather:4, Canvas:7 }],
  [76, 'Leaf Pile Pillow', { Leaves:5 }], [78, 'Autumn Nap Bolster', { Wool:4, Leaves:6 }], [81, 'Dandelion Cushion', { Leaves:3, 'Seed Down':5 }], [83, 'Daydream Duvet', { Feather:5, Leaves:4, 'Seed Down':6 }], [86, 'Kite Tail Pillow', { 'Seed Down':3, Sailcloth:5 }], [88, 'Windy Day Bolster', { Canvas:4, 'Seed Down':4, Sailcloth:6 }], [91, 'Hammock Pillow', { Leaves:4, Sailcloth:3, Rope:5 }], [93, 'Treehouse Bed', { Cork:5, Leaves:5, Sailcloth:4, Rope:6 }], [96, 'Bouncy Cushion', { Sailcloth:3, Rope:4, Rubber:5 }], [98, 'Endless Summer Bed', { Lavender:6, Leaves:6, 'Seed Down':5, Sailcloth:5, Rope:5, Rubber:8 }],
  [101, 'Pocket Spring Pillow', { Springs:5 }], [103, 'Tick-Tock Bolster', { Button:4, Springs:6 }], [106, 'Chimney Cushion', { Springs:3, Velvet:5 }], [108, 'Rooftop Recliner', { Leather:5, Springs:4, Velvet:6 }], [111, 'Jingle Pillow', { Velvet:3, Bells:5 }], [113, 'Midnight Chime Duvet', { Beeswax:4, Velvet:4, Bells:6 }], [116, 'Silk Moth Pillow', { Springs:4, Bells:3, Silk:5 }], [118, 'Skylight Bed', { Paper:5, Velvet:5, Bells:4, Silk:6 }], [121, 'First Light Cushion', { Bells:3, Silk:4, Starthread:5 }], [123, 'The Morning Bed', { Rubber:6, Springs:6, Velvet:5, Bells:5, Silk:5, Starthread:8 }]].filter(r => r[0] <= WORLDS * 25);
export const recipePrice = ([f, , need]) => nice(M.val * M.priceG ** (f - 1) * Object.values(need).reduce((a, b) => a + b, 0));
// Keepsakes: Chance je besiegtem Starken. Weicher Pechschutz ab dem Erwartungswert, sicher beim 2,5-fachen.
export const RARITY = { 'Odd':60, 'Rare':400, 'Fabled':3000, 'Once in a Dream':20000 };
export const KEEPSAKES = `
Lost Left Sock|Odd|Socklings lassen doppelt Beute fallen
Bent Safety Pin|Odd|Der erste Schlag jeder Nacht ist ein WHUMP
Night-Light Stub|Odd|Starke Frets lassen 10 % mehr Mondperlen fallen
Chewed Pencil|Odd|Kundenwünsche zeigen ihren besten Preis vorab
Warm Pebble|Odd|+3 s Schlaf in der ersten Ebene
Squeaky Duck|Odd|Treffer, die dich erwischen, schubsen alle Frets weg
Marble of Marbles|Rare|Knöpfe rollen und schlagen Frets um
Borrowed Umbrella|Rare|Beute-Regen dauert doppelt so lang
Half a Whistle|Rare|Das Schaf kommt immer zu zweit
Unposted Letter|Rare|Jeder zehnte Kunde zahlt das Vierfache
Tin Moon|Rare|Rundumschläge ziehen Beute aus dem ganzen Bild an
Tangled Kite|Rare|Der Rutscher hinterlässt eine Schnur, an der Frets hängen bleiben
Third Slipper|Fabled|Du darfst zweimal direkt hintereinander rutschen
Upside-Down Clock|Fabled|Die letzten 3 Sekunden jeder Nacht laufen doppelt so lang
Grandmother's Thimble|Fabled|Ein Prachtkissen gelingt immer beim ersten Kissen
Button of Everything|Fabled|Knöpfe zählen als jedes Material
Snoring Seashell|Fabled|Alle 10 s zieht eine Welle Frets zu einem Haufen
Cloud on a String|Fabled|Eine Wolke folgt dir und wiederholt jeden fünften Schlag
The Last Yawn|Once in a Dream|WHUMP gähnt durch das ganze Bild: Frets schlafen ein, der nächste Schlag trifft alle
Feather That Fell Up|Once in a Dream|Federn kehren um und treffen beliebig oft
Patch from Nowhere|Once in a Dream|Ein Flicken auf der Decke zählt als jeder Nachbar
`.trim().split('\n').map(l => { const [name, rarity, text] = l.split('|'); return { name, rarity, text }; });

// Lage der Decke: der erste Flicken liegt in der Mitte, die Bereiche füllen Sechstel-Fächer nach außen. Wallop ist der größte und bekommt zwei davon, Ring für Ring. Je fünf Flicken eines Bereichs sind eine Reihe.
export const LAYOUT = (() => { const dir = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], fans = { W:[0, 5], D:[1], F:[2], T:[3], N:[4] }, first = QUILT[0].id, out = { [first]:{ q:0, r:0, row:null } };
  for (const br of Object.keys(BRANCHES)) { const F = fans[br]; let d = 1, i = 0, f = 0; QUILT.filter(n => n.br === br && n.id !== first).forEach((n, j) => { const a = dir[F[f]], b = dir[(F[f] + 2) % 6]; out[n.id] = { q:a[0] * d + b[0] * i, r:a[1] * d + b[1] * i, row:br + (Math.floor(j / 5) + 1) }; if (++i === d) { i = 0; if (++f === F.length) { f = 0; d++; } } }); } return out; })();
