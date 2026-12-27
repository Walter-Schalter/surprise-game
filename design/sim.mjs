// Tempo-Simulation: node design/sim.mjs [--csv]   Rechnet Nächte, Käufe und Rebirths durch. Modell, kein echtes Spiel.
import { QUILT, SKY, LUCID, cost } from './data.mjs';
export const M = { sleep:20, hp:7, hpG:1.52, val:.8, valG:1.36, spawn:2.6, reach:.95, dmg:4, aspd:2.2, craft:13, maxNight:95, quota:9, quotaG:3, hushFrom:15, lucidFrom:35 };
const fresh = () => ({ q:{}, h:{}, l:{}, luc:0, coins:0, beads:0, best:0, hush:0 });
function stats(st) {
  const m = { dmg:1,aspd:1,area:1,move:1,fluff:1,value:1,spawn:1,bead:1,craft:1,keep:1,hush:1 }, a = { time:0,ftime:0,safe:0,start:0,pre:0 };
  for (const [set, lv] of [[QUILT, st.q],[SKY, st.h],[LUCID, st.l]]) for (const n of set) { const l = lv[n.id]; if (!l) continue;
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
    const hp = M.hp * M.hpG ** (f - 1), swings = Math.ceil(hp / (M.dmg * s.dmg)), targets = Math.min(45, 2 * s.area ** 1.5);
    const rate = Math.min(M.spawn * s.spawn * (1 + .02 * f), targets / (swings / (M.aspd * s.aspd) + 1 / (M.reach * s.move * 1.6 * s.area ** .5))) * skill;
    const quota = M.quota + M.quotaG * Math.min(40, f) * s.spawn ** .7 * (1 - .1 * Math.min(5, st.ease || 0)), need = quota / rate + 1.1, use = Math.min(left, need);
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
  let descL = 0, tLucid = 0;
  const shop = (set, own, cur) => { for (let guard = 0; guard < 300; guard++) { // billigstes zuerst
    const av = set.filter(n => (own[n.id] || 0) < n.max && n.req.every(x => own[x])).map(n => ({ n, c: cost(n, own[n.id] || 0) })).filter(x => x.c <= st[cur]).sort((a, b) => a.c - b.c)[0];
    if (!av) break; st[cur] -= av.c; own[av.n.id] = (own[av.n.id] || 0) + 1; } };
  while (t < hours * 3600) {
    const s = stats(st); let r = night(st, skill, s); if (nights % 3 === 2 || r.deep.best > st.best) r = r.deep;
    const over = 4 + M.craft / s.craft; t += r.t + over; nights++;
    st.coins += r.fluff; st.beads += r.beads;
    st.idle = r.best > st.best ? 0 : (st.idle || 0) + 1; st.ease = desc === 1 ? Math.max(0, st.idle - 2) : 0;
    if (r.best > st.best) { st.best = r.best; lastDepth = t; if (st.best > maxEver) { maxEver = st.best; ev.push({ t, k:'floor', v:maxEver, desc }); } }
    let bought = 0, fresh1 = 0;
    for (let guard = 0; guard < 60; guard++) {
      const avail = QUILT.filter(n => (st.q[n.id] || 0) < n.max && n.req.every(x => st.q[x]) && n.beads <= st.beads && !(fresh1 && !seen.has(n.id) && n.mark !== 'Z'));
      const inc = income(st, skill); let best = null;
      for (const n of avail) { const l = st.q[n.id] || 0, c = cost(n, l); if (c > st.coins) continue;
        st.q[n.id] = l + 1; const g = income(st, skill) / inc - 1; if (l) st.q[n.id] = l; else delete st.q[n.id];
        const score = (Math.max(g, 0) + (l === 0 ? .06 : .01)) / c; if (!best || score > best.score) best = { n, c, l, score }; }
      if (!best) break;
      st.coins -= best.c; st.beads -= best.n.beads; st.q[best.n.id] = best.l + 1; bought++; t += nights < 200 ? 3 : 1;
      buys.push({ t, id: best.n.id, l: best.l + 1, desc });
      if (!best.l && !seen.has(best.n.id)) { if (best.n.mark !== 'Z') fresh1++; seen.add(best.n.id); ev.push({ t, k:'neu', v:best.n.name, mark:best.n.mark, desc }); lastNew = t; }
    }
    if (bought) { gaps.push({ t, gap: t - lastBuy, desc }); lastBuy = t; }
    curve.push({ t, inc: r.fluff, best: st.best, dur: r.t, rate: r.rate, bought, desc, start: r.start, end: r.end });
    const g = Math.floor(hushGain(st.best) * s.hush);
    const floorGap = t - lastDepth, wait = desc === 1 ? 1200 : 600;
    if (rebirth && g && floorGap > wait && t - tDesc > 1200) {
      const lucidNow = maxEver >= M.lucidFrom && descL >= 5 && st.best >= M.lucidFrom && t - tLucid > 5 * 3600;
      ev.push({ t, k: lucidNow ? 'lucid' : 'rebirth', v:desc, hush:g, floor:st.best, dur:t - tDesc }); st.hush += g; desc++; descL++; tDesc = t; lastDepth = t; lastBuy = t;
      if (lucidNow) { const lg = Math.floor(3 * 1.12 ** (st.best - M.lucidFrom)); st.luc += lg; ev.at(-1).lg = lg; st.h = {}; st.hush = Math.floor(st.hush * .25); descL = 0; tLucid = t; shop(LUCID, st.l, 'luc'); }
      Object.assign(st, { q:{}, coins:0, beads:0, best:0 }); shop(SKY, st.h, 'hush');
      const pre = stats(st).pre; if (pre) for (const n of QUILT) if (n.tier <= pre + 1 && !n.beads) st.q[n.id] = 1;
    }
  }
  return { ev, gaps, buys, curve, st, nights, desc, maxEver };
}
function income(st, skill) { const s = stats(st), r = night(st, skill, s), d = r.deep; return (r.fluff + .35 * d.fluff) / (r.t + 4 + M.craft / s.craft); }
const mm = t => t < 5400 ? (t / 60).toFixed(1).replace('.', ',') + ' min' : (t / 3600).toFixed(1).replace('.', ',') + ' h';
if (import.meta.url === 'file://' + process.argv[1]) {
  const hours = +(process.argv[2] || 30), only = process.argv[3];
  for (const [name, skill] of [['gemütlich', .7], ['normal', 1], ['geübt', 1.25]].filter(x => !only || x[0] === only)) {
    const r = play({ skill, hours }), big = a => a.reduce((m, g) => g.gap > m.gap ? g : m, { gap: 0, t: 0 });
    const at = f => { const e = r.ev.find(e => e.k === 'floor' && e.v >= f); return e ? mm(e.t) : '–'; };
    const rb = r.ev.filter(e => e.k === 'rebirth' || e.k === 'lucid'), lu = rb.filter(e => e.k === 'lucid'), b = x => r.buys.filter(b => b.t < x).length;
    console.log(`\n## ${name} (Faktor ${skill}), ${hours} h: ${r.nights} Nächte`);
    console.log(`Käufe 10/30/60 min: ${b(600)}/${b(1800)}/${b(3600)} | längste Kaufpause bis 30 min ${mm(big(r.gaps.filter(g => g.t < 1800)).gap)}, 30 min bis 10 h ${mm(big(r.gaps.filter(g => g.t >= 1800 && g.t < 36000)).gap)}, danach ${mm(big(r.gaps.filter(g => g.t >= 36000)).gap)}`);
    console.log('Ebene erstmals geschafft: ' + [1,2,3,5,10,15,20,25,30,35,40,50,60,70,80,90,100].map(f => `${f}: ${at(f)}`).join(' | '));
    console.log(`Rebirths ${rb.length}: ` + rb.slice(0, 6).map(e => `${mm(e.t)} (Ebene ${e.floor}, +${e.hush})`).join(', ') + ` | 2. Stufe: ` + lu.slice(0, 5).map(e => mm(e.t)).join(', '));
    console.log('Tiefe alle 10 h: ' + [10,20,30,40,50,60,70,80,90,100].filter(h => h <= hours).map(h => Math.max(0, ...r.ev.filter(e => e.k === 'floor' && e.t <= h * 3600).map(e => e.v))).join(' '));
    if (process.argv.includes('--neu')) console.log('Neu: ' + r.ev.filter(e => e.k === 'neu').map(e => `${e.v}${e.mark === 'Z' ? '' : '*'} ${mm(e.t)}`).join('; '));
    if (process.argv.includes('--nacht')) console.log(r.curve.filter((_, i) => i < 14 || i % 25 === 0).slice(0, 40).map(c => `${mm(c.t)}: ${c.dur.toFixed(0)}s, ${c.inc.toExponential(1)}W, E${c.start}-${c.end}, ${c.rate.toFixed(1)}/s`).join('\n'));
  }
}
