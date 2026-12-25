/* Maakt de tekeningen van het boek in ../afbeeldingen/. Gebruik: CHROME=pad/naar/chrome node maak.js [naam ...] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), fs = require('fs'), T = require('../../../../Studiemateriaal/proeven/teken.js'), S = require('./tonelen.js');
const HOOFD = path.join(__dirname, '../../../..'), abc = (x, y, t) => T.tekst(x, y, t, { maat: 17 });
const STANDEN = [['plat', '(a) plat'], ['zijkant', '(b) op de zijkant'], ['rechtop', '(c) rechtop']];
const F = {
  'h1-maaier': [480, 216, S.maaier()],
  'h1-verken': [510, 286, STANDEN.map(([s, t], i) => S.klinkerproef(8 + 170 * i, 152, 'klinker', s, { los: 1 }) + abc(73 + 170 * i, 276, t)).join('')],
  'h1-deuk': [510, 320, STANDEN.map(([s, t], i) => S.klinkerproef(8 + 170 * i, 112, 'klinker', s, { kracht: 1 }) + S.voetafdruk(73 + 170 * i, 222, s) + abc(73 + 170 * i, 312, t)).join('')],
  'h1-klemstang': [344, 124, S.klemstang()],
  'h1-reiger': [316, 206, S.reigers() + abc(76, 198, '(a)') + abc(240, 198, '(b)')],
  'h1-voorwerpen': [690, 182, S.voorwerpen()],
  'h1-kraan': [480, 262, S.kraan()],
  omslag: [1260, 1180, S.omslag()],
};
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] }), p = await b.newPage(), kies = process.argv.slice(2);
  const font = fs.readFileSync(path.join(HOOFD, 'Website/assets/fonts/source-sans-3.woff2')).toString('base64');
  for (const [n, [w, h, s]] of Object.entries(F)) {
    if (kies.length && !kies.includes(n)) continue;
    const om = n === 'omslag';
    await p.setViewport({ width: w, height: h, deviceScaleFactor: om ? 1.6 : 3 });
    await p.setContent(`<style>@font-face{font-family:"Source Sans 3";font-weight:200 900;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${T.svg(w, h, T.defs() + s, n)}`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '../afbeeldingen', `${n}.${om ? 'jpg' : 'png'}`), ...(om ? { type: 'jpeg', quality: 88 } : {}) });
  }
  await b.close();
})();
