// node design/check.mjs   Prüft Tempo-Grenzen, Datenfehler und ob jede Phase/jeder Flicken abgedeckt ist.
import fs from 'node:fs'; import { report, PROFILES } from './sim.mjs'; import { QUILT, SKY, LUCID, LAYOUT, PILLOW, M, TIER_COST, KEEPSAKES, open, beadCost } from './data.mjs';
const bad = [], ok = (c, m) => { if (!c) bad.push(m); }, only = process.argv[2];
for (const p of Object.keys(PROFILES)) { const x = report(p, 60), casual = p === 'gemütlich', d = [10, 20, 40, 60].map(x.depth);
  ok(x.buys30 >= 60 && x.buys30 <= 170, `${p}: Käufe in 30 min ${x.buys30}`); ok(x.gap30 <= 150, `${p}: Kaufpause am Anfang ${x.gap30 | 0} s`); ok(x.gapLate <= (casual ? 1020 : 960), `${p}: Kaufpause später ${x.gapLate | 0} s`);
  ok(x.falls[0].t >= 1800 && x.falls[0].t <= 7200, `${p}: erster Sturz ${x.falls[0].t / 60 | 0} min`); const f2 = x.r.ev.find(e => e.k === 'floor' && e.v >= 2).t; ok(f2 <= 300, `${p}: Ebene 2 erst nach ${f2 | 0} s`);
  ok(x.newWait <= 4 * 3600, `${p}: ${(x.newWait / 3600).toFixed(1)} h ohne neue Mechanik`); ok(x.lastNew >= ({ hektisch:8, geübt:10 }[p] || 14) * 3600, `${p}: Neues endet nach ${(x.lastNew / 3600).toFixed(1)} h`); ok(d.every((v, i) => !i || v > d[i - 1]), `${p}: Tiefe wächst nicht mehr ${d}`); }
const ids = [...QUILT, ...SKY, ...LUCID].map(n => n.id); ok(new Set(ids).size === ids.length, 'doppelte Kennung');
for (const n of QUILT) for (const r of n.req) { const q = QUILT.find(x => x.id === r); ok(n.br === 'U' || q.tier <= n.tier, `${n.id} (Ring ${n.tier}) braucht ${r} aus Ring ${q.tier}`); }
{ const pos = Object.values(LAYOUT).map(c => c.q + ',' + c.r); ok(pos.length === QUILT.filter(n => n.br !== 'U').length && new Set(pos).size === pos.length, 'Decke: Flicken fehlt oder liegt doppelt'); }
ok(Math.abs(PILLOW.price / PILLOW.fluff - M.val) < 1e-9, 'Kissenpreis passt nicht zum Modell');
const ph = fs.readFileSync(new URL('../PHASES.md', import.meta.url), 'utf8'), seen = {}; for (const line of ph.split('\n')) for (const m of line.matchAll(/`([wdftnsuhl]\d+)`/g)) (seen[m[1]] ??= []).push(line.match(/^\| (\d+)/)?.[1] || '1');
for (const id of ids) ok(seen[id]?.length === 1, `${id} steht in ${seen[id]?.length || 0} Phasen${seen[id] ? ' (' + seen[id] + ')' : ''}`);
const at = id => +seen[id]?.[0]; for (const n of [...QUILT, ...SKY, ...LUCID]) for (const r of n.req) ok(!(at(r) > at(n.id)), `${n.id} in Phase ${at(n.id)} vor Voraussetzung ${r} in Phase ${at(r)}`);
console.log(bad.length ? bad.join('\n') : 'Alles in Ordnung'); process.exitCode = bad.length ? 1 : 0;
