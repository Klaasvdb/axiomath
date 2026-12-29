(function () {
  const { proef, el, beeld, beweeg, komma } = window.Proef, S = window.Tonelen, T = window.Teken;
  const verloop = Array.from({ length: 14 }, (_, i) => T.koolkleur(i + 1)).join(',');
  const schaal = () => el(`<div class="schaal" role="img" aria-label="Kleurenschaal van rodekoolsap van pH 1 tot 14" style="background:linear-gradient(90deg,${verloop})">${[1, 3, 5, 7, 9, 11, 13].map(n => `<i style="left:${(n - 1) / 13 * 100}%">${n}</i>`).join('')}</div>`);
  const pH = c => -Math.log10((c + Math.sqrt(c * c + 4e-14)) / 2);  // sterk zuur in water, met de H⁺ van het water zelf

  proef({
    titel: 'Een kool die kleur bekent', inleiding: 'Rodekoolsap is paars. Het verandert van kleur in een zure of een basische oplossing: het is een <b>indicator</b>.',
    vraag: 'Je druppelt paars sap in azijn. Welke kleur krijg je?',
    opties: [{ t: 'rozerood', uitleg: 'In een zuur kleurt het sap rood tot roze.' }, { t: 'groen', uitleg: 'Groen krijg je bij een sterke base, zoals ontstopper.' }, { t: 'het blijft paars', uitleg: 'Paars blijft het in een neutrale oplossing, zoals zuiver water.' }],
    juist: 0, doe: 'Kies een vloeistof en voeg sap toe. Begin met azijn.',
    kern: 'Een zuur geeft H⁺ aan water. De <b>pH</b> zegt hoeveel: onder 7 is zuur, 7 is neutraal, boven 7 is basisch.',
    bouw(lab, gezien) {
      const stof = [['azijn', 2.9], ['citroensap', 2.3], ['zuiver water', 7], ['zeewater', 8], ['zeepsop', 10], ['ontstopper', 13], ['flesje X', 9.5]], b = beeld(300, 330, 'Een bekerglas met een druppelpipet erboven');
      const r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Vloeistof">${stof.map(([n], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div><button type="button" class="hoofd">Voeg sap toe</button><p class="tip" role="status">Nog geen sap toegevoegd.</p></div>`), sch = schaal();
      r.append(sch); lab.append(b.el, r); let i = 0, stop = () => {}; const tip = r.querySelector('.tip');
      const kies = n => { stop(); i = n; r.querySelectorAll('[data-i]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.i === n))); b.teken(S.kleurproef(null)); tip.textContent = 'Nog geen sap toegevoegd.'; };
      r.addEventListener('click', e => { const x = e.target.closest('[data-i]'); if (x) kies(+x.dataset.i); });
      r.querySelector('.hoofd').addEventListener('click', () => { stop(); const n = i; b.teken(S.kleurproef(null, { druppel: true })); stop = beweeg(700, () => {}, () => {
        const [naam, p] = stof[n]; b.teken(S.kleurproef(p)); sch.querySelectorAll('b').forEach(x => x.remove());
        if (naam === 'flesje X') tip.textContent = 'Vergelijk de kleur in de beker met de schaal.';
        else { tip.textContent = `${naam[0].toUpperCase() + naam.slice(1)}: pH ongeveer ${komma(p, p % 1 ? 1 : 0)}, dus ${p < 6.9 ? 'zuur' : p > 7.1 ? 'basisch' : 'neutraal'}.`; sch.insertAdjacentHTML('beforeend', `<b style="left:${(p - 1) / 13 * 100}%">${naam}</b>`); }
        if (!n) gezien(); }); });
      kies(0);
    },
    toepassing: { vraag: 'Test <b>flesje X</b> en vergelijk de kleur met de schaal. Schat de pH.', eenheid: 'pH', juist: 9.5, marge: 1.2, tips: [[w => w < 7, 'Een pH onder 7 is zuur, en dan is het sap rood tot roze.'], [w => w >= 7 && w < 8.3, 'Rond 7 en 8 is het sap nog paars tot blauw. Kijk of er groen in zit.'], [w => w > 10.7, 'Dan zou het sap duidelijk groen of geelgroen zijn.']],
      hulp: 'Zoek op de schaal de plaats met dezelfde kleur.', goed: 'De kleur is blauwgroen: een pH rond 9,5. De vloeistof is dus basisch.' },
  });

  proef({
    titel: 'Verdunnen: wat doet de pH?', inleiding: 'In de beker zit een oplossing van een sterk zuur met pH 3. In de loep zie je de H⁺-ionen in een klein beetje vloeistof. Elk plusje staat voor evenveel ionen.',
    vraag: 'Je verdunt de oplossing 10 keer met zuiver water. Wat wordt de pH?',
    opties: [{ t: 'pH 0,3', uitleg: 'Je deelde de pH door 10. Maar je deelt het aantal H⁺-ionen door 10, niet de pH.' }, { t: 'pH 4', uitleg: 'Tien keer minder H⁺ geeft precies één stap op de schaal.' }, { t: 'pH 30', uitleg: 'Je vermenigvuldigde de pH met 10. Maar je deelt het aantal H⁺-ionen door 10.' }],
    juist: 1, doe: 'Verdun een keer. Ga daarna door: kan je door verdunnen een base maken?',
    kern: 'Eén stap op de pH-schaal is een factor <b>10</b>. Hoe lager de pH, hoe meer H⁺. Met water verdunnen brengt je dichter bij 7, maar nooit erboven: het water zelf bevat ook een klein beetje H⁺.',
    bouw(lab, gezien) {
      const b = beeld(480, 330, 'Een bekerglas met een loep op de waterstofionen'), r = el('<div class="rechts"><div class="opties"><button type="button" class="hoofd">Verdun 10 keer</button><button type="button" class="weer">Begin opnieuw</button></div><div class="meet"><div><span>pH</span><b class="p"></b></div><div><span>plusjes in de loep</span><b class="n"></b></div><div><span>keer verdund</span><b class="k"></b></div></div></div>');
      lab.append(b.el, r); let n = 0;
      const teken = () => { const p = pH(10 ** (-3 - n)), a = 100 * 10 ** (3 - p); b.teken(S.verdunproef(Math.round(a), p)); r.querySelector('.p').textContent = komma(p, p > 6 && n > 3 ? 2 : 0); r.querySelector('.n').textContent = a >= 1 ? Math.round(a) : 'minder dan 1'; r.querySelector('.k').textContent = (10 ** n).toLocaleString('nl-BE'); r.querySelector('.hoofd').disabled = n >= 6; };
      r.querySelector('.hoofd').addEventListener('click', () => { n++; teken(); gezien(); }); r.querySelector('.weer').addEventListener('click', () => { n = 0; teken(); }); teken();
    },
    toepassing: { vraag: 'Citroensap heeft pH 2, regen ongeveer pH 5. Hoeveel keer meer H⁺ bevat citroensap?', eenheid: 'keer', juist: 1000, marge: .5, tips: [[w => w === 3, 'Drie is het verschil in pH. Elke stap is een factor 10.'], [w => w === 30, 'Vermenigvuldig de factoren: 10 · 10 · 10.'], [w => w === 2.5, 'Je deelde de pH-waarden. Tel het aantal stappen op de schaal.']],
      hulp: 'Tel het aantal stappen van pH 5 naar pH 2. Elke stap is een factor 10.', goed: 'Van 5 naar 2 zijn drie stappen: 10 · 10 · 10 = 1000 keer meer.' },
  });

  proef({
    titel: 'Een zuurdere zee', inleiding: 'De zee neemt CO₂ uit de lucht op, en daardoor daalt haar pH. Aan het oppervlak was die gemiddeld 8,11 in 1985 en 8,04 in 2024.', naast: false,
    vraag: 'Dat lijkt weinig. Hoeveel meer H⁺ zit er sinds 1985 in het zeewater?',
    opties: [{ t: 'minder dan 1 %', uitleg: 'De pH zelf daalde met minder dan 1 %. Maar de pH-schaal telt in factoren van 10.' }, { t: 'ongeveer 18 %', uitleg: 'Een klein verschil in pH is een groot verschil in H⁺.' }, { t: '7 keer zoveel', uitleg: 'Een daling van 0,07 is veel minder dan één hele stap, en één stap is al een factor 10.' }],
    juist: 1, doe: 'Verschuif de pH van 8,11 naar 8,04. Elk wit plusje was er in 1985 al, de gele kwamen erbij.',
    kern: 'Zeewater blijft <b>basisch</b> (boven 7), maar het wordt zuurder. De extra H⁺ bindt carbonaat, en net dat hebben schelpdieren en koralen nodig om kalk te maken.',
    bouw(lab, gezien) {
      const b = beeld(500, 340, 'De zee met schelpen, koraal en waterstofionen'), r = el('<div class="rechts"><label class="schuif">pH van het zeewater<input type="range" min="0" max="35" step="1" value="0"></label><div class="meet"><div><span>pH</span><b class="p"></b></div><div><span>H⁺ tegenover 1985</span><b class="n"></b></div></div></div>');
      lab.append(b.el, r); const i = r.querySelector('input');
      const teken = () => { const d = i.value / 100, f = Math.round(100 * 10 ** d); b.teken(S.zeeproef(d === .07 ? 118 : Math.min(f, 200))); r.querySelector('.p').textContent = komma(8.11 - d, 2); r.querySelector('.n').textContent = d ? `+${d === .07 ? 18 : f - 100} %` : 'gelijk'; };
      i.addEventListener('input', teken); i.addEventListener('change', () => { if (+i.value >= 7) gezien(); }); teken();
    },
    toepassing: { vraag: 'Schuif verder. Bij welke pH zit er dubbel zoveel H⁺ in de zee als in 1985?', eenheid: 'pH', juist: 7.81, marge: .015, tips: [[w => w > 4 && w < 4.1, 'Je halveerde de pH. Dubbel zoveel H⁺ is minder dan één stap op de schaal.'], [w => Math.abs(w - 7.11) < .02, 'Eén hele stap lager is een factor 10, niet een factor 2.']],
      hulp: 'Verschuif de pH tot er +100 % staat.', goed: 'Bij pH 7,81: een daling van 0,30 is een factor 10<sup>0,30</sup> ≈ 2.' },
  });
  document.querySelector('footer').insertAdjacentHTML('afterbegin', '<p>Cijfers over de zee: Europees Milieuagentschap, <a href="https://www.eea.europa.eu/en/analysis/indicators/ocean-acidification" rel="noopener">Ocean acidification</a>, gelezen op 24 december 2026.</p>');
})();
