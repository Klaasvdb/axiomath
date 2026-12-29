/* De proeven bij Krachten, hoofdstuk 2: Verken (hetzelfde blok op aarde en op de maan) en de veerconstante uit metingen. */
(function () {
  const { proef, el, beeld, beweeg, komma } = window.Proef, S = window.Krachten, T = window.Teken, G = S.VELD;
  const bij = (x, d) => w => Math.abs(w - x) <= d, Fz = '<i>F</i><sub>z</sub>', Fv = '<i>F</i><sub>v</sub>', dl = 'Δ<i>l</i>';
  const kies = (r, naam, waarde) => r.querySelectorAll(`[data-${naam}]`).forEach(k => k.setAttribute('aria-pressed', String(k.dataset[naam] === String(waarde))));

  proef({
    titel: 'Hetzelfde blok op de maan',
    inleiding: 'Op een balans houden een blok en een massastuk van 500 g elkaar in evenwicht. Een tweede, precies gelijk blok hangt aan een veerunster, die 4,9 N aanwijst. Nu neem je alles mee naar de maan.',
    vraag: 'Wat gebeurt er met de balans en met de veerunster?',
    opties: [{ t: 'Er verandert niets', uitleg: 'De massa van het blok verandert inderdaad niet. Maar de veerunster meet een kracht, en de maan trekt minder hard.' },
      { t: 'Het blok op de balans stijgt, de veerunster wijst minder aan', uitleg: 'De maan trekt minder hard aan het blok, maar ook aan het massastuk. Links en rechts blijft de kracht even groot.' },
      { t: 'De balans blijft in evenwicht, de veerunster wijst minder aan', uitleg: 'De maan trekt aan alles minder hard: aan het blok én aan het massastuk.' },
      { t: 'De balans blijft in evenwicht, de veerunster wijst 0 N aan', uitleg: 'Ook de maan trekt aan het blok. Ze doet dat ongeveer 6 keer minder hard dan de aarde: met 0,8 N.' }],
    juist: 2, doe: 'Neem alles mee naar de maan, en kijk naar de balans én naar de veerunster. Ga daarna naar Mars, en leg ook eens een ander massastuk rechts.',
    kern: `Een balans met twee schalen vergelijkt massa’s, en de <b>massa</b> is overal even groot. Een veerunster meet een kracht, en de <b>zwaartekracht</b> hangt af van de plaats: ${Fz} = <i>m</i> · <i>g</i>.`,
    bouw(lab, gezien) {
      const b = beeld(460, 304, 'Een blok op een balans met twee schalen, en een gelijk blok aan een veerunster'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Plaats"><button type="button" data-p="aarde">aarde</button><button type="button" data-p="maan">maan</button><button type="button" data-p="mars">Mars</button></div>
        <label class="schuif">Massastuk rechts<input type="range" min="0" max="1000" step="100" value="500"></label><div class="meet"><div><span>massastuk</span><b class="m"></b></div><div><span>balans</span><b class="w"></b></div><div><span>veerunster</span><b class="F"></b></div><div><span>zwaarteveldsterkte <i>g</i></span><b class="g"></b></div></div><p class="tip" role="status"></p></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'), zet = (k, t) => { r.querySelector('.' + k).textContent = t; }; let p = 'aarde', F = .5 * G.aarde, klaar = false, stop = () => {};
      const raad = m => m === 500 ? '' : `Rechts ligt nu ${m ? `${m} g` : 'niets'}. Daardoor ${m < 500 ? 'zakt' : 'stijgt'} het blok, op elke plaats.${klaar ? '' : ' Leg weer 500 g om je voorspelling na te gaan.'}`;
      const teken = () => { const m = +i.value; b.teken(S.plaatsproef(p, .5, { F, kantel: 12 * Math.tanh((500 - m) / 250), rechts: m ? S.massastuk(0, 0, 38 + .016 * m, 24 + .02 * m, `${m} g`) : '' }));
        zet('m', m ? `${m} g` : 'geen'); zet('w', m === 500 ? 'in evenwicht' : m < 500 ? 'blok zakt' : 'blok stijgt'); zet('F', `${komma(F, 1)} N`); zet('g', `${komma(G[p], 2)} N/kg`); if (r.querySelector('.tip').textContent !== raad(m)) zet('tip', raad(m)); };
      const kijk = () => { if (p === 'maan' && i.value === '500') { klaar = true; gezien(); } };
      r.querySelectorAll('[data-p]').forEach(k => k.addEventListener('click', () => { stop(); p = k.dataset.p; kies(r, 'p', p); const van = F, naar = .5 * G[p]; stop = beweeg(900, x => { F = van + (naar - van) * x * (2 - x); teken(); }, kijk); }));
      i.addEventListener('input', teken); i.addEventListener('change', kijk); kies(r, 'p', p); teken();
    },
    toepassing: { vraag: 'Op Mars (<i>g</i> = 3,73 N/kg) wijst een veerunster voor een steen 7,5 N aan. Met hoeveel kilogram massastukken is die steen op een balans in evenwicht?', eenheid: 'kg', juist: 2.01, marge: .06,
      tips: [[bij(28, .3), `Je vermenigvuldigde. Uit ${Fz} = <i>m</i> · <i>g</i> volgt <i>m</i> = ${Fz} : <i>g</i>.`], [bij(.76, .02), 'Je deelde door 9,81 N/kg. Dat is <i>g</i> op aarde, en de steen ligt op Mars.'], [bij(.5, .01), `Je deelde omgekeerd: <i>m</i> = ${Fz} : <i>g</i>.`],
        [bij(7.5, .01), 'Dat is de kracht in newton. Een balans vergelijkt massa’s.'], [bij(2010, 40), 'Dat is in gram. Hier vragen we kilogram.']],
      hulp: `Een balans vergelijkt massa’s. Bereken dus de massa van de steen, met <i>m</i> = ${Fz} : <i>g</i>.`, goed: '<i>m</i> = 7,5 N : 3,73 N/kg = 2,0 kg. Op aarde heb je voor deze steen evenveel massastukken nodig.' },
  });

  proef({
    titel: 'Hoe stijf is deze veer?', inleiding: 'Een soepele veer is 12,0 cm lang. Met een massastuk van 100 g eraan is ze 14,5 cm lang.',
    vraag: 'Hoe lang is ze met 300 g eraan?',
    opties: [{ t: 'ongeveer 17 cm', uitleg: 'Je telde één keer 2,5 cm bij 14,5 cm op. Zo lang is de veer met 200 g. Met 300 g komt er nog eens ongeveer 2,5 cm bij.' },
      { t: 'ongeveer 19,5 cm', uitleg: 'De verlenging wordt drie keer zo groot, niet de hele lengte. De tabel toont 19,4 cm, want 2,5 cm was al afgerond.' },
      { t: 'ongeveer 43,5 cm', uitleg: 'Je nam de hele lengte drie keer. Maar alleen de verlenging wordt drie keer zo groot: van 2,5 cm naar ongeveer 7,5 cm.' }],
    juist: 1, doe: 'Hang massastukken aan de soepele veer, ook dat van 300 g. Elke meting geeft een punt in de grafiek. Draai daarna de rechte tot ze bij de punten past.',
    kern: `De punten liggen op een rechte door de oorsprong: de veerkracht is recht evenredig met de <b>verlenging</b>. Hoe steiler die rechte, hoe groter de <b>veerconstante</b> <i>k</i>: ${Fv} = <i>k</i> · ${dl}.`,
    bouw(lab, gezien) {
      const l0 = 12, K = { soepel: 40, stijf: 80 }, KLEUR = { soepel: '#1257B0', stijf: '#B24A06' }, b = beeld(290, 396, 'Een veer met een massastuk eraan, naast een lat'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Veer"><button type="button" data-v="soepel">soepele veer</button><button type="button" data-v="stijf">stijve veer</button></div>
        <div class="opties" role="group" aria-label="Massastuk">${[0, 100, 200, 300, 400].map(m => `<button type="button" data-m="${m}">${m ? `${m} g` : 'niets'}</button>`).join('')}</div><div class="grafiek"></div>
        <div class="draai rechts"><label class="schuif">Draai de rechte<input type="range" min="10" max="100" step="2" value="16"></label><div class="meet"><div><span>veerconstante bij deze rechte</span><b class="k"></b></div></div></div><p class="tip" role="status"></p>
        <table><thead><tr><th>massa</th><th>${Fv}</th><th>lengte</th><th>${dl}</th></tr></thead><tbody></tbody></table></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'), tip = r.querySelector('.tip'), punten = { soepel: new Set([0]), stijf: new Set([0]) }; let v = 'soepel', m = 0, l = l0, stop = () => {};
      const F = m => m / 1000 * G.aarde, rek = (v, m) => Math.round(S.lengte(0, K[v], m / 1000) * 10) / 10, rij = v => [...punten[v]].sort((p, q) => p - q), teken = () => b.teken(S.veerproef(l, l0, m ? `${m} g` : ''));
      const raad = k => v === 'stijf' ? 'Hang massastukken aan deze veer. Bereken dan zelf haar veerconstante, uit een punt ver van de oorsprong.' : punten.soepel.size < 4 ? 'Meet eerst met minstens drie massastukken.' : k < K.soepel ? 'De rechte is te vlak: de punten liggen erboven.' : k > K.soepel ? 'De rechte is te steil: de punten liggen eronder.' : 'De rechte past bij alle punten. Bij 10 cm lees je 4,0 N af, dus de veerconstante is 4,0 N : 0,10 m = 40 N/m.';
      function toon() {
        const X = d => 40 + 24 * d, Y = F => 180 - 36 * F, k = +i.value, eind = Math.min(10.5, 420 / k), as = (x, y, t, anker) => T.tekst(x, y, t, { maat: 14, anker }), sch = t => `<tspan font-style="italic">${t}</tspan>`;
        let s = ''; for (let j = 0; j <= 10; j += 2) s += `<path d="M${X(j)} 36V180" stroke="#E1E8ED"/>` + T.tekst(X(j), 198, j, { maat: 13 }); for (let j = 0; j <= 4; j++) s += `<path d="M40 ${Y(j)}H280" stroke="#E1E8ED"/>` + T.tekst(32, Y(j) + 5, j, { maat: 13, anker: 'end' });
        s += `<path d="M40 26V180H296" fill="none" stroke="${T.INKT}" stroke-width="1.5"/>` + as(30, 16, sch('F') + '<tspan dy="3" font-size="10">v</tspan><tspan dy="-3"> (N)</tspan>', 'start') + as(300, 216, `Δ${sch('l')} (cm)`, 'end');
        if (v === 'soepel') s += `<path class="rechte" d="M40 180L${X(eind)} ${Y(k * eind / 100)}" stroke="${KLEUR.soepel}" stroke-width="1.8"/>`;
        s += rij('soepel').map(m => `<circle cx="${X(rek('soepel', m))}" cy="${Y(F(m))}" r="5" fill="${KLEUR.soepel}"/>`).join('') + (v === 'stijf' || punten.stijf.size > 1 ? rij('stijf').map(m => `<rect x="${X(rek('stijf', m)) - 4.5}" y="${Y(F(m)) - 4.5}" width="9" height="9" fill="${KLEUR.stijf}"/>`).join('') : '');
        r.querySelector('.grafiek').innerHTML = T.svg(310, 222, s, 'Grafiek van de veerkracht tegen de verlenging. Bolletjes: soepele veer, vierkantjes: stijve veer');
        r.querySelector('tbody').innerHTML = rij(v).map(m => `<tr><td>${m} g</td><td>${m ? komma(F(m), 2) : 0} N</td><td>${komma(l0 + rek(v, m), 1)} cm</td><td>${m ? komma(rek(v, m), 1) : 0} cm</td></tr>`).join('');
        r.querySelector('.draai').hidden = v === 'stijf'; r.querySelector('.k').textContent = `${k} N/m`; const t = raad(k); if (tip.textContent !== t) tip.textContent = t; kies(r, 'v', v); kies(r, 'm', m);
      }
      const hang = nu => { stop(); m = nu; kies(r, 'm', m); const van = l, naar = l0 + rek(v, m); stop = beweeg(1400, x => { l = x === 1 ? naar : naar + (van - naar) * Math.exp(-6 * x) * Math.cos(14 * x); teken(); }, () => { punten[v].add(m); toon(); if (v === 'soepel' && m === 300) gezien(); }); };
      r.addEventListener('click', e => { const k = e.target.closest('button'); if (!k) return; if (k.dataset.m) hang(+k.dataset.m); else { stop(); v = k.dataset.v; m = 0; l = l0; teken(); toon(); } });
      i.addEventListener('input', toon); teken(); toon();
    },
    toepassing: { vraag: 'Kies nu de <b>stijve veer</b> en meet opnieuw. Met welke kracht trek je haar 6,0 cm uit?', eenheid: 'N', juist: 4.8, marge: .12,
      tips: [[bij(2.4, .1), 'Dat is de kracht voor de soepele veer. Kies de stijve veer, en meet opnieuw.'],
        [w => w > 400 && w < 520, `Zo hard trek je nooit aan een veertje. Kijk je eenheden na: de kracht in newton (niet de massa in gram) en de verlenging in meter, dus 4,9 cm = 0,049 m en 6,0 cm = 0,060 m.`],
        [w => w > 1 && w < 1.7, 'Je deelde door de hele lengte. Trek er eerst de 12,0 cm van de lege veer af.'], [bij(.49, .03), 'Je rekende met de massa in kilogram. Neem de kracht in newton.'], [bij(.048, .003), 'Je nam <i>k</i> in N/cm en de verlenging in meter. Reken met alles in meter, of met alles in centimeter.'],
        [w => bij(80, 2)(w) || bij(.8, .03)(w), `Dat is de veerconstante. Bereken nu nog de kracht: ${Fv} = <i>k</i> · ${dl}.`], [w => bij(.075, .003)(w) || bij(13.3, .6)(w), `Je deelde. De kracht is de veerconstante maal de verlenging: ${Fv} = <i>k</i> · ${dl}.`]],
      hulp: `Bereken eerst de veerconstante, met de kracht in newton en de verlenging in meter: <i>k</i> = ${Fv} : ${dl}. Neem het massastuk van 400 g: daar telt een afleesfout het minst. Daarna is ${Fv} = <i>k</i> · ${dl}.`,
      goed: `Met 400 g is ${Fv} = 3,92 N en ${dl} = 4,9 cm = 0,049 m, dus <i>k</i> = 80 N/m: deze veer is tweemaal zo stijf. Voor 6,0 cm heb je dan 80 N/m · 0,060 m = 4,8 N nodig.` },
  });
})();
