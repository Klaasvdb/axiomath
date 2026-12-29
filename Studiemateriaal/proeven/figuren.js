/* Zet de tekeningen voor de PDF's klaar als PNG in bouw/ (300 dpi of meer). Gebruik: CHROME=... node figuren.js
   Voor andere tekeningen in dezelfde vorm: node figuren.js pad/naar/tekeningen.js pad/naar/map */
const { launch } = require('puppeteer-core'), path = require('path'), fs = require('fs'), T = require('./teken.js'), S = require('./tonelen.js');
const { hand, tekst } = T, M = T.molecule, abc = (x, y, t) => tekst(x, y, t, { maat: 17 });
const tussen = (x, y, s) => T.g(s, `translate(${x} ${y})`), maat = (x, y1, y2, t) => `<path d="M${x} ${y1}V${y2}M${x - 4} ${y1}h8M${x - 4} ${y2}h8" stroke="${T.INKT}" fill="none"/>` + tekst(x - 8, (y1 + y2) / 2 + 5, t, { anker: 'end', schuin: 1 });
const F = {
  veren: [760, 420, tussen(-30, 0, S.veerproef(10, '')) + tussen(220, 0, S.veerproef(13.9, '100 g')) + tussen(470, 0, S.veerproef(17.8, '200 g')) + abc(120, 412, '(a)') + abc(370, 412, '(b)') + abc(600, 412, '(c)')],
  rek: [250, 330, hand(T.plafond(50, 34, 170) + T.veer(90, 34, 154, 11, 14) + T.veer(170, 34, 220, 11, 14) + T.gewicht(170, 220, 42, 40)) + `<path d="M100 154H214M180 220H214" stroke="${T.INKT}" stroke-dasharray="4 4"/>` + `<path d="M208 154V220M204 154h8M204 220h8" stroke="${T.KRACHT}" stroke-width="1.6"/>` + tekst(216, 192, 'Δl', { anker: 'start', schuin: 1, kleur: T.KRACHT, vet: 1 }) + maat(64, 34, 154, 'l₀')],
  katrollen: [560, 456, S.katrolproef('vast', 6, 6) + tussen(260, 0, S.katrolproef('los', 6, 6)) + abc(150, 450, '(a)') + abc(400, 450, '(b)')],
  helling: [440, 356, S.hellingproef(50, 5, { h: 'h', l: 'l' })],
  krachten: [440, 356, S.hellingproef(50, 5, { krachten: true, h: '50 cm' })],
  kool: [620, 330, hand(T.kool(110, 160, 92) + T.beker(265, 280, 130, 150, .6, '#7C5CAC') + T.pipet(500, 170, '#7C5CAC') + T.druppel(500, 188, '#7C5CAC') + T.buis(500, 202, 90, T.koolkleur(2.5)) + T.vloer(235, 281, 190)) + abc(110, 322, '(a) kool') + abc(330, 322, '(b) sap') + abc(500, 322, '(c) test')],
  schaal: [900, 236, hand([[2, 'citroensap'], [3, 'azijn'], [5.5, 'regen'], [7, 'zuiver water'], [8, 'zeewater'], [10, 'zeepsop'], [13, 'ontstopper']].map(([p], i) => T.buis(75 + i * 125, 8, 120, T.koolkleur(p))).join('')) + [['2', 'citroensap'], ['3', 'azijn'], ['5,5', 'regen'], ['7', 'zuiver water'], ['8', 'zeewater'], ['10', 'zeepsop'], ['13', 'ontstopper']].map(([p, n], i) => tekst(75 + i * 125, 158, p, { maat: 22, vet: 1 }) + tekst(75 + i * 125, 182, n, { maat: 18 })).join('') + T.pijl(330, 222, 60, 222, '', { kleur: T.KRACHT }) + tekst(195, 214, 'zuurder', { maat: 17 }) + T.pijl(570, 222, 840, 222, '', { kleur: '#1257B0' }) + tekst(705, 214, 'basischer', { maat: 17 })],
  deeltjes: [620, 130, hand(M.hydronium(60, 50, 1.5) + M.hydroxide(230, 50, 1.5) + M.water(420, 48, 1.5) + M.water(520, 48, 1.5)) + tekst(145, 58, '+', { maat: 26 }) + T.pijl(300, 50, 365, 50, '', { kleur: T.INKT }) + tekst(60, 116, 'H₃O⁺', { maat: 19 }) + tekst(236, 116, 'OH⁻', { maat: 19 }) + tekst(470, 116, '2 H₂O', { maat: 19 })],
  verdun: [480, 330, S.verdunproef(100, 3)],
  zee: [500, 340, S.zeeproef(118)],
};
module.exports = F;
if (require.main === module) (async () => {
  const [bron, uit = path.join(__dirname, 'bouw')] = process.argv.slice(2), tekeningen = bron ? require(path.resolve(bron)) : F;
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] }), p = await b.newPage();
  const font = fs.readFileSync(path.join(__dirname, '../../Website/assets/fonts', process.env.FONT || 'source-sans-3.woff2')).toString('base64');
  fs.mkdirSync(uit, { recursive: true });
  for (const [n, [w, h, s]] of Object.entries(tekeningen)) {
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 3 });
    await p.setContent(`<style>@font-face{font-family:"Source Sans 3";font-weight:200 900;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${T.svg(w, h, T.defs() + s, n)}`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(uit, `fig-${n}.png`) });
  }
  await b.close();
})();
