/* Maakt de tekeningen van het boek in ../afbeeldingen/. Gebruik: CHROME=pad/naar/chrome node maak.js [naam ...] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), fs = require('fs'), T = require('../../../../Studiemateriaal/proeven/teken.js'), S = require('./tonelen.js');
const HOOFD = path.join(__dirname, '../../../..'), abc = (x, y, t) => T.tekst(x, y, t, { maat: 17 });
const F = {
  'h1-eclips': [380, 178, S.eclips()],
  'h1-kat': [410, 252, S.katproef()],
  'h1-zien': [630, 200, S.zien() + abc(18, 192, '(a)') + abc(296, 192, '(b)')],
  'h1-doorlaten': [630, 172, S.doorlaten()],
  'h1-podium': [680, 232, S.defs() + S.podium(1, false) + S.podium(349, true) + abc(166, 226, '(a)') + abc(514, 226, '(b)')],
  'h1-maan': [330, 166, S.maan()],
  'h1-foto': [380, 184, S.fotos()],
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
