/* Doorloopt de proeven op een gsm-scherm: elke keuze, elke tip, het toetsenbord en de uiterste standen.
   CHROME=... node test.js [map voor schermbeelden] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), beeld = process.argv[2];
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] }), p = await b.newPage(); let mis = 0;
  const eis = (t, ok) => { console.log(`  ${ok ? 'ok  ' : 'FOUT'} ${t}`); if (!ok) mis++; };
  p.on('pageerror', e => eis(e.message, false)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) eis('extern ' + r.url(), false); });
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1.5 }); const open = () => p.goto('file://' + path.join(__dirname, 'hoofdstuk-1.html'));
  const doe = (n, f, ...a) => p.evaluate((n, f, a) => new Function('s', 'a', f)(document.querySelectorAll('.proef')[n], a), n, f, a);
  const zet = (n, q, w) => doe(n, "const i=s.querySelector(a[0]);i.value=a[1];['input','change'].forEach(e=>i.dispatchEvent(new Event(e)))", q, w), lees = (n, q) => doe(n, 'return s.querySelector(a[0]).textContent', q);
  const oordeel = n => doe(n, "const o=s.querySelector(':scope > .oordeel');return o.hidden?null:o.className+'|'+o.textContent");
  const vul = (n, t) => doe(n, "s.querySelector('.vraag input').value=a[0];s.querySelector('.vraag form button').click();return s.querySelector('.vraag .oordeel').textContent", t);
  const PROEVEN = [
    { juist: 0, uitleg: ['houdt de kat meer stralen tegen', 'ook dichter bij de lamp', 'evenwijdig'], bijna: () => zet(0, '.k', 46), actie: () => zet(0, '.k', 45), goed: '42', tips: { 28: 'van de pop tot het doek', '4,7': 'verhouding om', 14: 'tegen het doek', 7: 'deelde 20 door 40', 100: 'Reken eerst uit' } },
    { juist: 0, uitleg: ['schuiner langs het karton', 'Het karton verandert niet', 'komt door de halfschaduw'], bijna: () => zet(1, '.s', 11), actie: () => zet(1, '.s', 12), goed: '30', tips: { 40: 'van één lampje', 50: 'de hele schaduw', 10: 'één halfschaduw', 20: 'hoog is het karton', 99: 'Teken op schaal' } }];
  for (const [n, t] of PROEVEN.entries()) {
    for (const [i, uitleg] of t.uitleg.entries()) {
      await open(); if (!i) eis(`${n + 1} dicht voor de voorspelling`, await doe(n, "return s.querySelector('.lab').inert"));
      await doe(n, "s.querySelector('.opties').children[a[0]].click()", i); await t.bijna(); eis(`${n + 1}.${i} geen oordeel voor de beslissende stand`, !(await oordeel(n)));
      await t.actie(); const o = await oordeel(n) || ''; eis(`${n + 1}.${i} ${i === t.juist ? 'goed' : 'fout'}, met eigen uitleg`, o.startsWith(i === t.juist ? 'oordeel goed' : 'oordeel fout') && o.includes(uitleg));
    }
    eis(`${n + 1} vraagt een getal`, (await vul(n, 'veel')).startsWith('Typ een getal'));
    for (const [w, tip] of Object.entries(t.tips)) { const u = await vul(n, w); eis(`${n + 1} tip bij ${w}`, u.startsWith('Nog niet') && u.includes(tip)); }
    eis(`${n + 1} antwoord na twee pogingen`, (await vul(n, '1')).includes('Antwoord:')); eis(`${n + 1} juist antwoord`, (await vul(n, t.goed)).startsWith('Juist'));
  }
  // de aflezingen tegenover de formules, op enkele standen
  for (const [k, l, d] of [[60, 0, 80], [40, 0, 80], [35, 10, 85], [65, 5, 70]]) { await zet(0, '.k', k); await zet(0, '.l', l); await zet(0, '.d', d); eis(`schaduw bij kat ${k}, lamp ${l}, doek ${d}`, (await lees(0, '.hs')) === `${(10 * (d - l) / (k - l)).toFixed(1).replace('.', ',')} cm`); }
  for (const [s, ke, ha] of [[2, '27,0', '3,0'], [12, '12,0', '18,0'], [20, '0,0', '30,0']]) { await zet(1, '.s', s); eis(`kern- en halfschaduw bij een lamp van ${s} cm`, (await lees(1, '.ke')) === `${ke} cm` && (await lees(1, '.ha')) === `${ha} cm`); }
  await zet(1, '.s', 12); for (const [y, waar, deel] of [[0, 'de kernschaduw', /^0 %/], [5, 'de kernschaduw', /^0 %/], [8, 'de halfschaduw', /^\d %/], [-23, 'de halfschaduw', /^9\d %/], [25, 'het volle licht', /^100 %/]]) { await zet(1, '.y', y); eis(`oog op ${y} cm: ${waar}`, (await lees(1, '.waar')) === waar && deel.test(await lees(1, '.deel'))); }
  await doe(1, "s.querySelector('[data-t=zon]').click()"); await zet(1, '.y', 0); eis('zon en maan: totaal in het midden', (await lees(1, '.waar')) === 'de kernschaduw: totaal' && (await lees(1, '.wie')).includes('zon')); await zet(1, '.y', 12); eis('zon en maan: gedeeltelijk ernaast', (await lees(1, '.waar')) === 'de halfschaduw: gedeeltelijk'); await zet(1, '.y', 30); eis('zon en maan: geen verduistering verderop', (await lees(1, '.waar')) === 'het volle licht');
  // het toetsenbord alleen: kiezen met Enter, schuiven met de pijltjes
  await open(); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); for (let i = 0; i < 3; i++) await p.keyboard.press('Tab'); for (let i = 0; i < 15; i++) await p.keyboard.press('ArrowLeft'); eis('met het toetsenbord', ((await oordeel(0)) || '').startsWith('oordeel goed'));
  // alle uiterste standen: niets loopt uit de tekening
  const buiten = await p.evaluate(() => { const uit = new Set(), k = s => [...s.querySelectorAll('input[type=range]')]; document.querySelectorAll('.proef').forEach((s, n) => { for (const t of s.querySelectorAll('[data-t]').length ? s.querySelectorAll('[data-t]') : [null]) { if (t) t.click();
    for (let c = 0; c < 2 ** k(s).length; c++) { k(s).forEach((i, j) => { i.value = c >> j & 1 ? i.max : i.min; i.dispatchEvent(new Event('input')); });
      s.querySelectorAll('.beeld svg').forEach(v => { const r = v.getBoundingClientRect(); v.querySelectorAll('text, path, rect, circle').forEach(e => { if (e.closest('clipPath, [clip-path], defs') || /^url\(#l-(gloed|kroon)/.test(e.getAttribute('fill') || '')) return; const q = e.getBoundingClientRect(); if (q.left < r.left - 1 || q.right > r.right + 1 || q.top < r.top - 1 || q.bottom > r.bottom + 1) uit.add(`proef ${n + 1}, stand ${c}: ${e.tagName} ${(e.textContent || e.getAttribute('d') || '').slice(0, 24)}`); }); }); } } }); return [...uit]; });
  eis('niets buiten beeld in de uiterste standen', !buiten.length); buiten.slice(0, 8).forEach(x => console.log('       ' + x));
  eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);
  if (beeld) {
    await open(); await doe(0, "s.querySelector('.opties').children[1].click()"); await PROEVEN[0].actie(); await vul(0, '28'); await doe(1, "s.querySelector('.opties').children[0].click()"); await zet(1, '.y', 11); await PROEVEN[1].actie();
    await p.screenshot({ path: path.join(beeld, 'licht1-gsm.png'), fullPage: true }); await p.setViewport({ width: 1100, height: 800 }); await p.screenshot({ path: path.join(beeld, 'licht1-pc.png'), fullPage: true });
    await doe(1, "s.querySelector('[data-t=zon]').click()"); await zet(1, '.y', 5); await (await p.$$('.proef'))[1].screenshot({ path: path.join(beeld, 'licht1-zon.png') }); await zet(1, '.y', 0); await (await p.$$('.proef'))[1].screenshot({ path: path.join(beeld, 'licht1-totaal.png') });
  }
  await b.close(); process.exit(mis ? 1 : 0);
})();
