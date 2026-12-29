/* Kijkt elke vraag na, zonder pagina te klikken, en doorloopt één reeks. Met puppeteer-core en Chrome:
     CHROME=pad/naar/chrome node Studiemateriaal/online-oefenen/test-oefenen.js [map voor schermbeelden] */
const { launch } = require('puppeteer-core'), path = require('path');
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] });
  const p = await b.newPage(), fouten = [], beeld = process.argv[2];
  p.on('pageerror', e => fouten.push('pagina: ' + e.message));
  p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) fouten.push('extern: ' + r.url()); });
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  const u = await p.evaluate(() => {
    const AX = window.Axiomath, mis = []; let n = 0, tips = 0;
    const doe = (c, w) => c.keuze ? AX.kijkKeuze(c, w) : AX.kijkNa(c, [].concat(w).map(String));
    for (const c of window.OEFENEN) for (const h of c.hoofdstukken) for (const v of h.vragen) {
      n++;
      const k = v.c, juist = k.keuze ? k.juist : k.uitdr != null ? null : k.velden.map(f => f.waarde);
      if (juist !== null && doe(k, juist).staat !== 'goed') mis.push(v.id + ': juist antwoord afgekeurd');
      if (k.uitdr != null && !/log/.test(k.uitdr) && doe(k, k.uitdr).staat !== 'goed') mis.push(v.id + ': juiste uitdrukking afgekeurd');
      for (const f of k.fouten || []) { tips++; const r = doe(k, f.antwoord); if (r.staat !== 'fout' || !r.uitleg) mis.push(v.id + ': fout antwoord ' + f.antwoord + ' geeft ' + r.staat); }
      const d = document.createElement('div'); d.innerHTML = [v.o, v.d, v.a, v.u, ...(k.keuze || []), ...(k.fouten || []).map(f => f.uitleg)].filter(Boolean).map(AX.wiskunde).join(' ');
      const e = d.querySelector('.katex-error'); if (e) mis.push(v.id + ': KaTeX ' + e.title.slice(0, 90));
    }
    return { n, tips, mis };
  });
  console.log(`${u.n} vragen, ${u.tips} typische fouten; ${u.mis.length} problemen`); u.mis.slice(0, 25).forEach(x => console.log('  ' + x));
  const foto = async n => beeld && p.screenshot({ path: path.join(beeld, n + '.png') });
  await foto('o1-start');
  await p.click('[data-k="Functies/2"]');
  let stap = 0, terug = 0, tip = false;
  while (await p.$('.vraag') && stap++ < 30) {
    // De eerste vraag met een getal: twee keer fout, de rest juist, met de controle uit vragen.js
    const v = await p.evaluate(() => { const o = document.querySelector('.vraag'); const AX = window.Axiomath, norm = h => { const d = document.createElement('div'); d.innerHTML = h; return d.innerHTML; };
      const v = window.OEFENEN.find(c => c.titel === 'Functies').hoofdstukken[1].vragen.find(v => norm(AX.wiskunde(v.d || '')) === (o.querySelector('.deel') || { innerHTML: '' }).innerHTML && norm(AX.wiskunde(v.o || '')) === (o.querySelector('.opgave') || { innerHTML: '' }).innerHTML); return v && v.c; });
    if (!v) { fouten.push('vraag niet gevonden'); break; }
    const typ = async w => { const f = await p.$$('.velden input'); for (let k = 0; k < f.length; k++) await f[k].evaluate((x, t) => { x.value = t; }, String([].concat(w)[k])); await p.click('[type=submit]'); };
    if (!v.keuze && v.fouten && !tip) { tip = true; await typ(v.fouten[0].antwoord); await foto('o2-tip'); await typ(v.fouten[0].antwoord); await foto('o3-antwoord'); terug++; }
    else if (v.keuze) await p.click(`[data-n="${v.juist}"]`); else await typ(v.uitdr != null ? v.uitdr : v.velden.map(f => f.waarde));
    await p.click('#verder');
  }
  await foto('o4-einde');
  const kop = await p.$eval('h1', h => h.textContent), breed = await p.evaluate(() => document.documentElement.scrollWidth);
  console.log(`reeks: ${stap} vragen, waarvan ${terug} teruggekomen; "${kop}"; breedte ${breed}`);
  if (breed > 390) fouten.push('pagina breder dan het scherm');
  fouten.forEach(x => console.log('FOUT ' + x));
  await b.close(); process.exit(fouten.length || u.mis.length ? 1 : 0);
})();
