// Spannung spät im Spiel: ab Ebene 41 kommen die Frets öfter, von weiter her und lassen sich beim Ausholen nicht mehr umhauen.
// Jeder Angriff behält seine volle Vorwarnung. Treffer kosten wie immer nur Zeit.
export const LATE = {
  from:40, full:90,        // wächst von Ebene 41 bis 90
  busy:4,                  // so viele mehr dürfen gleichzeitig ausholen
  soon:.9,                 // erster Angriff so viel früher nach dem Auftauchen
  rest:.4,                 // so viel kürzere Pause nach einem Angriff
  reach:1.3,               // holen aus so viel größerem Abstand aus
  far:1.9,                 // und stürmen bis zu so viel schneller,
  long:1.7 };              // notfalls auch so viel länger, damit der Satz wirklich ankommt
export const AIM = { past:1.2, mean:.82 }; // der Satz zielt kurz hinter Nod; Mittel des Tempoverlaufs beim Stürmen
export const press = floor => Math.max(0, Math.min(1, (floor - LATE.from) / (LATE.full - LATE.from)));
// Wer gerade ausholt oder stürmt, ist entschlossen: er lässt sich nicht wegschieben und macht seinen Anlauf zu Ende.
// War der Treffer genug, platzt er gleich danach von selbst (e.doomed).
export const set = (N, e) => N.press > 0 && (e.st === 'tell' || e.st === 'rush');
