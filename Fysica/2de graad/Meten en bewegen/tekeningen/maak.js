/* Maakt de tekeningen van het boek in ../afbeeldingen/. Gebruik: CHROME=pad/naar/chrome node maak.js [naam ...] (met puppeteer-core)
   50 px is 1 cm op papier. h1-latten, h1-toestellen en h1-vermijden staan in het boek op ware grootte (breedte in px : 50): hun latten kloppen met een echte lat. */
const { launch } = require('puppeteer-core'), path = require('path'), fs = require('fs'), T = require('../../../../Studiemateriaal/proeven/teken.js'), S = require('./tonelen.js');
const HOOFD = path.join(__dirname, '../../../..'), bij = (x, y, s) => T.g(s, `translate(${x} ${y})`), abc = (x, y, t) => T.tekst(x, y, t, { maat: 17 }), CM = 50;
/* Hetzelfde potlood langs drie latten: 8,3 cm lang. Schaaldelen van 5 cm, 1 cm en 0,1 cm */
const latten = () => { const l = 8.3 * CM; return T.hand(S.potlood(56, 22, l)) + [[5, 5], [1, 1], [.1, 1]].map(([deel, getal], i) => S.liniaal(56, 46 + 60 * i, 10, CM, { deel, getal }) + abc(16, 76 + 60 * i, '(abc)'.replace('abc', 'abc'[i]))).join('') + `<path d="M${56 + l} 26V184" stroke="${S.MEET}" stroke-width="1.6" stroke-dasharray="7 4"/>`; };
const F = {
  'h1-finish': [410, 194, S.finish([['Amira', ['11,29', '11,53', '11,36', '11,42']], ['Lotte', ['11,61', '11,44', '11,39', '11,56']]])],
  'h1-potloden': [500, 116, S.plank(10, 32)],
  'h1-latten': [612, 222, latten()],
  'h1-toestellen': [770, 240, bij(0, -8, T.hand(S.gom(24, 128, 4.3 * CM)) + S.liniaal(24, 128, 5, CM) + S.maatcilinder(396, 214, 50, 196, 34, 50, undefined, { stap: 10, delen: 5 }) + S.balans(556, 214, '248 g', S.kom(556, 169)) + S.chrono(706, 160, '8,47 s') + [150, 396, 556, 706].map((x, i) => abc(x, 240, `(${'abcd'[i]})`)).join(''))],
  'h1-vermijden': [780, 280, S.opzij(360, 134, 15, 100 * S.R / S.A / 2, { ogen: [[100, 'te hoog: je leest 17 mL'], [0, 'juist: 15 mL'], [-100, 'te laag: je leest 13 mL']] }) + T.hand(S.gom(452, 134, 4.3 * CM)) + S.liniaal(477, 134, 5, CM, { voor: .5 }) + abc(360, 270, '(a)') + abc(612, 270, '(b)')],
  'h1-stapjes': [180, 142, S.stapjes(120, 121, 34, 20)],
  'h1-slinger': [300, 260, S.slingerproef()],
  'h1-aflezen': [560, 306, S.maatcilinder(70, 264, 60, 240, 65, 100, undefined, { stap: 20, delen: 4 }) + S.thermometer(236, 244, 184, -3, -10, 30) + S.wijzerbalans(450, 180, 84, 340, 1000, { stap: 200, delen: 10, appels: 2 }) + abc(70, 298, '(a)') + abc(250, 298, '(b)') + abc(450, 298, '(c)')],
  omslag: [1260, 1180, S.omslag()],
};
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] }), p = await b.newPage(), kies = process.argv.slice(2);
  const font = fs.readFileSync(path.join(HOOFD, 'Website/assets/fonts/source-sans-3.woff2')).toString('base64');
  for (const [n, [w, h, s]] of Object.entries(F)) {
    if (kies.length && !kies.includes(n)) continue;
    const om = n === 'omslag';
    await p.setViewport({ width: w, height: h, deviceScaleFactor: om ? 1.6 : 3 });
    await p.setContent(`<style>@font-face{font-family:"Source Sans 3";font-weight:200 900;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${T.svg(w, h, T.defs() + S.defs() + s, n)}`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, '../afbeeldingen', `${n}.${om ? 'jpg' : 'png'}`), ...(om ? { type: 'jpeg', quality: 88 } : {}) });
  }
  await b.close();
})();
