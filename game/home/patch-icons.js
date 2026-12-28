// Ein gezeichnetes Symbol je Flicken, als kleine Stickerei. Feld etwa -19..19. Reihen (Firmer Stuffing II, III …) teilen sich das Bild und tragen ihre Nummer.
import { part, ink, el, cloud, digits, P } from '../art/pen.js';
const C = { cream:'#f6ecd6', creamD:'#d9c6a4', ink:'#4a3340', red:'#b95845', redD:'#8c3d36', blue:'#7f97bd', blueD:'#56698f', rose:'#cfa3af', roseD:'#a57a88', gold:'#dfa94e', goldD:'#ab7730', green:'#93a163', greenD:'#66743d', plum:'#8a76a3', plumD:'#5f4d78', wood:'#a87447', woodD:'#74482d', grey:'#a9a0ad', greyD:'#787080' };
const L = 2.2, sh = (d, col) => [[d, col]];
const at = (c, x, y, s, a, fn, ...r) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); fn(c, ...r); c.restore(); };
const line = (c, d, col = C.ink, w = L) => ink(c, d, col, w);
// Grundmotive, Ursprung in der Mitte
const pil = (c, f = C.cream, d = C.creamD, m = C.blue) => part(c, 'M-16-9C-14-12-11-10-8-10.500C-3-12 3-12 8-10.500C11-10 14-12 16-9C14-3 14 3 16 9C14 12 11 10 8 10.500C3 12-3 12-8 10.500C-11 10-14 12-16 9C-14 3-14-3-16-9Z', { f, l:C.ink, w:L, s:[...(m ? [['M-7-14Q-5 0-7 14M1-14Q3 0 1 14M9-14Q11 0 9 14', m, 2.6]] : []), ['M-18 6C-4 5 8 3 14-14H22V16H-18Z', 'rgba(74,51,64,.16)']] });
const clock = (c, wide) => { part(c, 'M-11-10q-5-6 1-8q6 0 5 5ZM11-10q5-6-1-8q-6 0-5 5Z', { f:C.gold, l:C.ink, w:L }); line(c, 'M-8 11L-11 16M8 11L11 16', C.ink, 3); part(c, el(0, 0, 14), { f:C.gold, l:C.ink, w:L, s:sh('M-16 8C4 10 10 2 12-14H18V18H-16Z', C.goldD) }); part(c, el(0, 0, 9), { f:C.cream, l:C.goldD, w:1.4 }); line(c, wide || 'M0-6V0L4 2', C.ink, 2.2); };
const moon = (c, f = '#f2d48b') => part(c, 'M3-15C-10-14-16-5-14 4C-12 14 2 19 13 9C4 9-3 4-4-3C-4-8-1-12 3-15Z', { f, l:C.ink, w:L, s:sh('M-16 8C-4 14 4 12 14 6V20H-16Z', 'rgba(150,100,40,.28)') });
const star = (c, f = C.gold) => part(c, 'M0-12Q2-4 4-4L12-3Q6 2 6 4L8 11Q1 7 0 7L-8 11Q-6 4-6 4L-12-3Q-4-4-4-4Z', { f, l:C.ink, w:L });
const needle = c => { line(c, 'M0 17V-13', C.ink, 5); line(c, 'M0 16V-13', '#d8dbe4', 2.4); line(c, 'M0-11V-8', C.ink, 1.4); };
const spool = (c, f = C.red, d = C.redD) => { part(c, 'M-8-8H8V8H-8Z', { f, l:C.ink, w:L, s:[['M-9-4L9-6M-9 0L9-2M-9 4L9 2M-9 8L9 6', d, 1.6]] }); for (const y of [-11, 11]) part(c, `M-11 ${y - 2.500}q11-2 22 0q2 2.500 0 5q-11 2-22 0q-2-2.500 0-5Z`, { f:C.wood, l:C.ink, w:L }); };
const button = (c, f = C.gold, d = C.goldD) => { part(c, el(0, 0, 13), { f, l:C.ink, w:L, s:sh('M-14 6C2 9 9 2 10-12H16V16H-14Z', d) }); part(c, el(0, 0, 8), { l:d, w:1.600 }); for (const x of [-3, 3]) for (const y of [-3, 3]) { c.fillStyle = C.ink; c.fill(el(x, y, 1.700)); } };
const fluff = (c, f = '#e3cfd3', d = '#b997a1') => part(c, cloud(0, 0, 11, 9, 7, .2), { f, l:C.ink, w:L, s:sh('M-16 4C0 8 7 2 10-12H18V16H-16Z', d) });
const bunny = (c, f = '#d3bfc4', d = '#a98f98') => { for (const s of [-1, 1]) at(c, s * 5, -7, 1, s * .25, () => part(c, 'M-3.500 3C-5-5-3-12 0-12S5-5 3.500 3Z', { f, l:C.ink, w:L })); part(c, cloud(0, 3, 11.500, 9, 8, .12), { f, l:C.ink, w:L, s:sh('M-16 8C2 10 8 2 10-8H18V18H-16Z', d) }); for (const x of [-3.500, 4.500]) { c.fillStyle = C.ink; c.fill(el(x, 2, 1.600, 2.100)); } };
const feather = (c, f = '#f1e3bf', d = '#cbb07a') => { part(c, 'M-13 9C-13-3-2-12 13-13C13-2 5 9-8 10Z', { f, l:C.ink, w:L, s:sh('M-13 11C2 9 9 0 13-13L18 14Z', d) }); line(c, 'M-16 14C-8 4 0-3 7-8', C.ink, 1.800); };
const sock = (c, f = C.red, m = C.cream) => part(c, 'M-6-14H6C6-6 5-2 6 1C8 5 14 5 14 10C14 15 4 15-2 13C-9 11-8 4-7-2Z', { f, l:C.ink, w:L, s:[['M-9-9H8M-9-3H8', m, 3], ['M-9 6L-1 16', m, 4]] });
const yarn = (c, f = C.green, d = C.greenD) => part(c, el(0, 0, 12.500), { f, l:C.ink, w:L, s:[['M-13-5C-4-11 7-9 13-1M-13 3C-3-4 7-3 13 5M-10 9C-2 3 5 4 9 9', d, 1.800], ['M-5-12C-11 0-6 8-1 13', d, 1.800]] });
const coin = c => { part(c, el(0, 0, 10), { f:C.gold, l:C.ink, w:L, s:sh('M-12 5C2 7 6 1 8-10H14V14H-12Z', C.goldD) }); line(c, 'M-4.500 0Q0 4 4.500 0', C.woodD, 2); };
const bead = (c, r = 7) => part(c, el(0, 0, r), { f:'#c4d9ea', l:C.ink, w:L, s:[[el(r * .4, r * .5, r * .9, r * .75), '#8facc9'], [el(-r * .35, -r * .35, r * .3, r * .22), '#fff']] });
const slipper = c => part(c, 'M-16 7C-17 0-13-2-8-1C-4 0-3-9 5-9C13-8 17 1 16 6C15 10-15 11-16 7Z', { f:C.blue, l:C.ink, w:L, s:[['M-18 5H18V13H-18Z', C.blueD], [el(-9, 1, 6, 2.500), C.ink], ['M3-10C7-4 8 0 6 5', C.cream, 2]] });
const bow = (c, x, y, f = C.red) => { for (const s of [-1, 1]) part(c, `M${x} ${y}C${x + s * 4} ${y - 8} ${x + s * 13} ${y - 8} ${x + s * 11} ${y}C${x + s * 12} ${y + 5} ${x + s * 4} ${y + 5} ${x} ${y}Z`, { f, l:C.ink, w:1.900 }); part(c, el(x, y, 3), { f, l:C.ink, w:1.700 }); };
const pig = c => { for (const x of [-7, 6]) part(c, `M${x - 3} 8H${x + 3}V15H${x - 3}Z`, { f:C.roseD, l:C.ink, w:1.900 }); part(c, el(-1, 1, 14, 11), { f:'#dba0a6', l:C.ink, w:L, s:sh('M-16 5C0 9 9 3 11-10H18V16H-16Z', '#b97a84') }); part(c, 'M5-9L11-14L12-5Z', { f:'#dba0a6', l:C.ink, w:1.900 }); part(c, el(13, 1, 4.500, 4), { f:C.rose, l:C.ink, w:1.900 }); c.fillStyle = C.ink; c.fill(el(7, -3, 1.700)); line(c, 'M-6-9H1', C.ink, 2.600); line(c, 'M-15 0Q-19-3-16-6', C.ink, 2); };
const burst2 = c => burst(c, '#ffd98a', 13);
const zed = (c, col = C.plumD) => line(c, 'M-4-5H4L-4 5H4', col, 2.800);
const swish = (c, col = C.ink) => line(c, 'M-17-6H-11M-18 0H-10M-17 6H-11', col, 2.200);
const burst = (c, f = '#f6dd9c', r = 17) => { let d = ''; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, q = i % 2 ? r * .68 : r; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); } part(c, d + 'Z', { f, l:C.ink, w:L }); };
const hole = c => { part(c, 'M-13 13V0C-13-18 13-18 13 0V13Z', { f:C.wood, l:C.ink, w:L }); part(c, 'M-7.500 13V2C-7.500-9 7.500-9 7.500 2V13Z', { f:'#f3bd6d', l:C.ink, w:1.800 }); };
const pocket = (c, f = C.blue, d = C.blueD) => { part(c, 'M-11-7H11V6Q9 13 0 13Q-9 13-11 6Z', { f, l:C.ink, w:L, s:sh('M-12 7C2 9 8 2 9-8H14V16H-12Z', d) }); line(c, 'M-11-2.500H11', C.cream, 1.600); };
const heart = (c, f = C.red) => part(c, 'M0 10C-16 0-11-11-4-10Q-1-9 0-5Q1-9 4-10C11-11 16 0 0 10Z', { f, l:C.ink, w:L });
const chest = c => { part(c, 'M-14-2H14V11Q0 14-14 11Z', { f:C.wood, l:C.ink, w:L }); part(c, 'M-15-2C-15-12-8-13 0-13S15-12 15-2Q0 1-15-2Z', { f:C.red, l:C.ink, w:L }); part(c, el(0, 0, 3.500), { f:C.gold, l:C.ink, w:1.800 }); };
const ghost = (c, fn, ...r) => { c.save(); c.globalAlpha *= .38; fn(c, ...r); c.restore(); };
const paw = c => { part(c, 'M-8 6C-9 0 9 0 8 6C8 11-8 11-8 6Z', { f:C.rose, l:C.ink, w:L }); for (const [x, y] of [[-8, -3], [-3, -7], [3, -7], [8, -3]]) part(c, el(x, y, 2.800, 3.400), { f:C.rose, l:C.ink, w:1.800 }); };
const patch = (c, f, m = C.cream) => { part(c, 'M-9-9Q0-10 9-9Q10 0 9 9Q0 10-9 9Q-10 0-9-9Z', { f, l:C.ink, w:L }); c.setLineDash([2.500, 2.500]); line(c, 'M-6-6H6V6H-6Z', m, 1.300); c.setLineDash([]); };
const arrow = (c, f = C.gold) => part(c, 'M0-12L10 0H4V11H-4V0H-10Z', { f, l:C.ink, w:L });
const bubble = (c, r = 10) => { part(c, el(0, 0, r), { f:'rgba(170,203,224,.6)', l:C.blueD, w:2 }); line(c, `M${-r * .5} ${-r * .3}Q${-r * .3} ${-r * .6} 0 ${-r * .62}`, '#fff', 2); };
const loop = (c, col, w = 3) => { line(c, 'M-17 6C-8 8 8 4 7-5C6-13-6-13-6-5C-6 4 8 8 17 5', C.ink, w + 2.600); line(c, 'M-17 6C-8 8 8 4 7-5C6-13-6-13-6-5C-6 4 8 8 17 5', col, w); };
const bell = c => { part(c, 'M-10 7C-7 4-8-10 0-11C8-10 7 4 10 7Z', { f:C.gold, l:C.ink, w:L, s:sh('M0-14C6-4 5 4 2 9H14V-14Z', C.goldD) }); part(c, el(0, 9.500, 3), { f:C.goldD, l:C.ink, w:1.800 }); };
const fret = (c, i) => [bunny, (c) => sock(c), (c) => yarn(c), (c) => feather(c), (c) => button(c)][i](c);
// Symbol je Familie
const I = {
  'Firmer Stuffing':c => { at(c, 0, 3, 1, -.08, pil); at(c, 9, -11, .62, .2, c => fluff(c)); at(c, -5, -13, .42, 0, c => fluff(c)); },
  'Corner Hit':c => { at(c, 7, -6, .72, 0, burst); at(c, -3, 4, .92, -.45, pil); },
  'First Filling':c => { at(c, 0, 4, 1, 0, pil, C.rose, C.roseD, null); line(c, 'M-5-7Q0-4 6-7', C.ink, 2); at(c, 1, -11, .7, 0, c => fluff(c, C.cream, C.creamD)); },
  'Quick Wrists':c => { at(c, 5, 0, .85, -.5, pil); line(c, 'M-17-3Q-14-14-4-17M-16 7Q-15 4-14 2M-8 17Q-13 14-15 11', C.redD, 2.400); },
  'Long Pillowcase':c => { c.save(); c.translate(0, 5); c.scale(1.16, .72); pil(c); c.restore(); line(c, 'M-14-10H14M-10-14L-14-10L-10-6M10-14L14-10L10-6', C.redD, 2.400); },
  'Big Windup':c => { line(c, 'M0-16A16 16 0 1 1-14-8M-14-15V-8H-7', C.redD, 2.800); at(c, 0, 1, .6, -.4, pil); },
  'Double Tap':c => { at(c, -5, -5, .72, -.3, c => pil(c, C.rose, C.roseD, null)); at(c, 5, 5, .78, -.3, pil); },
  'Feather Burst':c => { for (const a of [-1.500, .1, 1.700, 3.300]) at(c, Math.cos(a) * 10, Math.sin(a) * 10, .55, a + .8, c => feather(c)); part(c, el(0, 0, 4), { f:C.gold, l:C.ink, w:L }); },
  'Thunderclap':c => { line(c, 'M-15-8Q-19 0-15 8M15-8Q19 0 15 8', C.redD, 2.400); part(c, 'M3-16L-9 3H-1L-4 16L10-4H2L7-16Z', { f:C.gold, l:C.ink, w:L }); },
  'Pillow Throw':c => { at(c, 6, -5, .74, -.35, pil); line(c, 'M-16 13C-13 3-9 0-7-1M-7 16C-4 9 0 7 3 6', C.redD, 2.400); },
  'Combo Yawn':c => { part(c, el(0, 1, 13), { f:C.rose, l:C.ink, w:L }); part(c, el(0, 6, 4, 5), { f:C.redD, l:C.ink, w:1.800 }); line(c, 'M-8-2Q-5-5-2-2M2-2Q5-5 8-2', C.ink, 2); at(c, 12, -12, .7, 0, zed); },
  'Twin Pillows':c => { at(c, -6, 0, .7, -1.200, pil); at(c, 7, 0, .7, 1.200, c => pil(c, C.rose, C.roseD, C.redD)); },
  'Critical Fluff':c => { burst(c); at(c, 0, 0, .75, 0, c => fluff(c)); },
  'Second Filling':c => { at(c, 0, 0, 1.050, 0, c => pil(c, C.red, C.redD, null)); at(c, 0, 0, .6, 0, pil); },
  'Third Filling':c => { at(c, 0, 0, 1.120, 0, c => pil(c, C.red, C.redD, null)); at(c, 0, 0, .76, 0, c => pil(c, C.gold, C.goldD, null)); at(c, 0, 0, .42, 0, pil); },
  'Aftershock':c => { part(c, el(0, 5, 17, 9), { l:C.redD, w:2 }); part(c, el(0, 5, 11, 5.500), { l:C.redD, w:2 }); at(c, 0, -1, .55, 0, burst); },
  'Body Pillow':c => at(c, 0, 0, 1, -.6, c => { part(c, 'M-18-6Q0-9 18-6Q16 0 18 6Q0 9-18 6Q-16 0-18-6Z', { f:C.cream, l:C.ink, w:L, s:[['M-11-9V9M-4-9V9M3-9V9M10-9V9', C.blue, 2.500]] }); }),
  'Meteor Nap':c => { part(c, 'M16-16C6-14-8-8-10 3L2 13C10 8 14-4 16-16Z', { f:C.gold, l:C.ink, w:L }); at(c, -4, 6, .66, .3, pil); },
  'Pufferfish Pillow':c => { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; line(c, `M${Math.cos(a) * 11} ${Math.sin(a) * 11}L${Math.cos(a) * 17} ${Math.sin(a) * 17}`, C.ink, 3); } part(c, el(0, 0, 12.500), { f:C.cream, l:C.ink, w:L, s:[['M-6-14Q-4 0-6 14M2-14Q4 0 2 14', C.blue, 2.600]] }); },
  'Loose Lining':c => { at(c, 0, 0, .9, 0, c => pil(c, C.plum, C.plumD, null)); part(c, 'M0-9Q8-9 13-8Q11 0 13 8Q7 9 0 9Q3 0 0-9Z', { f:C.gold, l:C.ink, w:1.800 }); },
  'Echo Sleeper':c => { at(c, -7, -4, .72, 0, (c) => ghost(c, pil)); at(c, 5, 4, .8, 0, pil); },
  'Bubble Pillow':c => { bubble(c, 16); at(c, 0, 1, .56, -.2, pil); },
  'Pillow Fort':c => { for (const [x, y] of [[-8, 9], [8, 9], [0, -4]]) at(c, x, y, .52, 0, pil); line(c, 'M0-11V-18', C.ink, 2); part(c, 'M0-18L8-15L0-12Z', { f:C.red, l:C.ink, w:1.600 }); },
  'Every Pillow at Once':c => { [[-8, -7, C.red, C.redD], [8, -7, C.gold, C.goldD], [-8, 8, C.green, C.greenD], [8, 8, C.cream, C.creamD]].forEach(([x, y, f, d]) => at(c, x, y, .48, 0, pil, f, d, null)); },
  'Deeper Breath':c => { moon(c); at(c, 9, -7, .75, 0, zed, C.blueD); },
  'Slipper Skates':c => { at(c, 1, -3, .98, -.06, slipper); line(c, 'M-13 10H15M-9 14H7', C.blueD, 2.200); },
  'Soft Landing':c => { part(c, cloud(0, 8, 14, 6, 7, .2), { f:C.cream, l:C.ink, w:L }); line(c, 'M0-16V-4M-5-8L0-3L5-8', C.blueD, 3); },
  'Thick Pyjamas':c => { part(c, 'M-6-12L-16-5L-12 2L-8 0V13H8V0L12 2L16-5L6-12Q0-7-6-12Z', { f:C.blue, l:C.ink, w:L, s:[['M-12-14V16M-4-14V16M4-14V16M12-14V16', C.cream, 1.600]] }); for (const y of [-3, 3, 9]) { c.fillStyle = C.ink; c.fill(el(0, y, 1.500)); } },
  'Blanket Dash':c => { part(c, 'M14-10C4-12-6-7-16-10C-12-5-16 0-12 4C-14 8-10 11-12 13C0 10 8 13 16 10C13 3 16-3 14-10Z', { f:C.blue, l:C.ink, w:L, s:[['M10-14V16M2-14V16', C.cream, 1.800], ['M-18 0H18', C.cream, 1.800]] }); },
  'Second Wind':c => { line(c, 'M-16-4H4C12-4 12-14 5-14C1-14 0-10 2-9M-12 3H10C18 3 17 13 10 12M-15 10H0', C.blueD, 2.800); },
  'Sliding Smack':c => { at(c, -3, 6, .8, -.1, slipper); at(c, 9, -8, .5, 0, burst); },
  'Shortcut Hole':c => { hole(c); line(c, 'M-18 6H-1M-5 2L0 6L-5 10', C.blueD, 2.800); },
  'Counting Sheep':c => { line(c, 'M-5 8V14M5 8V14', C.ink, 3); part(c, cloud(-1, 1, 11, 8, 8, .16), { f:C.cream, l:C.ink, w:L }); part(c, el(11, -3, 5, 6, .2), { f:C.greyD, l:C.ink, w:L }); c.fillStyle = '#fff'; c.fill(el(12, -4, 1.300)); },
  'Sleepwalk':c => { slipper(c); at(c, -6, -11, .6, 0, zed, C.blueD); at(c, 3, -15, .45, 0, zed, C.blueD); },
  'Snore Shield':c => { part(c, 'M0-15C5-11 10-11 14-11C14 3 9 11 0 16C-9 11-14 3-14-11C-10-11-5-11 0-15Z', { f:C.blue, l:C.ink, w:L, s:sh('M2-18H18V18H2Z', C.blueD) }); zed(c, C.cream); },
  'Night Express':c => { hole(c); at(c, 0, -10, .55, 0, star); line(c, 'M-18 13H18', C.ink, 2.600); },
  'Time Lint':c => { part(c, 'M-10-14H10M-8-14C-8-4-2-3-2 0S-8 4-8 14H8C8 4 2 3 2 0S8-4 8-14Z', { f:C.cream, l:C.ink, w:L, s:sh('M-10 7Q0 2 10 7V16H-10Z', C.gold) }); line(c, 'M-11-14H11M-11 14H11', C.ink, 3.400); },
  'Hold the Alarm':c => { at(c, 0, -2, .86, 0, clock); part(c, 'M-13 14C-13 5-4 5 0 9C4 5 13 5 13 14Z', { f:C.blue, l:C.ink, w:L }); },
  'Dream Architect':c => { part(c, 'M-12 14V-1L0-12L12-1V14Z', { f:C.cream, l:C.ink, w:L }); part(c, 'M-16 0L0-15L16 0L12 3L0-8L-12 3Z', { f:C.blue, l:C.ink, w:L }); at(c, 0, 5, .5, 0, moon); },
  'Neat Stitches':c => { at(c, 6, -2, .95, .7, needle); line(c, 'M-15 12L-11 8M-13 8L-9 12', C.redD, 2.200); line(c, 'M-6 12L-2 8M-4 8L0 12', C.redD, 2.200); line(c, 'M14-12C4-18-4-14-8-6S-16-2-17-6', C.red, 2); },
  'Faster Needle':c => { at(c, 5, 0, .95, .5, needle); line(c, 'M-16-6H-6M-17 1H-8M-15 8H-10', C.goldD, 2.400); },
  'Perfect Knot':c => { loop(c, C.gold, 3.600); at(c, 11, -11, .42, 0, star, '#fff3c8'); },
  'Second Pocket':c => { at(c, -5, -5, .74, 0, pocket, C.gold, C.goldD); at(c, 5, 4, .82, 0, pocket); },
  'Third Pocket':c => { at(c, -8, -6, .62, 0, pocket, C.gold, C.goldD); at(c, 8, -6, .62, 0, pocket, C.red, C.redD); at(c, 0, 5, .72, 0, pocket); },
  'Regulars':c => { at(c, -7, -1, .72, 0, bunny); at(c, 8, 1, .72, 0, bunny, C.gold, C.goldD); at(c, 1, -13, .42, 0, heart); },
  'Rag Mill':c => { part(c, 'M-10-13H10L4-2H-4Z', { f:C.wood, l:C.ink, w:L }); part(c, 'M-11-2H11V12H-11Z', { f:C.cream, l:C.ink, w:L }); line(c, 'M11 4H16V-2', C.ink, 2.600); at(c, 0, 5, .4, 0, yarn); },
  'Helping Paws':c => { at(c, 0, 1, 1.150, 0, paw); },
  'Display Window':c => { part(c, 'M-15-9H15V13H-15Z', { f:'#5f6d8c', l:C.ink, w:L }); at(c, 0, 4, .62, 0, pil); part(c, 'M-17-15H17L15-6Q11-3 7.500-6Q4-3 0-6Q-4-3-7.500-6Q-11-3-15-6Z', { f:C.red, l:C.ink, w:L, s:[['M-5-16V-3M6-16V-3', C.cream, 4]] }); },
  'Bulk Order':c => { part(c, 'M-14-5H14V13H-14Z', { f:C.wood, l:C.ink, w:L }); at(c, 0, -7, .62, 0, pil); part(c, 'M-15 0H15V13H-15Z', { f:C.wood, l:C.ink, w:L, s:[['M-15 6.500H15', C.woodD, 1.800]] }); },
  'Second Machine':c => { part(c, 'M-15 13V9H-12V-10H9Q14-10 14-5V0H8V-3H-4V9H15V13Z', { f:C.plum, l:C.ink, w:L }); line(c, 'M11 0V7', C.ink, 2); at(c, 2, -14, .32, 0, spool); },
  'Masterpiece':c => { at(c, 0, 5, .95, 0, c => pil(c, C.gold, C.goldD, C.cream)); part(c, 'M-8-5L-10-15L-4-10L0-17L4-10L10-15L8-5Z', { f:C.gold, l:C.ink, w:L }); },
  'Showpiece Rack':c => { at(c, 0, -7, .58, 0, c => pil(c, C.gold, C.goldD, C.cream)); at(c, 0, 8, .58, 0, pil); line(c, 'M-17 0H17M-17 15H17', C.woodD, 3); },
  'Favourite Patch':c => { at(c, 0, 0, 1.350, -.08, patch, C.gold); at(c, 0, 0, .55, 0, heart); },
  'Row Bonus':c => { [C.red, C.gold, C.green].forEach((f, i) => at(c, (i - 1) * 11, 3, .58, 0, patch, f)); at(c, 0, -11, .5, 0, star); },
  'Reversible Quilt':c => { part(c, 'M-14-12H14V12H-14Z', { f:C.red, l:C.ink, w:L }); part(c, 'M14-12V12H-10Q8 6 14-12Z', { f:C.blue, l:C.ink, w:L }); line(c, 'M-9-6H4M-9 0H1', C.cream, 1.600); },
  'Static Cling':c => { for (const [x, y, s] of [[-12, -9, .4], [12, -10, .45], [-12, 10, .45], [13, 8, .38]]) at(c, x, y, s, 0, fluff); at(c, 0, 0, .7, 0, sock); },
  'Fluffier Frets':c => { bunny(c); at(c, 11, -10, .5, 0, fluff, C.cream, C.creamD); },
  'Lucky Button':c => { at(c, 0, 1, 1, 0, button); at(c, 11, -11, .5, 0, star, '#fff3c8'); },
  'Moonbead Eye':c => { part(c, 'M-17 0Q0-16 17 0Q0 16-17 0Z', { f:C.cream, l:C.ink, w:L }); bead(c, 6.500); },
  'Fluff Storm':c => { part(c, cloud(0, -6, 13, 7, 7, .2), { f:C.grey, l:C.ink, w:L }); for (const [x, y] of [[-9, 8], [0, 12], [9, 8]]) at(c, x, y, .34, 0, fluff); },
  'Keen Nose':c => { part(c, el(0, 1, 13, 11), { f:C.rose, l:C.ink, w:L }); part(c, el(0, -2, 5.500, 4), { f:C.redD, l:C.ink, w:L }); line(c, 'M0 2V6M-8 4L-17 3M-8 7L-16 10M8 4L17 3M8 7L16 10', C.ink, 1.800); },
  'Snowball':c => { part(c, cloud(2, 1, 13, 12, 10, .1), { f:'#e3cfd3', l:C.ink, w:L }); at(c, -1, -4, .35, .4, sock); at(c, 6, 5, .35, 0, button); line(c, 'M-17 12H-10M-18 6H-14', C.roseD, 2.200); },
  'Bead String':c => { line(c, 'M-17-8Q0 22 17-8', C.ink, 2); for (const [x, y] of [[-12, -1], [-4.500, 5.500], [4.500, 5.500], [12, -1]]) at(c, x, y, .78, 0, bead); },
  'Golden Lint':c => { fluff(c, '#f0c86f', C.goldD); for (const [x, y, s] of [[12, -11, .4], [-12, 10, .32]]) at(c, x, y, s, 0, star, '#fff3c8'); },
  'Lost & Found':c => { part(c, 'M-14-4H14L12 13H-12Z', { f:C.wood, l:C.ink, w:L }); at(c, -5, -8, .5, -.3, sock); at(c, 6, -7, .45, 0, button); part(c, 'M-15-3H15V13H-15Z', { f:C.wood, l:C.ink, w:L, s:[['M-15 5H15', C.woodD, 1.800]] }); },
  'Moon Thread':c => { at(c, -3, 0, .9, 0, spool, '#c4d9ea', '#8facc9'); at(c, 11, -9, .5, 0, moon); },
  'Avalanche':c => { part(c, 'M-18 14L-2-14L18 14Z', { f:C.grey, l:C.ink, w:L }); for (const [x, y, s] of [[-6, -4, .5], [4, 3, .62], [-5, 9, .42]]) at(c, x, y, s, 0, fluff, C.cream, C.creamD); },
  "Finder's Itch":c => { line(c, 'M6 6L15 15', C.ink, 6); line(c, 'M6 6L15 15', C.wood, 3); part(c, el(-2, -2, 11), { f:'#dbe6ec', l:C.ink, w:L }); at(c, -2, -2, .5, 0, button); },
  'Keepsake Shelf':c => { line(c, 'M-17 9H17', C.ink, 5); line(c, 'M-17 9H17', C.wood, 2.400); at(c, -10, 0, .5, 0, bead, 9); at(c, 1, 0, .5, 0, sock); at(c, 11, 1, .5, 0, button); },
  'Restless Night':c => { at(c, 0, -8, .62, 0, bunny); at(c, -9, 7, .62, 0, bunny); at(c, 9, 7, .62, 0, bunny); },
  'Big Frets':c => { at(c, -2, 1, 1.080, 0, bunny, '#a98f98', '#86707b'); part(c, 'M-9-3L-2-6M0 0', { l:C.ink, w:2 }); at(c, 12, 11, .6, 0, bead); },
  'Loose Hinges':c => { part(c, 'M-15-6H15L18 14H-18Z', { f:'#3a2430', l:C.ink, w:L }); part(c, 'M-15-6H15L12-17H-18Z', { f:'#c08a55', l:C.ink, w:L, s:sh('M-20-11H16V-4H-20Z', '#9a6640') }); line(c, 'M-8-16L-5-7M3-16L6-7', '#7a4c30', 1.6); line(c, 'M0-2V7M-5 3L0 8.500L5 3', C.gold, 3); },
  'Bunched Up':c => { for (const [x, y] of [[-6, -6], [6, -7], [0, 5]]) at(c, x, y, .72, 0, bunny); line(c, 'M-17-2Q-19 12-7 16M17-2Q19 12 7 16', C.greenD, 2.200); },
  'Thin Seams':c => { bunny(c); line(c, 'M-9 7L8-3M-6 2L-4 7M-1-1L1 4M4-4L6 1', C.redD, 1.800); },
  'Fret Parade':c => { for (const i of [-1, 0, 1]) at(c, i * 11, 5, .52, 0, c => fret(c, i + 1)); part(c, 'M-17-15H-7L-12-7ZM-5-15H5L0-7ZM7-15H17L12-7Z', { f:C.gold, l:C.ink, w:1.600 }); },
  'Loose Threads':c => { at(c, -4, 2, .8, 0, bunny); line(c, 'M4 4C10 8 14 2 11-3S16-12 18-7', C.red, 2.400); },
  'Royal Chests':c => { at(c, 0, 4, .92, 0, chest); part(c, 'M-7-9L-8-17L-3-13L0-18L3-13L8-17L7-9Z', { f:C.gold, l:C.ink, w:1.800 }); },
  'Tangle':c => { loop(c, C.green, 2.800); at(c, 0, 0, 1, 2.200, loop, C.red, 2.200); },
  'Rare Breeds':c => { bunny(c, C.gold, C.goldD); at(c, 11, -10, .5, 0, star, '#fff3c8'); },
  'Overcrowded':c => { for (const [x, y] of [[-10, -8], [0, -9], [10, -8], [-5, 0], [6, 0], [-10, 9], [0, 9], [10, 9]]) at(c, x, y, .44, 0, bunny); },
  'Night Terror Pact':c => { part(c, 'M-11-14H11V14Q0 10-11 14Z', { f:C.cream, l:C.ink, w:L }); line(c, 'M-6-8H6M-6-3H4', C.greyD, 1.800); at(c, 3, 6, .4, 0, heart); },
  // Dachboden ab Ebene 26
  'Attic Slippers':c => { at(c, 2, -2, 1, -.08, slipper); line(c, 'M-17 12H-6M-13 16H1', C.blueD, 2.200); at(c, 11, -13, .4, 0, star, '#fff3c8'); },
  'Armful':c => { for (const [y, f, d, m] of [[9, C.cream, C.creamD, C.blue], [0, C.rose, C.roseD, C.cream], [-9, C.gold, C.goldD, C.cream]]) at(c, y * .16, y, .72, y * .012, pil, f, d, m); },
  'Loose Change':c => { at(c, -9, 7, .72, 0, coin); at(c, 9, 8, .72, 0, coin); at(c, 1, -7, .8, .2, coin); line(c, 'M-14-9L-11-5M14-9L11-5', C.goldD, 2); },
  'Tip Jar':c => { part(c, 'M-10-11C-14-8-13-2-13 2V11Q-13 15 0 15Q13 15 13 11V2C13-2 14-8 10-11Z', { f:'#dbe6ec', l:C.ink, w:L, s:[['M-15 4H15V17H-15Z', C.gold], ['M-9 6L-3 9M2 6L8 9M-4 12H4', C.goldD, 1.800]] }); part(c, 'M-12-14H12V-9H-12Z', { f:C.blue, l:C.ink, w:L }); at(c, 0, 1, .5, 0, heart); },
  'Twin Needle':c => { at(c, -6, 0, .92, .16, needle); at(c, 6, 0, .92, .16, needle); line(c, 'M-4-12C2-18 9-17 9-11', C.red, 2); },
  'Smooth Pedal':c => { part(c, 'M-15 13V9H-12V-10H9Q14-10 14-5V0H8V-3H-4V9H15V13Z', { f:C.blue, l:C.ink, w:L }); line(c, 'M11 0V7', C.ink, 2); part(c, el(-7, -2, 4.500), { f:C.red, l:C.ink, w:1.800 }); swish(c, C.goldD); },
  'Dinner Bell':c => { part(c, 'M-13 9C-13-6-8-11 0-11S13-6 13 9Z', { f:C.gold, l:C.ink, w:L, s:sh('M-14 11C4 8 8 0 8-12H16V12H-14Z', C.goldD) }); part(c, 'M-16 8H16V13H-16Z', { f:C.wood, l:C.ink, w:L }); part(c, el(0, -13, 3), { f:C.gold, l:C.ink, w:1.800 }); line(c, 'M-15-8L-18-12M15-8L18-12', C.goldD, 2.200); },
  'Odd Jobs':c => { part(c, 'M-12-14H10L13 13H-11Z', { f:C.cream, l:C.ink, w:L }); line(c, 'M-5-7H7M-4 0H8M-4 7H3', C.creamD, 2.200); line(c, 'M-10-7L-8-5L-6-9', C.green, 2); at(c, 10, 10, .9, 0, bead); },
  'Guest Book':c => { part(c, 'M-15-12Q-7-15 0-11Q7-15 15-12V11Q7 8 0 12Q-7 8-15 11Z', { f:C.cream, l:C.ink, w:L }); line(c, 'M0-11V12', C.ink, 1.800); line(c, 'M-11-5L-4-6M-11 0L-4-1M-11 5L-4 4', C.creamD, 2); at(c, 7.500, 0, .5, 0, heart); },
  'Big Backpack':c => { part(c, 'M-13 13C-17 2-13-10 0-11C13-10 17 2 13 13Q0 16-13 13Z', { f:C.red, l:C.ink, w:L, s:sh('M-16 8C2 10 10 4 11-10H20V18H-16Z', C.redD) }); part(c, 'M-13-1Q-10-12 0-12Q10-12 13-1Q0 5-13-1Z', { f:C.gold, l:C.ink, w:L }); line(c, 'M0-3V5', C.ink, 4.500); line(c, 'M0-3V5', C.cream, 2); at(c, 0, -14, .6, 0, pil); },
  'Pearl Tea':c => { part(c, 'M-13-5H9V4Q8 13-2 13Q-12 13-13 4Z', { f:C.cream, l:C.ink, w:L, s:sh('M-14 7C0 9 5 4 6-6H12V16H-14Z', C.creamD) }); line(c, 'M9-2C17-4 17 7 8 6', C.ink, 2.600); part(c, el(-2, -5, 11, 3.200), { f:C.wood, l:C.ink, w:1.800 }); at(c, -2, 4, .72, 0, bead); line(c, 'M-6-11Q-9-14-6-17M2-11Q-1-14 2-17', C.grey, 2); },
  'Golden Thread':c => { at(c, -3, 2, 1, -.1, spool, C.gold, C.goldD); line(c, 'M7-3C16-6 9 8 17 12', C.goldD, 2.200); at(c, 12, -11, .5, 0, star, '#fff3c8'); },
  'Second Helper':c => { at(c, -6, -2, .82, -.12, paw); at(c, 9, 7, .58, .16, paw); },
  'Best Friends':c => { at(c, -6, -2, .85, -.16, heart); at(c, 7, 4, .75, .16, heart, C.gold); },
  'Night Porter':c => { at(c, 5, -4, .86, 0, moon); part(c, 'M-12 6H4V9H-12Z', { f:C.wood, l:C.ink, w:1.800 }); part(c, 'M-11 5C-11-5 3-5 3 5Z', { f:C.gold, l:C.ink, w:L }); line(c, 'M-4-3V-6', C.ink, 3); },
  'Rush Hour':c => { for (const [x, y, s] of [[-10, 3, .6], [0, 0, .6], [10, 3, .6]]) at(c, x, y, s, 0, bunny); line(c, 'M-17-10L-12-13M-4-15H4M17-10L12-13', C.red, 2.400); },
  'Fetch!':c => { at(c, -3, 1, .95, 0, bunny); at(c, 9, 9, .56, 0, coin); line(c, 'M12-12L15-15M15-7H18', C.goldD, 2); },
  'Full Counter':c => { for (const [x, y, f, d] of [[-10, 0, C.red, C.redD], [10, 0, C.green, C.greenD], [0, -8, C.gold, C.goldD]]) at(c, x, y, .5, 0, pil, f, d, C.cream); part(c, 'M-17 6H17V14H-17Z', { f:C.wood, l:C.ink, w:L, s:[['M-17 11H17', C.woodD, 1.600]] }); },
  // Dachboden, Welt 3 und 5
  'Market Day':c => { part(c, 'M-15-4H15V13H-15Z', { f:C.wood, l:C.ink, w:L }); part(c, 'M-17-13H17L15-3Q11 0 7.500-3Q4 0 0-3Q-4 0-7.500-3Q-11 0-15-3Z', { f:C.gold, l:C.ink, w:L, s:[['M-6-14V0M6-14V0', C.red, 4.500]] }); at(c, 0, 6, .6, 0, coin); },
  'Gift Ribbon':c => { at(c, 0, 4, .95, 0, pil, C.rose, C.roseD, null); line(c, 'M0-5V14M-14 4H14', C.red, 3.200); bow(c, 0, -7); },
  'Piggy Bank':c => { pig(c); },
  'Wanted Poster':c => { part(c, 'M-12-15H12V14Q6 11 0 14Q-6 17-12 14Z', { f:C.cream, l:C.ink, w:L }); at(c, 0, 1, .62, 0, bunny); line(c, 'M-7-11H7', C.redD, 2.600); },
  'Hot Streak':c => { part(c, 'M0-17C3-9 13-6 11 5C10 13 4 16 0 16C-6 16-12 12-11 4C-10-1-6-3-6-8C-2-7-1-11 0-17Z', { f:'#e0703a', l:C.ink, w:L }); part(c, 'M0-3C3 2 6 4 5 9C4 13-4 13-5 9C-6 5-1 3 0-3Z', { f:'#ffd98a', l:C.redD, w:1.600 }); },
  'Sharp Corners':c => { burst(c, '#f6dd9c', 18); at(c, 0, 0, .72, -.14, pil); for (const [x, y] of [[-12, -8], [12, -7], [-12, 8], [12, 9]]) at(c, x, y, .34, 0, star, '#fff3c8'); },
  'Early Bird':c => { part(c, 'M-11 5C-14-7-3-13 4-10C10-13 14-7 11-3C13 7 3 13-4 11C-12 13-15 10-17 5Z', { f:C.blue, l:C.ink, w:L, s:sh('M-14 8C0 10 7 4 9-6H18V16H-16Z', C.blueD) }); part(c, 'M11-7L18-4L11-2Z', { f:C.gold, l:C.ink, w:1.600 }); c.fillStyle = C.ink; c.fill(el(7, -6, 1.800)); line(c, 'M-2 11V16M3 11V16', C.goldD, 2); },
  'Moon Lamp':c => { line(c, 'M0-18V-12', C.ink, 2.400); at(c, 0, -1, .92, 0, moon); line(c, 'M-15 12L-11 9M15 12L11 9M0 17V13', C.goldD, 2.200); },
  'Pet Treats':c => { part(c, 'M-15 0H15L11 13Q0 16-11 13Z', { f:C.red, l:C.ink, w:L }); for (const [x, y] of [[-8, -3], [0, -6], [8, -3]]) part(c, el(x, y, 5.500, 4.500), { f:C.wood, l:C.ink, w:1.800 }); at(c, 0, 7, .45, 0, heart, C.cream); },
  'Crooked Seams':c => { at(c, 0, -3, .9, -.12, pil); line(c, 'M-6 7L-9 15H-4M6 7L9 15H14', C.ink, 2.600); line(c, 'M-9-6L-5-2L-1-6L3-2L7-6', C.red, 2); },
  'Feather Duster':c => { line(c, 'M-15 15L0 1', C.ink, 6); line(c, 'M-15 15L0 1', C.wood, 3); at(c, 4, -5, .8, -.5, feather); at(c, 8, 1, .8, .25, feather, C.rose, C.roseD); },
  "Master's Touch":c => { at(c, 0, 5, .8, 0, pil, C.gold, C.goldD, C.cream); part(c, 'M-7-3L-9-13L-3.500-8L0-15L3.500-8L9-13L7-3Z', { f:C.gold, l:C.ink, w:L }); at(c, 13, -10, .42, 0, star, '#fff3c8'); },
  'Deep Breath':c => { line(c, 'M-16-6H4C12-6 11-15 5-14M-16 1H11C18 1 17 10 10 9M-13 8H1C6 8 6 15 1 14', C.ink, 4.600); line(c, 'M-16-6H4C12-6 11-15 5-14M-16 1H11C18 1 17 10 10 9M-13 8H1C6 8 6 15 1 14', '#aacbe0', 2.200); },
  'Thank-You Cards':c => { part(c, 'M-15-9H15V11H-15Z', { f:C.cream, l:C.ink, w:L }); line(c, 'M-14-8L0 3L14-8', C.ink, 1.800); at(c, 0, 4, .62, 0, heart); },
  'Lost Pearls':c => { line(c, 'M-17 12H17M-17 6H-8M9 6H17', C.woodD, 2.600); at(c, 0, 0, 1.250, 0, bead); at(c, 11, -10, .42, 0, star, '#fff3c8'); },
  'Grand Market':c => { for (const [x, y, s, f] of [[-9, -2, .62, C.blue], [9, 3, .72, C.red]]) at(c, x, y, s, 0, c => { part(c, 'M-12-2H12V13H-12Z', { f:C.wood, l:C.ink, w:L }); part(c, 'M-15-13H15L13-2Q8 1 4-2Q0 1-4-2Q-8 1-13-2Z', { f, l:C.ink, w:L, s:[['M-5-14V0M5-14V0', C.cream, 4]] }); }); },
  'Fat Piggy':c => { at(c, 0, 1, 1.120, 0, pig); at(c, 0, -14, .5, 0, coin); },
  'Bounty Board':c => { part(c, 'M-16-12H16V10H-16Z', { f:C.wood, l:C.ink, w:L }); part(c, 'M-12-8H-1V5H-12Z', { f:C.cream, l:C.ink, w:1.700 }); part(c, 'M2-8H12V5H2Z', { f:C.cream, l:C.ink, w:1.700 }); at(c, 7, -1, .4, 0, coin); at(c, -6.500, -1, .36, 0, bunny); line(c, 'M-10 10V16M10 10V16', C.ink, 3); },
  'Royal Visit':c => { part(c, 'M-14 8L-16-9L-7-1L0-13L7-1L16-9L14 8Q0 12-14 8Z', { f:C.gold, l:C.ink, w:L, s:sh('M-16 6C2 6 8 0 9-14H18V14H-16Z', C.goldD) }); for (const x of [-8, 0, 8]) at(c, x, 5, .36, 0, bead); },
  'Sharper Corners':c => { burst(c, '#f0a46a', 18); at(c, 0, 0, .74, .14, pil, C.red, C.redD, C.cream); for (const [x, y] of [[-12, -8], [12, -7], [-12, 8], [12, 9]]) at(c, x, y, .38, .3, star); },
  'Shiny Winks':c => { at(c, 0, 2, 1.250, 0, coin); for (const [x, y, s] of [[-12, -9, .42], [12, -10, .5], [13, 10, .36]]) at(c, x, y, s, 0, star, '#fff3c8'); },
  'Star Lamp':c => { at(c, 0, 1, .78, 0, moon); for (const [x, y, s] of [[-13, -8, .44], [12, -10, .5], [14, 6, .38], [-12, 11, .36]]) at(c, x, y, s, 0, star);  },
  'Golden Scissors':c => { for (const s of [-1, 1]) { line(c, `M${s * 3} 3L${-s * 7}-16`, C.ink, 5.600); line(c, `M${s * 3} 3L${-s * 7}-16`, C.gold, 3); part(c, el(s * 7, 10, 5, 5.500), { l:C.ink, w:5.200 }); part(c, el(s * 7, 10, 5, 5.500), { l:C.gold, w:2.400 }); } },
  'Roaring Streak':c => { for (const [x, y, s] of [[-7, 3, .72], [8, 2, .82]]) at(c, x, y, s, 0, c => { part(c, 'M0-17C3-9 13-6 11 5C10 13 4 16 0 16C-6 16-12 12-11 4C-10-1-6-3-6-8C-2-7-1-11 0-17Z', { f:x < 0 ? C.gold : '#e0703a', l:C.ink, w:L }); part(c, 'M0-3C3 2 6 4 5 9C4 13-4 13-5 9C-6 5-1 3 0-3Z', { f:'#fff0c0', l:C.redD, w:1.600 }); }); },
  'Silver Spoon':c => { line(c, 'M-10 15L4-3', C.ink, 5.400); line(c, 'M-10 15L4-3', '#d8dbe4', 2.600); part(c, el(8, -8, 6.500, 8, .6), { f:'#d8dbe4', l:C.ink, w:L, s:[[el(6, -10, 2, 3.500, .6), '#fff']] }); at(c, -11, -7, .5, 0, coin); },
  'Big Finish':c => { burst(c, '#e0703a', 19); burst2(c); at(c, 0, 0, .6, -.2, pil); },
  'Old Friends':c => { at(c, -8, 2, .68, 0, bunny); at(c, 8, 2, .68, 0, bunny, C.gold, C.goldD); at(c, 0, -10, .55, 0, heart); line(c, 'M-4 9Q0 13 4 9', C.red, 2.400); },
  'Rainbow Counter':c => { [C.red, C.gold, C.green, C.blue].forEach((f, i) => { line(c, `M${-15 + i * 3.6} 6A${15 - i * 3.6} ${15 - i * 3.6} 0 0 1 ${15 - i * 3.6} 6`, f, 3.400); }); part(c, 'M-17 6H17V13H-17Z', { f:C.wood, l:C.ink, w:L }); },
  'Fresh Air':c => { part(c, 'M-12-15H12V13H-12Z', { f:'#5f6d8c', l:C.ink, w:L }); line(c, 'M0-14V12M-11-1H11', C.cream, 2.600); line(c, 'M-17 6H3C9 6 8-1 4 0', C.ink, 4.200); line(c, 'M-17 6H3C9 6 8-1 4 0', '#cfe3ef', 2); },
  'Extra Shifts':c => { part(c, 'M-13-13H7L9 11H-12Z', { f:C.creamD, l:C.ink, w:L }); at(c, 3, 3, .92, .1, c => part(c, 'M-12-13H10L12 11H-11Z', { f:C.cream, l:C.ink, w:L })); line(c, 'M-4-3L-1 0L4-6', C.green, 2.400); at(c, 11, 11, .85, 0, bead); },
  'Unravel':c => { at(c, -4, -2, .85, 0, yarn); line(c, 'M5 6C12 12 6 17-2 14S12 4 18 10', C.greenD, 2.400); },
  'Snore Choir':c => { for (const [x, y, s] of [[-9, 4, .75], [9, 4, .75], [0, -1, .85]]) at(c, x, y, s, 0, bunny); at(c, -9, -13, .45, 0, zed); at(c, 11, -13, .45, 0, zed); },
};
const TIER = { II:2, III:3, IV:4, V:5, VI:6, VII:7, VIII:8, IX:9, X:10, XI:11 };
export const family = name => name.replace(/ (?:[IVX]+|∞)$/, '');
export const hasIcon = name => !!I[family(name)];
export function drawIcon(c, name) { const f = family(name), t = name.slice(f.length + 1); c.save(); c.lineCap = c.lineJoin = 'round'; (I[f] || (c => patch(c, C.gold)))(c);
  if (t === '∞') { for (const [q, w] of [[C.ink, 5.500], ['#ffe49a', 2.400]]) line(c, 'M13 12C10 7 5 8 5 12S10 17 13 12S21 8 21 12S16 17 13 12Z', q, w); } else if (TIER[t]) digits(c, TIER[t], TIER[t] > 9 ? 11 : 14, 12, .5, '#fff6e4', C.ink); c.restore(); }
