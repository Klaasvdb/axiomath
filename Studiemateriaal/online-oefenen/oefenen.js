/* De oefenpagina: kies hoofdstukken, krijg een reeks van tien vragen. Na een fout: uitleg en een nieuwe poging, en pas na
   de tweede fout het antwoord. Een vraag die fout ging, komt achteraan in de reeks één keer terug. */
(function () {
  const AX = window.Axiomath, { wiskunde, voortgang, bewaar, $, $$ } = AX, app = $('#app');
  const AANTAL = 10, KLEUR = { 'Reële getallen': 1, 'Eerstegraadsvergelijkingen': 3, 'Functies': 2, 'Stelsels': 4, 'Driehoeksmeting': 0 };
  const alles = window.OEFENEN.flatMap(c => c.hoofdstukken.map(h => ({ ...h, cursus: c.titel, sleutel: `${c.titel}/${h.nr}` })));
  const schud = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const kan = v => voortgang[v.id] === 1;

  function start() {
    document.body.dataset.h = 0;
    app.innerHTML = `<section class="blok"><h1>Wat wil je oefenen?</h1><p>Kies een hoofdstuk voor een reeks van tien vragen. Of vink er een paar aan en oefen ze door elkaar: dat is moeilijker, maar je onthoudt het langer.</p></section>
      ${window.OEFENEN.map(c => `<section class="cursus" data-h="${KLEUR[c.titel]}"><h2>${c.titel}</h2><ul>${c.hoofdstukken.map(h => {
        const juist = h.vragen.filter(kan).length, k = `${c.titel}/${h.nr}`;
        return `<li><label><input type="checkbox" value="${k}"><span class="sr">Kies ${h.titel} voor een gemengde reeks</span></label><button type="button" data-k="${k}"><b>${h.nr}</b><span>${wiskunde(h.titel)}</span><em>${juist} van ${h.vragen.length} gelukt</em></button></li>`;
      }).join('')}</ul></section>`).join('')}
      <div class="mengbalk"><button type="button" class="knop" disabled>Oefen door elkaar</button><span>Vink minstens twee hoofdstukken aan</span></div>
      <p class="klein">Je voortgang blijft in deze browser. We bewaren niets over jou. <button type="button" class="knop-tekst" id="wis">Wis mijn voortgang</button></p>`;
    $$('[data-k]', app).forEach(b => b.addEventListener('click', () => reeks([b.dataset.k])));
    const knop = $('.mengbalk .knop', app), gekozen = () => $$('input:checked', app).map(i => i.value);
    app.onchange = () => { const n = gekozen().length; knop.disabled = n < 2; $('.mengbalk span', app).textContent = n < 2 ? 'Vink minstens twee hoofdstukken aan' : `${n} hoofdstukken gekozen`; };
    knop.addEventListener('click', () => reeks(gekozen()));
    $('#wis').addEventListener('click', () => { if (confirm('Je voortgang in deze browser wissen?')) { Object.keys(voortgang).forEach(k => delete voortgang[k]); bewaar(); start(); } });
    scrollTo(0, 0);
  }

  /* Eerst wat nog niet lukte. Eén hoofdstuk: van basis naar moeilijker. Meer: om beurten een hoofdstuk, dan door elkaar. */
  function kies(sleutels) {
    const potten = sleutels.map(k => { const h = alles.find(x => x.sleutel === k);
      const l = schud(h.vragen).map(v => ({ ...v, hs: h })); return [...l.filter(v => !kan(v)), ...l.filter(kan)]; });
    const uit = [];
    for (let i = 0; uit.length < AANTAL && potten.some(p => p.length > i); i++) for (const p of potten) if (p[i] && uit.length < AANTAL) uit.push(p[i]);
    return potten.length > 1 ? schud(uit) : uit.sort((a, b) => a.n - b.n || a.s - b.s);
  }

  function reeks(sleutels) {
    app.onchange = null;  // de vinkjes van het startscherm
    const lijst = kies(sleutels), eerste = lijst.length, staat = lijst.map(() => '');
    let i = 0;
    const volgende = () => { i++; if (i < lijst.length) toon(); else einde(sleutels, staat.slice(0, eerste), lijst.length - eerste, staat.slice(eerste).filter(s => s === 'goed').length); };
    function toon() {
      const v = lijst[i], terug = i >= eerste, c = v.c;
      let pogingen = 0;
      document.body.dataset.h = KLEUR[v.hs.cursus];
      app.innerHTML = `<div class="stand" role="img" aria-label="Vraag ${i + 1} van ${lijst.length}">${lijst.map((_, k) => `<i class="${k === i ? 'nu' : staat[k]}"></i>`).join('')}</div>
        <article class="blok vraag"><p class="waar">${sleutels.length > 1 && !terug ? 'Door elkaar' : `${v.hs.cursus} · ${wiskunde(v.hs.titel)}`}${terug ? ' · nog eens' : ''}</p>
        ${v.o ? `<div class="opgave">${wiskunde(v.o)}</div>` : ''}${v.d ? `<div class="deel">${wiskunde(v.d)}</div>` : ''}
        <form novalidate>${c.keuze ? `<div class="keuzes">${c.keuze.map((k, n) => `<button type="button" class="knop-keuze" data-n="${n}">${wiskunde(k)}</button>`).join('')}</div>`
          : `${c.vrij ? '<p class="klein">De volgorde maakt niet uit.</p>' : ''}<div class="velden">${(c.uitdr != null ? [{ label: `Uitdrukking${c.letters && c.letters.length ? ` in ${c.letters.join(', ')}` : ''}` }] : c.velden.map((f, n) => ({ ...f, label: c.velden.length > 1 ? `${n + 1}e waarde` : 'Antwoord' })))
            .map(f => `<label class="${c.uitdr != null ? 'breed' : ''}"><span>${f.label}</span><input autocomplete="off" autocapitalize="off" spellcheck="false">${f.eenheid ? `<em>${f.eenheid}</em>` : ''}</label>`).join('')}</div>`}
        <div class="melding" role="status" hidden></div>
        <div class="acties">${c.keuze ? '' : '<button class="knop" type="submit">Controleer</button>'}<button type="button" class="knop" id="verder" hidden>${i + 1 < lijst.length ? 'Volgende vraag' : 'Naar het overzicht'}</button><button type="button" class="knop-tekst" id="stop">Stop</button></div></form></article>`;
      const m = $('.melding', app), verder = $('#verder'), controleer = $('[type=submit]', app), invoer = $$('input', app);
      if (!c.keuze) $('.velden', app).after(AX.tekenbalk(invoer));
      const meld = (soort, tekst) => { m.hidden = false; m.className = 'melding ' + soort; m.innerHTML = tekst; };
      const oplossing = () => `<div class="oplossing"><b>Antwoord</b> ${wiskunde(v.a)}${v.u ? `<details><summary>Uitwerking</summary>${wiskunde(v.u)}</details>` : ''}</div>`;
      function klaar(goed) {
        staat[i] = goed ? 'goed' : 'fout';
        if (goed && pogingen === 0) { voortgang[v.id] = 1; bewaar(); }
        if (!goed || pogingen) { if (!goed) { delete voortgang[v.id]; bewaar(); } if (!terug) { lijst.push(v); staat.push(''); } }
        invoer.forEach(x => { x.readOnly = true; }); $$('.knop-keuze', app).forEach(b => { b.disabled = true; });
        if (controleer) controleer.hidden = true;
        verder.textContent = i + 1 < lijst.length ? 'Volgende vraag' : 'Naar het overzicht';
        verder.hidden = false; verder.focus({ preventScroll: true });
      }
      function verwerk(u) {
        if (u.staat === 'onleesbaar') return meld('let', c.uitdr != null ? 'Dat kan ik niet lezen. Typ bijvoorbeeld 2x + 3 of -x/2.' : 'Dat kan ik niet lezen. Typ een getal, bijvoorbeeld 4,5 of 3/4 of 2√3.');
        if (u.staat === 'afgerond') return meld('let', u.reden);  // geen denkfout, dus geen poging kwijt
        if (u.staat === 'goed') { meld('goed', `<b>Juist.</b> ${u.opmerking && u.opmerking !== 'Juist.' ? u.opmerking : ''}`); return klaar(true); }
        const tip = u.uitleg ? wiskunde(u.uitleg) : '';
        if (pogingen === 0 && !(c.keuze && c.keuze.length === 2)) {
          pogingen++; meld('fout', `<b>Nog niet.</b> ${tip || 'Kijk je berekening na: het teken, de volgorde van de bewerkingen, en wat precies gevraagd is.'} <span>Probeer nog eens.</span>`);
          const f = $('input.fout', app) || invoer[0]; if (f) { f.focus(); f.select(); }
        } else { meld('fout', `<b>Dit was het niet.</b> ${tip}${oplossing()}<p>Deze vraag komt ${terug ? 'later terug in een nieuwe reeks' : 'straks nog eens terug'}.</p>`); klaar(false); }
      }
      $('form', app).addEventListener('submit', e => { e.preventDefault(); if (c.keuze || controleer.hidden) return;
        const u = AX.kijkNa(c, invoer.map(x => x.value)); invoer.forEach((x, n) => { x.className = u.velden[n] || ''; }); verwerk(u); });
      $$('.knop-keuze', app).forEach(b => b.addEventListener('click', () => { const u = AX.kijkKeuze(c, +b.dataset.n); b.classList.add(u.staat === 'goed' ? 'goed' : 'fout'); if (u.staat !== 'goed') b.disabled = true; verwerk(u); }));
      verder.addEventListener('click', volgende); $('#stop').addEventListener('click', start);
      scrollTo(0, 0); if (invoer[0] && matchMedia('(hover: hover)').matches) invoer[0].focus({ preventScroll: true });
    }
    toon();
  }

  function einde(sleutels, eerste, terug, hersteld) {
    const goed = eerste.length - terug;
    app.innerHTML = `<section class="blok"><h1>${goed} van de ${eerste.length} meteen juist</h1>
      <p>${terug ? `${terug === 1 ? 'Eén vraag kwam' : `${terug} vragen kwamen`} nog eens terug, en daarvan ${hersteld === 1 ? 'lukte er 1' : `lukten er ${hersteld}`}.` : 'Alles lukte van de eerste keer.'}</p>
      <p>Oefen dit hoofdstuk over een week nog eens. Dan merk je wat echt blijft hangen.</p>
      <div class="acties"><button type="button" class="knop" id="nog">Nog tien vragen</button><button type="button" class="knop-licht" id="terug">Kies iets anders</button></div></section>`;
    $('#nog').addEventListener('click', () => reeks(sleutels)); $('#terug').addEventListener('click', start); scrollTo(0, 0);
  }
  start();
})();
