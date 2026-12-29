/* De proeven bij Druk en drijven, hoofdstuk 1: twee blokken op schuimrubber, en de plaat onder een stempel van een kraan. */
(function () {
  const { proef, el, beeld, komma } = window.Proef, S = window.Druk, T = window.Teken;
  // Een getal blijft op dezelfde regel als zijn eenheid of zijn macht van tien: een vaste spatie, in elke tekst van een proef
  const vast = x => typeof x === 'string' ? x.replace(/ · (?=10[²³⁴⁵⁶])/g, '\u00a0·\u00a0').replace(/([\d²³⁴⁵⁶]) (?=(kPa|Pa|kN|N|kg|cm|m|ton)(?![a-z]))/g, '$1\u00a0')
    : Array.isArray(x) ? x.map(vast) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, w]) => [k, vast(w)])) : x;

  proef(vast({
    titel: 'Twee blokken op schuimrubber',
    inleiding: 'Een klinker en een houten blok zijn even groot: 20 cm bij 10 cm bij 5 cm. De klinker heeft een massa van 2,04 kg, het houten blok van maar 0,70 kg. De klinker ligt plat op schuimrubber.',
    vraag: 'Kan het houten blok een diepere deuk maken dan de platte klinker?',
    opties: [{ t: 'Nee, nooit', uitleg: 'Het houten blok duwt wel minder hard. Maar rechtop komt die kracht op een oppervlak dat vier keer zo klein is.' }, { t: 'Ja, als het rechtop staat', uitleg: 'Het houten blok duwt minder hard, maar op een oppervlak dat vier keer zo klein is.' }, { t: 'Ja, in elke stand', uitleg: 'Plat en op de zijkant is zijn deuk minder diep dan die van de platte klinker. Alleen rechtop lukt het.' }],
    juist: 1, doe: 'Zet het houten blok in elke stand, en vergelijk met de platte klinker. Kantel daarna ook de klinker.',
    kern: 'Kantel je een blok, dan blijft de <b>kracht</b> gelijk. Wat verandert, is de kracht op elke vierkante centimeter: de <b>druk</b>, <i>p</i> = <i>F</i> : <i>A</i>. Met <i>F</i> in newton en <i>A</i> in vierkante meter vind je <i>p</i> in pascal (Pa).',
    bouw(lab, gezien) {
      const stand = { klinker: 'plat', hout: 'plat' }, knop = (blok, s, t) => `<button type="button" data-blok="${blok}" data-stand="${s}">${t}</button>`, rij = (blok, naam) => `<div><p><b>${naam}</b></p><div class="opties" role="group" aria-label="Stand van ${naam.toLowerCase()}">${knop(blok, 'plat', 'plat')}${knop(blok, 'zijkant', 'op de zijkant')}${knop(blok, 'rechtop', 'rechtop')}</div></div>`;
      const b = beeld(352, 320, 'Een klinker en een houten blok op schuimrubber, met eronder hun contactoppervlak'), r = el(`<div class="rechts">${rij('hout', 'Houten blok')}${rij('klinker', 'Klinker')}
        <table class="blokken"><thead><tr><th>blok</th><th>kracht<br>(N)</th><th>oppervlakte<br>(cm²)</th><th>N op elke<br>cm²</th><th>deuk<br>(cm)</th></tr></thead><tbody><tr data-r="klinker"></tr><tr data-r="hout"></tr></tbody></table></div>`);
      lab.append(b.el, r);
      const teken = () => {
        b.teken(['klinker', 'hout'].map((blok, i) => S.klinkerproef(8 + 176 * i, 112, blok, stand[blok], { kracht: 1 }) + S.voetafdruk(73 + 176 * i, 222, stand[blok]) + T.tekst(73 + 176 * i, 313, ['klinker', 'houten blok'][i], { maat: 17 })).join(''));
        ['klinker', 'hout'].forEach(blok => { const w = S.druk(blok, stand[blok]), q = w.F / w.A; r.querySelector(`[data-r=${blok}]`).innerHTML = `<th scope="row">${blok}</th><td>${komma(w.F, w.F < 10 ? 1 : 0)}</td><td>${w.A}</td><td>${komma(q, q < .0995 ? 3 : 2)}</td><td>${komma(w.deuk, 1)}</td>`; });
        r.querySelectorAll('[data-blok]').forEach(k => k.setAttribute('aria-pressed', String(stand[k.dataset.blok] === k.dataset.stand)));
      };
      r.querySelectorAll('[data-blok]').forEach(k => k.addEventListener('click', () => { stand[k.dataset.blok] = k.dataset.stand; teken(); if (stand.klinker === 'plat' && stand.hout === 'rechtop') gezien(); }));
      teken();
    },
    toepassing: { vraag: 'Een stoeptegel van 9,0 kg ligt plat op een houten plank. Hij is 30 cm lang en 30 cm breed. Hoe groot is de druk op de plank?', eenheid: 'Pa', juist: 981, marge: 6,
      tips: [[w => Math.abs(w - 100) < 1, 'Je deelde de massa door de oppervlakte. Zoek eerst de kracht: massa maal 9,81 N/kg.'], [w => Math.abs(w - 9.81) < .1, 'Kijk je omzetting na: 30 cm is 0,30 m, en 1 m² is 10 000 cm².'], [w => Math.abs(w - .098) < .001, 'Dat is de kracht op elke cm². Zet de oppervlakte eerst om naar m².'], [w => Math.abs(w - .98) < .01, 'Dat is de druk in kPa. Hier vragen we pascal.'], [w => Math.abs(w - 7.9) < .1, 'Je vermenigvuldigde. Druk is de kracht gedeeld door de oppervlakte.']],
      hulp: 'Bereken eerst de zwaartekracht op de tegel, in newton. Zet daarna 30 cm om naar meter.', goed: 'F = 9,0 kg · 9,81 N/kg = 88,3 N en A = 0,30 m · 0,30 m = 0,090 m². Dan is p = 88,3 N : 0,090 m² = 981 Pa, afgerond 9,8 · 10² Pa.' },
  }));

  // Gegevens: STOWA 2019-02, tabel 3.2: een stempel van een kraan van 66 ton duwt met 490 kN, die van een kraan van 140 ton met 1010 kN
  // op schotten van 3,3 m x 2,0 m. De grens is de vuistregel van Stedin voor onbekende grond: 10 ton per vierkante meter, dus 98,1 kPa.
  const F = 490, GRENS = 98.1, Xa = A => 48 + A * 21.5, Yp = p => 214 - p * .36;
  proef(vast({
    titel: 'Houdt de grond het?',
    inleiding: 'Een kraan duwt met 490 kN op één stempel. Onder de stempel ligt een vierkante plaat. De grond verdraagt hier hoogstens 98 kPa.',
    vraag: 'Je neemt telkens een grotere plaat. Hoe verandert de druk op de grond?',
    opties: [{ t: 'Ze daalt telkens evenveel', uitleg: 'Van 1 m² naar 2 m² daalt de druk met 245 kPa. Van 5 m² naar 6 m² is dat maar 16 kPa. De punten liggen dus niet op een rechte.' }, { t: 'Ze daalt eerst snel, dan trager', uitleg: 'Van 1 m² naar 2 m² halveert de druk. Om ze nog eens te halveren, heb je al 4 m² nodig.' }, { t: 'Ze blijft gelijk', uitleg: 'De kracht blijft wel gelijk. Maar bij een grotere plaat draagt elke vierkante meter grond er minder van.' }],
    juist: 1, doe: 'Probeer minstens vijf platen. Zoek de kleinste plaat waarbij de grond het houdt.',
    kern: 'De kraan duwt altijd even hard. Twee keer zoveel oppervlakte geeft de helft van de druk: druk en oppervlakte zijn <b>omgekeerd evenredig</b>. De grond houdt het vanaf 5,0 m². In deze reeks is dat de plaat met een zijde van 2,3 m.',
    bouw(lab, gezien) {
      const b = beeld(348, 390, 'Een stempel van een kraan op een plaat, van opzij en van onderen'), gr = beeld(348, 262, 'Grafiek van de druk tegen de oppervlakte'), punten = new Set();
      const r = el(`<div class="rechts"><label class="schuif">Zijde van de plaat<input type="range" min="1" max="3.5" step="0.1" value="1"></label><div class="meet"><div><span>zijde</span><b class="z"></b></div><div><span>oppervlakte</span><b class="A"></b></div><div><span>druk</span><b class="p"></b></div><div><span>de grond</span><b class="g" role="status"></b></div></div></div>`);
      r.append(gr.el); lab.append(b.el, r); const i = r.querySelector('input'), INKT = T.INKT; let klaar = false;
      const as = `<path d="M48 214H338M48 214V20" stroke="${INKT}" stroke-width="1.5" fill="none"/><path d="M344 214l-9 -4v8zM48 13l-4 9h8z" fill="${INKT}"/>` + [2, 4, 6, 8, 10, 12].map(a => `<path d="M${Xa(a)} 214v-184" stroke="#D5DEE5" stroke-width="1"/>` + T.tekst(Xa(a), 232, a, { maat: 14 })).join('') + [100, 200, 300, 400, 500].map(p => `<path d="M48 ${Yp(p)}h285" stroke="#D5DEE5" stroke-width="1"/>` + T.tekst(42, Yp(p) + 5, p, { maat: 14, anker: 'end' })).join('') + T.tekst(57, 21, 'druk (kPa)', { maat: 15, anker: 'start' }) + T.tekst(338, 254, 'oppervlakte (m²)', { maat: 15, anker: 'end' }) +
        `<path d="M48 ${Yp(GRENS)}h285" stroke="${INKT}" stroke-width="2" stroke-dasharray="8 5"/>` + T.tekst(332, Yp(GRENS) - 8, 'grens: 98 kPa', { maat: 15, anker: 'end', vet: 1 });
      const punt = z => { const A = z * z, p = F / A, x = Xa(A), y = Yp(p); return p > GRENS ? `<path d="M${x - 5} ${y - 5}l10 10m0 -10l-10 10" stroke="${INKT}" stroke-width="2.6"/>` : `<circle cx="${x}" cy="${y}" r="5" fill="${S.VLAK}"/>`; };
      const kromme = () => { let d = ''; for (let A = 1; A <= 12.3; A += .1) d += `${d ? 'L' : 'M'}${Xa(A).toFixed(1)} ${Yp(F / A).toFixed(1)}`; return `<path d="${d}" fill="none" stroke="${S.VLAK}" stroke-width="2"/>`; };
      const teken = () => {
        const z = Math.round(+i.value * 10) / 10, A = z * z, p = F / A, h = z * 40, houdt = p <= GRENS; punten.add(z);
        b.teken(S.stempel(174, 126, z, F, GRENS) + S.vlak(174 - h / 2, 242, h, h) + T.tekst(174 - h / 2 - 8, 242 + h / 2 + 5, 'van onderen', { maat: 15, anker: 'end' }) + T.tekst(174 + h / 2 + 8, 242 + h / 2 + 5, `${komma(A, 1)} m²`, { kleur: S.VLAK, vet: 1, maat: 17, anker: 'start' }));
        gr.teken(as + (klaar ? kromme() : '') + [...punten].map(punt).join('') + `<circle cx="${Xa(A)}" cy="${Yp(p)}" r="9.5" fill="none" stroke="${T.KRACHT}" stroke-width="2"/>`);
        r.querySelector('.z').textContent = `${komma(z, 1)} m`; r.querySelector('.A').textContent = `${komma(A, 1)} m²`; r.querySelector('.p').textContent = `${komma(p, 0)} kPa`; r.querySelector('.g').textContent = houdt ? 'houdt het' : 'zakt weg';
      };
      const kijk = () => { if (punten.size >= 5 && Math.max(...punten) >= 2.3) { klaar = true; teken(); gezien(); } };
      i.addEventListener('input', teken); i.addEventListener('change', kijk); teken();
    },
    toepassing: { vraag: 'Een zwaardere kraan duwt met 1010 kN op een plaat van 3,3 m bij 2,0 m. Hoe groot is de druk op de grond?', eenheid: 'kPa', juist: 1010 / 6.6, marge: 3.1,
      tips: [[w => Math.abs(w - 1010 / 5.3) < 2, 'Je telde lengte en breedte op. De oppervlakte is lengte maal breedte.'], [w => Math.abs(w - 6666) < 70, 'Je vermenigvuldigde. Druk is de kracht gedeeld door de oppervlakte.'], [w => Math.abs(w - 153030) < 3100, 'Dat is de druk in pascal. In kPa is het getal duizend keer kleiner.'], [w => Math.abs(w - .153) < .0035, 'Je kracht staat al in kN. Eén kN op 1 m² is 1 kPa.']],
      hulp: 'Bereken eerst de oppervlakte in m². Eén kN op 1 m² is 1 kPa.', goed: 'A = 3,3 m · 2,0 m = 6,6 m² en p = 1010 kN : 6,6 m² = 153 kPa, afgerond 1,5 · 10² kPa. Op deze grond is dat te veel.' },
  }));
})();
