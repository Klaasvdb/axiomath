/* De proeven bij Krachten, hoofdstuk 1: Verken (een veerunster tussen twee mensen) en de resulterende kracht. */
(function () {
  const { proef, el, beeld, beweeg, komma } = window.Proef, S = window.Krachten, T = window.Teken;

  proef({
    titel: 'Trekken aan een veerunster',
    inleiding: 'Een veerunster hangt vast aan een muur. Noor trekt met 6 N, en de veerunster wijst 6 N aan. Nu neemt Sem de plaats van de muur in. Noor en Sem trekken elk met 6 N.',
    vraag: 'Wat wijst de veerunster nu aan?',
    opties: [{ t: '0 N', uitleg: 'De krachten heffen elkaar op, en daarom blijft de veerunster hangen. Maar haar veer wordt wel uitgerekt.' }, { t: '6 N', uitleg: 'Sem doet precies wat de muur deed.' }, { t: '12 N', uitleg: 'Je telde de twee krachten op. Maar met de muur waren er ook al twee krachten: de muur trekt terug met 6 N.' }],
    juist: 1, doe: 'Kies wie er links trekt en hoe hard Noor trekt. Zet Sem aan het werk bij 6 N.',
    kern: 'De veerunster staat stil, dus er wordt aan beide kanten <b>even hard</b> getrokken. Een muur trekt net zo goed als een mens.',
    bouw(lab, gezien) {
      const b = beeld(530, 136, 'Een veerunster waar aan twee kanten aan getrokken wordt'), r = el(`<div class="rechts"><div class="opties" role="group" aria-label="Wie trekt links?"><button type="button" data-t="muur" aria-pressed="true">muur</button><button type="button" data-t="sem" aria-pressed="false">Sem</button></div>
        <label class="schuif">Noor trekt<input type="range" min="0" max="10" step="1" value="3"></label><div class="meet"><div><span class="wie">muur trekt</span><b class="l"></b></div><div><span>veerunster</span><b class="F"></b></div><div><span>Noor trekt</span><b class="n"></b></div></div></div>`);
      lab.append(b.el, r); const i = r.querySelector('input'); let t = 'muur';
      const teken = () => { const F = +i.value; b.teken(T.g(S.unsterproef(F, t), 'translate(14 -10)')); r.querySelector('.wie').textContent = t === 'muur' ? 'muur trekt' : 'Sem trekt'; ['l', 'F', 'n'].forEach(k => { r.querySelector('.' + k).textContent = `${F} N`; }); };
      const kijk = () => { if (t === 'sem' && +i.value === 6) gezien(); };
      r.querySelectorAll('[data-t]').forEach(k => k.addEventListener('click', () => { t = k.dataset.t; r.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', String(x === k))); teken(); kijk(); }));
      i.addEventListener('input', teken); i.addEventListener('change', kijk); teken();
    },
    toepassing: { vraag: 'Twee veerunsters zijn in elkaar gehaakt en hangen stil. Op de ene lees je 4,5 N af. Wat wijst de andere aan?', eenheid: 'N', juist: 4.5, marge: .001,
      tips: [[w => w === 9, 'Je telde op. Kijk naar de plaats waar de haken in elkaar zitten: die staat stil.'], [w => w === 0, 'Aan de tweede veerunster wordt ook getrokken, dus haar veer rekt uit.'], [w => w === 2.25, 'De kracht wordt niet verdeeld. Elke veerunster voelt de hele kracht.']],
      hulp: 'De plaats waar de haken in elkaar zitten, staat stil. Wat weet je dan over de krachten links en rechts?', goed: 'Alles staat stil, dus beide wijzen 4,5 N aan.' },
  });

  proef({
    titel: 'Waarheen rijdt het karretje?', inleiding: 'Aan een karretje wordt links getrokken met 4 N en rechts met 2 N. Je houdt het vast. De wrijving verwaarlozen we.',
    vraag: 'Wat gebeurt er als je het loslaat?',
    opties: [{ t: 'Het rijdt naar links', uitleg: 'Links is de kracht het grootst. Er blijft 4 N − 2 N = 2 N naar links over.' }, { t: 'Het rijdt naar rechts', uitleg: 'De resulterende kracht heeft de zin van de grootste kracht, en die wijst naar links.' }, { t: 'Het blijft staan', uitleg: 'Dat kan alleen als de krachten links en rechts even groot zijn.' }],
    juist: 0, doe: 'Laat het karretje los. Verander daarna de krachten en zoek evenwicht.',
    kern: 'Bij een tegengestelde zin trek je de groottes af. De <b>resulterende kracht</b> heeft de zin van de grootste kracht. Is ze nul, dan is het karretje in <b>evenwicht</b>.', naast: false,
    bouw(lab, gezien) {
      const b = beeld(790, 104, 'Een karretje tussen twee veerunsters'), r = el(`<div class="rechts"><label class="schuif">Links<input class="a" type="range" min="0" max="5" step="0.5" value="4"></label><label class="schuif">Rechts<input class="b" type="range" min="0" max="5" step="0.5" value="2"></label>
        <button type="button" class="hoofd">Laat los</button><div class="meet"><div><span>links</span><b class="l"></b></div><div><span>rechts</span><b class="r"></b></div><div><span>resulterend</span><b class="s"></b></div></div></div>`);
      lab.append(b.el, r); const L = r.querySelector('.a'), R = r.querySelector('.b'), k = r.querySelector('.hoofd'), uit = r.querySelector('.s'); let stop = () => {};
      const teken = (dx = 0) => { const a = +L.value, c = +R.value; b.teken(T.g(S.kartussen(a, c, { dx }), 'translate(62 -72)')); r.querySelector('.l').textContent = `${komma(a, 1)} N`; r.querySelector('.r').textContent = `${komma(c, 1)} N`; };
      const res = () => { const v = +R.value - +L.value; return v === 0 ? '0 N: evenwicht' : `${komma(Math.abs(v), 1)} N naar ${v > 0 ? 'rechts' : 'links'}`; };
      [L, R].forEach(i => i.addEventListener('input', () => { stop(); uit.textContent = '?'; teken(); }));
      k.addEventListener('click', () => { stop(); const v = +R.value - +L.value, eerste = L.value === '4' && R.value === '2'; stop = beweeg(900, x => teken(v * 11 * x * x), () => { uit.textContent = res(); if (eerste) gezien(); }); });
      uit.textContent = '?'; teken();
    },
    toepassing: { vraag: 'Links trekken twee touwen, met 2,5 N en 4,0 N. Rechts trekt één touw met 5,0 N. Hoeveel newton moet er rechts nog bij voor evenwicht?', eenheid: 'N', juist: 1.5, marge: .001,
      tips: [[w => w === 6.5, 'Dat is de kracht naar links. Trek af wat er rechts al is.'], [w => w === 11.5, 'Je telde alles op. Links en rechts werken elkaar tegen.'], [w => w === 1, 'Je vergat het touw van 2,5 N.']],
      hulp: 'Tel eerst de twee krachten naar links op. Vergelijk dat met rechts.', goed: 'Links: 2,5 N + 4,0 N = 6,5 N. Rechts is er al 5,0 N, dus er moet 1,5 N bij.' },
  });
})();
