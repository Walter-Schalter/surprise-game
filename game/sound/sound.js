// Alle Töne entstehen im Code. play(name, stärke) – unbekannte Namen sind einfach still.
// Weich und satt statt piepsig: gedämpfte Wellen, etwas Raumhall, jede Wiederholung klingt leicht anders.
import { bar, BPM, BEATS, LAYERS } from './music.js';
import { WORLDS } from '../core/data.js';
export function createSound(set) {
  let ac, fx, verb, noise, music, musicBus, timer, last = {}, pitch = 0, pitchT = 0, pops = 0, popT = 0, level = 1, world = 0, barNo = 0, beatNo = 0, beatT = 0, tempo = 1;
  const S = { ready:false }, R = Math.random, vary = (x, p = .05) => x * (1 + (R() - .5) * 2 * p);
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const filter = (type, f, to, q = .7) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };

  S.start = () => {
    if (ac) { ac.resume?.(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .18; comp.connect(ac.destination);
      S.vol = gain(0, comp); S.mvol = gain(0, comp); fx = filter('lowpass', 6500, S.vol);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
      // kleines Zimmer: abklingendes Rauschen als Hall
      const len = Math.floor(ac.sampleRate * 1.3), ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const b = ir.getChannelData(c); for (let i = 0; i < len; i++) b[i] = (R() * 2 - 1) * (1 - i / len) ** 3.2; }
      const room = ac.createConvolver(); room.buffer = ir; const wet = gain(.55, S.vol); room.connect(wet); verb = filter('lowpass', 2600, room);
      const mroom = ac.createConvolver(); mroom.buffer = ir; const mwet = gain(.7, S.mvol); mroom.connect(mwet);
      musicBus = gain(1); music = filter('lowpass', 3200, musicBus); musicBus.connect(S.mvol); musicBus.connect(mroom);
      S.ready = true; S.volume(); beatT = ac.currentTime + .3; timer = setInterval(() => S.tick(), 200); S.tick();
    } catch {} };
  S.volume = () => { if (S.vol) { S.vol.gain.value = (set.sound ?? .7) * .8; S.mvol.gain.value = (set.music ?? .6) * .55; } };
  S.pause = p => { if (ac) p ? ac.suspend() : ac.resume(); };
  S.music = (l, w = world) => { level = Math.max(1, Math.min(LAYERS, l | 0)); world = Math.max(0, Math.min(4, w | 0)); };
  S.tempo = x => { tempo = x; }; // Second Wind: die Musik wird schneller

  // Ein Ton: Tonhöhe gleitet von f0 nach f1, weicher Einsatz, weiches Ausklingen
  const tone = (f0, f1, len, g, { type = 'sine', at = 0, atk = .008, wet = 0, to = fx } = {}) => {
    const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len);
    v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g, t + atk); v.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(v); v.connect(to); if (wet) v.connect(gain(wet, verb)); o.start(t); o.stop(t + len + .03); };
  // Gefiltertes Rauschen: Stoff, Luft, Staub
  const hush = (f0, f1, len, g, { type = 'lowpass', q = .7, at = 0, atk = .006, wet = 0, to = fx } = {}) => {
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime + at; s.buffer = noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + len);
    v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g, t + atk); v.gain.exponentialRampToValueAtTime(.0001, t + len);
    s.connect(b); b.connect(v); v.connect(to); if (wet) v.connect(gain(wet, verb)); s.start(t, R() * .5, len + .05); };
  // Weiches Glöckchen (Grundton mit zwei leisen Obertönen)
  const chime = (f, g, len, at = 0, wet = .5, to = fx) => { tone(f, f, len, g, { at, wet, to }); tone(f * 2.004, f * 2, len * .6, g * .28, { at, to }); tone(f * 2.76, f * 2.75, len * .25, g * .14, { at, to }); };
  const chord = (base, steps, gap, g, len) => steps.forEach((s, i) => chime(base * 2 ** (s / 12), g, len, i * gap));
  const PENTA = [0, 2, 4, 7, 9];

  const T = {
    swing:k => { hush(vary(500, .2), vary(1500, .2), .13, .2 * k, { type:'bandpass', q:.9, atk:.05 }); },
    smack:k => { tone(vary(150), 55, .16, .5 * k, { atk:.004 }); hush(vary(1100, .2), 200, .09, .26 * k); tone(vary(290, .1), 180, .06, .1 * k, { type:'triangle' }); },
    whump:k => { tone(vary(110), 32, .42, .85 * k, { wet:.25 }); tone(vary(220), 60, .2, .28 * k, { type:'triangle' }); hush(900, 90, .32, .42 * k, { wet:.3 }); },
    thud:k => { tone(vary(100), 40, .24, .62 * k, { atk:.004 }); hush(vary(800, .2), 140, .14, .32 * k); tone(vary(200, .1), 120, .1, .14 * k, { type:'triangle' }); },
    pop:k => { const n = ac.currentTime; pops = n - popT < .8 ? Math.min(12, pops + 1) : 0; popT = n; const f = vary(300, .08) * 2 ** (pops / 24); tone(f, f * .45, .12, .2 * k, { type:'triangle', atk:.004 }); hush(vary(2400, .25), 500, .11, .11 * k, { type:'bandpass', q:.6 }); },
    pick:k => { const n = ac.currentTime; pitch = n - pitchT < .5 ? Math.min(14, pitch + 1) : 0; pitchT = n; chime(392 * 2 ** (PENTA[pitch % 5] / 12 + Math.floor(pitch / 5)), .11 * k, .16, 0, .15); },
    ouch:k => { tone(vary(190), 62, .3, .5 * k, { type:'triangle', atk:.012, wet:.2 }); hush(600, 120, .22, .28 * k); tone(vary(330), 240, .28, .09 * k, { at:.05, atk:.05 }); },
    tell:k => { hush(vary(380, .15), vary(900, .15), .2, .12 * k, { type:'bandpass', q:2.2, atk:.12 }); },
    rush:k => { hush(vary(1200, .2), 300, .18, .09 * k, { type:'bandpass', q:1.1, atk:.02 }); },
    flutter:k => { for (let i = 0; i < 3; i++) hush(vary(1800, .2), 900, .06, .07 * k, { type:'bandpass', q:1.4, at:i * .045 }); },
    clank:k => { tone(vary(240, .08), 190, .09, .2 * k, { type:'triangle', atk:.002 }); tone(vary(610, .08), 560, .07, .07 * k, { atk:.002 }); hush(2600, 900, .04, .09 * k, { type:'bandpass', q:2 }); },
    charge:k => { tone(130, 390, .72, .12 * k, { type:'triangle', atk:.3 }); hush(250, 1600, .72, .09 * k, { type:'bandpass', q:1.6, atk:.5 }); },
    chargeFull:k => { chord(523, [0, 7], .05, .1 * k, .35); },
    spin:k => { hush(300, 2600, .2, .34 * k, { type:'bandpass', q:.8, atk:.09, wet:.25 }); hush(2400, 200, .28, .26 * k, { type:'bandpass', q:.8, at:.14 }); tone(120, 38, .4, .6 * k, { at:.08, wet:.2 }); },
    dash:k => { hush(vary(350, .15), vary(2100, .15), .22, .26 * k, { type:'bandpass', q:.9, atk:.07 }); tone(180, 320, .14, .06 * k, { atk:.03 }); },
    wrap:k => { hush(vary(800, .2), 300, .14, .2 * k, { type:'bandpass', q:1.8, atk:.04 }); },
    thread:k => { const f = vary(330, .06); tone(f, f * 1.01, .28, .11 * k, { type:'triangle', atk:.004, wet:.35 }); tone(f * 1.5, f * 1.52, .2, .05 * k, { at:.03 }); },
    gust:k => { hush(500, 1800, .32, .22 * k, { type:'bandpass', q:.6, atk:.1, wet:.3 }); },
    bounce:k => { for (let i = 0; i < 3; i++) chime(vary(440 * 2 ** (PENTA[i] / 12), .02), .09 * k, .14, i * .055, .2); },
    combo:k => { chord(392 * k, [0, 4, 7], .06, .1, .4); },
    lucky:k => { chord(587, [0, 4, 7, 12, 16], .07, .13 * k, .7); },
    storm:k => { for (let i = 0; i < 14; i++) chime(523 * 2 ** (PENTA[R() * 5 | 0] / 12 + (R() < .4 ? 1 : 0)), .055 * k, .3, i * .19 + R() * .05); hush(5000, 2500, 2.8, .035 * k, { type:'highpass', atk:.6 }); },
    open:k => { chord(349, [0, 4, 7, 12], .09, .14 * k, .8); },
    down:k => { tone(440, 130, .55, .24 * k, { wet:.4 }); hush(1600, 150, .5, .18 * k, { wet:.3 }); },
    floor:() => {},
    throw:k => { hush(vary(700, .15), vary(1900, .15), .3, .22 * k, { type:'bandpass', q:1.2, atk:.08 }); for (let i = 0; i < 3; i++) hush(900, 500, .07, .08 * k, { type:'bandpass', q:1.5, at:.08 + i * .1 }); },
    catch:k => { tone(vary(140), 80, .1, .28 * k); hush(900, 250, .08, .18 * k); },
    feathers:k => { for (let i = 0; i < 4; i++) hush(vary(2600, .25), 1100, .09, .07 * k, { type:'bandpass', q:2, at:i * .02, wet:.3 }); chime(vary(1175, .03), .05 * k, .2, .02); },
    clap:k => { tone(90, 34, .5, .5 * k, { wet:.4 }); hush(1400, 80, .45, .24 * k, { wet:.3 }); },
    yawn:k => { tone(vary(300), 430, .35, .16 * k, { type:'triangle', atk:.18, wet:.4 }); tone(vary(430), 190, .6, .15 * k, { type:'triangle', at:.33, atk:.05, wet:.4 }); },
    sheep:k => { for (let i = 0; i < 5; i++) tone(vary(340, .03) - i * 6, 300 - i * 6, .09, .08 * k, { type:'triangle', at:i * .07, atk:.02 }); },
    sheepHit:k => { chord(440, [0, 4, 9], .08, .12 * k, .6); hush(800, 250, .12, .14 * k); },
    clock:k => { chime(740, .08 * k, .4, 0); chime(932, .06 * k, .35, .12); },
    parade:k => { [0, 4, 7, 4, 9, 7].forEach((s, i) => tone(294 * 2 ** (s / 12), 294 * 2 ** (s / 12), .2, .11 * k, { type:'triangle', at:i * .16, atk:.01, wet:.3 })); for (let i = 0; i < 6; i++) hush(500, 200, .07, .1 * k, { at:i * .16 }); },
    ball:k => { tone(vary(180), 320, .18, .14 * k, { atk:.05 }); hush(700, 1500, .16, .08 * k, { atk:.08 }); },
    snore:k => { hush(150, 700, .3, .3 * k, { atk:.2, q:3 }); hush(600, 120, .45, .26 * k, { at:.28, q:2 }); tone(95, 60, .4, .25 * k, { at:.26, type:'triangle' }); },
    mark:k => { tone(vary(700), 720, .16, .07 * k, { type:'triangle', atk:.05, wet:.4 }); },
    rip:k => { hush(vary(3000, .2), 600, .16, .22 * k, { type:'bandpass', q:1.4 }); tone(vary(200), 80, .18, .24 * k); },
    windUp:k => { hush(300, 1500, .8, .1 * k, { type:'bandpass', q:1, atk:.5 }); chord(392, [0, 5, 7], .1, .08 * k, .5); },
    glide:k => { hush(600, 1800, .6, .09 * k, { type:'bandpass', q:.8, atk:.35, wet:.3 }); },
    rare:k => { chord(988, [0, 4, 9, 16], .06, .06 * k, .7); },
    gone:k => { hush(900, 300, .25, .12 * k, { atk:.05 }); tone(520, 260, .3, .06 * k, { wet:.4 }); },
    puff:k => { hush(vary(500, .15), vary(1400, .15), .45, .16 * k, { type:'bandpass', q:.7, atk:.2, wet:.3 }); },
    land:k => { tone(vary(130), 55, .2, .36 * k); hush(vary(900, .2), 200, .1, .18 * k); },
    boing:k => { tone(vary(180), 420, .16, .18 * k, { type:'triangle', atk:.01 }); },
    wax:k => { tone(vary(620), 300, .12, .09 * k, { atk:.006, wet:.3 }); },
    popcorn:k => { for (let i = 0; i < 3; i++) { tone(vary(420, .2), 200, .05, .12 * k, { type:'triangle', atk:.003, at:i * .04 }); hush(vary(2800, .2), 900, .04, .09 * k, { type:'bandpass', q:1.2, at:i * .04 }); } },
    stick:k => { hush(vary(420, .2), 180, .2, .24 * k, { type:'bandpass', q:2.4, atk:.03 }); tone(vary(220), 150, .18, .1 * k); },
    aftershock:k => { tone(vary(90), 36, .3, .4 * k, { wet:.3 }); hush(1100, 150, .22, .18 * k); },
    inner:k => { tone(vary(120), 60, .1, .2 * k, { atk:.01 }); hush(500, 200, .08, .1 * k); },
    wipe:k => { hush(vary(1400, .2), 2800, .16, .1 * k, { type:'bandpass', q:1.4, atk:.04 }); },
    guard:() => { chord(196, [0, 0, 7], .16, .14, .5); },
    keepsake:() => { chord(392, [0, 7, 12, 16, 19, 24], .11, .13, 1.6); hush(6000, 3000, 1.2, .03, { type:'highpass', atk:.3 }); },
    split:k => { tone(vary(240), 90, .2, .22 * k, { type:'triangle' }); hush(vary(900, .2), 300, .18, .16 * k, { type:'bandpass', q:1.1 }); },
    snag:k => { tone(vary(330), 520, .12, .1 * k, { type:'triangle', atk:.004 }); hush(vary(2200, .2), 1200, .08, .08 * k, { type:'bandpass', q:2 }); },
    string:() => { chord(659, [0, 7, 12], .09, .11, 1); },
    gold:k => { chord(1175, [0, 7, 12, 19], .05, .05 * k, .8); },
    // Überraschungen: jede hat ihren eigenen Auftritt
    treat_gold:() => { [0, 4, 7, 12, 7, 12, 16, 19].forEach((s, i) => chime(784 * 2 ** (s / 12), .085, .35, i * .07, .5)); hush(5000, 8000, .5, .05, { type:'highpass', atk:.2 }); },
    treat_moon:() => { for (const [i, s] of [0, 7, 11, 14].entries()) { tone(392 * 2 ** (s / 12), 392 * 2 ** (s / 12), 1.8, .07, { atk:.5, at:i * .18, wet:.7 }); } chime(1568, .05, 1.4, .7, .9); },
    treat_giant:() => { tone(82, 98, .7, .5, { type:'triangle', atk:.18, wet:.4 }); tone(98, 73, .8, .5, { type:'triangle', atk:.1, at:.55, wet:.4 }); hush(220, 90, 1.2, .24, { atk:.4 }); },
    treat_rain:() => { for (let i = 0; i < 16; i++) chime(523 * 2 ** (PENTA[i % 5] / 12 + Math.floor(i / 5) * .5), .06, .22, i * .09 + R() * .03, .5); },
    treat_parade:() => { [0, 0, 7, 4, 7, 12].forEach((s, i) => { tone(330 * 2 ** (s / 12), 330 * 2 ** (s / 12), .18, .13, { type:'triangle', at:i * .14, atk:.012, wet:.3 }); hush(600, 240, .07, .11, { at:i * .14 }); }); },
    // Adoption: ganz leise, wie eine Spieluhr
    adopt_sleep:() => { [12, 9, 7, 4].forEach((s, i) => chime(440 * 2 ** (s / 12), .06, .9, i * .24, .8)); hush(700, 260, .9, .05, { atk:.4 }); },
    adopt_take:() => { [0, 7, 12, 16].forEach((s, i) => chime(523 * 2 ** (s / 12), .07, .8, i * .09, .7)); tone(180, 260, .2, .1, { atk:.05 }); },
    treatDone:() => { chord(523, [0, 7, 12, 16, 19, 24], .06, .11, .9); tone(130, 60, .3, .3, { wet:.3 }); },
    stompWarn:() => { tone(110, 180, 1.1, .16, { type:'triangle', atk:.7 }); hush(120, 500, 1.1, .12, { type:'bandpass', q:1.4, atk:.8 }); },
    stomp:() => { tone(75, 28, .55, .85, { atk:.004, wet:.3 }); hush(700, 80, .4, .45, { wet:.3 }); tone(150, 60, .2, .2, { type:'triangle' }); },
    moonpop:k => { chime(vary(1319, .02), .05 * k, .35, 0, .7); chime(vary(1976, .02), .03 * k, .3, .05, .7); },
    goldpop:() => { chord(523, [0, 4, 7, 12, 16, 19], .05, .14, .8); hush(5000, 2000, .5, .05, { type:'highpass', atk:.05 }); },
    // Welt 3 und ihre Flicken
    tidewarn:() => { for (let i = 0; i < 3; i++) chime(vary(587 - i * 88, .01), .07, .5, i * .5, .6); hush(300, 900, 1.8, .07, { atk:1.2, wet:.3 }); },
    tide:() => { hush(250, 1300, 1.3, .15, { type:'bandpass', q:.6, atk:.7, wet:.4 }); tone(95, 130, 1, .1, { atk:.5 }); },
    splash:k => { hush(vary(2200, .2), 300, .32, .28 * k, { type:'bandpass', q:.8, wet:.3 }); tone(vary(500), 120, .16, .18 * k); for (let i = 0; i < 3; i++) tone(vary(800, .2), 1300, .05, .05 * k, { at:.08 + i * .06 }); },
    squirt:k => { hush(vary(1800, .2), 500, .14, .18 * k, { type:'bandpass', q:1.4 }); tone(vary(420), 700, .09, .09 * k, { atk:.004 }); },
    hide:k => { tone(vary(260), 110, .18, .2 * k, { type:'triangle' }); hush(700, 200, .14, .14 * k, { type:'bandpass', q:2 }); },
    map:k => { for (let i = 0; i < 3; i++) hush(vary(2600, .2), 1400, .07, .09 * k, { type:'bandpass', q:1.6, at:i * .07 }); },
    ward:k => { tone(vary(520, .06), 480, .1, .1 * k, { atk:.003 }); hush(1800, 900, .05, .05 * k, { type:'bandpass', q:2.4 }); },
    flip:k => { hush(vary(3200, .2), 1600, .09, .13 * k, { type:'bandpass', q:1.8 }); tone(vary(700), 340, .14, .08 * k, { type:'triangle', atk:.01 }); },
    plane:k => { hush(vary(900, .2), 2600, .22, .1 * k, { type:'bandpass', q:2.2, atk:.08, wet:.3 }); },
    chalkburst:k => { hush(vary(3400, .2), 800, .12, .2 * k, { type:'bandpass', q:1.1 }); tone(vary(240), 120, .12, .2 * k, { type:'triangle' }); },
    wave:k => { hush(400, 1500, .28, .2 * k, { type:'bandpass', q:.7, atk:.12, wet:.3 }); },
    pufferburst:() => { tone(120, 36, .5, .6, { wet:.3 }); hush(1800, 120, .4, .32, { wet:.3 }); chime(440, .08, .4, .02); },
    choir:() => { for (const f of [175, 262]) tone(f, f * 1.01, .35, .05, { type:'triangle', atk:.14, wet:.4 }); },
    lining:() => { hush(600, 2400, .2, .12, { type:'bandpass', q:1.4, atk:.08 }); chord(698, [0, 7], .06, .06, .4); },
    express:() => { chord(294, [0, 7, 12, 19], .1, .11, .8); hush(400, 2000, .7, .1, { type:'bandpass', q:.8, atk:.4 }); },
    mote:k => { chime(vary(1568, .01), .04 * k, .5, 0, .6); },
    freeze:() => { chord(1047, [0, 5, 12, 17], .03, .08, .9); tone(880, 870, .9, .04, { atk:.02, wet:.4 }); },
    meteor:() => { tone(520, 60, .22, .22, { atk:.02 }); tone(90, 30, .55, .7, { at:.12, wet:.3 }); hush(1600, 90, .45, .34, { at:.12, wet:.3 }); },
    huge:k => { tone(vary(75), 42, .6, .42 * k, { atk:.06, wet:.3 }); hush(500, 90, .5, .2 * k, { atk:.08 }); tone(vary(150), 110, .3, .1 * k, { type:'triangle', at:.12 }); },
    bonus:() => { chord(523, [0, 4, 7, 12], .06, .09, .6); tone(392, 784, .3, .07, { type:'triangle', atk:.05 }); },
    // Welt 4
    creak:k => { tone(vary(210, .06), 150, .5, .07 * k, { type:'triangle', atk:.2 }); tone(vary(320, .06), 240, .35, .04 * k, { type:'triangle', at:.35, atk:.12 }); hush(300, 900, .5, .08 * k, { type:'bandpass', q:1.6, atk:.3 }); },
    swinghit:k => { tone(vary(140), 70, .2, .3 * k, { type:'triangle' }); hush(900, 200, .16, .18 * k); },
    swingride:k => { hush(300, 2400, .55, .24 * k, { type:'bandpass', q:.9, atk:.2, wet:.3 }); tone(330, 660, .4, .08 * k, { atk:.08 }); },
    scatter:k => { for (let i = 0; i < 5; i++) hush(vary(2600, .25), 1100, .09, .08 * k, { type:'bandpass', q:1.8, at:i * .03 }); },
    chute:k => { hush(vary(1500, .15), 3200, .22, .07 * k, { type:'highpass', atk:.1 }); tone(vary(880, .05), 1180, .2, .035 * k, { atk:.06, wet:.4 }); },
    swat:k => { hush(vary(2200, .2), 600, .07, .14 * k, { type:'bandpass', q:1.2 }); tone(vary(760, .06), 1100, .08, .06 * k); },
    snap:k => { tone(vary(520, .08), 140, .09, .22 * k, { type:'triangle', atk:.002 }); hush(3400, 1200, .05, .12 * k, { type:'bandpass', q:2.4 }); },
    plop:k => { tone(vary(130), 60, .18, .34 * k, { atk:.004 }); tone(vary(360, .1), 560, .12, .08 * k, { at:.04 }); },
    hopland:k => { tone(vary(180), 90, .11, .2 * k, { type:'triangle' }); tone(vary(420, .1), 620, .08, .06 * k, { at:.03 }); },
    whirl:k => { hush(900, 2600, .4, .1 * k, { type:'bandpass', q:2, atk:.18, wet:.3 }); },
    backswing:k => { hush(vary(1400, .2), vary(500, .2), .13, .14 * k, { type:'bandpass', q:.9, atk:.05 }); },
    echo:k => { hush(500, 1400, .2, .08 * k, { type:'bandpass', q:1.2, atk:.09, wet:.6 }); tone(vary(130), 70, .24, .14 * k, { wet:.6 }); },
    bubble:k => { tone(vary(320, .1), 900, .22, .1 * k, { atk:.05, wet:.3 }); },
    bubblepop:k => { tone(vary(900, .1), 240, .1, .22 * k, { atk:.002 }); hush(3000, 700, .12, .18 * k, { type:'bandpass', q:1 }); },
    hold:k => { chord(392, [0, 7, 12, 19], .11, .1 * k, 1.1); tone(196, 196, 1.4, .08 * k, { type:'triangle', atk:.4, wet:.5 }); },
    rule:() => { chord(330, [0, 7, 14, 19], .12, .09, 1.2); hush(400, 2400, .9, .07, { type:'bandpass', q:.8, atk:.5, wet:.5 }); },
    // Welt 5
    tock:() => { tone(196, 150, .09, .12, { type:'triangle', atk:.002, wet:.25 }); hush(2400, 1200, .03, .07, { type:'bandpass', q:3 }); tone(147, 110, .12, .09, { type:'triangle', at:.13, wet:.25 }); },
    soot:k => { hush(vary(600, .2), 220, .26, .15 * k, { type:'bandpass', q:.9, atk:.06 }); },
    sootaway:k => { hush(500, 2600, .18, .13 * k, { type:'bandpass', q:.8, atk:.05, wet:.3 }); },
    ding:k => { chime(vary(1047, .01), .09 * k, .5, 0, .5); chime(vary(1319, .01), .06 * k, .4, .09, .5); },
    flit:k => { hush(vary(2600, .2), 1500, .06, .05 * k, { type:'bandpass', q:2.2 }); tone(vary(1500, .08), 1900, .05, .025 * k); },
    twang:k => { tone(vary(170, .06), 340, .22, .18 * k, { type:'triangle', atk:.004, wet:.3 }); tone(vary(520, .06), 380, .16, .07 * k, { at:.02 }); },
    chime:k => { chime(vary(1568 * 2 ** (PENTA[R() * 5 | 0] / 12 - 1), .01), .045 * k, .3, 0, .5); },
    silk:k => { tone(vary(660, .05), 990, .2, .07 * k, { type:'triangle', atk:.02, wet:.45 }); hush(3200, 5200, .14, .035 * k, { type:'highpass', atk:.05 }); },
    starfall:k => { tone(1760, 440, .35, .1 * k, { atk:.01, wet:.4 }); chord(880, [0, 7, 12], .05, .05 * k, .7); tone(110, 48, .3, .24 * k, { at:.2, wet:.3 }); },
    unravel:() => { hush(900, 3600, .35, .2, { type:'bandpass', q:1.6, atk:.04, wet:.35 }); tone(520, 130, .4, .12, { type:'triangle', wet:.35 }); },
    fort:k => { tone(vary(120), 62, .14, .2 * k, { atk:.005 }); hush(700, 200, .1, .1 * k); },
    fortgrow:() => { chord(262, [0, 7, 12], .08, .1, .6); tone(90, 180, .25, .14, { type:'triangle', atk:.06 }); },
    form:k => { hush(400, 2000, .22, .12 * k, { type:'bandpass', q:1.2, atk:.09 }); chord(523, [0, 5, 9], .05, .06 * k, .4); },
    special:() => { chord(587, [0, 4, 7, 11], .08, .08, .7); },
    alarm:() => { for (let i = 0; i < 6; i++) { chime(vary(i % 2 ? 784 : 988, .006), .14, .5, i * .12, .4); hush(3000, 1500, .03, .05, { at:i * .12 }); } },
    // Es klingelt 3 s lang leise weiter, bis man sich entscheidet
    snooze:() => { tone(330, 165, .7, .2, { type:'triangle', atk:.12, wet:.4 }); hush(900, 200, .6, .12, { atk:.2 }); chord(262, [7, 4, 0], .14, .1, .8); },
    chestOn:() => { chord(294, [0, 7, 12], .1, .12, .7); },
    chestHit:k => { tone(vary(190), 110, .12, .42 * k, { type:'triangle' }); hush(vary(2200, .15), 700, .07, .2 * k, { type:'bandpass', q:2 }); },
    chestOpen:() => { chord(330, [0, 4, 7, 12, 16], .08, .15, 1.1); tone(100, 50, .5, .4); },
    coin:k => { const f = vary(1046, .015); chime(f, .08 * k, .18, 0, .15); chime(f * 1.335, .07 * k, .3, .06, .2); },
    sew:k => { hush(vary(2400, .2), 1200, .05, .24 * k, { type:'bandpass', q:2.5 }); },
    buy:k => { chord(349, [0, 7, 12], .07, .14 * k, .45); hush(1400, 400, .12, .08 * k); },
    no:k => { tone(175, 140, .18, .16 * k, { type:'triangle', atk:.02 }); },
    tap:k => { tone(vary(480, .04), 360, .06, .18 * k, { type:'triangle', atk:.003 }); } };
  const GAP = { moonpop:.09, flit:.14, chime:.09, ding:.18, soot:.2, sootaway:.15, silk:.12, fort:.3, twang:.2, thud:.08, pop:.035, pick:.035, smack:.04, tell:.12, swing:.06, rush:.1, wrap:.08, clank:.08, thread:.12, bounce:.1, flutter:.12, coin:.04, dust:.1, puff:.12, land:.1, boing:.1, wax:.15, popcorn:.08, stick:.12, inner:.08, wipe:.1, aftershock:.08, rare:.3, gone:.15, snag:.1, gold:.3, split:.3, splash:.12, squirt:.08, ward:.15, flip:.1, plane:.08, chalkburst:.08, map:.3, hide:.2, creak:.6, swinghit:.2, scatter:.15, chute:.2, swat:.06, snap:.1, plop:.08, hopland:.08, whirl:.25, backswing:.07, echo:.1, bubble:.2 };
  S.names = Object.keys(T);
  S.play = (k, v = 1) => { if (!S.ready || !T[k] || !(set.sound > 0) || ac.state !== 'running') return; const n = ac.currentTime; if (n - (last[k] ?? -9) < (GAP[k] || 0)) return; last[k] = n; T[k](v); };

  // Klangfarben der Musik
  const VOICE = {
    box:(n, at, len) => { tone(n.f, n.f, len, n.g, { at, to:music }); tone(n.f * 3, n.f * 3, len * .25, n.g * .08, { at, to:music }); tone(n.f * 2.005, n.f * 2, len * .5, n.g * .16, { at, to:music }); },
    bass:(n, at, len) => { tone(n.f, n.f, len, n.g, { at, atk:.05, to:music }); tone(n.f * 2, n.f * 2, len * .7, n.g * .2, { at, atk:.05, type:'triangle', to:music }); },
    pad:(n, at, len) => { for (const d of [.997, 1.003]) tone(n.f * d, n.f * d, len, n.g * .7, { at, atk:len * .4, type:'triangle', to:music }); },
    harp:(n, at, len) => { tone(n.f, n.f, len, n.g, { at, atk:.004, type:'triangle', to:music }); },
    choir:(n, at, len) => { for (const d of [.994, 1, 1.006]) tone(n.f * d, n.f * d, len, n.g * .6, { at, atk:len * .45, to:music }); },
    brush:(n, at, len) => { hush(3500, 1800, len, n.g, { at, atk:len * .4, type:'highpass', to:music }); } };
  // Plant die Musik immer ein Stück im Voraus
  S.tick = (ahead = 1.4) => { // ahead: so weit im Voraus
    if (!ac || ac.state !== 'running') return;
    const now = ac.currentTime; if (beatT < now) beatT = now + .1;
    while (beatT < now + ahead) { const beat = 60 / BPM / tempo; if (set.music > 0) for (const n of bar(barNo, level, world)) if (n.t >= beatNo && n.t < beatNo + 1) VOICE[n.v](n, beatT - now + (n.t - beatNo) * beat, n.len * beat); if (++beatNo >= BEATS) { beatNo = 0; barNo++; } beatT += beat; } };

  S.events = ev => { for (const e of ev) {
    if (e.k === 'floor') S.music(1 + Math.floor((e.floor - 1) % 25 / 5), Math.min(WORLDS - 1, Math.floor((e.floor - 1) / 25))); // je Welt wachsen die Schichten neu
    else if (e.k === 'charge') S.play(e.full ? 'chargeFull' : 'charge');
    else if (e.k === 'smack' && e.heavy) S.play('thud');
    else if (e.k === 'combo') S.play('combo', e.n >= 50 ? 1.5 : e.n >= 25 ? 1.25 : 1);
    else if (e.k === 'wind') { S.tempo(e.on ? 1.3 : 1); if (e.on) S.play('windUp'); }
    else if (e.k === 'glide') { if (e.on) S.play('glide'); }
    else if (e.k === 'treat') S.play('treat_' + e.kind);
    else if (e.k === 'adopt') S.play('adopt_' + e.stage);
    else { if (e.k === 'alarm') S.tempo(1); S.play(e.k); } } };
  return S; }
