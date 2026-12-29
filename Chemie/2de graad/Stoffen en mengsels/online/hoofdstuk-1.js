/* De proeven bij Stoffen en mengsels, hoofdstuk 1: harder koken (met en zonder zout) en melk onder de microscoop. */
(function () {
  const { proef, el, beeld, komma } = window.Proef, S = window.Mengsels, T = window.Teken;
  /* 100 g vloeistof van 92 °C op een plaat van 60 tot 300 W, zonder warmteverlies; met zout: 10 g in 100 g. Geeft de temperatuur na t minuten */
  function temp(t, watt, zout) {
    const P = watt * 60, z = 10 / 58.44, kook = w => { if (!zout) return 100; const m = z / (w / 1000); return 100 + 1.024 * m * (.9 + .05 * m); };
    const w0 = zout ? 90 : 100, t0 = (kook(w0) - 92) * 100 * (zout ? 3.9 : 4.18) / P;
    if (t <= t0) return { T: 92 + (kook(w0) - 92) * t / t0, kookt: false };
    return { T: kook(Math.max(30, w0 - (t - t0) * P / 2257)), kookt: true };
  }

  proef({
    titel: 'Harder koken', inleiding: 'Een beker water kookt zachtjes op een lage stand. De thermometer wijst 100 °C aan. Je draait de plaat op de hoogste stand, en het water kookt hevig.',
    vraag: 'Wat doet de temperatuur van het water?',
    opties: [{ t: 'Ze stijgt boven 100 °C', uitleg: 'Dat denken veel mensen. Maar kokend water gebruikt alle extra warmte om te verdampen.' }, { t: 'Ze blijft 100 °C', uitleg: 'De extra warmte zorgt alleen dat het water sneller verdampt.' }, { t: 'Ze daalt een beetje', uitleg: 'Verdampen kost warmte, maar de plaat levert precies die warmte.' }],
    juist: 1, doe: 'Kook eerst zuiver water op de hoogste stand (5). Probeer daarna zout water.',
    kern: 'Een <b>zuivere stof</b> kookt bij een vaste temperatuur: het <b>kookpunt</b>. Een <b>mengsel</b> zoals zout water kookt meestal over een reeks temperaturen: het <b>kooktraject</b>.',
    bouw(lab, gezien) {
      const b = beeld(250, 300, 'Een beker op een kookplaat met een thermometer'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Vloeistof"><button type="button" data-z="0" aria-pressed="true">zuiver water</button><button type="button" data-z="1" aria-pressed="false">zout water</button></div>
        <label class="schuif">Stand van de plaat<input type="range" min="1" max="5" step="1" value="2"></label><button type="button" class="hoofd">Kook 5 minuten</button><div class="grafiek"></div><div class="meet"><div><span>tijd</span><b class="t"></b></div><div><span>temperatuur</span><b class="T"></b></div></div></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'), gr = r.querySelector('.grafiek'); let zout = 0, stop = () => {}, oud = [];
      const X = t => 44 + t * 48, Y = c => 150 - (c - 90) * 9.4, punten = (w, z, tot) => Array.from({ length: Math.round(tot * 20) + 1 }, (_, k) => `${k ? 'L' : 'M'}${T.r1(X(k / 20))} ${T.r1(Y(temp(k / 20, w, z).T))}`).join('');
      const teken = t => {
        const w = +i.value * 60, u = temp(t, w, zout);
        b.teken(S.kookproef(26, 242, { vuur: i.value / 5, kookt: t > 0 && u.kookt, bel: (t * 3) % 1, f: .45 + (u.T - 92) * .035, temp: '' }));
        let s = [92, 96, 100, 104].map(c => `<path d="M44 ${Y(c)}H290" stroke="${T.INKT}" stroke-opacity=".18"/>` + T.tekst(38, Y(c) + 5, c, { maat: 13, anker: 'end' })).join('') + [1, 2, 3, 4, 5].map(m => T.tekst(X(m), 168, m, { maat: 13 })).join('') + `<path d="M44 8V150H296" fill="none" stroke="${T.INKT}" stroke-width="1.3"/>` + T.tekst(50, 14, '°C', { maat: 13, anker: 'start' }) + T.tekst(292, 186, 'tijd (min)', { maat: 13, anker: 'end' });
        s += oud.map(([a, z]) => `<path d="${punten(a, z, 5)}" fill="none" stroke="#8996A1" stroke-width="2"${z ? '' : ' stroke-dasharray="6 4"'}/>`).join('') + (t > 0 ? `<path d="${punten(w, zout, t)}" fill="none" stroke="${T.KRACHT}" stroke-width="3"${zout ? '' : ' stroke-dasharray="7 4"'}/>` : '');
        gr.innerHTML = T.svg(300, 192, s, 'De temperatuur tijdens het koken'); r.querySelector('.t').textContent = `${komma(t, 1)} min`; r.querySelector('.T').textContent = `${komma(u.T, 1)} °C`;
      };
      let laatste = null; const nieuw = () => { stop(); if (laatste) { oud = [laatste]; laatste = null; } teken(0); };
      r.querySelectorAll('[data-z]').forEach(k => k.addEventListener('click', () => { zout = +k.dataset.z; r.querySelectorAll('[data-z]').forEach(x => x.setAttribute('aria-pressed', String(x === k))); nieuw(); }));
      i.addEventListener('input', nieuw);
      r.querySelector('.hoofd').addEventListener('click', () => { nieuw(); const w = +i.value, z = zout; stop = window.Proef.beweeg(3200, x => teken(Math.max(.05, 5 * x)), () => { laatste = [w * 60, z]; if (w === 5 && !z) gezien(); }); });
      teken(0);
    },
    toepassing: { vraag: 'Ethanol kookt bij 78 °C. Een buisje met zuivere ethanol hangt in een warmwaterbad van 95 °C en de ethanol kookt al enkele minuten. Hoe warm is de ethanol?', eenheid: '°C', juist: 78, marge: .5,
      tips: [[w => w === 95, 'Dat is de temperatuur van het bad. Wat doet een kokende zuivere stof met extra warmte?'], [w => w === 100, 'Dat is het kookpunt van water. Kijk naar het kookpunt van ethanol.'], [w => w > 78 && w < 95, 'Een zuivere stof blijft tijdens het koken op één temperatuur.']],
      hulp: 'Zolang een zuivere stof kookt, verandert haar temperatuur niet.', goed: 'De ethanol blijft op haar kookpunt, 78 °C, tot alles verdampt is.' },
  });

  proef({
    titel: 'Is melk homogeen?', inleiding: 'Limonade is overal roze, en melk is overal wit. Een mengsel is homogeen als je ook met een microscoop geen aparte delen ziet.',
    vraag: 'Is melk homogeen of heterogeen?',
    opties: [{ t: 'Homogeen', uitleg: 'Met het blote oog lijkt dat zo. De microscoop toont vetdruppels in water.' }, { t: 'Heterogeen', uitleg: 'Je ziet vetdruppels in water: melk is een emulsie.' }],
    juist: 1, doe: 'Kies een drank en vergroot tot 400 keer.',
    kern: 'Limonade blijft ook bij 400× overal gelijk: een <b>oplossing</b>. Melk is <b>heterogeen</b>: een <b>emulsie</b>. Een troebele vloeistof is nooit homogeen.',
    bouw(lab, gezien) {
      const b = beeld(440, 246, 'Een glas met daarnaast het beeld in de microscoop'), G = [1, 40, 100, 400], r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Drank"><button type="button" data-s="limonade" aria-pressed="true">limonade</button><button type="button" data-s="melk" aria-pressed="false">melk</button></div>
        <label class="schuif">Vergroting<input type="range" min="0" max="3" step="1" value="0"></label><div class="meet"><div><span>vergroting</span><b class="g"></b></div><div><span>je ziet</span><b class="z"></b></div></div></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'); let s = 'limonade';
      const teken = () => { const v = G[+i.value]; b.teken(S.zoomproef(s, v)); r.querySelector('.g').textContent = `${v}×`; r.querySelector('.z').textContent = s === 'melk' && v >= 100 ? (v === 400 ? 'vetdruppels' : 'stipjes') : 'alles gelijk'; };
      const kijk = () => { if (s === 'melk' && +i.value === 3) gezien(); };
      r.querySelectorAll('[data-s]').forEach(k => k.addEventListener('click', () => { s = k.dataset.s; r.querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', String(x === k))); teken(); kijk(); }));
      i.addEventListener('input', teken); i.addEventListener('change', kijk); teken();
    },
    toepassing: { vraag: 'Een vetdruppel is 0,004 mm breed. Hoeveel millimeter breed lijkt hij bij een vergroting van 400 keer?', eenheid: 'mm', juist: 1.6, marge: .001,
      tips: [[w => w === 16 || w === .16, 'Bijna: kijk de plaats van de komma na.'], [w => w === .00001 || w === 100000, 'Vergroten is vermenigvuldigen, niet delen.']],
      hulp: 'Vermenigvuldig de echte breedte met de vergroting.', goed: '0,004 mm · 400 = 1,6 mm. Zonder microscoop zie je zo’n druppel niet.' },
  });
})();
