// Tempo-Simulation: node design/sim.mjs [Stunden] [Profil] [--neu]   Modell, kein echtes Spiel.
// Mechaniken wirken hier nur als geschätzte Faktoren; Fundstücke, Twists und Farb-Kombis fehlen ganz.
import { QUILT, SKY, LUCID, cost, open, beadCost, KEEPS } from './data.mjs';
export const M = { sleep:20, hp:7, hpG:1.52, val:.8, valG:1.36, spawn:2.6, reach:.95, dmg:4, aspd:2.2, craft:6, maxNight:60, quota:7, quotaG:3, fallFrom:20, wakeFrom:40, strong:.22 };
export const PROFILES = { gemütlich:{ skill:.7, stall:900 }, normal:{ skill:1, stall:720 }, geübt:{ skill:1.25, stall:600 }, hektisch:{ skill:1, stall:240 } };
function stats(st) {
  const m = { dmg:1,aspd:1,area:1,move:1,fluff:1,value:1,spawn:1,bead:1,craft:1,keep:1,hush:1 }, a = { time:0,ftime:0,safe:0,start:0,pre:0 };
  for (const [set, lv] of [[QUILT, st.q],[SKY, st.h],[LUCID, st.l]]) for (const n of set) { const l = lv[n.id]; if (!l) continue;
    for (const e of n.sim) if (e.key === 'pre') a.pre = Math.max(a.pre, e.v * l); else e.op === 'x' ? m[e.key] *= (1 + e.v) ** l : a[e.key] += e.v * l; }
  return { ...m, ...a };
}
export function night(st, skill, s = stats(st), start = null) {
  if (start === null) { // Startpunkte: nach jedem Herrscher, dazu Shortcut Hole
    const top = st.best + 1, c = []; for (let f = Math.max(1, top - 14); f <= top; f++) if (f === 1 || (f - 1) % 5 === 0 || s.start && f === Math.max(1, top - Math.max(1, 5 - s.start))) c.push(night(st, skill, s, f));
    const b = c.reduce((a, r) => r.fluff / r.t > a.fluff / a.t ? r : a); return { ...b, deep: c.reduce((a, r) => r.end > a.end || r.end === a.end && r.t < a.t ? r : a) }; }
  const lose = Math.max(.02, .22 / skill * (1 - Math.min(.8, s.safe))), over = Math.max(0, M.sleep + s.time - M.maxNight);
  let left = Math.min(M.maxNight, M.sleep + s.time) * (1 - lose), t = 0, fl = 0, kills = 0, beads = 0, f = start, best = st.best, strong = 0;
  while (left > 0 && f < 900) {
    const hp = M.hp * M.hpG ** (f - 1), swings = Math.ceil(hp / (M.dmg * s.dmg)), targets = Math.min(45, 2 * s.area ** 1.5);
    const rate = Math.min(M.spawn * s.spawn * (1 + .02 * f), targets / (swings / (M.aspd * s.aspd) + 1 / (M.reach * s.move * 1.6 * s.area ** .5))) * skill;
    const boss = f % 5 === 0 ? (f > st.best ? 11 : 4) / skill : 0;
    const quota = (M.quota + M.quotaG * Math.min(80, f - 1)) * (1 - .1 * Math.min(3, st.ease || 0)), fight = quota / rate, need = fight + 1.1, use = Math.min(left, need), k = rate * Math.min(use, fight);
    kills += k; fl += k * M.val * M.valG ** (f - 1) * s.fluff * (1 + over * .015); t += use; left -= use; if (use < need) break; t += boss; // Herrscher kosten keinen Schlaf
    if (f >= 3) { strong++; beads += M.strong * Math.min(3, s.bead); } if (f % 5 === 0 && f > st.best) beads += 2; // Herrscher: nur beim ersten Sieg je Sturz
    if (f > best) best = f; f++; left = Math.min(Math.max(left, M.maxNight - t), left + 2 + s.ftime);
  }
  return { fluff: fl * s.value, t, kills, best, beads, strong, start, end: f, rate: kills / Math.max(1, t) };
}
const H = best => best < M.fallFrom ? 0 : 12 + (best - M.fallFrom) ** 1.45 * 2 + best / 5;
export const hush = (best, target) => Math.floor(H(best) * (best >= target ? 1 : .5)); // unter dem Ziel nur die Hälfte
export function play({ skill = 1, stall = 1200, hours = 40 } = {}) {
  const st = { q:{}, h:{}, l:{}, luc:0, coins:0, beads:0, hush:0, best:0, ever:0, falls:0, wakes:0 }, mem = {}, paid = {}, seen = new Set(), ev = [], gaps = [], buys = [], curve = [];
  let t = 0, nights = 0, tDesc = 0, lastBuy = 0, lastDepth = 0, since = 0, target = M.fallFrom, wakeT = M.wakeFrom, strong = 0;
  const note = (n, k) => { if (!seen.has(n.id)) { seen.add(n.id); ev.push({ t, k:'neu', v:n.name, id:n.id, mark:n.mark, br:n.br }); } };
  const shop = (set, own, cur) => { for (let guard = 0; guard < 400; guard++) { const av = set.filter(n => (own[n.id] || 0) < n.max && n.req.every(x => own[x])).map(n => ({ n, c: cost(n, own[n.id] || 0) })).filter(x => x.c <= st[cur]).sort((a, b) => a.c - b.c)[0]; if (!av) break; st[cur] -= av.c; own[av.n.id] = (own[av.n.id] || 0) + 1; note(av.n); } };
  while (t < hours * 3600) {
    const s = stats(st); let r = night(st, skill, s); if (nights % 3 === 2 || r.deep.best > st.best) r = r.deep;
    t += r.t + 4 + M.craft / s.craft; nights++; st.coins += r.fluff; st.beads += r.beads; strong += r.strong;
    st.idle = r.best > st.best ? 0 : (st.idle || 0) + 1; st.ease = st.falls ? 0 : Math.max(0, st.idle - 2);
    if (r.best > st.best) { st.best = r.best; lastDepth = t; if (st.best > st.ever) { st.ever = st.best; ev.push({ t, k:'floor', v:st.ever }); } }
    let fresh = 0, acts = 0, again = 0; const inc = () => { const s = stats(st), r = night(st, skill, s); return (r.fluff + .35 * r.deep.fluff) / (r.t + 4 + M.craft / s.craft); };
    for (let guard = 0; guard < 80; guard++) {
      let best = null, i0 = null;
      for (const n of QUILT) { const l = st.q[n.id] || 0; if (l >= n.max || !open(n, st) || !n.req.every(x => st.q[x])) continue; if (fresh && !seen.has(n.id) && n.mark !== 'Z') continue;
        const old = l < (mem[n.id] || 0), c = cost(n, l) * (old ? .1 : 1), b = l < (paid[n.id] || 0) ? 0 : beadCost(n, l); if (c > st.coins || b > st.beads) continue;
        if (n.id === 'f16') { if (st.beads < b + 12) continue; best ??= { n, c, l, b, score:0 }; continue; }
        if (old) { best = { n, c, l, b, old, score:1e99 }; break; } // „Nachnähen“ ist ein Knopf
        i0 ??= inc(); st.q[n.id] = l + 1; const g = inc() / i0 - 1; if (l) st.q[n.id] = l; else delete st.q[n.id];
        const score = (Math.max(g, 0) + (l === 0 ? .06 : .01)) / Math.max(1, c); if (!best || score > best.score) best = { n, c, l, b, score }; }
      if (!best) break; const { n, c, l, b, old } = best; st.coins -= c; st.beads -= b; st.q[n.id] = l + 1; mem[n.id] = Math.max(mem[n.id] || 0, l + 1); if (b) paid[n.id] = l + 1;
      if (old) again = 1; else { acts++; t += nights < 200 ? 3 : 1; buys.push({ t, id:n.id }); if (!l && !seen.has(n.id) && n.mark !== 'Z') fresh++; note(n); }
    }
    if (acts || again) { gaps.push({ t, gap:t - lastBuy }); lastBuy = t; }
    curve.push({ t, inc:r.fluff, best:st.best, dur:r.t, rate:r.rate, start:r.start, end:r.end, beads:st.beads, strong });
    const reach = st.best >= target;
    if (st.best >= M.fallFrom && (reach || t - lastDepth > stall)) {
      const g = Math.floor(hush(st.best, target) * s.hush), wake = since >= 5 && st.ever >= wakeT; st.hush += g; since++; st.falls++;
      ev.push({ t, k:wake ? 'wake' : 'fall', hush:g, floor:st.best, dur:t - tDesc, full:reach }); if (reach) target = Math.floor(st.best / 5) * 5 + 5;
      if (wake) { st.luc += Math.floor(3 * 1.12 ** (st.best - M.wakeFrom)); st.wakes++; since = 0; wakeT = st.ever + 5; st.h = {}; st.hush = Math.floor(st.hush * .25); shop(LUCID, st.l, 'luc'); }
      shop(SKY, st.h, 'hush'); Object.assign(st, { q:{}, coins:0, best:0 }); tDesc = lastDepth = t; for (const id of KEEPS) if (mem[id]) st.q[id] = 1;
      const pre = stats(st).pre; if (pre) for (const n of QUILT) if (n.tier <= pre + 1 && !n.beads && open(n, st)) st.q[n.id] = 1;
    }
  }
  return { ev, gaps, buys, curve, st, nights, strong };
}
export const mm = t => t < 5400 ? (t / 60).toFixed(1).replace('.', ',') + ' min' : (t / 3600).toFixed(1).replace('.', ',') + ' h';
export function report(p, hours) {
  const r = play({ ...PROFILES[p], hours }), big = (a, b) => r.gaps.filter(g => g.t >= a && g.t < b).reduce((m, g) => Math.max(m, g.gap), 0), at = f => { const e = r.ev.find(e => e.k === 'floor' && e.v >= f); return e ? mm(e.t) : '–'; };
  const falls = r.ev.filter(e => e.k === 'fall' || e.k === 'wake'), wakes = falls.filter(e => e.k === 'wake'), neu = r.ev.filter(e => e.k === 'neu' && e.mark !== 'Z'), depth = h => Math.max(0, ...r.ev.filter(e => e.k === 'floor' && e.t <= h * 3600).map(e => e.v));
  let wait = 0; for (let i = 1; i < neu.length; i++) wait = Math.max(wait, neu[i].t - neu[i - 1].t);
  return { r, at, falls, wakes, neu, depth, buys30: r.buys.filter(b => b.t < 1800).length, gap30: big(0, 1800), gapLate: big(1800, 1e12), newWait: wait, lastNew: neu.at(-1).t };
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const hours = +(process.argv[2] || 40);
  for (const p of Object.keys(PROFILES).filter(p => !process.argv[3] || process.argv[3].startsWith('--') || p === process.argv[3])) { const x = report(p, hours);
    console.log(`\n## ${p}, ${hours} h, ${x.r.nights} Nächte | Käufe 30 min ${x.buys30} | Pause ${mm(x.gap30)} / später ${mm(x.gapLate)} | Perlen übrig ${Math.round(x.r.st.beads)}, höchstens ${Math.round(Math.max(...x.r.curve.map(c => c.beads)))} | Starke/h ${(x.r.strong / hours).toFixed(0)}`);
    console.log('Ebenen ' + [1,2,5,10,15,20,25,30,35,40,50,60,80].map(f => f + ':' + x.at(f)).join(' ')); console.log('Stürze ' + x.falls.length + ': ' + x.falls.slice(0, 14).map(e => `${e.k === 'wake' ? 'WAKE ' : ''}${mm(e.t)}(E${e.floor}${e.full ? '' : ' halb'})`).join(', '), '| Wakes', x.wakes.map(e => mm(e.t)).join(', '));
    console.log(`Neues zuletzt ${mm(x.lastNew)}, längste Zeit ohne neue Mechanik ${mm(x.newWait)} | Tiefe 5/10/20/40/100h ${[5,10,20,40,100].filter(h => h <= hours).map(x.depth).join(' ')}`);
    if (process.argv.includes('--neu')) console.log(x.r.ev.filter(e => e.k === 'neu').map(e => `${e.id} ${e.v}${e.mark === 'Z' ? '' : '*'} ${mm(e.t)}`).join('; ')); }
}
