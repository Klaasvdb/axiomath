/* Eén proef op het scherm, in vaste stappen: voorspel, doe de proef, vergelijk met je voorspelling, pas toe.
   De proef gaat pas open na een voorspelling, en het oordeel komt pas na de beslissende waarneming. Niets wordt bewaard of verstuurd. */
(function () {
  const T = window.Teken, main = document.querySelector('main'), rust = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${T.defs()}</svg>`);
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; };
  const getal = (s) => { const t = String(s).trim().replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN; };
  const komma = (n, d) => n.toFixed(d).replace('.', ',').replace(/^-/, '−');
  /* p: titel, inleiding, vraag, opties [{ t, uitleg }], juist (index), doe, bouw(lab, gezien), kern, toepassing { vraag, eenheid, juist, marge, tips: [[test, tekst]], goed } */
  function proef(p) {
    const s = el(`<section class="proef"><h2>${p.titel}</h2><p>${p.inleiding}</p>
      <div><p class="stap"><span>1</span>Voorspel</p><p>${p.vraag}</p></div><div class="opties" role="group" aria-label="Je voorspelling">${p.opties.map((o, i) => `<button type="button" aria-pressed="false" data-i="${i}">${o.t}</button>`).join('')}</div>
      <div><p class="stap"><span>2</span>Doe de proef</p><p>${p.doe}</p></div><div class="lab dicht${p.naast === false ? '' : ' naast'}" inert></div>
      <div class="oordeel" role="status" hidden></div>
      <div class="vraag" hidden><p class="stap"><span>4</span>Pas toe</p><p>${p.toepassing.vraag}</p><form novalidate><input inputmode="decimal" autocomplete="off" aria-label="Je antwoord"><span>${p.toepassing.eenheid}</span><button class="hoofd">Controleer</button></form><div class="oordeel" role="status" hidden></div></div></section>`);
    main.append(s);
    const lab = s.querySelector('.lab'), oordeel = s.querySelector('.oordeel'), vraag = s.querySelector('.vraag'), knoppen = [...s.querySelectorAll('.opties button')];
    let keuze = null, klaar = false;
    const gezien = () => {
      if (klaar || keuze === null) return; klaar = true;
      knoppen.forEach(b => { b.disabled = true; });
      const goed = keuze === p.juist;
      oordeel.className = `oordeel ${goed ? 'goed' : 'fout'}`;
      oordeel.innerHTML = `<p class="stap"><span>3</span>Vergelijk</p><p>Je voorspelde: <b>${p.opties[keuze].t}</b>. ${goed ? 'Dat klopt met de proef.' : 'De proef toont iets anders.'} ${p.opties[keuze].uitleg}</p><p>${p.kern}</p>`;
      oordeel.hidden = false; vraag.hidden = false;
    };
    knoppen.forEach((b, i) => b.addEventListener('click', () => { keuze = i; knoppen.forEach((x, j) => x.setAttribute('aria-pressed', String(i === j))); lab.classList.remove('dicht'); lab.inert = false; }));
    p.bouw(lab, gezien);
    const t = p.toepassing, uit = vraag.querySelector('.oordeel'), veld = vraag.querySelector('input'); let pogingen = 0;
    vraag.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault(); const w = getal(veld.value); uit.hidden = false;
      if (Number.isNaN(w)) { uit.className = 'oordeel'; uit.textContent = 'Typ een getal, bijvoorbeeld 1,5.'; return; }
      if (Math.abs(w - t.juist) <= t.marge + 1e-9) { uit.className = 'oordeel goed'; uit.innerHTML = `<p><b>Juist.</b> ${t.goed}</p>`; return; }
      pogingen++; const tip = t.tips.find(([f]) => f(w));
      uit.className = 'oordeel fout'; uit.innerHTML = `<p><b>Nog niet.</b> ${tip ? tip[1] : t.hulp}</p>${pogingen > 1 ? `<p>Antwoord: ${t.goed}</p>` : ''}`;
    });
    return s;
  }
  const beeld = (b, h, titel) => { const d = el('<div class="beeld"></div>'); return { el: d, teken: (s) => { d.innerHTML = T.svg(b, h, s, titel); } }; };
  /* Laat f lopen van 0 tot 1 (of verder met een veer die uitdempt) */
  function beweeg(ms, f, klaar) {
    if (rust) { f(1); if (klaar) klaar(); return () => {}; }
    let stop = false; const t0 = performance.now();
    requestAnimationFrame(function stap(t) { if (stop) return; const x = Math.min(1, Math.max(0, (t - t0) / ms)); f(x); if (x < 1) requestAnimationFrame(stap); else if (klaar) klaar(); });
    return () => { stop = true; };
  }
  window.Proef = { proef, el, beeld, beweeg, komma };
})();
