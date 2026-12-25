/* De proeven bij Meten en bewegen, hoofdstuk 1: aflezen met je oog te hoog of te laag (berekend), en een tijd die de leerling zelf vijf keer klokt (echt gemeten). */
(function () {
  const { proef, el, beeld, komma } = window.Proef, S = window.Meten, T = window.Teken;
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${S.defs()}</svg>`);

  /* --- 1. Aflezen --- */
  const PM = 100 * S.R / S.A / 2, ECHT_ML = 15;  // pixels per mL, zoals in het boek: 100 px te hoog is 2 mL te veel
  const telfout = (w, een) => [x => x === w, `Je telde elk streepje als ${een} g. Tel eerst hoeveel stapjes er tussen 500 en 1000 staan.`];
  proef({
    titel: 'Waar houd je je oog?',
    inleiding: 'In een maatcilinder zit 15 mL water. Het laagste punt van het water zit in het midden van de buis. De schaal staat op de wand, dichter bij je oog. Je houdt je oog te hoog, en kijkt dus schuin naar beneden.',
    vraag: 'Wat lees je af?',
    opties: [{ t: 'minder dan 15 mL', uitleg: 'Je kijkt wel naar beneden, maar je kijklijn gaat eerst door de schaal. Daar zit ze nog hoger dan het water.' }, { t: '15 mL', uitleg: 'Het water verandert niet, maar jij ziet het bij een ander streepje.' }, { t: 'meer dan 15 mL', uitleg: 'Je kijklijn snijdt de schaal hoger dan het water.' }],
    juist: 2, doe: 'Verschuif je oog met de balk: naar rechts is hoger. Volg de kijklijn: bij het blauwe punt snijdt ze de schaal, en daar lees je af.',
    kern: 'Houd je oog <b>op de hoogte van het water</b>. Deze fout heet <b>parallax</b>. Ze is systematisch: je zit er telkens naar dezelfde kant naast, dus opnieuw meten helpt niet. Een fijnere schaal helpt ook niet, en een grovere verbergt de fout alleen. Probeer dat hierboven uit.',
    bouw(lab, gezien) {
      const b = beeld(400, 262, 'Een oog kijkt naar een maatcilinder met water'), r = el(`<div class="rechts"><label class="schuif">Hoogte van je oog<input type="range" min="-100" max="100" step="4" value="0"></label>
        <div class="meet"><div><span>jij schrijft</span><b class="w"></b></div><div><span>in het echt</span><b>${ECHT_ML} mL</b></div></div><p class="tip" role="status"></p>
        <div class="schalen" hidden><p class="tip">Neem een andere maatcilinder. Eén schaaldeel is:</p><div class="opties" role="group" aria-label="Eén schaaldeel">${[.5, 1, 5].map(d => `<button type="button" data-d="${d}" aria-pressed="${d === 1}">${S.KM(d)} mL</button>`).join('')}</div></div></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'), tip = r.querySelector('.tip'), keuze = r.querySelector('.schalen'); let d = 1, w;
      const teken = () => {
        const h = +i.value, ml = q => komma(q, d < 1 ? 1 : 0); w = d * Math.round((ECHT_ML + S.verschuiving(h) / PM) / d); i.setAttribute('aria-valuetext', h > 0 ? 'te hoog' : h < 0 ? 'te laag' : 'recht voor het water');
        b.teken(S.opzij(338, 134, ECHT_ML, PM, { deel: d, ogen: [[h, '']] })); r.querySelector('.w').textContent = `(${ml(w)} ± ${ml(d)}) mL`;
        tip.textContent = !h ? '' : w === ECHT_ML ? `Je oog staat te ${h > 0 ? 'hoog' : 'laag'}, maar op deze schaal merk je dat niet.` : Math.abs(w - ECHT_ML) > d ? `Volgens jou ligt het volume tussen ${ml(w - d)} en ${ml(w + d)} mL. De echte ${ECHT_ML} mL valt daarbuiten.` : `Je leest ${ml(w)} mL af. De echte ${ECHT_ML} mL valt nog net binnen je fout.`;
      };
      i.addEventListener('input', teken); i.addEventListener('change', () => { if (w > ECHT_ML) { gezien(); keuze.hidden = false; } });
      keuze.querySelectorAll('button').forEach(k => k.addEventListener('click', () => { d = +k.dataset.d; keuze.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === k))); teken(); }));
      teken();
    },
    toepassing: { vraag: `Nu kijk je recht voor de schaal. Welke massa wijst deze keukenbalans aan?</p><div class="beeld">${T.svg(230, 254, S.wijzerbalans(115, 146, 84, 650, 2500, { stap: 500, delen: 10, appels: 4 }), 'Een keukenbalans met een wijzer, met vier appels erop. Om de 500 g staat een getal, met tien stapjes ertussen. De wijzer staat drie streepjes voorbij 500 g.')}</div><p>`, eenheid: 'g', juist: 650, marge: .001,
      tips: [telfout(503, 1), telfout(530, 10), telfout(800, 100), [w => w === .65, 'Dat is de massa in kilogram. Op de wijzerplaat staat gram.']],
      hulp: 'Zoek eerst hoeveel één schaaldeel is: deel 500 g door het aantal stapjes tussen 500 en 1000.', goed: 'Tussen 500 en 1000 staan 10 stapjes, dus één schaaldeel is 50 g. De wijzer staat 3 streepjes voorbij 500: je schrijft (650 ± 50) g.' },
  });

  /* --- 2. Zelf klokken. Alle tijden staan in honderdsten van een seconde, zoals op het scherm van de chronometer.
     Het karretje staat klaar met zijn voorkant op BEGIN, wacht WACHT ms en rijdt dan tot voorbij de rand van het beeld (EIND) --- */
  const ECHT = 180, BEGIN = 80, WACHT = 800, EIND = 520, rust = matchMedia('(prefers-reduced-motion: reduce)').matches, sec = (n, d = 2) => `${komma(n / 100, d)} s`;
  const eenCijfer = x => { const p = 10 ** Math.floor(Math.log10(x)); return Math.round(x / p) * p; };
  /* Zoals in het boek: het gemiddelde, en als fout de helft van de spreiding op één cijfer, maar nooit kleiner dan de afleesfout van 0,01 s */
  function reken(t) {
    const kort = Math.min(...t), lang = Math.max(...t), s = lang - kort, gem = t.reduce((a, b) => a + b) / t.length, fout = s < 2 ? 1 : eenCijfer(s / 2), d = fout < 10 ? 2 : fout < 100 ? 1 : 0, q = 10 ** (2 - d), m = Math.round(gem / q) * q;
    return { kort, lang, s, gem, fout, m, binnen: Math.abs(m - ECHT) <= fout, tekst: `(${komma(m / 100, d)} ± ${komma(fout / 100, d)}) s` };
  }
  /* De vijf tijden als stippen op een getallenas, met daarboven het resultaat met zijn fout. De stippellijn is de echte tijd */
  function as(t, u) {
    const lo = Math.min(u.kort, u.m - u.fout, ECHT), hi = Math.max(u.lang, u.m + u.fout, ECHT), c = (lo + hi) / 2, h = Math.max(30, (hi - lo) / 2 + 6), stap = h > 60 ? 50 : 10, x = q => 16 + (q - c + h) / (2 * h) * 330, lijn = (d, o = '') => `<path d="${d}" fill="none" stroke="${S.INKT}" stroke-width="1.2"${o}/>`;
    let s = lijn('M8 84H362M355 79.5L363 84L355 88.5') + T.tekst(396, 89, '<tspan font-style="italic">t</tspan> (s)', { anker: 'end' });
    for (let q = Math.ceil((c - h) / stap) * stap; q <= c + h; q += stap) s += lijn(`M${x(q).toFixed(1)} 79v10`) + T.tekst(x(q), 108, komma(q / 100, 1));
    return s + lijn(`M${x(ECHT).toFixed(1)} 20V84`, ' stroke-dasharray="5 4"') + T.tekst(Math.min(350, Math.max(34, x(ECHT))), 14, `echt: ${sec(ECHT)}`) + S.maatlijn(x(u.m - u.fout), 38, x(u.m + u.fout), 38) + `<circle cx="${x(u.m).toFixed(1)}" cy="38" r="4.5" fill="${S.INKT}"/>` + t.map(q => `<circle cx="${x(q).toFixed(1)}" cy="66" r="5" fill="${S.MEET}" fill-opacity=".65" stroke="${S.INKT}" stroke-width=".8"/>`).join('');
  }
  const klok = {
    titel: 'Hoe goed klok jij?',
    inleiding: 'Een karretje rijdt van de startvlag naar de stopvlag. Het doet er elke rit precies even lang over. Jij klokt die tijd vijf keer, met een chronometer die honderdsten van een seconde toont.',
    vraag: 'Hoeveel zullen je kortste en je langste tijd verschillen?',
    opties: [{ t: 'niets' }, { t: 'minder dan 0,1 s' }, { t: '0,1 s tot 0,5 s' }, { t: 'meer dan 0,5 s' }],
    doe: rust ? 'Jouw toestel vraagt om weinig beweging. Het karretje zie je dus niet, wel de vlaggen. Druk op <b>Laat rijden</b>. Druk op dezelfde knop als de startvlag oranje wordt, en nog eens als de stopvlag oranje wordt. Doe dat vijf keer.'
      : 'Druk op <b>Laat rijden</b>. Druk op dezelfde knop als het ringetje vooraan bij de startvlag is, en nog eens bij de stopvlag. Doe dat vijf keer.',
    bouw(lab, gezien) {
      const b = beeld(400, 196, 'Een karretje rijdt van een startvlag naar een stopvlag'), lijn = beeld(400, 114, 'Je vijf tijden op een getallenas'), r = el(`<div class="rechts"><button type="button" class="hoofd druk"></button><p class="tip" role="status"></p>
        <div class="meet tijden">${[1, 2, 3, 4, 5].map(n => `<div><span>rit ${n}</span><b></b></div>`).join('')}</div><button type="button" class="schrap" hidden></button>
        <div class="rechts uitkomst" hidden><div class="meet"><div><span>gemiddelde</span><b class="gem"></b></div><div><span>spreiding</span><b class="s"></b></div><div><span>jouw resultaat</span><b class="u"></b></div></div></div></div>`);
      const zoek = k => r.querySelector(k), knop = zoek('.druk'), schrap = zoek('.schrap'), uit = zoek('.uitkomst'), vakken = [...r.querySelectorAll('.tijden b')];
      uit.append(lijn.el, el('<p class="tip">Elke stip is één tijd. Erboven staat jouw resultaat met de fout.</p>')); lab.append(b.el, r);
      let tijden = [], fase = 'klaar', kop = BEGIN, start = 0, vorige = -1e4, nr = 0, wijzer = false, kar, doek;
      const zet = () => { kar.setAttribute('transform', `translate(${rust ? -45 : kop.toFixed(1)} 0)`); doek.forEach((d, i) => d.setAttribute('fill', kop >= S.VLAG[i] ? 'url(#t-oranje)' : '#fff')); };
      /* Terwijl je klokt, toont de chronometer geen getal: anders kijk je naar de klok en niet naar het karretje */
      const toon = (scherm = '0,00 s', tip = '') => {
        b.teken(S.rit(scherm)); kar = b.el.querySelector('.rijdt'); doek = [...b.el.querySelectorAll('.doek')]; zet(); zoek('.tip').textContent = tip;
        knop.textContent = fase === 'rijdt' ? 'Start' : fase === 'loopt' ? 'Stop' : tijden.length < 5 ? 'Laat rijden' : uit.hidden ? 'Toon mijn resultaat' : 'Klok nog eens vijf keer';
        vakken.forEach((v, i) => { v.textContent = i < tijden.length ? sec(tijden[i]) : '–'; }); schrap.hidden = fase !== 'klaar' || !tijden.length || !uit.hidden; schrap.textContent = tijden.length ? `Ging rit ${tijden.length} mis? Schrap ${sec(tijden[tijden.length - 1])}` : '';
      };
      function rijd() {
        const id = ++nr, begin = performance.now(); fase = 'rijdt'; kop = BEGIN; toon();
        requestAnimationFrame(function stap() {
          if (id !== nr) return; kop = BEGIN + Math.max(0, performance.now() - begin - WACHT) * (S.VLAG[1] - S.VLAG[0]) / (ECHT * 10); if (kop < EIND) { zet(); requestAnimationFrame(stap); return; }
          const mis = { rijdt: 'Je drukte niet. Deze rit telt niet mee.', loopt: 'Je drukte maar één keer. Deze rit telt niet mee.' }[fase]; kop = BEGIN; if (mis) { fase = 'klaar'; toon('0,00 s', mis); } else zet();
        });
      }
      function besluit() {
        const u = reken(tijden), o = klok.opties; uit.hidden = false; zoek('.gem').textContent = sec(u.gem); zoek('.s').textContent = sec(u.s); zoek('.u').textContent = u.tekst; lijn.teken(as(tijden, u)); toon(sec(tijden[4]));
        klok.juist = u.s === 0 ? 0 : u.s < 10 ? 1 : u.s <= 50 ? 2 : 3; o.forEach(x => { x.uitleg = `Je eerste vijf tijden lopen van ${sec(u.kort)} tot ${sec(u.lang)}.`; });
        o[0].uitleg = u.s === 0 ? 'Vijf keer hetzelfde getal: dat lukt bijna niemand.' : `Het karretje doet elke rit hetzelfde, maar jij niet: je drukt soms wat te vroeg en soms wat te laat. ${o[1].uitleg}`;
        klok.kern = `${u.fout > 1 ? `De chronometer toont honderdsten, maar jouw fout is <b>${sec(u.fout, u.fout < 10 ? 2 : u.fout < 100 ? 1 : 0)}</b>. Je hand beslist, niet de klok.` : 'Jouw fout is niet groter dan de afleesfout van de chronometer, <b>0,01 s</b>. Dat is heel knap.'} Je schrijft <b>${u.tekst}</b>. Het karretje deed er in het echt ${sec(ECHT)} over. ${u.binnen ? 'Dat ligt in jouw gebied.' : 'Dat ligt buiten jouw gebied. Dat kan toeval zijn, of een systematische fout: je drukte bij de ene vlag telkens later dan bij de andere. Die verdwijnt niet door vaker te meten.'}`;
        gezien();
      }
      const druk = () => {
        const t = performance.now(); if (t - vorige < 300) return; vorige = t;  // twee drukken vlak na elkaar tellen als één
        if (fase === 'rijdt') { start = t; fase = 'loopt'; toon('loopt'); } else if (fase === 'loopt') { tijden.push(Math.round((t - start) / 10)); fase = 'klaar'; toon(sec(tijden[tijden.length - 1])); }
        else if (tijden.length < 5) rijd(); else if (uit.hidden) besluit(); else { tijden = []; uit.hidden = true; toon(); }
      };
      /* Start en stop tellen bij het indrukken, niet bij het loslaten. Het toetsenbord geeft alleen een click; wie Enter ingedrukt houdt, drukt maar één keer */
      knop.addEventListener('pointerdown', e => { wijzer = e.button === 0 && fase !== 'klaar'; if (wijzer) druk(); }); knop.addEventListener('click', () => { if (wijzer) wijzer = false; else druk(); }); knop.addEventListener('keydown', e => { if (e.repeat) e.preventDefault(); });
      schrap.addEventListener('click', () => { tijden.pop(); toon(); }); toon();
    },
    toepassing: { vraag: 'Vijf klasgenoten klokken dezelfde loper op 20 m: 3,1 s, 3,4 s, 3,2 s, 3,3 s en 3,5 s. Hoe groot is de fout?', eenheid: 's', juist: .2, marge: .001,
      tips: [[w => w === .4, 'Dat is de spreiding: de langste tijd min de kortste. De fout is daar de helft van.'], [w => w === 3.3, 'Dat is het gemiddelde. De fout schat je met de spreiding.'], [w => w === .1, 'Dat is de afleesfout. Maar deze tijden verschillen meer dan één stap in het laatste cijfer.'], [w => w === 0, 'Een meting zonder fout bestaat niet. Kijk maar hoe hun tijden verschillen.']],
      hulp: 'Trek de kortste tijd af van de langste. De helft van dat verschil is de fout.', goed: 'De spreiding is 3,5 s − 3,1 s = 0,4 s, en de helft daarvan is 0,2 s. Samen schrijven ze (3,3 ± 0,2) s.' },
  };
  proef(klok);
})();
