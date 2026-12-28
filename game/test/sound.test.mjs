// Ton: jedes Ereignis des Kampfs hat einen Klang (oder ist bewusst still), die Musik ist gültig
import test from 'node:test'; import assert from 'node:assert/strict';
import { createSound } from '../sound/sound.js'; import { bar, BARS, BEATS, LAYERS } from '../sound/music.js';
import { readFileSync } from 'node:fs';

// Attrappe des Ton-Systems: zählt, was gestartet wird
function fake() {
  let started = 0; const param = () => ({ value:0, setValueAtTime(v) { assert.ok(Number.isFinite(v)); }, exponentialRampToValueAtTime(v) { assert.ok(v > 0 && Number.isFinite(v)); } });
  const node = () => ({ connect() {}, start() { started++; }, stop() {}, gain:param(), frequency:param(), Q:param(), threshold:param(), ratio:param(), attack:param(), release:param() });
  const ac = { state:'running', sampleRate:8000, currentTime:0, destination:{}, resume() {}, suspend() {}, createGain:node, createOscillator:node, createBiquadFilter:node, createBufferSource:node, createDynamicsCompressor:node, createConvolver:node, createBuffer:(c, n) => ({ getChannelData:() => new Float32Array(n) }) };
  return { ac, count:() => started }; }
const start = () => { const f = fake(); globalThis.window = { AudioContext:function () { return f.ac; } }; const real = globalThis.setInterval; globalThis.setInterval = () => 0; const S = createSound({ sound:.7, music:.6 }); S.start(); globalThis.setInterval = real; delete globalThis.window; return { S, ...f }; };

const QUIET = ['hit', 'miss', 'spawn', 'double', 'floor', 'dust'];
test('jedes Ereignis des Kampfs klingt', () => {
  const dir = new URL('../fight/', import.meta.url), names = new Set();
  for (const f of ['night.js', 'hit.js', 'moves.js', 'snooze.js', 'pillow.js', 'frets.js', 'air.js', 'extras.js', 'world2.js', 'keepsakes.js', 'special.js', 'world3.js', 'world4.js', 'world5.js', 'twists.js', 'rules.js']) for (const m of readFileSync(new URL(f, dir), 'utf8').matchAll(/k:(?:crit \? )?'(\w+)'(?: : '(\w+)')?/g)) for (const n of m.slice(1)) if (n) names.add(n);
  assert.ok(names.size > 30, [...names].join());
  const { S, ac, count } = start();
  for (const n of names) { if (QUIET.includes(n)) continue; ac.currentTime += 5; const before = count(); S.events([{ k:n, n:25, floor:1, on:true }]); assert.ok(count() > before, 'kein Klang für ' + n); } });

test('Klänge der Werkstatt bleiben, Unbekanntes ist still', () => { const { S, ac, count } = start(); for (const n of ['coin', 'sew', 'buy', 'no', 'tap']) { ac.currentTime += 5; const b = count(); S.play(n); assert.ok(count() > b, n); } const b = count(); S.play('gibtsnicht'); assert.equal(count(), b); });

test('Schlaflied: jede Schicht fügt etwas hinzu, alle Noten passen in den Takt, jede Welt hat ihr eigenes Thema', () => {
  const song = w => Array.from({ length:BARS }, (_, i) => bar(i, 1, w)); assert.notDeepEqual(song(0), song(1)); assert.notDeepEqual(song(1), song(2)); assert.notDeepEqual(song(0), song(2));
  assert.equal(new Set([0, 1, 2, 3, 4].map(w => JSON.stringify(song(w)))).size, 5);
  for (const w of [0, 1, 2, 3, 4]) for (let i = 0; i < BARS; i++) { let was = 0; for (let l = 1; l <= LAYERS; l++) { const notes = bar(i, l, w); assert.ok(notes.length > was, `Takt ${i} Schicht ${l}`); was = notes.length; for (const n of notes) assert.ok(n.t >= 0 && n.t < BEATS && Number.isFinite(n.f) && n.g > 0 && n.g < .3, JSON.stringify(n)); } } });
