// Zeichnet eine Nacht. Kennt die Regeln nicht, liest nur N und seine Ereignisse.
// Reihenfolge: Raum → Licht am Boden → Figuren nach Tiefe → Wirkungen → Blende. Alles kommt aus einem Sammelbild, dadurch genügen zwei Zeichenaufrufe.
import { cone, CONE } from '../fight/moves.js'; import { TREAT } from '../fight/treats.js'; import { ADOPT } from '../fight/adopt.js'; import { createGL } from '../core/gl.js'; import { fillSheet } from './sprites.js'; import { createSheet } from './sheet.js'; import { createStage } from './stage.js'; import { EDGE, LIGHTS, roomOf } from './room.js'; import { createHero } from './hero.js'; import { createCrowd } from './crowd.js'; import { createFx } from './fx.js'; import { createTide } from './tide.js'; import { createProps } from './props.js'; import { createSwings } from './swings.js'; import { createGears } from './gears.js'; import { createChest, royal } from './chest.js'; import { HOLE } from '../fight/night.js'; import { MATERIALS } from '../core/data.js';
const TAU = 6.2832, cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, FRET = 0, LOOT = 1, NOD = 2, CHEST = 3, SHEEP = 4, BALL = 5, CLOCK = 6, AWAY = 7, OPENED = 8, SEAT = 9, FORT = 10, PET = 11;
export function createView(canvas, set) {
  const G = createGL(canvas); if (!G) return null; let A, S, K = 0, q = 1, place = 0, more = 0, timer = 0, beat = 0, night = false, hope = { floor:1, wears:[] }, irisT = 1, lost = 0, t = 0, storm = 0, extra = 0; const V = { x:0, y:0, w:1280, h:720, G, quality:1 }, hero = createHero(G), sea = createTide(G), crowd = createCrowd(G, sea), things = createProps(G), yard = createSwings(G), loft = createGears(G), box = createChest(G), F = createFx(G, set, hero, things, loft), walls = createStage(G);
  // Neue Bildschärfe: nur vermessen. Gemalt wird in kleinen Häppchen, solange der Titel oder die Werkstatt zu sehen ist, sonst beim ersten Bild der Nacht
  function build(k) { K = k; A?.free(); A = createSheet(G, k, more); fillSheet(A); fightArt(A); A.open(); S = A.spr; sea.free(); kick(); }
  const kick = () => { timer ||= setTimeout(idle, 0); };
  function idle() { timer = 0; if (G.lost || !A.tex) return; if (!A.step(6) || !walls.step(96) || !ahead()) kick(); }
  // Von wo die nächste Nacht startet: Dann ist beim Losgehen schon alles gemalt. Darf jederzeit gerufen werden, kostet selbst nichts
  V.expect = (floor, wears = []) => { hope = { floor, wears:[].concat(wears).filter(Boolean) }; night = false; kick(); };
  function ahead() { const { floor, wears } = hope, st = (floor - 1) % 5, w = Math.floor((floor - 1) / 25), p = roomOf(floor); if (night) return true; if (p !== place) { walls.enter(p); place = p; return false; } for (const m of MATERIALS.filter(m => m[2] <= floor).slice(-6)) if (A.soon(m[3], st, w)) return false; for (const m of wears.length ? wears : ['plain']) if (A.soon('pillow-' + m)) return false; return true; }
  // Alles bereitlegen, was diese Nacht braucht. Fehlt ein Platz im Sammelbild, wird es einmal größer angelegt
  function supply(N) { const st = (N.floor - 1) % 5, w = Math.floor(((N.env || N.floor) - 1) / 25), all = () => { A.tick(); let ok = true, bare = true; for (const m of N.mix) ok = A.need(m[0], st, w) && ok; let last = null; for (const e of N.foes) if (e.k !== last) ok = A.need(last = e.k, st, w) && ok; for (const p of [...(N.wears || [N.wear]), N.off]) if (p && A.has('pillow-' + p)) { bare = false; ok = A.need('pillow-' + p) && ok; } if (bare) ok = A.need('pillow-plain') && ok; return ok; };
    A.finish(); while (!all()) { more += 4; build(K); A.finish(); }
    if (N.phase !== 'play' || N.t < 1) return; // was als Nächstes kommt, entsteht nebenbei
    const next = MATERIALS.find(m => m[2] === N.floor + 1); if (next) A.soon(next[3], N.floor % 5, Math.floor(N.floor / 25)); if (N.S.lining && N.wears?.length) { const i = MATERIALS.findIndex(m => m[0] === N.wears[0]), m = MATERIALS[(i + 1) % MATERIALS.length]; if (m[2] <= N.best + 1) A.soon('pillow-' + m[0]); }
    if (A.step(2)) { const p = roomOf(N.env && N.env !== N.floor ? w * 25 + N.floor % 25 + 1 : N.floor + 1); if (p !== place) { walls.soon(p); if (beat++ % 3 === 0) walls.step(40); } } }
  // Sichtbarer Ausschnitt: immer die ganze Spielfläche, dazu so viel Rand, wie der Bildschirm hergibt
  V.resize = () => { const W = innerWidth, H = innerHeight, a = W / H, base = 1280 / 720; if (a > base) { V.h = 720; V.w = Math.min(EDGE.w, 720 * a); } else { V.w = 1280; V.h = Math.min(EDGE.h, 1280 / a); } V.x = 640 - V.w / 2; V.y = 360 - V.h / 2; if (V.h > 720) V.y = Math.min(EDGE.y + EDGE.h - V.h, Math.max(EDGE.y, 372 - V.h / 2)); V.w /= ZOOM; V.h /= ZOOM; V.x = 640 - V.w / 2; V.y = Math.min(EDGE.y + EDGE.h - V.h, FOCUS - V.h / 2); /* nie unter den gemalten Raum, sonst bleibt auf Tablets ein schwarzer Streifen */ // Kampf: näher heran, die Kamera steht
    const s = Math.min(W / V.w, H / V.h); V.scale = s; V.cssW = V.w * s; V.cssH = V.h * s; V.left = (W - V.cssW) / 2; V.top = (H - V.cssH) / 2; const px = s * Math.min(2, devicePixelRatio || 1) * V.quality; q = Math.min(px, 2.2); canvas.width = Math.round(V.w * q); canvas.height = Math.round(V.h * q); Object.assign(canvas.style, { width:V.cssW + 'px', height:V.cssH + 'px', left:V.left + 'px', top:V.top + 'px' }); const want = cl(Math.ceil(q * 4) / 4, .75, 2); if (!K || want > K + .2 || want < K - .2 && !night) build(want); /* Mitten in der Nacht nie kleiner neu malen: Das hielte ein schwaches Handy genau dann an, wenn es entlastet werden soll */ walls.fit(Math.min(K, 2), V, place); kick(); };
  V.toWorld = (x, y) => ({ x:V.x + (x - V.left) / V.scale, y:V.y + (y - V.top) / V.scale }); V.toScreen = (x, y) => ({ x:V.left + (x - V.x) * V.scale, y:V.top + (y - V.y) * V.scale });
  G.onRestore = () => { build(K); walls.lost(); };
  V.reset = () => { F.reset(); irisT = 0; storm = lost = extra = 0; hero.reset(); things.reset(); box.reset(); sea.reset(); loft.reset(); };
  V.events = ev => { for (const e of ev) if (e.k === 'floor') { irisT = 0; box.reset(); night = true; place = roomOf(e.floor); } else if (e.k === 'chestOn') box.woke(); else if (e.k === 'tidewarn') sea.warn(e.secs); else if (e.k === 'chestOpen') box.opened(e, box.royal); else if (e.k === 'pop') { const L = crowd.last; for (let i = 0; i < L.length; i += 2) if (Math.abs(L[i] - e.x) < 45 && Math.abs(L[i + 1] - e.y) < 45) { e.last = true; break; } } F.events(ev); };

  const full = (s, al, tint, add = 0) => { const zx = (V.w + 60) / s.w, zy = (V.h + 60) / s.h; G.at(s, V.x - 30 - s.x0 * zx, V.y - 30 - s.y0 * zy, zx, zy, 0, al, 0, add, tint); };
  function lights() { const L = LIGHTS[place]; for (let i = 0; i < L.flames.length; i++) { const [x, y, z] = L.flames[i], w = Math.sin(t * 8 + i * 2) + Math.sin(t * 13.7 + i) * .6; G.at(S['flame' + [0, 1, 2, 1][Math.floor(t * 9 + i * 1.7) % 4]], x, y, z, z * (.96 + w * .05)); G.at(S.glow, x, y - 12, 1.15 * z, 1.1 * z, 0, .07 + w * .035, 0, 1); } // der ruhige Teil des Scheins ist schon in den Raum gemalt
    for (let i = 0; i < 14; i++) { const u = (t * (.018 + i % 5 * .004) + i * .377) % 1, z = .34 + i % 3 * .14; G.at(S.dot, L.dust[0] + (i * 97 % 100) / 100 * (L.dust[1] - L.dust[0]) + u * 90 + Math.sin(t * .5 + i) * 16, 250 + u * 290, z, z, 0, Math.sin(u * 3.1416) * .5, 0, .8, 0xffe2c4); } }
  function loot(o, k) { const x = lerp(o.px, o.x, k), y = lerp(o.py, o.y, k), big = Math.min(1.5, 1 + Math.log10(o.n || 1) * .22) * (o.lucky ? 1.7 : 1), fall = o.rain && !o.fly ? cl(o.a / (o.dur || .6)) : 1, z = (heap && !o.lucky ? .98 : 1.1) * (o.rain && rainy ? 1.25 : 1) * big * (1 - o.fly * .35), bob = o.fly || o.a < .5 ? 0 : Math.abs(Math.sin(t * 3 + o.r * 9)) * 2.4;
    if (!o.fly && (fall < 1 || !heap)) G.at(S.shadow, x, o.gy + 7, .25 * big * (1.6 - fall * .6), .25 * big * (1.6 - fall * .6), 0, .3 + fall * .7); if (o.rain && !o.fly && rainy) G.at(S.glow, x, y - bob, .5, .5, 0, .55 + .2 * Math.sin(t * 7 + o.r * 5), 0, 1, 0x50c8ff); if (o.lucky && !o.fly) { G.at(S.rays, x, y, .62, .62, t * .8, .8, 0, .6); G.at(S.spark, x + Math.sin(t * 3) * 17, y - 9 + Math.cos(t * 3.7) * 9, 1.3); } if (o.m === 'bead') G.at(S.halo, x, y, .42 + Math.sin(t * 5) * .05, undefined, 0, .8, 0, .7);
    if (o.fly > 0) { const vx = o.x - o.px, vy = o.y - o.py, v = Math.hypot(vx, vy); if (v > 2) { const L = Math.min(46, v * 3.2), r = Math.atan2(vy, vx); G.at(S.dot, x - Math.cos(r) * L * .5, y - Math.sin(r) * L * .5, L / 7, .9, r, .55, 0, .4, 0xd8f0ff); } } // Schweif: Beute saust zu Nod
    G.at(S['loot-' + o.m] || S['loot-Fluff'], x, y - bob, z, fall < 1 ? z * 1.15 : z, o.r + o.fly * 3 + (fall < 1 ? o.a * 5 : 0)); if (sea.level && !o.fly && fall === 1) sea.wade(S, x, y + 4, .42 * big, o.r * 9); }
  // Wecker über Nod: beim Klingeln und am Ende der Nacht
  function clock(n, on) { const p = cl(on * 6), w = Math.sin(t * 46) * .13, x = n.x, y = Math.max(V.y + 150, n.y - 178) - Math.abs(Math.sin(t * 15)) * 7; G.at(S.glow, x, y, 2, 2, 0, .3 * p, 0, 1); G.at(S.clock, x, y, .86 * p, .86 * p, w, p); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const u = (t * 2.6 + i * .5) % 1; G.at(S.arc, x + s * (44 + u * 26), y - 8, s * (.6 + u * .4), .6 + u * .4, 0, (1 - u) * p); } }
  const pool = [], order = []; let used = 0, heap = false, rainy = false; const put = (y, w, o) => { const e = pool[used] || (pool[used] = { y:0, w:0, o:null }); used++; e.y = y; e.w = w; e.o = o; order.push(e); }, byY = (a, b) => a.y - b.y;

  V.draw = (N, k, dt) => { t += dt; if (canvas.width < 2 || G.lost) return; rainy = N?.treat?.kind === 'rain'; const n = N?.nod, stage = N ? (N.floor - 1) % 5 : 0, world = N ? Math.floor(((N.env || N.floor) - 1) / 25) : 0; V.stage = stage; if (N?.env && irisT === 0) place = roomOf(N.env); if (N) supply(N); else A.finish(); const bg = walls.get(place); if (n) { hero.update(n, dt, N); things.update(N, dt); } box.update(dt); sea.update(N, dt); loft.update(N, dt); F.update(N, dt); irisT = Math.min(1, irisT + dt * 2.4); const j = set.shake * F.shake;
    G.begin(V.x + Math.sin(t * 91) * j * .7, V.y + Math.cos(t * 77) * j * .5, V.w, V.h); G.use(bg.tex); G.spr(bg.spr); G.gl.disable(G.gl.BLEND); G.use(A.tex); G.gl.enable(G.gl.BLEND); // Der Raum ist deckend, ohne Mischen geht er schneller
    if (N) { sea.draw(A.tex); if (sea.level) sea.ripples(S); storm += ((N.storm > 0 ? 1 : 0) - storm) * Math.min(1, dt * 4); }
    lights();
    if (N) { hatch(N, dt);
      G.at(S.glow, n.x, n.y - 14, 3, 2.1, 0, .15, 0, 1); if (n.charge > .12) { const r = 1.5 * Math.sqrt(N.area || N.S.area), a = cl(n.charge); G.push(n.x, n.y, r, r * .77); G.pop(); F.hoop(S, n.x, n.y, r, r * .77, .25 + a * .5); G.push(n.x, n.y, r, r * .77); G.at(S.disc, 0, 0, a, a, 0, a < 1 ? .35 : .5 + Math.sin(t * 22) * .15, 0, .4); G.pop(); }
      if (N.gears?.length) loft.floor(N, S, t); if (N.trails?.length) loft.trails(N, S, t); if (N.soots?.length) loft.soots(N, S, t);
      if (N.puddles) things.puddles(N, S, t); things.garland(N, S, t); if (N.strings?.length) things.strings(N, S, t);
      const seats = yard.list(N); if (seats.length) yard.lanes(seats, S, t); if (N.whirls?.length) yard.whirls(N, S, t); if (N.echoes?.length) yard.echoes(N, S, t); crowd.under(N, S, t); if (N.moon) moonlight(N, k); stomps(N, k); wedge(N); hero.heat = crowd.heat = F.heat; F.ground(S); used = order.length = 0; heap = N.loot.length > 70; for (const e of N.foes) put(e.y, FRET, e); if (N.pet?.state === 'sleep') put(N.pet.s.y, PET, N.pet.s); for (const l of N.loot) put(l.fly ? 2000 : l.gy - 4, LOOT, l); put(n.y, NOD, n); if (N.chest) put(N.chest.y, CHEST, N.chest); if (N.fort) put(N.fort.y, FORT, N.fort); if (box.open) put(box.open.y, OPENED, box.open); if (N.sheep) put(N.sheep.y, SHEEP, N.sheep); if (N.ball) put(N.ball.y, BALL, N.ball); if (N.balls) for (const b of N.balls) if (b !== N.ball) put(b.y, BALL, b); if (N.clock) put(1999, CLOCK, N.clock); if (n.away) put(n.away.y + 6, AWAY, n.away); for (const s of seats) if (yard.moving(s)) put(yard.seat(s).y, SEAT, s); order.sort(byY); hero.ghosts(S);
      for (const { w, o } of order) { if (w === FRET) { if (o.aim && N.phase === 'play') rim(o, k, stage, world); crowd.fret(o, k, S, stage, t, world); } else if (w === LOOT) loot(o, k); else if (w === PET) napper(N, o, k, stage, world); else if (w === NOD) { hero.draw(N, k, S); if (sea.level) sea.wade(S, lerp(n.px, n.x, k), lerp(n.py, n.y, k), 1.05, 3, cl(Math.hypot(n.vx, n.vy) / 160)); if (N.soaked > 0) for (let i = 0; i < 3; i++) { const u = (t * 1.4 + i / 3) % 1; G.at(S.drop || S.dot, n.x + (i - 1) * 17, n.y - 66 + u * 50, 1.1, undefined, 0, Math.sin(u * 3.1416) * cl(N.soaked * 3)); } } else if (w === CHEST) box.draw(o, S, t); else if (w === FORT) loft.fort(N, S, t); else if (w === OPENED) box.drawOpen(o, S, t); else if (w === SHEEP) things.sheep(o, k, S); else if (w === BALL) things.ball(o, k, S); else if (w === CLOCK) things.clock(o, S); else if (w === SEAT) yard.draw(o, S, t); else things.away(o, S, hero.pillow(N, S)); }
      // Wie verdeckt ist Nod? Zählt, was vor ihm steht, wie eng es ringsum ist und wie viel dort gerade blitzt und staubt
      let hide = 0; for (const e of N.foes) { const dx = Math.abs(e.x - n.x), dy = e.y - n.y; if (dy > 0 && dy < 96 && dx < 52) hide += .45; else if (dx < 130 && dy > -100 && dy < 120) hide += .08; } for (const f of F.list) if (f.a > 0 && Math.abs(f.x - n.x) < 70 && Math.abs(f.y - n.y + 36) < 80) hide += .07; lost += (cl(hide) - lost) * Math.min(1, dt * 9);
      if (N.pops?.length) things.pops(N, S, t); if (N.clouds?.length) things.clouds(N, S, t);
      crowd.over(N, S, t); if (N.shots?.length) things.shots(N, S); if (N.planes?.length) things.planes(N, k, S); if (N.motes?.length) things.motes(N, S, t); if (N.chutes?.length) yard.chutes(N, S, t); if (N.bubbles?.length) yard.bubbles(N, S, t); if (N.stars > 0) loft.stars(N, S, t); F.floor(S); if (N.open && N.phase === 'play') G.at(S.arrow, HOLE.x, HOLE.y + 64 + Math.sin(t * 6) * 6, 1.1, 1.1, 3.1416); else if (N.chest?.on) G.at(S.arrow, N.chest.x, N.chest.y - (royal(N.chest) ? 172 : 134) + Math.sin(t * 6) * 6, 1.1);
      if (storm > .02) for (let i = 0; i < 26; i++) { const u = (t * (.42 + i % 5 * .06) + i * .619) % 1, x = V.x + ((i * 173 % 997) / 997) * V.w + Math.sin(t * 1.4 + i) * 26; G.at(i % 3 ? S.puff : S.feather, x, V.y - 20 + u * (V.h + 40), .3 + i % 4 * .07, undefined, t * (1 + i % 3) + i, .5 * storm); } }
    F.draw(S); if (N && N.phase === 'play') { shower(N); beacons(N, k); crowd.alarms(N, k, S, stage, t, world); if (N.holdT > 0) yard.held(N, S, t, V.y + 110); if (lost > .06) { const w = cl(lost * 2 - 1); if (w > .02) for (let i = 0; i < 5; i++) { G.push(Math.cos(i * TAU / 5 - .3) * 4.600, Math.sin(i * TAU / 5 - .3) * 4.600); hero.draw(N, k, S, w, true); G.pop(); } hero.draw(N, k, S, cl(lost * 2)); } } if (n && N.pet?.state === 'carry') rider(N, k, stage, world); if (n && F.ring > 0) clock(n, F.ring); if (F.flash > 0 && set.flash) full(S.tide, F.flash * .5, 0x3c3cd0);
    extra += ((N?.bonus > 0 && N.phase === 'play' ? cl(N.bonus / 1.5, .35) : 0) - extra) * Math.min(1, dt * 3); if (extra > .02) { full(S.tide, extra * (.27 + Math.sin(t * 2.6) * .05), 0x1280e8, .9); for (let i = 0; i < 12; i++) { const u = (t * .22 + i * .381) % 1, sd = i % 2 ? 1 : -1; G.at(S.spark, 640 + sd * (V.w / 2 - 22 - i * 37 % 54), V.y + V.h * (1 - u), .9 + i % 3 * .3, undefined, t + i, Math.sin(u * 3.1416) * extra * .8, 0, .5, 0x90dcff); } } // Double Alarm: solange die Zugabe läuft, schimmert der Rand golden
    iris(N, n); G.flush(); };
  function iris(N, n) { let cx = 640, cy = 380, r = 1; if (N?.phase === 'down') { r = 1 - cl((N.pt - .3) / .42); cx = HOLE.x; cy = HOLE.y - 20; } else if (irisT < 1) { r = irisT ** 1.6; cx = n?.x ?? 640; cy = (n?.y ?? 420) - 30; } if (r >= 1) return; const z = Math.max(.001, r * 6.2), W = 256 * z; if (z > .02) G.at(S.iris, cx, cy, z * 2, z * 2); for (const [x, y, w, h] of [[V.x - 40, V.y - 40, V.w + 80, cy - W - V.y + 41], [V.x - 40, cy + W - 1, V.w + 80, V.h + 80], [V.x - 40, V.y - 40, cx - W - V.x + 41, V.h + 80], [cx + W - 1, V.y - 40, V.w + 80, V.h + 80]]) if (w > 0 && h > 0) G.at(S.white, x, y, w / 8, h / 8, 0, 1, 0, 0, 0x0f090e); }
  // Luke im Boden: zu mit Eisenbändern, beim Öffnen klappt der Deckel mit Schwung nach hinten, unten brennt warmes Licht
  let lid = 0, swing = 0;
  function hatch(N, dt) {
    const open = N.open || N.phase === 'down', x = HOLE.x, y = HOLE.y, [stone, wood, under] = HATCH[Math.floor(((N.env || N.floor) - 1) / 25) % HATCH.length]; if (!open) lid = swing = 0;
    else { swing += (1 - lid) * 260 * dt; swing *= Math.exp(-dt * 11); lid = Math.min(1.18, lid + swing * dt); } // federt kurz nach
    if (open) { G.at(S.glow, x, y - 4, 3.4, 2.4, 0, .34 + Math.sin(t * 5) * .07, 0, 1); G.at(S.hatchPit, x, y, 1, 1, 0, 1, 0, 0, stone); } else G.at(S.hatchRim, x, y, 1, 1, 0, 1, 0, 0, stone);
    const a = Math.min(1.18, lid) * 2.05, sy = Math.cos(a); // um die hintere Kante
    G.at(S.hatchLid, x, y - 26, 1, open ? sy || .02 : 1, 0, 1, 0, 0, sy < 0 ? under : wood);
    if (!open) return;
    G.at(S.spill, x, y - 6, 1, .75 + Math.sin(t * 5) * .05, 0, .5 * cl(lid), 0, .8);
    const n = N.nod; if (n.hatch > 0) { const u = cl(n.hatch / HOLE.stand); G.at(S.hoop, x, y, .62 - u * .2, (.62 - u * .2) * .72, 0, .5 + u * .5, 0, .6, 0xfff0c0); } }

  // Mondstrahl: ein weicher Lichtkreis am Boden mit Strahl von oben. Er blendet auf und blinkt, bevor er verlischt
  function moonlight(N, k) {
    const m = N.moon, x = lerp(m.px, m.x, k), y = lerp(m.py, m.y, k), r = m.r / 100, al = cl((TREAT.moon.time - m.t) * 2.5) * (m.t < 1.6 ? .55 + .45 * Math.abs(Math.sin(m.t * 9)) : 1), breathe = 1 + Math.sin(t * 2.3) * .02;
    G.at(S.moonpool, x, y, r * breathe, r / 1.3 * breathe, 0, .62 * al, 0, .8, 0xffb060); G.at(S.moonbeam, x, y, r, 1.25, 0, (.3 + Math.sin(t * 1.7) * .05) * al, 0, 1, 0xffc890); G.at(S.moonrim, x, y, r * breathe, r / 1.3 * breathe, 0, .9 * al, 0, .7, 0xffe0c0);
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * .5; G.at(S.spark, x + Math.cos(a) * m.r * .97, y + Math.sin(a) * m.r * .97 / 1.3, 1.1 + .5 * Math.sin(t * 4 + i * 2), undefined, 0, al, 0, .4, 0xfff0e0); }
    for (let i = 0; i < 12; i++) { const u = (t * (.14 + i % 3 * .05) + i * .618) % 1, a = i * 2.4; G.at(S.spark, x + Math.cos(a) * m.r * (.15 + i % 5 * .13), y + Math.sin(a) * m.r * .6 * (.15 + i % 5 * .13) - u * 130, .5 + i % 3 * .22, undefined, t + i, Math.sin(u * 3.1416) * al, 0, .6, 0xffe4cc); }
    const up = al * cl(TREAT.moon.time - m.t - 2.8), my = Math.max(V.y + 120, y - 215); G.at(S.glow, x, my, 1.5, 1.5, 0, .55 * up, 0, 1, 0xffc890); G.at(S.moonface, x, my + Math.sin(t * 2) * 4, 1, 1, Math.sin(t * 1.3) * .08, up); } // der Mond erscheint erst, wenn die Ansage weg ist
  // Beuteregen: goldene Tropfen rund um Nod
  function shower(N) {
    const T = N.treat; if (T?.kind !== 'rain' || !(T.clock > 0)) return; const al = cl(T.clock * 2) * cl((TREAT.rain.time - T.clock) * 4);
    for (let i = 0; i < 34; i++) { const u = (t * (1.1 + i % 5 * .09) + i * .618) % 1, x = N.nod.x + (i * 97 % 420 - 210), y = N.nod.y + (i * 53 % 220 - 110), q = y - (1 - u) * 300;
      G.at(S.spark, x, q, .42, 2.3 + i % 3 * .6, 0, al * cl(u * 4) * .85, 0, .8, 0x60d0ff); if (u > .86) G.at(S.spark, x, y, 1.3, .7, 0, al * (1 - u) * 6, 0, .7, 0x90dcff); } }
  // Holt der Riese aus, wächst der rote Kreis am Boden. Ist er voll, stampft er
  function stomps(N, k) { for (const e of N.foes) if (e.stomp > 0) { const x = lerp(e.px, e.x, k), y = lerp(e.py, e.y, k), r = TREAT.giant.r / 100, u = cl(e.stomp);
      G.at(S.disc, x, y, r * u, r * u * .77, 0, .42, 0, 0, 0x4050ff); G.at(S.disc, x, y, r, r * .77, 0, .2, 0, 0, 0x4050ff); F.hoop(S, x, y, r, r * .77, .8 + .2 * Math.sin(t * 20), u > .8 ? .35 : 0, 0x6070ff); } }
  // Über allem: das „!“ des Riesen, die Herzen des Goldenen und ein Pfeil, falls die Überraschung außerhalb des Bildes ist
  function beacons(N, k) {
    for (const e of N.foes) { if (!e.treat || e.dead || e.born < 1) continue; const x = lerp(e.px, e.x, k), y = lerp(e.py, e.y, k);
      if (e.stomp > 0) { const q = cl(e.stomp * 7), z = (q < 1 ? q * 1.6 : 1.4 + Math.sin(t * 18) * .08); G.at(S.bang, x, Math.max(V.y + 84, y - 100 * e.z), z, z); }
      if (e.treat === 'gold') for (let i = 0; i < TREAT.gold.hits; i++) { const q = i < e.hp; G.at(S.pip, x + (i - 1) * 17, y - 96 - Math.abs(Math.sin(t * 6 + i)) * 2, 1, 1, 0, q ? 1 : .45, 0, 0, q ? 0xffffff : 0x605058); }
      if (e.treat === 'giant' || e.treat === 'gold') offscreen(x, y - 30); }
    if (N.moon) offscreen(N.moon.x, N.moon.y); if (N.pet?.state === 'sleep') offscreen(N.pet.s.x, N.pet.s.y - 20); }
  // Der Schläfer: er streckt sich beim Gähnen, setzt sich und liegt in einem weichen Lichtkreis
  function napper(N, o, k, stage, world) {
    const P = N.pet, u = cl(P.t / ADOPT.yawn), yawn = Math.sin(u * 3.1416), sit = cl((P.t - ADOPT.yawn * .7) * 3), br = Math.sin(t * 2.1) * .03 * sit, near = cl(P.near / ADOPT.hold);
    G.at(S.glow, o.x, o.y - 16, 2.8, 2, 0, (.5 + .08 * Math.sin(t * 2) + near * .35) * cl(u * 2), 0, 1, 0x90d4ff); G.at(S.moonrim, o.x, o.y + 3, .5 + near * .06, .32 + near * .04, 0, .5 * sit, 0, .8, 0xa8e0ff);
    G.push(o.x, o.y, 1 - yawn * .1 + sit * .08 - br, 1 + yawn * .24 - sit * .1 + br); G.push(-o.x, -o.y, 1, 1); crowd.fret(o, k, S, stage, t, world); G.pop(); G.pop(); }
  // Aufgehoben: er liegt schlafend auf Nods Mütze und fährt mit, auch durch die Falltür
  const ride = {};
  function rider(N, k, stage, world) {
    const n = N.nod, q = 1 - (N.phase === 'down' ? cl(N.pt / .7) : 0) * .5, x = lerp(n.px, n.x, k) - n.f * 6 * q, y = lerp(n.py, n.y, k) - (106 + Math.sin(t * 2.1) * 1.2) * q;
    Object.assign(ride, N.pet.s, { x, px:x, y, py:y, z:N.pet.s.z * .74 * q, p:t });
    G.push(x, y, 1.1, .86); G.push(-x, -y, 1, 1); crowd.fret(ride, k, S, stage, t, world); G.pop(); G.pop(); }
  function offscreen(x, y) { const m = 34; if (x > V.x && x < V.x + V.w && y > V.y && y < V.y + V.h) return; const ax = cl(x, V.x + m, V.x + V.w - m), ay = cl(y, V.y + 120, V.y + V.h - m) /* unter Leiste und Zetteln */, a = Math.atan2(y - ay, x - ax), b = Math.sin(t * 7) * 5; G.at(S.arrow, ax + Math.cos(a) * b, ay + Math.sin(a) * b, 1.2, 1.2, a - Math.PI / 2); }

  // Der Kegel: Die ganze Fläche ist immer blass zu sehen, mit klarem Rand. Ein hellerer Fächer wächst von Nod bis zum Bogen: die Ladung.
  // Ist er voll, blitzt er hell auf und das Laden beginnt von vorn
  function wedge(N) {
    const n = N.nod; if (N.phase !== 'play' || n.away) return;
    const c = cone(N), i = BASES.reduce((b, v, j) => Math.abs(v - c.half) < Math.abs(BASES[b] - c.half) ? j : b, 0), a0 = BASES[i], sx = c.r / 100 * Math.cos(c.half) / Math.cos(a0), sy = c.r / 100 * Math.sin(c.half) / Math.sin(a0);
    const fill = n.done ? cl(1 - n.cd / n.per) : 1, flash = n.done ? cl(1 - (n.per - n.cd) / .2) : 0;
    G.push(n.x, n.y, 1, 1 / CONE.flat); G.push(0, 0, 1, 1, Math.atan2(c.uy, c.ux));
    const warm = 0xa8e2ff, /* BGR: warmes Gelb */ ripe = cl((fill - .78) / .22); G.at(S['wedge' + i], 0, 0, sx, sy, 0, .13, 0, 0, warm);
    if (fill > .03) { G.at(S['wedge' + i], 0, 0, sx * fill, sy * fill, 0, .2 + ripe * .14, 0, 0, warm); G.at(S['arc' + i], 0, 0, sx * fill, sy * fill, 0, .45, 0, 0, warm); }
    G.at(S['edge' + i], 0, 0, sx, sy, 0, .42 + ripe * .3, 0, 0, warm); G.at(S['arc' + i], 0, 0, sx, sy, 0, .95, 0, 0, warm);
    if (flash > 0) { G.at(S['wedge' + i], 0, 0, sx, sy, 0, .75 * flash, 1); G.at(S['arc' + i], 0, 0, sx * 1.05, sy * 1.05, 0, flash, 1); }
    G.pop(); G.pop(); }

  // Weißer Rand um alles, was der nächste Schlag trifft: dieselbe Figur, rundum versetzt und ganz weiß darunter
  function rim(e, k, stage, world) {
    const spr = G.spr; G.spr = (s, al) => spr(s, al, 1, 0, 0xffffff);
    for (const [dx, dy] of RIM) { G.push(dx, dy); crowd.fret(e, k, S, stage, t, world, true); G.pop(); }
    G.spr = spr; }
  V.fxCount = () => F.list.length; return V; }

// Falltür je Welt eingefärbt: [Steinrand, Deckel, Deckel von unten], Werte als 0xBBGGRR
const HATCH = [[0xffffff, 0xffffff, 0xa8a0a0], [0xbee0ff, 0xc4e6ff, 0x7a92a8], [0xffd2c6, 0xe6d4e4, 0x988894], [0xe2ecac, 0xccead2, 0x80988a], [0xffcae0, 0xb8e2ff, 0x788ea8]];
const ZOOM = 1.2, FOCUS = 462, BASES = [.48, .65, .85, 1.1, 1.4], RIM = [[-2.6, 0], [2.6, 0], [0, -2.6], [0, 2.4]];
// Eigene Bilder für den Kampf: Kegel in einigen Öffnungen, die Luke, das Ausrufezeichen
function fightArt(A) {
  BASES.forEach((a, i) => {
    const sector = c => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 100, -a, a); c.closePath(); };
    A.add('wedge' + i, -4, -104, 108, 208, c => { const g = c.createRadialGradient(0, 0, 4, 0, 0, 100); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,1)'); c.fillStyle = g; sector(c); c.fill(); });
    A.add('edge' + i, -4, -104, 112, 208, c => { c.lineCap = 'round'; const g = c.createRadialGradient(0, 0, 18, 0, 0, 100); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, '#fff'); c.strokeStyle = g; c.lineWidth = 1.7; c.beginPath(); c.moveTo(100 * Math.cos(a), -100 * Math.sin(a)); c.lineTo(0, 0); c.lineTo(100 * Math.cos(a), 100 * Math.sin(a)); c.stroke(); });
    A.add('arc' + i, -4, -104, 112, 208, c => { c.lineCap = 'round'; c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.beginPath(); c.arc(0, 0, 100, -a, a); c.stroke(); });
  });
  const oval = (c, rx, ry, x = 0, y = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); };
  const slab = (c, x, y, w, h, r, fill, line = '#3a2226', lw = 2.5) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = line; c.lineWidth = lw; c.stroke(); } };
  // Falltür im Boden: ein Kranz ungleicher Steine, darin Bretter mit Querstrebe und Eisenring
  const STONES = [[-58, -36, 30, 14], [-27, -39, 34, 13], [9, -38, 25, 14], [35, -36, 24, 13], [-61, -20, 14, 26], [47, -21, 15, 22], [-60, 8, 13, 24], [48, 3, 13, 28], [-57, 33, 26, 13], [-30, 34, 33, 12], [5, 35, 29, 12], [36, 32, 22, 13]];
  const frame = c => { c.fillStyle = 'rgba(14,8,12,.45)'; oval(c, 70, 52, 0, 3); c.fill(); slab(c, -48, -26, 96, 60, 4, '#1c1018', '#2a181c', 2);
    STONES.forEach(([x, y, w, h], i) => { slab(c, x, y, w, h, 5, ['#8a7a78', '#7a6a6c', '#968480'][i % 3], '#3c2a30', 2); c.fillStyle = 'rgba(255,240,225,.28)'; c.fillRect(x + 3, y + 2, w - 8, 2.5); }); };
  A.add('hatchRim', -72, -52, 144, 108, frame);
  A.add('hatchPit', -72, -52, 144, 108, c => { frame(c);
    for (const [y, w, col] of [[-17, 76, '#4a3030'], [-2, 68, '#7a4e34'], [14, 58, '#c08a48']]) { slab(c, -w / 2, y, w, 11, 2, col, '#2f1a1e', 1.5); c.fillStyle = 'rgba(255,226,160,.4)'; c.fillRect(-w / 2 + 4, y + 1.5, w - 8, 2); }
    const g = c.createLinearGradient(0, 33, 0, -8); g.addColorStop(0, 'rgba(255,196,96,.9)'); g.addColorStop(1, 'rgba(255,170,80,0)'); c.fillStyle = g; c.fillRect(-46, -8, 92, 41); });
  A.add('hatchLid', -52, -3, 104, 66, c => { const tone = ['#a8744e', '#b9845a', '#9d6b49', '#b27c53', '#a36f4b'];
    for (let i = 0; i < 5; i++) { slab(c, -46 + i * 18.4, 0, 18.4, 58 - (i % 2) * 1.5, 2.5, tone[i], '#4a2c28', 1.6); c.strokeStyle = 'rgba(74,44,40,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-38 + i * 18.4, 6 + i % 3 * 5); c.quadraticCurveTo(-36 + i * 18.4, 22, -39 + i * 18.4, 34 + i % 2 * 9); c.stroke(); }
    for (const y of [8, 42]) slab(c, -44, y, 88, 8, 2, '#8a5c40', '#4a2c28', 1.6); c.save(); c.translate(0, 29); c.rotate(.36); slab(c, -42, -3.5, 84, 7, 2, '#8a5c40', '#4a2c28', 1.4); c.restore();
    for (const x of [-38, 38]) for (const y of [12, 46]) { oval(c, 2, 2, x, y); c.fillStyle = '#d9b98a'; c.fill(); }
    c.strokeStyle = '#2e2328'; c.lineWidth = 6.5; oval(c, 9, 7, 24, 29); c.stroke(); c.strokeStyle = '#b9b0b8'; c.lineWidth = 3; oval(c, 9, 7, 24, 29); c.stroke(); slab(c, 19, 17, 10, 7, 2, '#8d848c', '#2e2328', 1.6); });
  // Mondlicht: weiche Fläche, ein Rand aus Lichtbögen, ein Strahl von oben, dazu die Punkte über dem Goldenen
  A.add('moonpool', -104, -104, 208, 208, c => { const g = c.createRadialGradient(0, 0, 0, 0, 0, 100); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(.6, 'rgba(255,255,255,.42)'); g.addColorStop(.92, 'rgba(255,255,255,.66)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; oval(c, 100, 100); c.fill(); });
  A.add('moonrim', -110, -110, 220, 220, c => { for (const [w, a] of [[11, .16], [6, .3], [2.6, .95]]) { c.lineWidth = w; c.strokeStyle = `rgba(255,255,255,${a})`; oval(c, 99, 99); c.stroke(); } });
  A.add('moonbeam', -104, -330, 208, 332, c => { for (const [top, foot, a] of [[64, 100, .22], [44, 74, .26], [22, 44, .3]]) { const g = c.createLinearGradient(0, -330, 0, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.35, `rgba(255,255,255,${a})`); g.addColorStop(1, `rgba(255,255,255,${a * .55})`); c.fillStyle = g; c.beginPath(); c.moveTo(-top * .6, -330); c.lineTo(top * .6, -330); c.lineTo(foot, 0); c.lineTo(-foot, 0); c.closePath(); c.fill(); } });
  A.add('moonface', -26, -26, 52, 52, c => { c.lineJoin = 'round'; const p = new Path2D('M6-20C-13-22-24-6-19 8C-13 23 8 26 19 12C3 16-9 7-9-4C-9-13-3-18 6-20Z'); c.strokeStyle = '#2e3258'; c.lineWidth = 6; c.stroke(p); c.fillStyle = '#e8f0ff'; c.fill(p); c.strokeStyle = '#2e3258'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.arc(-10, -1, 3, .3, 2.8); c.stroke(); oval(c, 3, 2.2, -12, 7); c.fillStyle = '#f2b8c6'; c.fill(); });
  A.add('bow', -20, -14, 40, 28, c => { c.lineJoin = 'round'; c.strokeStyle = '#4a2430'; c.lineWidth = 3; c.fillStyle = '#e8688c'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * 8, -13, s * 19, -11, s * 17, 0); c.bezierCurveTo(s * 19, 11, s * 8, 13, 0, 0); c.fill(); c.stroke(); } oval(c, 5, 5.5); c.fillStyle = '#ff94b0'; c.fill(); c.stroke(); });
  A.add('pip', -9, -9, 18, 18, c => { oval(c, 7, 7); c.fillStyle = '#ffd35a'; c.fill(); c.strokeStyle = '#4a2c20'; c.lineWidth = 2.4; c.stroke(); oval(c, 2.4, 1.8, -2, -2.4); c.fillStyle = '#fff6d0'; c.fill(); });
  A.add('bang', -22, -46, 44, 52, c => { c.lineJoin = 'round'; c.beginPath(); c.moveTo(-18, -38); c.quadraticCurveTo(-18, -43, -12, -43); c.lineTo(12, -43); c.quadraticCurveTo(18, -43, 18, -38); c.lineTo(18, -10); c.quadraticCurveTo(18, -5, 12, -5); c.lineTo(6, -5); c.lineTo(0, 3); c.lineTo(-6, -5); c.lineTo(-12, -5); c.quadraticCurveTo(-18, -5, -18, -10); c.closePath();
    c.fillStyle = '#d9362c'; c.fill(); c.strokeStyle = '#fff3dc'; c.lineWidth = 3.5; c.stroke(); c.fillStyle = '#fff8e8'; c.beginPath(); c.moveTo(-5, -36); c.quadraticCurveTo(0, -39, 5, -36); c.lineTo(2.5, -18); c.lineTo(-2.5, -18); c.closePath(); c.fill(); oval(c, 4, 4, 0, -11.5); c.fill(); }); }
