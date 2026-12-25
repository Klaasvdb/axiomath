/* Doorloopt de proeven op een gsm-scherm: CHROME=... node test.js [map voor schermbeelden] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), beeld = process.argv[2];
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] }), p = await b.newPage(); let mis = 0;
  const eis = (t, ok) => { console.log(`  ${ok ? 'ok  ' : 'FOUT'} ${t}`); if (!ok) mis++; }, wacht = ms => new Promise(r => setTimeout(r, ms));
  p.on('pageerror', e => eis(e.message, false)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) eis('extern ' + r.url(), false); });
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1.5 }); await p.goto('file://' + path.join(__dirname, 'hoofdstuk-1.html'));
  const doe = (n, f, ...a) => p.evaluate((n, f, a) => new Function('s', 'a', f)(document.querySelectorAll('.proef')[n], a), n, f, a);
  const oordeel = n => doe(n, "const o=s.querySelector(':scope > .oordeel');return o.hidden?null:o.className");
  const vul = (n, t) => doe(n, "s.querySelector('.vraag input').value=a[0];s.querySelector('.vraag form button').click();return s.querySelector('.vraag .oordeel').textContent", t);
  const schuif = (n, w) => doe(n, "const i=s.querySelector('input[type=range]');i.value=a[0];i.dispatchEvent(new Event('input'));i.dispatchEvent(new Event('change'))", w);
  const kook = async () => { await doe(0, "s.querySelector('.rechts .hoofd').click()"); await wacht(3600); return doe(0, "return s.querySelector('.T').textContent"); };
  for (const [n, juist, actie, goed, fout, tip] of [
    [0, 1, async () => { await schuif(0, 2); await kook(); eis('1 lage stand geeft nog geen oordeel', !(await oordeel(0))); await schuif(0, 5); eis('1 zuiver water blijft 100 °C', (await kook()) === '100,0 °C'); }, '78', '95', 'bad'],
    [1, 1, async () => { await schuif(1, 3); eis('2 limonade geeft nog geen oordeel', !(await oordeel(1))); await doe(1, "s.querySelector('[data-s=melk]').click()"); }, '1,6', '16', 'komma']]) {
    eis(`${n + 1} dicht voor de voorspelling`, await doe(n, "return s.querySelector('.lab').inert"));
    await doe(n, "s.querySelector('.opties').children[a[0]].click()", juist); eis(`${n + 1} geen oordeel voor de proef`, !(await oordeel(n)));
    await actie(); eis(`${n + 1} oordeel na de proef`, (await oordeel(n)) === 'oordeel goed');
    eis(`${n + 1} tip bij de fout`, (await vul(n, fout)).includes(tip)); eis(`${n + 1} juist antwoord`, (await vul(n, goed)).startsWith('Juist'));
  }
  await doe(0, "s.querySelector('[data-z=\"1\"]').click()"); const t = parseFloat((await kook()).replace(',', '.')); eis(`zout water stijgt boven 102 °C (${t})`, t > 102 && t < 106);
  eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);
  if (beeld) { await p.screenshot({ path: path.join(beeld, 'stoffen1-gsm.png'), fullPage: true }); await p.setViewport({ width: 1100, height: 800 }); await p.screenshot({ path: path.join(beeld, 'stoffen1-pc.png'), fullPage: true }); }
  await b.close(); process.exit(mis ? 1 : 0);
})();
