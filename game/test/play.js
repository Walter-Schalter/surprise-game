// Automatischer Spieler für den Browser: import('./test/play.js').then(m => m.start(app))
export async function start(app, skill = .7) { const { think } = await import('./bot.mjs'); let b = {}, n; app.auto = N => { if (n !== N) { n = N; b = { react:.4 - .3 * skill, push:true }; } return think(N, b); }; }
