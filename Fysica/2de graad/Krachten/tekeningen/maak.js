/* Maakt de tekeningen van het boek in ../afbeeldingen/. Gebruik: CHROME=pad/naar/chrome node maak.js [naam ...] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), fs = require('fs'), T = require('../../../../Studiemateriaal/proeven/teken.js'), S = require('./tonelen.js');
const HOOFD = path.join(__dirname, '../../../..'), bij = (x, y, s) => T.g(s, `translate(${x} ${y})`), abc = (x, y, t) => T.tekst(x, y, t, { maat: 17 });
const F = {
  'h1-auto': [480, 182, S.autoproef()],
  'h1-gevolgen': [690, 200, S.gevolgen()],
  'h1-muur': [500, 236, bij(0, -14, S.unsterproef(6, 'muur')) + abc(18, 30, '(a)') + bij(0, 112, S.unsterproef(6, 'sem', { verberg: true })) + abc(18, 160, '(b)')],
  'h1-hangen': [560, 366, S.hangproef(90, [1]) + S.hangproef(280, [2]) + S.hangproef(470, [1, 2]) + abc(22, 330, '(a)') + abc(212, 330, '(b)') + abc(402, 330, '(c)')],
  'h1-evenwicht': [660, 104, bij(0, -72, S.kartussen(3, 3))],
  'h1-aflezen': [360, 236, S.metschaal(60, 28, 4, 10) + S.metschaal(180, 28, 7, 10) + S.metschaal(300, 28, 1.5, 5) + abc(20, 226, '(a)') + abc(140, 226, '(b)') + abc(260, 226, '(c)')],
  'h1-ketting': [240, 640, S.ketting()],
  'h2-pakje': [492, 280, S.pakjeproef(6, 'aarde', 3) + S.pakjeproef(258, 'maan', 3) + abc(120, 268, '(a) op aarde') + abc(372, 268, '(b) op de maan')],
  'h2-aarde': [460, 304, S.plaatsproef('aarde', .5)],
  'h2-maan': [460, 304, S.plaatsproef('maan', .5)],
  'h2-steun': [682, 206, S.steunen()],
  'h2-koffer': [300, 306, S.kofferproef(18, 50)],
  'h2-veer': [476, 356, S.veermeting(12, 40, .3)],
  'h2-verveer': [494, 200, bij(28, 0, S.verveer())],
  'h2-aflezen': [300, 330, S.veeraflezen(8, 35, .25) + abc(62, 318, '(a)') + abc(222, 318, '(b)')],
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
