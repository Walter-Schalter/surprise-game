// Baut aus game/ die Fassung für GitHub Pages: nur das Spiel, Schriften mitgeliefert, installierbar und offline spielbar.
// Aufruf: node pages/build.mjs [Zielordner]   (die Schriften, OFL-Lizenz, kommen beim Bauen von npm und liegen nicht im Repo)
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, readdirSync, statSync, copyFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import { join, relative, dirname } from 'node:path'; import { fileURLToPath } from 'node:url'; import { tmpdir } from 'node:os';
const HERE = dirname(fileURLToPath(import.meta.url)), OUT = process.argv[2] || join(HERE, '../_site'), sha = b => createHash('sha256').update(b).digest('hex');
const FONTS = { grandstander:['6.0.1', '4a72ec3def8cfb05526f2b4e027676ca68542a55e8021e76f42682aed8bb0ca0'], nunito:['6.0.1', '34bf5431297d172f0282f3bc0542036ad4f45e928b3c06fa4c68d0697d9a4f2e'] };
const SKIP = /(^|\/)(test|README\.md|package\.json)$/;

rmSync(OUT, { recursive:true, force:true }); mkdirSync(join(OUT, 'fonts'), { recursive:true });
cpSync(join(HERE, '../game'), OUT, { recursive:true, filter:f => !SKIP.test(f) });

// Schriften: feste Version, Prüfsumme muss stimmen
const tmp = mkdtempSync(join(tmpdir(), 'fonts-')); let css = '';
for (const [name, [version, sum]] of Object.entries(FONTS)) {
  execFileSync('npm', ['pack', `@fontsource/${name}@${version}`, '--silent'], { cwd:tmp }); const tgz = join(tmp, `fontsource-${name}-${version}.tgz`);
  if (sha(readFileSync(tgz)) !== sum) throw new Error(`Prüfsumme von ${name} stimmt nicht`);
  const dir = join(tmp, name); mkdirSync(dir); execFileSync('tar', ['xzf', tgz, '-C', dir]);
  copyFileSync(join(dir, 'package/LICENSE'), join(OUT, `fonts/${name}-LICENSE.txt`));
  for (const w of [600, 800]) { const f = `${name}-${w}.woff2`; copyFileSync(join(dir, `package/files/${name}-latin-${w}-normal.woff2`), join(OUT, 'fonts', f));
    css += `@font-face{font-family:${name[0].toUpperCase() + name.slice(1)};font-weight:${w};font-display:swap;src:url(${f}) format("woff2")}\n`; } }
writeFileSync(join(OUT, 'fonts/fonts.css'), css); rmSync(tmp, { recursive:true });

cpSync(join(HERE, 'icons'), join(OUT, 'icons'), { recursive:true }); copyFileSync(join(HERE, 'manifest.webmanifest'), join(OUT, 'manifest.webmanifest'));

let html = readFileSync(join(OUT, 'index.html'), 'utf8'); const text = html.match(/name="claude:search" content="([^"]*)"/)[1];
html = html.replace(/<meta name="claude:search"[^>]*>\n/, `<meta name="description" content="${text}">\n<meta property="og:title" content="Thump Till Dawn">\n<meta property="og:image" content="https://walter-schalter.github.io/surprise-game/thumb.jpg">\n`)
  .replace(/<link rel="artifact-thumbnail"[^>]*>\n/, '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icons/icon-192.png">\n<link rel="apple-touch-icon" href="icons/icon-180.png">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Thump Till Dawn">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n')
  .replace(/<link rel="preconnect"[^>]*>\n/, '').replace(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">')
  .replace('</body>', '<script type="module" src="app.js"></script>\n</body>');
if (/googleapis|gstatic|claude:/.test(html)) throw new Error('index.html hat noch fremde Verweise');
writeFileSync(join(OUT, 'index.html'), html); copyFileSync(join(HERE, 'app.js'), join(OUT, 'app.js'));

// Der Offline-Speicher kennt alle Dateien und eine Kennung aus ihrem Inhalt
const list = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? list(p) : [relative(OUT, p)]; });
const files = list(OUT).filter(f => !/LICENSE|thumb\.jpg/.test(f)).sort(), id = sha(files.map(f => f + sha(readFileSync(join(OUT, f)))).join('')).slice(0, 12);
writeFileSync(join(OUT, 'sw.js'), readFileSync(join(HERE, 'sw.js'), 'utf8').replace("'__ID__'", `'${id}'`).replace("['__FILES__']", JSON.stringify(['./', ...files])));
console.log(`${files.length} Dateien, Kennung ${id}`);
