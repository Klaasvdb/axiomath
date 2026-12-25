/* Doorloopt de proeven op een gsm-scherm: CHROME=... node test.js [map voor schermbeelden] (met puppeteer-core)
   De tweede proef is een echte meting. Daarom zet de test zelf de klok (window.nep, in ms) en drukt hij op vaste tijden. Alleen het laatste deel loopt met de echte klok. */
const { launch } = require('puppeteer-core'), path = require('path'), map = process.argv[2], url = 'file://' + path.join(__dirname, 'hoofdstuk-1.html');
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] }), p = await b.newPage(); let mis = 0, n = 0;
  const eis = (t, ok) => { n++; if (!ok) { mis++; console.log(`  FOUT ${t}`); } };
  p.on('pageerror', e => eis(e.message, false)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) eis('extern ' + r.url(), false); }); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1.5 });
  const open = async echteKlok => { await p.goto(url); if (!echteKlok) await p.evaluate(() => { window.nep = 0; performance.now = () => window.nep; }); };
  const plat = v => typeof v === 'string' ? v.replace(/\u00a0/g, ' ') : Array.isArray(v) ? v.map(plat) : v;  // een vaste spatie telt als een gewone
  const doe = async (k, f, ...a) => plat(await p.evaluate((k, f, a) => new Function('s', 'a', f)(document.querySelectorAll('.proef')[k], a), k, f, a)), tekst = (k, w) => doe(k, 'return s.querySelector(a[0]).textContent', w);
  const kies = (k, i) => doe(k, "s.querySelector(':scope > .opties').children[a[0]].click()", i), oordeel = k => doe(k, "const o=s.querySelector(':scope > .oordeel');return o.hidden?null:[o.className,o.textContent]");
  const vul = (k, t) => doe(k, "s.querySelector('.vraag input').value=a[0];s.querySelector('.vraag form button').click();return s.querySelector('.vraag form ~ .oordeel').textContent", t);
  /* Vraag 4: bij elke voorspelbare fout hoort een eigen tip, bij een andere fout de hulp, en na twee fouten staat het antwoord er */
  async function pasToe(k, tips, juist, uitkomst) {
    eis(`${k + 1} eerst een getal`, (await vul(k, 'veel')).startsWith('Typ een getal'));
    for (const [i, [fout, tip]] of tips.entries()) { const t = await vul(k, fout); eis(`${k + 1} tip bij ${fout}`, t.startsWith('Nog niet') && t.includes(tip)); eis(`${k + 1} antwoord pas na twee fouten (${fout})`, t.includes('Antwoord:') === i > 0); }
    const t = await vul(k, juist); eis(`${k + 1} juist antwoord`, t.startsWith('Juist') && t.includes(uitkomst));
  }

  // 1. Aflezen: elke voorspelling, elke stand van het oog en elke schaal
  const oog = h => doe(0, "const i=s.querySelector('input[type=range]');i.value=a[0];i.dispatchEvent(new Event('input'));i.dispatchEvent(new Event('change'))", h), schrijft = () => tekst(0, '.w'), schaal = d => doe(0, "s.querySelector('[data-d=\"'+a[0]+'\"]').click()", d);
  for (const [i, klasse, uitleg] of [[0, 'fout', 'eerst door de schaal'], [1, 'fout', 'bij een ander streepje'], [2, 'goed', 'hoger dan het water']]) {
    await open(); eis('1 dicht voor de voorspelling', await doe(0, "return s.querySelector('.lab').inert")); await kies(0, i); eis('1 open na de voorspelling', !(await doe(0, "return s.querySelector('.lab').inert")));
    await oog(-100); eis('1 te laag', (await schrijft()) === '(13 ± 1) mL' && !(await oordeel(0))); await oog(0); eis('1 recht', (await schrijft()) === '(15 ± 1) mL' && !(await oordeel(0)));
    await oog(100); const o = await oordeel(0); eis('1 te hoog', (await schrijft()) === '(17 ± 1) mL'); eis(`1 oordeel bij keuze ${i}`, o && o[0] === `oordeel ${klasse}` && o[1].includes(uitleg) && o[1].includes('parallax'));
  }
  for (const [d, h, w, uit, melding] of [[1, 100, 17, '(17 ± 1) mL', 'tussen 16 en 18 mL. De echte 15 mL valt daarbuiten'], [1, 40, 16, '(16 ± 1) mL', 'nog net binnen'], [1, 4, 15, '(15 ± 1) mL', 'te hoog, maar op deze schaal'], [1, 0, 15, '(15 ± 1) mL', ''], [1, -100, 13, '(13 ± 1) mL', 'tussen 12 en 14 mL'],
    [.5, 100, 17, '(17,0 ± 0,5) mL', 'tussen 16,5 en 17,5 mL'], [.5, 0, 15, '(15,0 ± 0,5) mL', ''], [.5, -12, 15, '(15,0 ± 0,5) mL', 'te laag, maar op deze schaal'], [5, 100, 15, '(15 ± 5) mL', 'te hoog, maar op deze schaal'], [5, -100, 15, '(15 ± 5) mL', 'te laag, maar op deze schaal']]) {
    await schaal(d); await oog(h); eis(`1 schaaldeel ${d}, oog op ${h}`, (await schrijft()) === uit); eis(`1 melding bij schaaldeel ${d}, oog op ${h}`, melding ? (await tekst(0, '.rechts .tip')).includes(melding) : (await tekst(0, '.rechts .tip')) === '');
    // Het blauwe punt staat op de tekening waar het streepje van de afgelezen waarde staat: op minder dan een half schaaldeel
    const [punt, water, px] = await doe(0, "const c=s.querySelector('.beeld circle[r=\"3.6\"]').getAttribute('cy'), l=s.querySelector('.beeld path[stroke-width=\"1.8\"]').getAttribute('d').split(' ').pop();return [+c,+l,100*Meten.R/Meten.A/2]"); eis(`1 punt op de schaal (${d}, ${h})`, Math.abs(15 + (water - punt) / px - w) <= d / 2);
  }
  await pasToe(0, [['503', 'als 1 g'], ['530', 'als 10 g'], ['800', 'als 100 g'], ['0,65', 'in kilogram'], ['700', 'hoeveel één schaaldeel is']], '650', '(650 ± 50) g');

  // 2. Klokken met de klok van de test
  let nu = 0; const zet = t => { nu = t; return p.evaluate(t => { window.nep = t; }, t); }, druk = () => doe(1, "s.querySelector('.druk').click()"), knop = () => tekst(1, '.druk'), beeldje = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))), tijden = () => doe(1, "return [...s.querySelectorAll('.tijden b')].map(x=>x.textContent).join(' ')");
  const stand = async t => { await zet(t); await beeldje(); return doe(1, "return [+s.querySelector('.rijdt').getAttribute('transform').match(/-?[\\d.]+/)[0],...[...s.querySelectorAll('.doek')].map(d=>d.getAttribute('fill')!=='#fff')]"); };
  async function rit(duur, eerst = 1400) { const t0 = nu + 9000; await zet(t0); await druk(); await zet(t0 + eerst); await druk(); await zet(t0 + eerst + duur * 10); await druk(); await zet(t0 + 8000); await beeldje(); }
  const REEKS = [  // vijf tijden in honderdsten, de juiste voorspelling, en met de hand nagerekend: gemiddelde, spreiding, resultaat en of 1,80 s erin ligt
    [[180, 180, 180, 180, 180], 0, '1,80 s', '0,00 s', '(1,80 ± 0,01) s', true], [[183, 176, 185, 179, 180], 1, '1,81 s', '0,09 s', '(1,81 ± 0,05) s', true], [[195, 170, 188, 179, 183], 2, '1,83 s', '0,25 s', '(1,8 ± 0,1) s', true],
    [[260, 180, 175, 190, 185], 3, '1,98 s', '0,85 s', '(2,0 ± 0,4) s', true], [[195, 197, 196, 198, 194], 1, '1,96 s', '0,04 s', '(1,96 ± 0,02) s', false], [[180, 190, 185, 181, 184], 2, '1,84 s', '0,10 s', '(1,84 ± 0,05) s', true], [[150, 200, 180, 170, 160], 2, '1,72 s', '0,50 s', '(1,7 ± 0,3) s', true]];
  for (const [t, juist, gem, s, uit, binnen] of REEKS) for (let i = 0; i < 4; i++) {
    if (i !== juist && i !== (juist + 1) % 4 && t[0] !== 183) continue;  // elke voorspelling bij één reeks, bij de andere reeksen de juiste en een foute
    await open(); nu = 0; await kies(1, i); for (const d of t) await rit(d); eis('2 geen oordeel voor het resultaat', !(await oordeel(1)) && (await knop()) === 'Toon mijn resultaat'); await zet(nu + 1000); await druk();
    const o = await oordeel(1), naam = `2 reeks ${t.join(' ')}, keuze ${i}`; eis(naam + ': oordeel', o && o[0] === `oordeel ${i === juist ? 'goed' : 'fout'}`); eis(naam + ': getallen', [await tekst(1, '.gem'), await tekst(1, '.s'), await tekst(1, '.u')].join() === [gem, s, uit].join());
    eis(naam + ': uitleg', o[1].includes(uit) && o[1].includes(binnen ? 'in jouw gebied' : 'buiten jouw gebied') && o[1].includes(s === '0,00 s' ? 'heel knap' : 'Je hand beslist') && (i !== 0 || o[1].includes(juist === 0 ? 'bijna niemand' : 'maar jij niet')));
    eis(naam + ': alles op de getallenas', await doe(1, "const v=s.querySelector('.uitkomst svg'),k=v.getBoundingClientRect();return [...v.querySelectorAll('circle,text,path')].every(e=>{const r=e.getBoundingClientRect();return r.left>=k.left-.5&&r.right<=k.right+.5})"));
  }
  await pasToe(1, [['0,4', 'spreiding'], ['3,3', 'gemiddelde'], ['0,1', 'afleesfout'], ['0', 'bestaat niet'], ['5', 'langste']], '0,2', '(3,3 ± 0,2) s');
  // Nog een reeks, met ritten die mislopen
  await zet(nu + 1000); await druk(); eis('2 nog eens: leeg', (await tijden()) === '– – – – –' && (await knop()) === 'Laat rijden');
  await open(); nu = 0; await kies(1, 1); await zet(1000); await druk(); eis('2 knop start', (await knop()) === 'Start');
  const v = (340 - 140) / 1800, t1 = 1800 + (140 - 80) / v; let q = await stand(1790); eis('2 het karretje wacht eerst', q[0] === 80 && !q[1]); eis('2 het wachtende karretje staat in beeld', await doe(1, "const k=s.querySelector('.rijdt').getBoundingClientRect(),v=s.querySelector('.beeld svg').getBoundingClientRect();return k.left>=v.left&&k.right<=v.right"));
  q = await stand(t1 - 20); eis('2 net voor de startvlag', q[0] < 140 && !q[1] && !q[2]); q = await stand(t1 + 1); eis('2 bij de startvlag', Math.abs(q[0] - 140) < .3 && q[1] && !q[2]); q = await stand(t1 + 1780); eis('2 net voor de stopvlag', q[0] < 340 && !q[2]); q = await stand(t1 + 1801); eis('2 bij de stopvlag', Math.abs(q[0] - 340) < .3 && q[2]);
  await zet(9000); await beeldje(); eis('2 rit zonder drukken', (await tekst(1, '.rechts .tip')).includes('drukte niet') && (await tijden()) === '– – – – –' && (await knop()) === 'Laat rijden');
  await zet(10000); await druk(); await zet(11400); await druk(); eis('2 geen getal tijdens het klokken', (await knop()) === 'Stop' && (await doe(1, "return s.querySelector('.beeld svg').textContent")).includes('loopt')); await zet(11500); await druk(); eis('2 dubbel drukken telt één keer', (await knop()) === 'Stop');
  await zet(19000); await beeldje(); eis('2 rit met één druk', (await tekst(1, '.rechts .tip')).includes('maar één keer') && (await tijden()) === '– – – – –');
  await rit(183); await rit(320); eis('2 twee tijden', (await tijden()) === '1,83 s 3,20 s – – –' && (await tekst(1, '.schrap')) === 'Ging rit 2 mis? Schrap 3,20 s'); await doe(1, "s.querySelector('.schrap').click()"); eis('2 laatste geschrapt', (await tijden()) === '1,83 s – – – –'); await rit(178); eis('2 verder na schrappen', (await tijden()) === '1,83 s 1,78 s – – –');
  // Met de muis: indrukken telt, loslaten niet
  await zet(nu + 9000); await druk(); const m = await doe(1, "const k=s.querySelector('.druk');k.scrollIntoView({block:'center'});const r=k.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]"); await p.mouse.move(...m); const w0 = nu;
  await zet(w0 + 1400); await p.mouse.down(); await zet(w0 + 1900); await p.mouse.up(); eis('2 loslaten stopt niet', (await knop()) === 'Stop'); await zet(w0 + 3200); await p.mouse.down(); await zet(w0 + 3300); await p.mouse.up(); eis('2 gemeten van indruk tot indruk', (await tijden()) === '1,83 s 1,78 s 1,80 s – –' && (await knop()) === 'Laat rijden');
  // Alles met echte toetsen: Tab tot bij het element, en dan Enter, een spatie, End of een getal
  const naar = async (k, w) => { let raak = false; for (let i = 0; i < 12 && !raak; i++) { await p.keyboard.press('Tab'); raak = await doe(k, 'const e=document.activeElement;return s.contains(e)&&e.matches(a[0])', w); } eis(`toetsen: ${w} van proef ${k + 1} bereikt`, raak); }, toets = t => p.keyboard.press(t);
  await open(); nu = 0; await naar(0, '.opties button'); await toets('Enter'); eis('toetsen: voorspeld', !(await doe(0, "return s.querySelector('.lab').inert")));
  await naar(0, 'input[type=range]'); await toets('End'); eis('toetsen: het oog omhoog', (await schrijft()) === '(17 ± 1) mL' && !!(await oordeel(0))); await naar(0, '[data-d="0.5"]'); await toets('Space'); eis('toetsen: andere schaal', (await schrijft()) === '(17,0 ± 0,5) mL');
  await naar(0, '.vraag input'); await p.keyboard.type('650'); await toets('Enter'); eis('toetsen: antwoord 1', (await tekst(0, '.vraag form ~ .oordeel')).startsWith('Juist'));
  await naar(1, '.opties button'); await toets('Space'); await naar(1, '.druk');
  for (const t of ['Enter', 'Space', 'Enter', 'Space', 'Enter']) { const t0 = nu + 9000; await zet(t0); await toets(t); await zet(t0 + 1400); await toets(t); await zet(t0 + 3200); await toets(t); await zet(t0 + 8000); await beeldje(); } eis('toetsen: vijf ritten', (await tijden()) === '1,80 s 1,80 s 1,80 s 1,80 s 1,80 s');
  await zet(nu + 1000); await toets('Enter'); eis('toetsen: resultaat', (await tekst(1, '.u')) === '(1,80 ± 0,01) s' && !!(await oordeel(1))); await zet(nu + 1000); await toets('Enter'); eis('toetsen: opnieuw', (await knop()) === 'Laat rijden');
  { const t0 = nu + 9000; await zet(t0); await toets('Enter'); await zet(t0 + 1400); await p.keyboard.down('Enter'); await zet(t0 + 2000); await p.keyboard.down('Enter'); await p.keyboard.up('Enter'); eis('toetsen: ingedrukt houden telt één keer', (await knop()) === 'Stop'); await zet(t0 + 3250); await toets('Enter'); eis('toetsen: gemeten van druk tot druk', (await tijden()) === '1,85 s – – – –'); }
  eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);

  // Met de echte klok: drukken zodra een vlag kleurt
  await open(true); await kies(1, 1); await doe(1, "const k=s.querySelector('.druk');k.click();return new Promise(r=>{let i=0;(function f(){if(s.querySelectorAll('.doek')[i].getAttribute('fill')!=='#fff'){k.click();i++}if(i<2)requestAnimationFrame(f);else r()})()})");
  const echt = parseFloat((await tijden()).replace(',', '.')); eis(`echte klok: ${echt} s`, Math.abs(echt - 1.8) <= .05);

  if (map) {
    await open(); nu = 0; await kies(0, 0); await oog(88); await vul(0, '530'); await kies(1, 1); for (const d of REEKS[1][0]) await rit(d); await zet(nu + 1000); await druk(); await vul(1, '0,4'); await p.screenshot({ path: path.join(map, 'meten1-gsm.png'), fullPage: true });
    await p.setViewport({ width: 1100, height: 800 }); await p.screenshot({ path: path.join(map, 'meten1-pc.png'), fullPage: true });
  }
  // Weinig beweging: de scripts opnieuw, met die voorkeur aan. Het karretje blijft staan, de vlaggen kleuren wel
  await open(); await p.evaluate(async () => { window.matchMedia = () => ({ matches: true }); document.querySelector('main').innerHTML = ''; for (const u of ['../../../../Studiemateriaal/proeven/proef.js', 'hoofdstuk-1.js']) await new Promise(r => { const s = document.createElement('script'); s.src = u; s.onload = r; document.body.append(s); }); });
  await kies(1, 1); await zet(1000); await druk(); q = await stand(t1 + 1); eis('rust: alleen de startvlag', q[0] === -45 && q[1] && !q[2]); q = await stand(t1 + 1801); eis('rust: ook de stopvlag', q[0] === -45 && q[2]);
  await b.close(); console.log(`  ${n - mis} van de ${n} controles in orde`); process.exit(mis ? 1 : 0);
})();
