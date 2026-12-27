// node design/docs.mjs  -> schreibt die Upgrade-Tabellen in GAME_PLAN.md und design/SPOILERS.md
import fs from 'node:fs';
import { QUILT, SKY, LUCID, BRANCHES, KEEPSAKES, RARITY, cost } from './data.mjs';
const U = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi'], f = x => { let i = 0; while (x >= 1000 && i < U.length - 1) { x /= 1000; i++; } return (i ? +x.toPrecision(3) : x).toString().replace('.', ',') + U[i]; };
const M = { S:'★ Gefühl', Z:'Zahl', K:'Komfort', X:'★ Gefühl' };
const all = [...QUILT, ...SKY, ...LUCID], nm = id => all.find(n => n.id === id).name;
const row = n => `| ${n.name} | ${n.text} | ${n.max > 99 ? '∞' : n.max} | ${f(cost(n, 0))}${n.max > 99 ? ' … ×' + String(n.g).replace('.', ',') : n.max > 1 ? ' → ' + f(cost(n, n.max - 1)) : ''} | ${n.beads || '–'} | ${n.req.map(nm).join(' + ') || 'Start'} | ${M[n.mark]} |`;
const head = cur => `| Upgrade | Wirkung | Level | ${cur} (erstes → letztes Level) | Perlen je Level | Braucht | Art |\n|---|---|---|---|---|---|---|\n`;
const put = (file, tag, text) => { const s = fs.readFileSync(file, 'utf8'), a = `<!-- ${tag} -->`, b = `<!-- /${tag} -->`, i = s.indexOf(a), j = s.indexOf(b); if (i < 0 || j < 0) throw Error(tag); fs.writeFileSync(file, s.slice(0, i + a.length) + '\n' + text + '\n' + s.slice(j)); };
const root = new URL('..', import.meta.url).pathname, plan = root + 'GAME_PLAN.md', sp = root + 'design/SPOILERS.md';
const q = QUILT.filter(n => n.br !== 'U');
put(plan, 'QUILT', Object.entries(BRANCHES).filter(([k]) => k !== 'U').map(([k, v]) => `### ${v}\n\n` + head('Winks') + q.filter(n => n.br === k).map(row).join('\n')).join('\n\n'));
put(plan, 'SKY', head('Hush') + SKY.map(row).join('\n'));
const keep = `| Fundstück | Seltenheit | Chance je Starkem | sicher nach | Wirkung |\n|---|---|---|---|---|\n`, kr = k => `| ${k.name} | ${k.rarity} | 1 : ${RARITY[k.rarity].toLocaleString('de')} | ${(RARITY[k.rarity] * 2.5).toLocaleString('de')} | ${k.text} |`;
put(plan, 'KEEP', keep + KEEPSAKES.filter(k => RARITY[k.rarity] < 3000).map(kr).join('\n'));
put(sp, 'LATE', head('Winks') + QUILT.filter(n => n.br === 'U').map(row).join('\n'));
put(sp, 'LUCID', head('Lucidity') + LUCID.map(row).join('\n'));
put(sp, 'KEEPLATE', keep + KEEPSAKES.filter(k => RARITY[k.rarity] >= 3000).map(kr).join('\n'));
const st = q.concat(SKY), s = st.filter(n => n.mark === 'S').length;
put(plan, 'COUNT', `**${q.length}** Flicken auf der Decke und **${SKY.length}** Sterne im Himmel, davon **${s}** mit verändertem Spielgefühl (★). Dazu ${KEEPSAKES.length} Fundstücke und spätere Upgrades in der Spoiler-Datei.`);

// Tempo-Tabelle aus der Simulation
import { play } from './sim.mjs';
const mm = t => t < 5400 ? (t / 60).toFixed(0) + ' min' : (t / 3600).toFixed(1).replace('.', ',') + ' h';
const runs = [['gemütlich', .7], ['normal', 1], ['geübt', 1.25]].map(([n, skill]) => {
  const r = play({ skill, hours: 40 }), at = v => { const e = r.ev.find(e => e.k === 'floor' && e.v >= v); return e ? mm(e.t) : '–'; };
  const rb = r.ev.filter(e => e.k !== 'floor' && e.k !== 'neu'), first = rb[0], back = r.curve.find(c => c.t > first.t && c.best >= first.floor);
  const g = (a, b) => (Math.max(...r.gaps.filter(g => g.t >= a && g.t < b).map(g => g.gap)) / 60).toFixed(1).replace('.', ',') + ' min';
  return [n, r.buys.filter(b => b.t < 1800).length, at(5), at(10), at(15), mm(first.t), mm(back.t - first.t), g(0, 1800), g(1800, 1e9), [10, 20, 40].map(h => Math.max(...r.ev.filter(e => e.k === 'floor' && e.t <= h * 3600).map(e => e.v))).join(' / ')];
});
put(plan, 'SIM', ['Spielertyp', 'Käufe in 30 min', 'Ebene 5', 'Ebene 10', 'Ebene 15', 'erster Neustart', 'alte Tiefe zurück nach', 'längste Kaufpause bis 30 min', 'längste Kaufpause danach', 'Tiefe nach 10 / 20 / 40 h'].map((h, i) => `| ${h} | ${runs.map(r => r[i]).join(' | ')} |` + (i ? '' : '\n|---|---|---|---|')).join('\n'));
// Pechschutz nachrechnen: mittlere und schlechteste Zahl Starker bis zum Fund
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
for (const [k, N] of Object.entries(RARITY)) { let sum = 0, max = 0, T = 400; for (let i = 0; i < T; i++) { let n = 0; for (;;) { n++; const p = n < N ? 1 / N : 1 / N + (n - N) / (1.5 * N) * (12 / N); if (n >= 2.5 * N || rnd() < p) break; } sum += n; max = Math.max(max, n); } console.log(k, 'Schnitt', Math.round(sum / T), 'schlechtester', max); }
