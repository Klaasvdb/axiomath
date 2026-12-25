/* De proeven bij Licht, hoofdstuk 1: Verken (een schimmenspel op een meetlat) en een brede lamp, met de stap naar een zonsverduistering. */
(function () {
  const { proef, el, beeld, komma } = window.Proef, S = window.Licht;

  proef({
    titel: 'Een schimmenspel op een meetlat',
    inleiding: 'Een kartonnen kat van 10 cm hoog staat tussen een kleine lamp en een doek. Op het doek zie je haar schaduw. De speler schuift de kat naar de lamp. De lamp en het doek blijven staan.',
    vraag: 'Wat gebeurt er met de schaduw?',
    opties: [{ t: 'Ze wordt groter', uitleg: 'Dichter bij de lamp houdt de kat meer stralen tegen.' }, { t: 'Ze wordt kleiner', uitleg: 'De kat komt wel verder van het doek, maar ook dichter bij de lamp. Daar houdt ze net meer stralen tegen.' }, { t: 'Ze blijft even groot', uitleg: 'Dat klopt alleen als de stralen evenwijdig zijn, zoals bij de zon. De stralen van een lamp gaan uit elkaar.' }],
    juist: 0, doe: 'Schuif de kat naar de lamp, minstens tot bij 45 cm. Verschuif daarna ook de lamp en het doek.',
    kern: 'Staat het doek 2 keer zo ver van de lamp als de kat, dan is de schaduw 2 keer zo hoog als de kat. <b>Meet beide afstanden vanaf de lamp.</b>',
    bouw(lab, gezien) {
      const b = beeld(424, 272, 'Een schimmenspel: een lamp, een kartonnen kat en een doek op een meetlat'), r = el(`<div class="rechts"><label class="schuif"><span>De kat staat bij <b class="wk"></b></span><input class="k" type="range" min="35" max="65" step="1" value="60"></label><label class="schuif"><span>De lamp staat bij <b class="wl"></b></span><input class="l" type="range" min="0" max="10" step="1" value="0"></label><label class="schuif"><span>Het doek staat bij <b class="wd"></b></span><input class="d" type="range" min="70" max="85" step="1" value="80"></label>
        <div class="meet"><div><span>lamp tot kat</span><b class="dv"></b></div><div><span>lamp tot doek</span><b class="ds"></b></div><div><span>schaduw (berekend)</span><b class="hs"></b></div></div></div>`);
      lab.append(b.el, r); const [k, l, d] = ['.k', '.l', '.d'].map(q => r.querySelector(q)), zet = (q, t) => { r.querySelector(q).textContent = t; };
      const teken = () => {
        const o = S.schimmen({ lamp: +l.value, kat: +k.value, doek: +d.value, h: 10, S: 3.9, x0: 22, y0: 238, yl: 8, H: 46, B: 42, lat: true, max: 90, stralen: true }); b.teken(o.s);
        zet('.dv', `${k.value - l.value} cm`); zet('.ds', `${d.value - l.value} cm`); zet('.hs', `${komma(o.hoogte, 1)} cm`);
        [k, l, d].forEach(i => { i.setAttribute('aria-valuetext', `${i.value} cm`); zet('.w' + i.className, `${i.value} cm`); });
      };
      [k, l, d].forEach(i => i.addEventListener('input', teken)); k.addEventListener('change', () => { if (+k.value <= 45) gezien(); }); teken();
    },
    toepassing: { vraag: 'Een pop van 14 cm hoog staat op 20 cm van een kleine lamp. Het doek hangt 40 cm achter de pop. Hoe hoog is de schaduw?', eenheid: 'cm', juist: 42, marge: .05,
      tips: [[w => w === 28, 'Je gebruikte 40 cm, de afstand van de pop tot het doek. Hoe ver hangt het doek van de lamp?'], [w => w >= 4.6 && w <= 4.7, 'Je draaide de verhouding om. Het doek hangt verder dan de pop, dus de schaduw is groter dan de pop.'], [w => w === 14, 'De schaduw is alleen even groot als de pop tegen het doek staat.'], [w => w === 7, 'Je deelde 20 door 40. De schaduw is groter dan de pop, want de stralen gaan uit elkaar.']],
      hulp: 'Reken eerst uit hoe ver het doek van de lamp hangt. Hoeveel keer zo ver is dat als de pop?', goed: 'Het doek hangt op 20 cm + 40 cm = 60 cm van de lamp. Dat is 3 keer zo ver als de pop, dus de schaduw is 3 · 14 cm = 42 cm hoog.' },
  });

  proef({
    titel: 'Een brede lamp', inleiding: 'Een ronde lamp schijnt op een rond stuk karton van 12 cm breed. Op het scherm zie je een schaduw: helemaal donker in het midden, en lichter aan de rand.',
    vraag: 'Je maakt de lamp breder. Wat gebeurt er met het deel dat helemaal donker is?',
    opties: [{ t: 'Het wordt kleiner', uitleg: 'Vanaf de rand van een bredere lamp komt het licht schuiner langs het karton, en dus verder erachter.' }, { t: 'Het blijft even groot', uitleg: 'Het karton verandert niet, maar de lamp wel. Het licht van haar randen komt nu verder achter het karton.' }, { t: 'Het wordt groter', uitleg: 'De hele schaduw wordt breder, maar dat komt door de halfschaduw. Het licht van de randen van de lamp komt verder achter het karton, dus het donkere deel krimpt.' }],
    juist: 0, doe: 'Maak de lamp minstens 12 cm breed. Schuif daarna je oog op en neer: het kijkt door een gaatje in het scherm terug naar de lamp. Kies ook eens <b>zon en maan</b>. Dat kan alleen in deze berekende proef: kijk in het echt nooit naar de zon, ook niet door een gaatje.',
    kern: 'In de <b>kernschaduw</b> zie je niets van de lamp, in de <b>halfschaduw</b> een stuk. Bij een zonsverduistering is de zon de brede lamp en de maan het karton. In de kernschaduw is de verduistering totaal, in de halfschaduw gedeeltelijk. <b>Kijk nooit naar de echte zon</b> zonder een eclipsbril die aan de norm <span style="white-space:nowrap">ISO 12312-2</span> voldoet.',
    bouw(lab, gezien) {
      const b = beeld(440, 306, 'Een brede lamp, een stuk karton en een scherm, van opzij'), v = beeld(150, 150, 'Wat je oog ziet als je terugkijkt naar de lamp'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Wat geeft licht?"><button type="button" data-t="lamp" aria-pressed="true">lamp en karton</button><button type="button" data-t="zon" aria-pressed="false">zon en maan</button></div>
        <label class="schuif lampbreedte"><span>Breedte van de lamp: <b class="br"></b></span><input class="s" type="range" min="1" max="20" step="1" value="2"></label><label class="schuif">Je oog, van onder naar boven<input class="y" type="range" min="-33" max="33" step="1" value="0"></label>
        <div><p class="tip">Zo ziet je oog het als het terugkijkt:</p><div style="display:flex;gap:18px;align-items:center;margin-top:6px"><div class="blik" style="flex:0 0 132px"></div><div class="meet"><div><span class="wie"></span><b class="deel"></b></div><div><span>je oog staat in</span><b class="waar"></b></div></div></div></div>
        <div class="maten"><p class="tip">Berekend, op het scherm:</p><div class="meet"><div><span>kernschaduw</span><b class="ke"></b></div><div><span>elke halfschaduw</span><b class="ha"></b></div></div></div></div>`);
      lab.append(b.el, r); r.querySelector('.blik').append(v.el); const i = r.querySelector('.s'), o = r.querySelector('.y'), zet = (q, t) => { r.querySelector(q).textContent = t; }; let hemel = false;
      const teken = () => {
        const s = hemel ? 18 : +i.value, y = +o.value, f = S.zicht(s, y), pct = f === 0 ? 0 : f === 1 ? 100 : Math.min(99, Math.max(1, Math.round(100 * f)));
        b.teken(S.breed({ s, y, hemel })); v.teken(S.terugblik({ s, y, hemel }));
        zet('.wie', `je ziet van de ${hemel ? 'zon' : 'lamp'}`); zet('.deel', `${pct} %`); zet('.waar', (f === 0 ? 'de kernschaduw' : f === 1 ? 'het volle licht' : 'de halfschaduw') + (hemel && f < 1 ? `: ${f ? 'gedeeltelijk' : 'totaal'}` : ''));
        zet('.br', `${s} cm`); zet('.ke', `${komma(30 - 1.5 * s, 1)} cm`); zet('.ha', `${komma(1.5 * s, 1)} cm`);
        r.querySelector('.maten').hidden = hemel; r.querySelector('.lampbreedte').hidden = hemel; i.setAttribute('aria-valuetext', `${s} cm`); o.setAttribute('aria-valuetext', `${Math.abs(y)} cm ${y < 0 ? 'onder' : 'boven'} het midden`);
      };
      r.querySelectorAll('[data-t]').forEach(k => k.addEventListener('click', () => { hemel = k.dataset.t === 'zon'; r.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', String(x === k))); teken(); }));
      [i, o].forEach(q => q.addEventListener('input', teken)); i.addEventListener('change', () => { if (+i.value >= 12) gezien(); }); teken();
    },
    toepassing: { vraag: 'Twee kleine lampjes hangen 10 cm boven elkaar. Op 40 cm van de lampjes staat een stuk karton van 20 cm hoog, en op 80 cm een scherm. Het midden van het karton is even hoog als het midden tussen de lampjes. Hoe hoog is de kernschaduw?', eenheid: 'cm', juist: 30, marge: .05,
      tips: [[w => w === 40, 'Zo hoog is de schaduw van één lampje. Helemaal donker is het alleen waar de twee schaduwen elkaar overlappen.'], [w => w === 50, 'Dat is de hele schaduw, met de halfschaduw boven en onder erbij.'], [w => w === 10, 'Zo hoog is één halfschaduw. Hoeveel blijft er dan over voor de kernschaduw?'], [w => w === 20, 'Zo hoog is het karton. Teken de randstralen: ze gaan achter het karton nog verder uit elkaar.']],
      hulp: 'Teken op schaal, met 1 cm voor 10 cm: de twee lampjes, het karton, het scherm en de vier randstralen.', goed: 'Elk lampje geeft een schaduw van 40 cm hoog. De ene ligt 10 cm hoger dan de andere, dus ze overlappen over 40 cm − 10 cm = 30 cm.' },
  });
})();
