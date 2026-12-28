// Nur auf GitHub Pages: Offline-Speicher einrichten und eine fertig geladene neue Fassung beim Start übernehmen
if ('serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller; let swapped = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !swapped) { swapped = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache:'none' }).then(r => { if (r.waiting) r.waiting.postMessage('start'); }, () => {});
}
navigator.storage?.persist?.().catch(() => {}); // Spielstand möglichst nicht vom Browser aufräumen lassen
