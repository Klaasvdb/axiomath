/* Doorloopt de proeven op een gsm-scherm, met elke keuze en elke tip: CHROME=... node test.js [map voor schermbeelden] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), beeld = process.argv[2];
const zet = z => `const i=s.querySelector('input[type=range]');for(const z of ${JSON.stringify(z)}){i.value=z;i.dispatchEvent(new Event('input'));i.dispatchEvent(new Event('change'))}`;
const PROEVEN = [
  { juist: 1, uitleg: ['Maar rechtop komt die kracht', 'maar op een oppervlak dat vier keer zo klein is', 'Alleen rechtop lukt het'],
    nogniet: "s.querySelector('[data-blok=hout][data-stand=zijkant]').click();s.querySelector('[data-blok=klinker][data-stand=rechtop]').click();s.querySelector('[data-blok=klinker][data-stand=plat]').click()", beslis: "s.querySelector('[data-blok=hout][data-stand=rechtop]').click()",
    goed: ['981', '980', '9,8e2'], fout: { 100: 'Je deelde de massa', '9,81': '10 000 cm²', '0,098': 'kracht op elke cm²', '0,98': 'druk in kPa', '7,95': 'Je vermenigvuldigde', 500: 'Bereken eerst de zwaartekracht' } },
  { juist: 1, uitleg: ['niet op een rechte', 'heb je al 4 m² nodig', 'draagt elke vierkante meter grond er minder van'],
    nogniet: zet([1.2, 1.4, 1.6, 1.8, 2]), beslis: zet([2.3]),
    goed: ['153', '150', '153,0'], fout: { 191: 'Je telde lengte en breedte op', 6666: 'Je vermenigvuldigde', 153000: 'druk in pascal', '0,153': 'staat al in kN', 40: 'Bereken eerst de oppervlakte' } }];
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] }), p = await b.newPage(); let mis = 0;
  const eis = (t, ok) => { console.log(`  ${ok ? 'ok  ' : 'FOUT'} ${t}`); if (!ok) mis++; }, komma = (n, d) => n.toFixed(d).replace('.', ',');
  p.on('pageerror', e => eis(e.message, false)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) eis('extern ' + r.url(), false); });
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1.5 }); const open = () => p.goto('file://' + path.join(__dirname, 'hoofdstuk-1.html'));
  const doe = (n, f, ...a) => p.evaluate((n, f, a) => new Function('s', 'a', f)(document.querySelectorAll('.proef')[n], a), n, f, a);
  // los: een getal met een gewone spatie voor zijn eenheid, dat dus aan het einde van een regel kan afbreken
  const los = [], kaal = t => { los.push(...(t.match(/[\d²] (kPa|Pa|kN|N|kg|cm|m|ton)(?![a-z])/g) || [])); return t.replace(/\u00a0/g, ' '); };
  const oordeel = async n => { const o = await doe(n, "const o=s.querySelector(':scope > .oordeel');return o.hidden?null:[o.className,o.textContent]"); return o && [o[0], kaal(o[1])]; };
  const vul = async (n, t) => kaal(await doe(n, "s.querySelector('.vraag input').value=a[0];s.querySelector('.vraag form button').click();return s.querySelector('.vraag .oordeel').textContent", t));
  for (const [n, q] of PROEVEN.entries()) for (const i of [0, 1, 2]) {
    await open(); eis(`${n + 1}${'ABC'[i]} dicht voor de voorspelling`, await doe(n, "return s.querySelector('.lab').inert"));
    await doe(n, "s.querySelector('.opties').children[a[0]].click()", i); await doe(n, q.nogniet); eis(`${n + 1}${'ABC'[i]} geen oordeel voor de beslissende waarneming`, !(await oordeel(n)));
    await doe(n, q.beslis); const o = await oordeel(n); eis(`${n + 1}${'ABC'[i]} ${i === q.juist ? 'juist' : 'fout'}, met eigen uitleg`, !!o && o[0] === `oordeel ${i === q.juist ? 'goed' : 'fout'}` && q.uitleg.every((u, j) => o[1].includes(u) === (i === j)));
    if (i === q.juist) { for (const [w, tip] of Object.entries(q.fout)) { const t = await vul(n, w); eis(`${n + 1} tip bij ${w}`, t.startsWith('Nog niet') && t.includes(tip)); }
      for (const w of q.goed.slice(0, 2)) eis(`${n + 1} ${w} is juist`, (await vul(n, w)).startsWith('Juist')); }
    kaal(await doe(n, "return [...s.querySelectorAll('p,button')].map(e=>e.textContent).join(' | ')"));
  }
  eis('een getal breekt nooit af voor zijn eenheid ' + los.join(', '), !los.length);
  // de getallen op het scherm, hier apart nagerekend
  await open(); const MAAT = { plat: [200, 5], zijkant: [100, 10], rechtop: [50, 20] }, MASSA = { klinker: 2.04, hout: .7 };
  for (const [blok, m] of Object.entries(MASSA)) for (const [stand, [A]] of Object.entries(MAAT)) {
    const F = m * 9.81, q = F / A, verwacht = [komma(F, F < 10 ? 1 : 0), String(A), komma(q, q < .0995 ? 3 : 2), komma(F / A * 10, 1)].join(' ');
    const staat = await doe(0, "s.querySelector(`[data-blok=${a[0]}][data-stand=${a[1]}]`).click();return [...s.querySelectorAll(`[data-r=${a[0]}] td`)].map(t=>t.textContent).join(' ')", blok, stand); eis(`${blok}, ${stand}: ${staat}`, staat === verwacht);
  }
  for (const [z, A, d, g] of [[1, '1,0 m²', '490 kPa', 'zakt weg'], [2.2, '4,8 m²', '101 kPa', 'zakt weg'], [2.3, '5,3 m²', '93 kPa', 'houdt het'], [3.5, '12,3 m²', '40 kPa', 'houdt het']]) { await doe(1, zet([z])); const s = await doe(1, "return ['A','p','g'].map(k=>s.querySelector('.'+k).textContent).join('|')"); eis(`plaat van ${z} m: ${s}`, s === [A, d, g].join('|')); }
  // geen pijl of tekst buiten een tekening, in elke stand en bij elke plaat
  const buiten = await p.evaluate(() => { const uit = [], P = document.querySelectorAll('.proef'), kijk = wat => document.querySelectorAll('.beeld svg').forEach(v => { const k = v.getBoundingClientRect(); v.querySelectorAll('path[fill="#B3261E"], text, circle').forEach(e => { const r = e.getBoundingClientRect(); if (r.left < k.left - 1 || r.right > k.right + 1 || r.top < k.top - 1 || r.bottom > k.bottom + 1) uit.push(`${wat}: ${e.textContent || e.tagName}`); }); });
    for (const h of ['plat', 'zijkant', 'rechtop']) for (const l of ['plat', 'zijkant', 'rechtop']) { P[0].querySelector(`[data-blok=hout][data-stand=${h}]`).click(); P[0].querySelector(`[data-blok=klinker][data-stand=${l}]`).click(); kijk(`${l}/${h}`); }
    const i = P[1].querySelector('input[type=range]'); for (let z = 10; z <= 35; z++) { i.value = z / 10; i.dispatchEvent(new Event('input')); kijk(z / 10); } return [...new Set(uit)]; });
  eis('niets buiten beeld ' + buiten.join(', '), !buiten.length);
  eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);
  if (beeld) {
    await open(); for (const [n, q] of PROEVEN.entries()) { await doe(n, "s.querySelector('.opties').children[a[0]].click()", q.juist); await doe(n, q.nogniet); await doe(n, q.beslis); await vul(n, q.goed[0]); } await doe(1, zet([3, 2.3]));
    await p.screenshot({ path: path.join(beeld, 'druk1-gsm.png'), fullPage: true }); await p.setViewport({ width: 1100, height: 800 }); await p.screenshot({ path: path.join(beeld, 'druk1-pc.png'), fullPage: true });
  }
  await b.close(); process.exit(mis ? 1 : 0);
})();
