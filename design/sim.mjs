// Tempo-Simulation: node design/sim.mjs [--csv]   Rechnet Nächte, Käufe und Rebirths durch. Modell, kein echtes Spiel.
import { QUILT, SKY, cost } from './data.mjs';
export const M = { sleep:20, hp:7, hpG:1.30, val:.8, valG:1.27, spawn:1.5, reach:.95, dmg:4, aspd:2.2, craft:13, maxNight:95, quota:9, quotaG:.5, hushFrom:15 };
const fresh = () => ({ q:{}, h:{}, coins:0, beads:0, best:0, hush:0 });
function stats(st) {
  const m = { dmg:1,aspd:1,area:1,move:1,fluff:1,value:1,spawn:1,bead:1,craft:1,keep:1 }, a = { time:0,ftime:0,safe:0,start:0,pre:0 };
  for (const [set, lv] of [[QUILT, st.q],[SKY, st.h]]) for (const n of set) { const l = lv[n.id]; if (!l) continue;
    for (const e of n.sim) e.op === 'x' ? m[e.key] *= (1 + e.v) ** l : a[e.key] += e.v * l; }
  return { ...m, ...a };
}
export function night(st, skill, s = stats(st), start = null) {
  if (start === null) { // beste freie Startebene wählen
    let b = null; const top = Math.max(1, st.best - 3 + Math.min(3, s.start));
    for (let f = 1; f <= Math.min(top, st.best + 1); f++) if (f === 1 || (f - 1) % 5 === 0 && f <= st.best + 1 || f >= top - s.start && s.start) { const r = night(st, skill, s, f); if (!b || r.fluff / r.t > b.fluff / b.t) b = r; }
    // Jede dritte Nacht wird auf Tiefe gespielt; der Aufrufer nutzt deep
    const d = night(st, skill, s, Math.max(1, Math.min(top, st.best + 1))); b.deep = d; return b;
  }
  let left = Math.min(M.maxNight, M.sleep + s.time), over = Math.max(0, M.sleep + s.time - M.maxNight), t = 0, fl = 0, kills = 0, beads = 0, f = start, best = st.best;
  const lose = Math.max(.02, .22 / skill * (1 - Math.min(.8, s.safe)));
  left *= 1 - lose;
  while (left > 0 && f < 400) {
    const hp = M.hp * M.hpG ** (f - 1), swings = Math.ceil(hp / (M.dmg * s.dmg)), targets = Math.min(9, 1.15 * s.area ** 1.1);
    const rate = Math.min(M.spawn * s.spawn * (1 + .02 * f), targets / (swings / (M.aspd * s.aspd) + 1 / (M.reach * s.move * 1.6))) * skill;
    const quota = M.quota + M.quotaG * Math.min(40, f), need = quota / rate + 1.1, use = Math.min(left, need);
    const k = rate * Math.max(0, use - 1.1); kills += k; fl += k * M.val * M.valG ** (f - 1) * s.fluff * (1 + over / 60);
    t += use; left -= use;
    if (use < need) break;
    if (f > best) best = f;
    beads += (f % 5 === 0 ? 1 : .22) * s.bead * (1 + Math.floor(f / 10) * .5);
    f++; left = Math.min(M.maxNight - t, left + 2 + s.ftime);
  }
  return { fluff: fl * s.value, t, kills, best, beads, start, end: f, rate: kills / Math.max(1, t) };
}
const hushGain = best => best < M.hushFrom ? 0 : Math.floor(5 + (best - M.hushFrom) ** 1.45 * 1.6 + best / 5);
export function play({ skill = 1, hours = 40, log = null, rebirth = true } = {}) {
  const st = fresh(); let t = 0, nights = 0, desc = 1, tDesc = 0, lastBuy = 0, lastNew = 0, maxEver = 0, lastDepth = 0;
  const ev = [], gaps = [], buys = []; const seen = new Set(), curve = [];
  while (t < hours * 3600) {
    const s = stats(st); let r = night(st, skill, s); if (nights % 3 === 2 || r.deep.best > st.best) r = r.deep;
    const over = 4 + M.craft / s.craft; t += r.t + over; nights++;
    st.coins += r.fluff; st.beads += r.beads;
    if (r.best > st.best) { st.best = r.best; lastDepth = t; if (st.best > maxEver) { maxEver = st.best; ev.push({ t, k:'floor', v:maxEver, desc }); } }
    let bought = 0;
    for (let guard = 0; guard < 60; guard++) {
      const avail = QUILT.filter(n => (st.q[n.id] || 0) < n.max && n.req.every(x => st.q[x]) && n.beads <= st.beads);
      const inc = income(st, skill); let best = null;
      for (const n of avail) { const l = st.q[n.id] || 0, c = cost(n, l); if (c > st.coins) continue;
        st.q[n.id] = l + 1; const g = income(st, skill) / inc - 1; if (l) st.q[n.id] = l; else delete st.q[n.id];
        const score = (Math.max(g, 0) + (l === 0 ? .06 : .01)) / c; if (!best || score > best.score) best = { n, c, l, score }; }
      if (!best) break;
      st.coins -= best.c; st.beads -= best.n.beads; st.q[best.n.id] = best.l + 1; bought++; t += nights < 200 ? 3 : 1;
      buys.push({ t, id: best.n.id, l: best.l + 1, desc });
      if (!best.l && !seen.has(best.n.id)) { seen.add(best.n.id); ev.push({ t, k:'neu', v:best.n.name, mark:best.n.mark, desc }); lastNew = t; }
    }
    if (bought) { gaps.push({ t, gap: t - lastBuy, desc }); lastBuy = t; }
    curve.push({ t, inc: r.fluff, best: st.best, dur: r.t, rate: r.rate, bought, desc, start: r.start, end: r.end });
    const g = hushGain(st.best);
    if (rebirth && g && t - lastDepth > (desc === 1 ? 900 : 480) && t - tDesc > 1200) {
      ev.push({ t, k:'rebirth', v:desc, hush:g, floor:st.best, dur:t - tDesc }); st.hush += g; desc++; tDesc = t; lastDepth = t; lastBuy = t;
      Object.assign(st, { q:{}, coins:0, beads:0, best:0 });
      for (let guard = 0; guard < 200; guard++) { // Himmel kaufen: billigstes zuerst, Endlos zuletzt
        const av = SKY.filter(n => (st.h[n.id] || 0) < n.max && n.req.every(x => st.h[x])).map(n => ({ n, c: cost(n, st.h[n.id] || 0) })).filter(x => x.c <= st.hush).sort((a, b) => a.c - b.c)[0];
        if (!av) break; st.hush -= av.c; st.h[av.n.id] = (st.h[av.n.id] || 0) + 1;
      }
      const pre = st.h.h4 || 0; if (pre) for (const n of QUILT) if (n.tier <= pre + 1 && !n.beads) st.q[n.id] = 1;
    }
  }
  return { ev, gaps, buys, curve, st, nights, desc, maxEver };
}
function income(st, skill) { const s = stats(st), r = night(st, skill, s), d = r.deep; return (r.fluff + .35 * d.fluff) / (r.t + 4 + M.craft / s.craft); }
const mm = t => t < 5400 ? (t / 60).toFixed(1) + ' min' : (t / 3600).toFixed(2) + ' h';
if (import.meta.url === 'file://' + process.argv[1]) {
  for (const [name, skill] of [['gemütlich', .7], ['normal', 1], ['geübt', 1.25]]) {
    const r = play({ skill, hours: +(process.argv[2] || 30) });
    console.log(`\n=== ${name} (Faktor ${skill}) – ${r.nights} Nächte, tiefste Ebene ${r.maxEver}`);
    const g1 = r.gaps.filter(g => g.t < 1800), max = (a) => a.reduce((m, g) => g.gap > m.gap ? g : m, { gap: 0, t: 0 });
    console.log(`Käufe in 30 min: ${r.buys.filter(b => b.t < 1800).length}; längste Kaufpause 0-30 min: ${mm(max(g1).gap)}; danach: ${mm(max(r.gaps.filter(g => g.t >= 1800)).gap)} bei ${mm(max(r.gaps.filter(g => g.t >= 1800)).t)}`);
    console.log('Ebenen:', r.ev.filter(e => e.k === 'floor').filter(e => e.v % 5 === 0 || e.v < 5).map(e => `${e.v}@${mm(e.t)}`).join(' '));
    console.log('Rebirths:', r.ev.filter(e => e.k === 'rebirth').map(e => `#${e.v}@${mm(e.t)} (Ebene ${e.floor}, ${e.hush} Hush, ${mm(e.dur)})`).join(' | '));
    if (name === 'normal') { console.log('Neu:', r.ev.filter(e => e.k === 'neu').map(e => `${e.v}${e.mark === 'S' ? '*' : ''}@${mm(e.t)}`).join(', '));
      console.log('Nächte:', r.curve.slice(0, 12).map(c => `${c.dur.toFixed(0)}s ${c.inc.toFixed(0)}W ${c.start}-${c.end} b${c.bought}`).join(' | ')); }
  }
}
