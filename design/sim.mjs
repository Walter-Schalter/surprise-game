// Tempo-Simulation: node design/sim.mjs [Stunden] [Profil] [--neu]   Modell, kein echtes Spiel. Kein Neustart.
// Mechaniken wirken nur als geschätzte Faktoren; Material-Effekte, Fundstücke und Reihen-Boni fehlen.
import { hpAt, QUILT, M, cost, open, beadCost } from './data.mjs';
export const PROFILES = { gemütlich:.7, normal:1, geübt:1.25 };
function stats(q) { const m = { dmg:1,aspd:1,area:1,move:1,fluff:1,value:1,spawn:1,bead:1,craft:1,keep:1 }, a = { time:0,ftime:0,safe:0 };
  for (const n of QUILT) { const l = q[n.id]; if (l) for (const e of n.sim) e.op === 'x' ? m[e.key] *= (1 + e.v) ** l : a[e.key] += e.v * l; } return { ...m, ...a }; }
export function night(st, skill, s, start) {
  const lose = Math.max(.02, .22 / skill * (1 - Math.min(.8, s.safe))), over = Math.max(0, M.sleep + s.time - M.maxNight), soft = .96 ** (st.ease || 0), ease = Math.max(.5, soft); // Nachtlicht: wer feststeckt, bekommt es jede Nacht etwas leichter
  let left = Math.min(M.maxNight, M.sleep + s.time) * (1 - lose), t = 0, fl = 0, kills = 0, beads = 0, f = start, best = st.best, strong = 0;
  while (left > 0 && f < 999) { const swings = Math.ceil(hpAt(f) * (f > st.best - st.best % 5 ? soft : 1) / (M.dmg * s.dmg)), targets = Math.min(45, 2 * s.area ** 1.5);
    const rate = Math.min(M.spawn * s.spawn * (1 + .01 * f), targets / (swings / (M.aspd * s.aspd) + 1 / (M.reach * s.move * 1.6 * s.area ** .5))) * skill;
    const quota = Math.min(M.quotaMax, M.quota + M.quotaG * (f - 1)) * ease, fight = quota / rate, need = fight + 1.1, use = Math.min(left, need), k = rate * Math.min(use, fight);
    kills += k; fl += k * M.val * (M.lootG * M.priceG) ** (f - 1) * s.fluff * (1 + over * .015); t += use; left -= use; if (use < need) break;
    if (f % 5 === 0) { t += (f > st.best ? 6 : 2) / skill; if (f > st.best) beads += 3; } if (f >= 3) { strong++; beads += M.strong * Math.min(3, s.bead); }
    if (f > best) best = f; f++; left = Math.min(Math.max(left, M.maxNight - t), left + 2 + s.ftime); }
  return { fluff:fl * s.value, t, kills, best, beads, strong, end:f, rate:kills / Math.max(1, t) }; }
function pick(st, skill, s) { const c = []; for (let k = Math.max(0, Math.floor(st.best / 5) - 2); k <= Math.floor(st.best / 5); k++) c.push(night(st, skill, s, k * 5 + 1)); return { rich:c.reduce((a, r) => r.fluff / r.t > a.fluff / a.t ? r : a), deep:c.reduce((a, r) => r.end > a.end || r.end === a.end && r.t < a.t ? r : a) }; }
export function play({ skill = 1, hours = 40, until = 999, dry = false } = {}) {
  const st = { q:{}, coins:0, beads:0, best:0, idle:0 }, ev = [], gaps = [], buys = [], curve = [], income = {}; let t = 0, nights = 0, lastBuy = 0, strong = 0;
  while (t < hours * 3600 && st.best < until) { const s = stats(st.q), p = pick(st, skill, s), r = p.deep.best > st.best || nights % 3 === 2 ? p.deep : p.rich; t += r.t + 4 + M.craft / s.craft; nights++; st.coins += r.fluff; st.beads += r.beads; strong += r.strong; st.idle = r.best > st.best ? 0 : st.idle + 1; st.ease = Math.max(0, st.idle - 8);
    if (r.best > st.best) { st.best = r.best; ev.push({ t, k:'floor', v:st.best }); income[st.best] = p.rich.fluff; }
    let fresh = 0, acts = 0; const inc = () => { const s = stats(st.q), p = pick(st, skill, s); return (p.rich.fluff + .5 * p.deep.fluff) / (p.rich.t + 4 + M.craft / s.craft); };
    for (let g = 0; g < 30; g++) { let b = null, i0 = null; for (const n of QUILT) { const l = st.q[n.id] || 0; if (l >= n.max || !open(n, st.best) || !n.req.every(x => st.q[x]) || fresh && !l && n.mark !== 'Z') continue; const c = cost(n, l), bd = beadCost(n, l); if (c > st.coins || bd > st.beads || n.moon && st.beads < bd + 20) continue;
        i0 ??= inc(); st.q[n.id] = l + 1; const gain = inc() / i0 - 1; if (l) st.q[n.id] = l; else delete st.q[n.id]; const score = (Math.max(gain, 0) + (l ? .01 : .08)) / Math.max(c, 1); if (!b || score > b.score) b = { n, c, l, bd, score }; }
      if (!b) break; st.coins -= b.c; st.beads -= b.bd; st.q[b.n.id] = b.l + 1; acts++; t += nights < 300 ? 3 : 1; buys.push({ t, id:b.n.id }); if (!b.l) { ev.push({ t, k:'neu', v:b.n.name, id:b.n.id, mark:b.n.mark }); if (b.n.mark !== 'Z') fresh = 1; } }
    if (acts) { gaps.push({ t, gap:t - lastBuy }); lastBuy = t; } curve.push({ t, best:st.best, dur:r.t, rate:r.rate, kills:r.kills, beads:st.beads, inc:p.rich.fluff }); }
  return { ev, gaps, buys, curve, st, nights, strong, t, income };
}
export const mm = t => t < 5400 ? (t / 60).toFixed(1).replace('.', ',') + ' min' : (t / 3600).toFixed(1).replace('.', ',') + ' h';
export function report(p, hours) { const r = play({ skill:PROFILES[p], hours }), big = (a, b) => r.gaps.filter(g => g.t >= a && g.t < b).reduce((m, g) => Math.max(m, g.gap), 0), sec = f => r.ev.find(e => e.k === 'floor' && e.v >= f)?.t, neu = r.ev.filter(e => e.k === 'neu' && e.mark !== 'Z'); let wait = 0; for (let i = 1; i < neu.length; i++) wait = Math.max(wait, neu[i].t - neu[i - 1].t);
  const fl = [0, ...Array.from({ length:M.last }, (_, i) => sec(i + 1)).filter(Boolean)]; let stuck = 0; for (let i = 1; i < fl.length; i++) stuck = Math.max(stuck, fl[i] - fl[i - 1]);
  return { r, sec, at:f => sec(f) ? mm(sec(f)) : '–', neu, buys30:r.buys.filter(b => b.t < 1800).length, gap30:big(0, 1800), gapLate:big(1800, sec(M.last) || 1e12), newWait:wait, lastNew:neu.at(-1).t, stuck, depth:h => Math.max(0, ...r.ev.filter(e => e.k === 'floor' && e.t <= h * 3600).map(e => e.v)) }; }
if (import.meta.url === 'file://' + process.argv[1]) { const h = +(process.argv[2] || 40); for (const p of Object.keys(PROFILES).filter(p => !process.argv[3] || p === process.argv[3])) { const x = report(p, h);
  console.log(`\n${p} | Käufe 30 min ${x.buys30} | Pause ${mm(x.gap30)} / ${mm(x.gapLate)} | längste Ebene ${mm(x.stuck)} | ohne Neues ${mm(x.newWait)} | Perlen ${Math.round(x.r.st.beads)}`); console.log([1,2,3,6,8,11,16,21,25,50,75,100,125,150].map(f => f + ':' + x.at(f)).join(' '), '| Flicken', Object.keys(x.r.st.q).length); if (process.argv.includes('--neu')) console.log(x.neu.map(e => `${e.id} ${e.v} ${mm(e.t)}`).join('; ')); } }
