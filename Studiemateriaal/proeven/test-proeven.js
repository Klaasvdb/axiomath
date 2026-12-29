/* Doorloopt elke proef op een gsm-scherm: CHROME=... node test-proeven.js [map voor schermbeelden] */
const { launch } = require('puppeteer-core'), path = require('path'), beeld = process.argv[2];
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] }), fout = [];
  const wacht = ms => new Promise(r => setTimeout(r, ms));
  await Promise.all(['fysica', 'chemie'].map(async vak => {
    const p = await b.newPage(), eis = (t, ok) => { console.log(`  ${ok ? 'ok  ' : 'FOUT'} ${vak}: ${t}`); if (!ok) fout.push(t); };
    p.on('pageerror', e => eis(e.message, false)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) eis('extern ' + r.url(), false); });
    await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1.5 }); await p.goto('file://' + path.join(__dirname, vak + '.html'));
    const doe = (n, f, ...a) => p.evaluate((n, f, a) => new Function('s', 'a', f)(document.querySelectorAll('.proef')[n], a), n, f, a);
    const zet = (n, w) => doe(n, "const i=s.querySelector('input[type=range]');i.value=a[0];i.dispatchEvent(new Event('input'));i.dispatchEvent(new Event('change'))", w);
    const oordeel = n => doe(n, "const o=s.querySelector(':scope > .oordeel');return o.hidden?null:o.className");
    const stappen = vak === 'fysica' ? [[() => doe(0, "s.querySelector('[data-m=\"200 g\"]').click()"), 1, '1,28', '1700'], [() => zet(1, 50), 1, '45', '18000'], [async () => { await doe(2, "s.querySelector('[data-s=los]').click()"); await zet(2, 20); }, 1, '3', '0,75']]
      : [[() => doe(0, "s.querySelector('.rechts .hoofd').click()"), 0, '9,5', '4'], [() => doe(1, "s.querySelector('.rechts .hoofd').click()"), 1, '1000', '3'], [() => zet(2, 7), 1, '7,81', '7,11']];
    for (const [n, [actie, juist, antw, mis]] of stappen.entries()) {
      eis(`${n + 1} dicht voor de voorspelling`, await doe(n, "return s.querySelector('.lab').inert"));
      await doe(n, "s.querySelectorAll('.opties')[0].children[a[0]].click()", juist); eis(`${n + 1} geen oordeel voor de proef`, !(await oordeel(n)));
      await actie(); await wacht(n ? 200 : 1900); eis(`${n + 1} oordeel na de proef`, (await oordeel(n)) === 'oordeel goed');
      const vul = t => doe(n, "s.querySelector('.vraag input').value=a[0];s.querySelector('.vraag form button').click();return s.querySelector('.vraag .oordeel').className", t);
      eis(`${n + 1} fout antwoord`, (await vul(mis)) === 'oordeel fout'); eis(`${n + 1} juist antwoord`, (await vul(antw)) === 'oordeel goed');
    }
    eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);
    if (beeld) { await p.screenshot({ path: path.join(beeld, `${vak}-gsm.png`), fullPage: true }); await p.setViewport({ width: 1100, height: 800, deviceScaleFactor: 1 }); await p.screenshot({ path: path.join(beeld, `${vak}-pc.png`), fullPage: true }); }
  }));
  await b.close(); process.exit(fout.length ? 1 : 0);
})();
