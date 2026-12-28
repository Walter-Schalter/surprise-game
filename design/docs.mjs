// node design/docs.mjs  -> schreibt die Upgrade-Tabellen in GAME_PLAN.md und design/SPOILERS.md
import fs from 'node:fs';
import { QUILT, SKY, LUCID, BRANCHES, KEEPSAKES, RARITY, RING, cost, open } from './data.mjs';
import { report, mm, PROFILES } from './sim.mjs';
const U = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi'], f = x => { let i = 0; while (x >= 1000 && i < U.length - 1) { x /= 1000; i++; } return (i ? +x.toPrecision(3) : x).toString().replace('.', ',') + U[i]; };
const M = { S:'★ Gefühl', Z:'Zahl', K:'Komfort', X:'★ Gefühl' };
const all = [...QUILT, ...SKY, ...LUCID], nm = id => all.find(n => n.id === id).name;
const ring = n => n.br === 'H' || n.br === 'L' || n.br === 'U' ? '' : `R${n.tier}`;
const row = n => `| ${n.name}${ring(n) ? ' · ' + ring(n) : ''} | ${n.text} | ${n.max > 99 ? '∞' : n.max} | ${n.id === 'f16' ? '–' : f(cost(n, 0))}${n.id === 'f16' ? '' : n.max > 99 ? ' … ×' + String(n.g).replace('.', ',') : n.max > 1 ? ' → ' + f(cost(n, n.max - 1)) : ''} | ${n.id === 'f16' ? '10 … ×1,25' : n.beads || '–'} | ${n.req.map(nm).join(' + ') || 'Start'} | ${M[n.mark]} |`;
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

// Ringe und Tempo-Tabelle
put(plan, 'RING', '| Ring | öffnet sich | Flicken |\n|---|---|---|\n' + Object.entries(RING).map(([k, r]) => `| ${k} | ${r.falls ? `nach ${r.falls}× Fall Deeper` : r.floor ? `Ebene ${r.floor} geschafft` : 'sofort'} | ${q.filter(n => n.tier === +k).length} |`).join('\n'));
const h = 60, runs = Object.keys(PROFILES).map(p => [p, report(p, h)]), firstWake = x => x.wakes[0] ? mm(x.wakes[0].t) : '–';
const T = [['Käufe in 30 min', x => x.buys30], ['Ebene 2 (erster tiefer Fall)', x => x.at(2)], ['Ebene 5', x => x.at(5)], ['Ebene 10', x => x.at(10)], ['Ebene 15', x => x.at(15)], ['erstes Fall Deeper (Ebene 20)', x => mm(x.falls[0].t)], ['Zahl der Stürze in 60 h', x => x.falls.length], ['längste Kaufpause bis 30 min', x => mm(x.gap30)], ['längste Kaufpause danach', x => mm(x.gapLate)], ['längste Zeit ohne neue Mechanik', x => mm(x.newWait)], ['letzte neue Mechanik', x => mm(x.lastNew)], ['Tiefe nach 5 / 20 / 60 h', x => [5, 20, 60].map(x.depth).join(' / ')]];
put(plan, 'SIM', `| Spielertyp | ${runs.map(r => r[0]).join(' | ')} |\n|---|${'---|'.repeat(runs.length)}\n` + T.map(([n, fn]) => `| ${n} | ${runs.map(([, x]) => fn(x)).join(' | ')} |`).join('\n'));
// Pechschutz nachrechnen
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
for (const [k, N] of Object.entries(RARITY)) { let sum = 0, max = 0; for (let i = 0; i < 300; i++) { let n = 0; for (;;) { n++; const p = n < N ? 1 / N : 1 / N + (n - N) / (1.5 * N) * (12 / N); if (n >= 2.5 * N || rnd() < p) break; } sum += n; max = Math.max(max, n); } console.log(k, 'Schnitt', Math.round(sum / 300), 'schlechtester', max, 'Stunden im Schnitt', (sum / 300 / (runs[1][1].r.strong / h)).toFixed(1)); }
