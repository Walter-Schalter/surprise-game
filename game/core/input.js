// Eingabe als Absicht: Richtung und Tasten. Maus, Tastatur, Finger und Controller liefern dasselbe.
export function createInput(stage, toWorld) {
  const I = { mode:matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse', x:0, y:0, held:{}, hit:{}, stick:null, enabled:true }, keys = new Set(); let ptr = null, touchId = null;
  const MAP = { Space:'dash', ShiftLeft:'dash', KeyE:'throw', KeyF:'charge', KeyQ:'snooze', Enter:'ok', Escape:'menu' };
  const setMode = m => { if (I.mode !== m) { I.mode = m; document.documentElement.dataset.input = m; } }; document.documentElement.dataset.input = I.mode;
  // Jede Fingerberührung, auch auf Menüs, schaltet um. Nachgeahmte Mausereignisse direkt danach zählen nicht.
  let touched = -1e9; addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { touched = performance.now(); setMode('touch'); } }, true); addEventListener('touchstart', () => { touched = performance.now(); setMode('touch'); }, { capture:true, passive:true });
  I.press = b => { if (!I.held[b]) I.hit[b] = true; I.held[b] = true; }; I.release = b => { I.held[b] = false; };
  addEventListener('keydown', e => { if (e.repeat || /INPUT|TEXTAREA/.test(e.target.tagName)) return; keys.add(e.code); if (/^(Key[WASD]|Arrow)/.test(e.code)) setMode('keys'); if (MAP[e.code]) I.press(MAP[e.code]); if (I.enabled && /^(Arrow|Space)/.test(e.code)) e.preventDefault(); });
  addEventListener('keyup', e => { keys.delete(e.code); if (MAP[e.code]) I.release(MAP[e.code]); }); addEventListener('blur', () => { keys.clear(); I.held = {}; ptr = null; I.stick = null; touchId = null; });
  stage.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') { touched = performance.now(); if (e.pointerId === touchId) { const s = I.stick, dx = e.clientX - s.x0, dy = e.clientY - s.y0, d = Math.hypot(dx, dy), R = 52; if (d > R * 1.500) { s.x0 += dx / d * (d - R * 1.500); s.y0 += dy / d * (d - R * 1.500); } s.x = e.clientX; s.y = e.clientY; } return; } if (I.stick || performance.now() - touched < 900) return; if (Math.abs(e.movementX) + Math.abs(e.movementY) > 1 || !ptr && I.mode !== 'touch') setMode('mouse'); ptr = [e.clientX, e.clientY]; });
  stage.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { setMode('touch'); if (touchId === null) { touchId = e.pointerId; I.stick = { x0:e.clientX, y0:e.clientY, x:e.clientX, y:e.clientY }; } e.preventDefault(); return; } setMode('mouse'); ptr = [e.clientX, e.clientY]; I.press(e.button === 2 ? 'throw' : 'charge'); });
  const up = e => { if (e.pointerId === touchId) { touchId = null; I.stick = null; } else if (e.pointerType !== 'touch') { I.release('charge'); I.release('throw'); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  // Liefert die Absicht für diesen Moment. nod = Lage des Helden in der Welt
  I.read = nod => { let x = 0, y = 0; const pad = navigator.getGamepads?.()[0]; if (pad) { const [a, b] = pad.axes; if (Math.hypot(a, b) > .22) { setMode('pad'); x = a; y = b; } pad.buttons.forEach((q, i) => { const n = ['dash', 'charge', 'throw', 'snooze'][i]; if (n && I.mode === 'pad') q.pressed ? I.press(n) : I.release(n); }); }
    if (I.mode === 'touch') { if (I.stick) { x = (I.stick.x - I.stick.x0) / 46; y = (I.stick.y - I.stick.y0) / 46; if (Math.hypot(x, y) < .14) x = y = 0; } }
    else if (I.mode === 'keys') { x = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0); y = (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0); }
    else if (I.mode === 'mouse' && ptr) { const w = toWorld(ptr[0], ptr[1]), dx = w.x - nod.x, dy = w.y + 26 - nod.y, d = Math.hypot(dx, dy); if (d > 12) { const k = Math.min(1, d / 70) / d; x = dx * k; y = dy * k; } }
    const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } const out = { x, y, charge:!!I.held.charge, dash:!!I.hit.dash && !I.ring, throw:!!I.hit.throw, snooze:!!(I.hit.snooze || I.ring && (I.hit.dash || I.hit.ok)) }; I.hit = {}; return out; };
  return I; }
