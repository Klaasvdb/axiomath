/* Doorloopt de proeven op een gsm-scherm: CHROME=... node test.js [map voor schermbeelden] (met puppeteer-core) */
const { launch } = require('puppeteer-core'), path = require('path'), beeld = process.argv[2];
(async () => {
  const b = await launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--allow-file-access-from-files'] }), p = await b.newPage(); let mis = 0;
  const eis = (t, ok) => { console.log(`  ${ok ? 'ok  ' : 'FOUT'} ${t}`); if (!ok) mis++; }, wacht = ms => new Promise(r => setTimeout(r, ms));
  p.on('pageerror', e => eis(e.message, false)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) eis('extern ' + r.url(), false); });
  const open = async h => { await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1.5 }); await p.goto('file://' + path.join(__dirname, `hoofdstuk-${h}.html`)); };
  const snel = () => p.evaluate(() => { window.requestAnimationFrame = f => setTimeout(() => f(performance.now() + 1e5)); });  // elke beweging meteen op haar eindstand
  const doe = (n, f, ...a) => p.evaluate((n, f, a) => new Function('s', 'a', f)(document.querySelectorAll('.proef')[n], a), n, f, a);
  const oordeel = n => doe(n, "const o=s.querySelector(':scope > .oordeel');return o.hidden?null:o.className"), kies = (n, i) => doe(n, "s.querySelector('.opties').children[a[0]].click()", i);
  const vul = (n, t) => doe(n, "s.querySelector('.vraag input').value=a[0];s.querySelector('.vraag form button').click();return s.querySelector('.vraag .oordeel').textContent", t);
  const klik = (n, wat) => doe(n, 's.querySelector(a[0]).click()', wat), schuif = (n, w) => doe(n, "const i=s.querySelector('input[type=range]');i.value=a[0];i.dispatchEvent(new Event('input'));i.dispatchEvent(new Event('change'))", w), lees = (n, k) => doe(n, "return s.querySelector(a[0]).textContent.replace(/\\u00a0/g,' ')", k);
  /* Eén proef van voorspelling tot toepassing; fouten: [antwoord, stuk van de tip] */
  const doorloop = async (n, juist, actie, goed, fouten) => {
    eis(`${n + 1} dicht voor de voorspelling`, await doe(n, "return s.querySelector('.lab').inert"));
    await kies(n, juist); eis(`${n + 1} geen oordeel voor de proef`, !(await oordeel(n)));
    await actie(); eis(`${n + 1} oordeel na de proef`, (await oordeel(n)) === 'oordeel goed');
    for (const [fout, tip] of fouten) eis(`${n + 1} tip bij ${fout}`, (await vul(n, fout)).includes(tip)); eis(`${n + 1} juist antwoord`, (await vul(n, goed)).startsWith('Juist'));
  };
  const rand = async (h, standen = [async () => {}]) => {
    let buiten = 0; for (const stand of standen) { await stand(); buiten += await p.evaluate(() => { let uit = 0; document.querySelectorAll('.proef').forEach(s => s.querySelectorAll('.lab svg').forEach(svg => { const k = svg.getBoundingClientRect(); svg.querySelectorAll('path[fill="#B3261E"], text').forEach(e => { const r = e.getBoundingClientRect(); if (r.left < k.left - 1 || r.right > k.right + 1 || r.top < k.top - 1 || r.bottom > k.bottom + 1) uit++; }); })); return uit; }); }
    eis('niets buiten beeld, ook niet bij de grootste krachten', !buiten); eis('niet breder dan het scherm', await p.evaluate(() => document.documentElement.scrollWidth) <= 390);
    if (beeld) { await p.screenshot({ path: path.join(beeld, `krachten${h}-gsm.png`), fullPage: true }); await p.setViewport({ width: 1100, height: 800 }); await p.screenshot({ path: path.join(beeld, `krachten${h}-pc.png`), fullPage: true }); }
  };

  console.log('hoofdstuk 1'); await open(1);
  await doorloop(0, 1, async () => { await klik(0, '[data-t=sem]'); await schuif(0, 6); }, '4,5', [['9', 'telde op']]);
  await doorloop(1, 0, async () => { await klik(1, '.rechts .hoofd'); await wacht(1200); }, '1,5', [['11,5', 'telde alles op']]);
  eis('resulterende kracht met zin', (await lees(1, '.s')) === '2,0 N naar links');
  await rand(1, [() => p.evaluate(() => document.querySelectorAll('.lab input[type=range]').forEach(i => { i.value = i.max; i.dispatchEvent(new Event('input')); }))]);

  console.log('hoofdstuk 2'); await open(2);
  const naar = async w => { await klik(0, `[data-p=${w}]`); await wacht(30); }, hang = async m => { await klik(1, `[data-m="${m}"]`); await wacht(30); };
  await doorloop(0, 2, async () => { await naar('maan'); await wacht(200); eis('1 geen oordeel tijdens de beweging', !(await oordeel(0))); await wacht(1000); }, '2,0',
    [['28', 'vermenigvuldigde'], ['0,76', 'aarde'], ['0,5', 'omgekeerd'], ['7,5', 'newton'], ['2000', 'gram']]);
  eis('1 op de maan 0,8 N en evenwicht', (await lees(0, '.F')) === '0,8 N' && (await lees(0, '.w')) === 'in evenwicht'); await snel();
  await schuif(0, 400); eis('1 met 400 g zakt het blok', (await lees(0, '.w')) === 'blok zakt'); await schuif(0, 600); eis('1 met 600 g stijgt het blok', (await lees(0, '.w')) === 'blok stijgt' && (await lees(0, '.lab .tip')) === 'Rechts ligt nu 600 g. Daardoor stijgt het blok, op elke plaats.'); await naar('mars'); eis('1 op Mars 1,9 N', (await lees(0, '.F')) === '1,9 N');
  await doorloop(1, 1, async () => { eis('2 eerst meten', (await lees(1, '.tip')).startsWith('Meet eerst')); await hang(100); await hang(200); await hang(400); eis('2 nog geen oordeel zonder 300 g', !(await oordeel(1))); await hang(300); }, '4,8',
    [['2,4', 'soepele'], ['490', 'eenheden'], ['480', 'eenheden'], ['1,4', 'hele lengte'], ['0,49', 'kilogram'], ['0,048', 'N/cm'], ['80', 'Bereken nu nog'], ['0,8', 'Bereken nu nog'], ['13,3', 'Je deelde'], ['0,075', 'Je deelde'], ['7', 'Bereken eerst']]);
  eis('2 tabel van de soepele veer', (await doe(1, "return [...s.querySelectorAll('tbody td')].map(x=>x.textContent).join('|')")) === '0 g|0 N|12,0 cm|0 cm|100 g|0,98 N|14,5 cm|2,5 cm|200 g|1,96 N|16,9 cm|4,9 cm|300 g|2,94 N|19,4 cm|7,4 cm|400 g|3,92 N|21,8 cm|9,8 cm'.replace(/ /g, '\u00a0'));
  for (const [k, tip] of [[38, 'te vlak'], [42, 'te steil'], [40, 'past']]) { await schuif(1, k); eis(`2 rechte bij ${k} N/m: ${tip}`, (await lees(1, '.tip')).includes(tip)); }
  await rand(2, [...['aarde', 'maan', 'mars'].map(w => async () => { await schuif(0, 1000); await naar(w); }), () => hang(400)]);
  await klik(1, '[data-v=stijf]'); eis('2 stijve veer: eerst leeg, en zelf rekenen', await doe(1, "return s.querySelector('.draai').hidden && s.querySelector('[data-m=\"0\"]').getAttribute('aria-pressed') === 'true'")); await hang(400);
  eis('2 stijve veer met 400 g', (await lees(1, 'tbody tr:last-child')) === '400 g3,92 N16,9 cm4,9 cm');
  await open(2); await snel(); await kies(0, 1); await schuif(0, 700); await naar('maan'); eis('1 op de maan met 700 g: nog geen oordeel, wel een tip', !(await oordeel(0)) && (await lees(0, '.lab .tip')).endsWith('Leg weer 500 g om je voorspelling na te gaan.'));
  await schuif(0, 500); eis('1 weer 500 g: oordeel en geen tip meer', (await oordeel(0)) === 'oordeel fout' && (await lees(0, '.lab .tip')) === '');
  /* Elke foute voorspelling krijgt haar eigen uitleg, en alles werkt met het toetsenbord */
  for (const [n, i, t] of [[0, 0, 'meet een kracht'], [0, 1, 'ook aan het massastuk'], [0, 3, 'Ook de maan'], [1, 0, 'met 200 g'], [1, 2, 'hele lengte']]) {
    await open(2); await snel(); await kies(n, i); await (n ? hang(300) : naar('maan')); eis(`${n + 1} uitleg bij keuze ${i + 1}`, (await oordeel(n)) === 'oordeel fout' && (await lees(n, ':scope > .oordeel')).includes(t)); }
  await open(2); await snel(); await doe(0, "s.querySelectorAll('.opties button')[2].focus()"); for (const t of ['Enter', 'Tab', 'Tab', 'Tab', 'Enter']) await p.keyboard.press(t); await wacht(30); eis('toetsenbord: voorspellen en naar de maan', (await oordeel(0)) === 'oordeel goed');
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); eis('toetsenbord: schuifknop', (await lees(0, '.m')) === '600 g');
  await b.close(); process.exit(mis ? 1 : 0);
})();
