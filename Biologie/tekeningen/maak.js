/* Maakt de prenten in ../afbeeldingen/, met en zonder namen. Gebruik: node maak.js [naam ...] ; CHROME=pad/naar/chrome als chromium niet in PATH staat.
   De belichting hangt af van de schaal: hou deviceScaleFactor op 3 (de filters in weefsel.js rekenen daarop). */
const { spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), { T } = require('./weefsel.js'), { cel } = require('./cel.js'), { lichaam } = require('./lichaam.js');
const F = { cel: () => cel(), 'cel-blind': () => cel({ namen: false }), lichaam: () => lichaam(), 'lichaam-blind': () => lichaam({ namen: false }) };
const TITEL = { cel: 'Doorsnede van een dierlijke cel', lichaam: 'Het menselijk lichaam, opengesneden' }, kies = process.argv.slice(2);
const font = fs.readFileSync(path.join(__dirname, '../../Website/assets/fonts/source-sans-3.woff2')).toString('base64'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'prent-'));
for (const [n, f] of Object.entries(F)) {
  if (kies.length && !kies.includes(n)) continue;
  const [b, h, s] = f(), html = path.join(tmp, `${n}.html`), png = path.join(__dirname, '../afbeeldingen', `${n}.png`);
  fs.writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:"Source Sans 3";font-weight:200 900;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#fff}svg{display:block;width:${b}px;height:${h}px}</style>${T.svg(b, h, T.defs() + s, TITEL[n.replace('-blind', '')])}`);
  const r = spawnSync(process.env.CHROME || 'chromium', ['--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=3', `--window-size=${b},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`, `file://${html}`], { encoding: 'utf8', timeout: 180000 });
  if (r.status !== 0) { console.error(n, r.error || r.stderr); process.exitCode = 1; } else console.log(png);
}
fs.rmSync(tmp, { recursive: true });
