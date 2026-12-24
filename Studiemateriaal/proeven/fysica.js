(function () {
  const { proef, el, beeld, beweeg, komma } = window.Proef, S = window.Tonelen, T = window.Teken, G = 9.81;

  proef({
    titel: 'Hoe ver rekt een veer uit?',
    inleiding: 'Aan het plafond hangt een veer. Zonder gewicht is ze 10,0 cm lang. Met een massa van 100 g is ze 13,9 cm lang.',
    vraag: 'Je hangt er 200 g aan. Hoe lang wordt de veer?',
    opties: [{ t: '27,8 cm', uitleg: 'Je verdubbelde de hele lengte. Maar alleen de uitrekking verdubbelt: van 3,9 cm naar 7,8 cm.' }, { t: '17,8 cm', uitleg: 'Je dacht aan de uitrekking, niet aan de lengte.' }, { t: 'ongeveer 15 cm', uitleg: 'Je dacht dat de veer steeds moeilijker uitrekt. Bij deze veer komt er per 100 g telkens evenveel bij.' }],
    juist: 1, doe: 'Hang massa’s aan de veer, ook die van 200 g. Lees de lengte af op de lat.',
    kern: 'De <b>uitrekking</b> Δ<i>l</i> is recht evenredig met de kracht: <i>F</i> = <i>k</i> · Δ<i>l</i>. De punten in de grafiek liggen op een rechte door de oorsprong. Hoe stugger de veer, hoe groter de veerconstante <i>k</i>.',
    bouw(lab, gezien) {
      const b = beeld(280, 420, 'Een veer met een massa eraan, naast een lat'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Massa">${['', '50 g', '100 g', '150 g', '200 g'].map(m => `<button type="button" data-m="${m}">${m || 'niets'}</button>`).join('')}<button type="button" data-m="appel">appel</button></div>
        <div class="opties" role="group" aria-label="Veer"><button type="button" data-k="25" aria-pressed="true">soepele veer</button><button type="button" data-k="50" aria-pressed="false">stugge veer</button></div>
        <div class="grafiek"></div><table><thead><tr><th>veer</th><th>massa</th><th>kracht</th><th>lengte</th><th>uitrekking</th></tr></thead><tbody></tbody></table></div>`);
      lab.append(b.el, r);
      let k = 25, m = '', l = 10, stop = () => {}; const punten = new Map(), massa = { '': 0, appel: 130 }, kracht = x => (massa[x] ?? parseInt(x)) / 1000 * G;
      const doel = () => 10 + kracht(m) / k * 100, teken = () => b.teken(S.veerproef(l, m));
      function grafiek() {
        const X = F => 44 + F * 118, Y = d => 176 - d * 18, pt = [...punten.values()];
        let s = ''; for (let i = 0; i <= 8; i += 2) s += `<path d="M44 ${Y(i)}H290" stroke="#E1E8ED"/>` + T.tekst(36, Y(i) + 5, i, { maat: 13, anker: 'end' }); for (let i = 0; i <= 4; i++) s += `<path d="M${X(i / 2)} 32V176" stroke="#E1E8ED"/>` + T.tekst(X(i / 2), 194, komma(i / 2, 1), { maat: 13 });
        s += `<path d="M44 26V176H296" fill="none" stroke="${T.INKT}" stroke-width="1.5"/>` + T.tekst(44, 18, 'Δl (cm)', { anker: 'start', maat: 14, schuin: 1 }) + T.tekst(296, 212, 'F (N)', { anker: 'end', maat: 14, schuin: 1 });
        for (const v of [25, 50]) if (pt.filter(p => p.k === v && p.F).length > 1) s += `<path d="M44 176L${X(1.96)} ${Y(196 / v)}" stroke="${v === 25 ? '#1257B0' : '#B24A06'}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
        s += pt.map(p => p.k === 25 ? `<circle cx="${X(p.F)}" cy="${Y(p.d)}" r="5" fill="#1257B0"/>` : `<rect x="${X(p.F) - 4.5}" y="${Y(p.d) - 4.5}" width="9" height="9" fill="#B24A06"/>`).join('');
        r.querySelector('.grafiek').innerHTML = T.svg(310, 216, s, 'Grafiek van de uitrekking bij elke kracht. Bolletjes: soepele veer, vierkantjes: stugge veer');
        r.querySelector('tbody').innerHTML = pt.slice().sort((p, q) => p.k - q.k || p.F - q.F).map(p => `<tr><td>${p.k === 25 ? '● soepel' : '■ stug'}</td><td>${p.m}</td><td>${komma(p.F, 2)} N</td><td>${komma(p.d + 10, 1)} cm</td><td>${komma(p.d, 1)} cm</td></tr>`).join('');
      }
      function hang() {
        stop(); const van = l, naar = doel(), nu = m, nk = k;
        r.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.m === m))); r.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.k === k)));
        stop = beweeg(1500, x => { l = x === 1 ? naar : naar + (van - naar) * Math.exp(-4.5 * x) * Math.cos(20 * x); teken(); }, () => {
          if (nu === 'appel') return;
          punten.set(nk + nu, { k: nk, m: nu || '0 g', F: kracht(nu), d: Math.round(kracht(nu) / nk * 1000) / 10 }); grafiek(); if (nu === '200 g' && nk === 25) gezien(); });
      }
      r.addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; if (x.dataset.m != null) m = x.dataset.m; if (x.dataset.k) k = +x.dataset.k; hang(); });
      r.querySelector('[data-m=""]').setAttribute('aria-pressed', 'true'); teken(); grafiek();
    },
    toepassing: { vraag: 'Hang de <b>appel</b> aan de soepele veer (<i>k</i> = 25 N/m) en lees de lengte af. Met welke kracht trekt de appel aan de veer?', eenheid: 'N', juist: 1.28, marge: .08,
      tips: [[w => w > 3.5 && w < 4.1, 'Je nam de hele lengte. Trek er eerst de 10,0 cm van de lege veer af.'], [w => w > 100 && w < 150, 'Reken de uitrekking om van cm naar m: 5,1 cm = 0,051 m.'], [w => w > .1 && w < .16, 'Dat lijkt op de massa in kg. Hier vragen we de kracht in N.']],
      hulp: 'Bereken eerst de uitrekking: lengte min 10,0 cm. Zet ze om naar meter en gebruik <i>F</i> = <i>k</i> · Δ<i>l</i>.', goed: 'De uitrekking is 5,1 cm = 0,051 m, dus <i>F</i> = 25 N/m · 0,051 m ≈ 1,3 N.' },
  });

  proef({
    titel: 'Trekken op een helling',
    inleiding: 'Een karretje weegt 5,0 N. Het staat op een plank van 100 cm lang. Een veerunster houdt het tegen. De wrijving verwaarlozen we.',
    vraag: 'Het hoogste punt van de plank staat 50 cm hoog. Wat wijst de veerunster aan?',
    opties: [{ t: '5,0 N', uitleg: 'Dat zou je nodig hebben om het karretje recht omhoog te houden. Op de helling draagt de plank een deel.' }, { t: '2,5 N', uitleg: 'De plank staat half zo hoog als ze lang is, dus heb je de helft van het gewicht nodig.' }, { t: '0 N', uitleg: 'Zonder wrijving zou het karretje dan vanzelf blijven staan. Het rolt juist naar beneden.' }],
    juist: 1, doe: 'Verander de hoogte. Zet ze ook op 50 cm.', kern: 'Hoe steiler, hoe harder je trekt: <i>F</i> = <i>F</i><sub>z</sub> · <i>h</i>/<i>l</i>. Je trekt minder hard dan het gewicht, maar over een langere weg.',
    bouw(lab, gezien) {
      const b = beeld(440, 356, 'Een karretje op een hellende plank, tegengehouden door een veerunster'), r = el(`<div class="rechts"><label class="schuif">Hoogte<input type="range" min="0" max="80" step="5" value="20"></label><div class="meet"><div><span>hoogte</span><b class="h"></b></div><div><span>veerunster</span><b class="F"></b></div></div><button type="button" aria-pressed="false">Toon de krachten</button><p class="tip" hidden>Rood: het gewicht <i>F</i><sub>z</sub>. Blauw: het deel dat het karretje langs de plank naar beneden trekt. Dat deel houdt de veerunster tegen.</p></div>`);
      lab.append(b.el, r); const s = r.querySelector('input'), kn = r.querySelector('button'); let krachten = false;
      const teken = () => { const h = +s.value; b.teken(S.hellingproef(h, 5, { krachten })); r.querySelector('.h').textContent = `${h} cm`; r.querySelector('.F').textContent = `${komma(h / 20, 2)} N`; };
      s.addEventListener('input', teken); s.addEventListener('change', () => { if (+s.value === 50) gezien(); });
      kn.addEventListener('click', () => { krachten = !krachten; kn.setAttribute('aria-pressed', String(krachten)); r.querySelector('.tip').hidden = !krachten; teken(); }); teken();
    },
    toepassing: { vraag: 'Een rolstoel met persoon weegt samen 900 N. Een helling is 6,0 m lang en 0,30 m hoog. Met welke kracht duw je minstens, zonder wrijving?', eenheid: 'N', juist: 45, marge: .5,
      tips: [[w => Math.abs(w - 18000) < 1, 'Je deelde omgekeerd. De kracht moet kleiner zijn dan het gewicht: neem <i>h</i>/<i>l</i>.'], [w => Math.abs(w - 270) < 1, 'Je nam alleen de hoogte. Deel nog door de lengte van de helling.'], [w => Math.abs(w - 150) < 1, 'Je deelde door de lengte. Vermenigvuldig nog met de hoogte.']],
      hulp: 'Gebruik <i>F</i> = <i>F</i><sub>z</sub> · <i>h</i>/<i>l</i>, met <i>h</i> en <i>l</i> allebei in meter.', goed: '<i>F</i> = 900 N · 0,30 m / 6,0 m = 45 N.' },
  });

  proef({
    titel: 'Lichter tillen met een katrol?', inleiding: 'Je tilt een blok van 6,0 N op met een touw en een katrol. Het gewicht van de katrol en de wrijving verwaarlozen we.',
    vraag: 'De katrol hangt aan het blok en beweegt mee (een <b>losse</b> katrol). Hoe hard trek je?',
    opties: [{ t: '6,0 N', uitleg: 'Dat geldt voor een vaste katrol: die verandert alleen de richting. Bij een losse katrol dragen twee stukken touw het blok.' }, { t: '3,0 N', uitleg: 'Twee stukken touw dragen het blok, elk de helft.' }, { t: '12 N', uitleg: 'Dan zou de katrol het werk zwaarder maken. Kijk hoeveel stukken touw het blok dragen.' }],
    juist: 1, doe: 'Trek met de schuifknop aan het touw, eerst bij de vaste en dan bij de losse katrol. Vergelijk ook hoe ver het blok stijgt.',
    kern: 'Met een losse katrol trek je half zo hard, maar over een dubbele afstand. Wat je wint aan kracht, verlies je aan afstand.',
    bouw(lab, gezien) {
      const b = beeld(290, 440, 'Een blok aan een katrol, met een veerunster'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Katrol"><button type="button" data-s="vast" aria-pressed="true">vaste katrol</button><button type="button" data-s="los" aria-pressed="false">losse katrol</button></div><label class="schuif">Trek aan het touw<input type="range" min="0" max="30" step="1" value="0"></label><div class="meet"><div><span>veerunster</span><b class="F"></b></div><div><span>touw getrokken</span><b class="t"></b></div><div><span>blok gestegen</span><b class="h"></b></div></div></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'); let soort = 'vast';
      const teken = () => { const t = +i.value; b.teken(S.katrolproef(soort, t, 6)); r.querySelector('.F').textContent = soort === 'vast' ? '6,0 N' : '3,0 N'; r.querySelector('.t').textContent = `${t} cm`; r.querySelector('.h').textContent = `${komma(soort === 'vast' ? t : t / 2, 1)} cm`; };
      r.querySelectorAll('[data-s]').forEach(k => k.addEventListener('click', () => { soort = k.dataset.s; i.value = 0; r.querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', String(x === k))); teken(); }));
      i.addEventListener('input', teken); i.addEventListener('change', () => { if (soort === 'los' && +i.value >= 10) gezien(); }); teken();
    },
    toepassing: { vraag: 'Met een losse katrol til je een emmer 1,5 m hoog. Hoeveel meter touw haal je binnen?', eenheid: 'm', juist: 3, marge: .001, tips: [[w => w === .75, 'Je deelde door twee. De kracht halveert, de afstand niet.'], [w => w === 1.5, 'Dat geldt voor een vaste katrol. Hier worden twee stukken touw korter.']],
      hulp: 'Twee stukken touw worden elk even veel korter als de emmer stijgt.', goed: 'Beide stukken touw worden 1,5 m korter, dus haal je 2 · 1,5 m = 3,0 m touw binnen.' },
  });
})();
