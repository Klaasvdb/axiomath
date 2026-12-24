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
  for (const [n, juist, actie, goed, fout, tip] of [
    [0, 1, async () => { await doe(0, "s.querySelector('[data-t=sem]').click();const i=s.querySelector('input[type=range]');i.value=6;i.dispatchEvent(new Event('input'));i.dispatchEvent(new Event('change'))"); }, '4,5', '9', 'telde op'],
    [1, 0, async () => { await doe(1, "s.querySelector('.rechts .hoofd').click()"); await wacht(1200); }, '1,5', '11,5', 'telde alles op']]) {
    eis(`${n + 1} dicht voor de voorspelling`, await doe(n, "return s.querySelector('.lab').inert"));
    await doe(n, "s.querySelector('.opties').children[a[0]].click()", juist); eis(`${n + 1} geen oordeel voor de proef`, !(await oordeel(n)));
    await actie(); eis(`${n + 1} oordeel na de proef`, (await oordeel(n)) === 'oordeel goed');
    eis(`${n + 1} tip bij de fout`, (await vul(n, fout)).includes(tip)); eis(`${n + 1} juist antwoord`, (await vul(n, goed)).startsWith('Juist'));
  }
  eis('resulterende kracht met zin', (await doe(1, "return s.querySelector('.s').textContent")) === '2,0\u00a0N naar links');
  const buiten = await p.evaluate(() => { const uit = []; document.querySelectorAll('.proef').forEach((s, n) => { const zet = (i, w) => { i.value = w; i.dispatchEvent(new Event('input')); };
    s.querySelectorAll('input[type=range]').forEach(i => zet(i, i.max)); const svg = s.querySelector('.beeld svg'), k = svg.getBoundingClientRect(); svg.querySelectorAll('path[fill="#B3261E"], text').forEach(e => { const r = e.getBoundingClientRect(); if (r.left < k.left - 1 || r.right > k.right + 1) uit.push(n + 1); }); }); return uit; });
  eis('geen pijl buiten beeld bij de grootste krachten', !buiten.length);
  eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);
  if (beeld) { await p.screenshot({ path: path.join(beeld, 'krachten1-gsm.png'), fullPage: true }); await p.setViewport({ width: 1100, height: 800 }); await p.screenshot({ path: path.join(beeld, 'krachten1-pc.png'), fullPage: true }); }
  await b.close(); process.exit(mis ? 1 : 0);
})();
