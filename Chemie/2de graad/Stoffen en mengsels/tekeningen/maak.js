/* Maakt de tekeningen van het boek in ../afbeeldingen/. Gebruik: CHROME=pad/naar/chrome node maak.js [naam ...] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), fs = require('fs'), T = require('../../../../Studiemateriaal/proeven/teken.js'), S = require('./tonelen.js');
const HOOFD = path.join(__dirname, '../../../..'), K = S.keer, abc = (x, y, t) => T.tekst(x, y, t, { maat: 17 });
const F = {
  'h1-bekers': [400, 214, S.tweebekers()],
  'h1-koken': [560, 300, S.kookproef(60, 240, { vuur: .3, temp: '100 °C' }) + S.kookproef(340, 240, { vuur: 1, temp: '?' }) + abc(20, 292, '(a)') + abc(300, 292, '(b)')],
  'h1-indampen': [620, 104, S.horlogeglas(104, 34, 0) + S.horlogeglas(310, 34, 1) + S.horlogeglas(516, 34, 2) + abc(104, 92, 'gedestilleerd water') + abc(310, 92, 'kraanwater') + abc(516, 92, 'zeewater')],
  'h1-deeltjes': [720, 206, S.defs + S.loep(90, 84, 76, K(8, 'O2')) + S.loep(270, 84, 76, [...K(8, 'N2'), 'O2', 'O2'], { zaad: 21 }) + S.loep(450, 84, 76, K(22, 'H2Ok'), { fond: '#E6F3F9', rand: 13 }) + S.loep(630, 84, 76, ['O2k', 'O2k', ...K(20, 'H2Ok')], { fond: '#E6F3F9', rand: 13 }) + ['(a) zuurstofgas', '(b) lucht', '(c) water', '(d) water in een aquarium'].map((t, i) => abc(90 + 180 * i, 190, t)).join('')],
  'h1-loepvraag': [420, 176, S.defs + S.loep(72, 70, 62, K(6, 'CO2'), { zaad: 5 }) + S.loep(210, 70, 62, [...K(3, 'N2'), ...K(3, 'CO2'), 'O2', 'O2'], { zaad: 9 }) + S.loep(348, 70, 62, ['CO2k', 'CO2k', ...K(13, 'H2Ok')], { fond: '#E6F3F9', rand: 13 }) + abc(72, 158, '(a)') + abc(210, 158, '(b)') + abc(348, 158, '(c)')],
  'h1-loeptest': [280, 176, S.defs + S.loep(72, 70, 62, [...K(4, 'O2'), ...K(3, 'H2O')], { zaad: 31 }) + S.loep(210, 70, 62, K(7, 'N2'), { zaad: 9 }) + abc(72, 158, '(a)') + abc(210, 158, '(b)')],
  'h1-mengsels': [790, 380, S.mengsels()],
  'h1-wegen': [450, 214, S.wegen()],
  'dossier-zwembad': [720, 204, S.zwembad()],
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
