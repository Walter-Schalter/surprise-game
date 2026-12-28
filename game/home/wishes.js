// Wer die Stammkunden sind: wie viel sie wollen, wie gut sie zahlen und was sie sagen. Regeln in workshop.js (newWishes, grant).
// share = Anteil einer üblichen Nacht, pay = Vielfaches vom Preis, bead = Mondperle dazu, pick: new = nur das neueste Kissen, old = gern Altes
export const STYLE = { calm:{ share:.25, pay:2, tag:'zahlt doppelt' }, grand:{ share:.8, pay:2, tag:'will viel, zahlt doppelt' }, tiny:{ share:.05, pay:5, tag:'will wenig, zahlt fünffach' }, picky:{ share:.2, pay:2.5, pick:'new', tag:'will nur das Neueste' }, old:{ share:.2, pay:3, pick:'old', tag:'mag Altes, zahlt dreifach' }, gift:{ share:.25, pay:1.5, bead:1, tag:'legt eine Mondperle dazu' } };
// Stil | Bitte | Dank, in der Reihenfolge von GUESTS
export const WHO = `calm|Meine Enkel schlafen nur auf deinen Kissen.|Huhu! Genau wie bestellt.
grand|In der Backstube kippt nachts die ganze Schicht um.|Alle schnarchen. Danke!
tiny|Ich hab ganz lange gespart. Reicht das?|Das nehm ich überall mit hin!
old|Früher war alles weicher. Hast du so eins?|Ach, wie damals.
gift|Ich zahl nicht viel. Aber ich hab was Glänzendes.|Hier, das lag im Teich.
picky|Ich sehe schlecht, aber ich fühle jede Naht.|Hm. Tadellos.
grand|Ich mach ein Lagerfeuer. Alle brauchen was zum Sitzen.|Das wird gemütlich.
calm|Eins fürs Sofa und eins für die Krümel.|Passt zu meinen Keksen.
picky|Ich liege nur auf dem Neuesten.|Schnurr. In Ordnung.
old|So eins hatte ich als Küken.|Jetzt schlaf ich wieder gut.
calm|Ich stehe den ganzen Tag. Auf einem Bein.|Endlich sitzen.
tiny|Eins zum Draufschwimmen!|Es schwimmt! Fast!
old|Gutes braucht Zeit. Lass dir welche.|Langsam genäht, das merkt man.
grand|Die ganze Mannschaft hat Rücken.|Ahoi und gute Nacht!
picky|Auf der Bühne nur das Schönste, Liebling.|Applaus für dich!
tiny|Schnell, schnell, ich muss weiter!|Schon weg! Danke!
old|Es darf ruhig ein bisschen kratzen.|Wunderbar altmodisch.
gift|Ich tausche gern. Frag nicht, woher.|Ein ehrlicher Handel.
grand|Ich brauch immer etwas mehr.|Da pass ich drauf!
calm|Ein Kissen für jeden Wochentag, bitte.|Montag wird gut.
tiny|Eins für kopfüber.|Hält sogar an der Decke!
gift|Ich liefere aus, und das hier blieb übrig.|Mit Stempel und Dank.
calm|Der Winter wird lang.|Jetzt kann es schneien.
picky|Es muss zur Krone passen.|Wir sind zufrieden.
old|Ruß sieht man darauf nicht, oder?|Schwarz schläft es sich am besten.`.split('\n').map(l => { const [style, ask, thanks] = l.split('|'); return { style, ask, thanks }; });
export const styleOf = who => STYLE[WHO[who]?.style] || STYLE.calm;
// Jeder erfüllte Wunsch ist ein Herz. Jedes Herz: 5 % mehr, höchstens fünf
export const HEART = { max:5, pay:.05 };
export const heartsMax = st => HEART.max + (st.q?.t33 || 0); // Guest Book (t33): je Stufe eins mehr
export const hearts = (st, who) => Math.min(heartsMax(st), st.hearts?.[who] || 0);
