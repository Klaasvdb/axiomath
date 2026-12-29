/* Stap-voor-stap-voorbeelden, oefenkaarten, Nu jij, en het schema Fout? Herhaal. */
(function () {
  const AX = window.Axiomath;
  const { wiskunde, tex, voortgang, bewaar, $, $$ } = AX;
  const rust = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- een antwoord lezen ------------------------------------------------------------------- */
  /* Een kleine rekenmachine voor wat de leerling typt, en voor nakijken.uitdr uit de bank. Dezelfde namen en
     dezelfde betekenis als de rekenaar van Opmaak/controleer-bank.py: in de bank is log de natuurlijke logaritme, net als ln.
     Wat de leerling typt, leest het zoals op school (leerling: true): log en log10( zijn log met grondtal 10, ln is ln,
     log_2(x), log_{2} x en log2(x) zijn log met grondtal 2. Een getal als 1.2e-7 is wetenschappelijke notatie, zoals in Python. Extra voor de leerling: impliciet vermenigvuldigen (2x, xe^x, 2sin x), functies zonder haakjes (sin 2x is
     sin(2x), ln x^2 is ln(x^2), sin x cos x is sin(x)·cos(x)), sin^2 x, |x|, π, √, ², decimale komma, x = ... */
  const FUNCTIES = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, log: Math.log, ln: Math.log, sqrt: Math.sqrt, abs: Math.abs,
  };
  const CONSTANTEN = { pi: Math.PI, e: Math.E };
  const GRIEKS = { 'θ': 'theta', 'δ': 'delta', 'α': 'alpha', 'β': 'beta', 'φ': 'phi', 'ω': 'omega', 'μ': 'mu', 'σ': 'sigma', 'τ': 'tau', 'ρ': 'rho', 'λ': 'lam' };
  const LEES = 'Dat kan ik niet lezen.';
  class Onleesbaar extends Error {}

  /* Een macht. Een negatief grondtal met exponent p/q, q oneven, geeft de reële wortel: x^(1/3) voor x < 0. */
  function macht(b, p) {
    const w = Math.pow(b, p);
    if (!isNaN(w) || !(b < 0) || !isFinite(p)) return w;
    for (let q = 3; q <= 15; q += 2) {
      const t = p * q;
      if (Math.abs(t - Math.round(t)) < 1e-9) return (Math.round(t) % 2 ? -1 : 1) * Math.pow(-b, p);
    }
    return NaN;
  }

  function normaliseer(ruw, eenheid, leerling) {
    let s = String(ruw).trim();
    if (eenheid) s = s.replace(new RegExp('\\s*' + eenheid.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'i'), '');
    s = s.replace(/≈/g, '=');
    s = s.slice(s.lastIndexOf('=') + 1);  // x = 3, f'(x) = 2x
    s = s.replace(/π/g, 'pi').replace(/[−–]/g, '-').replace(/[×·∙]/g, '*').replace(/\*\*/g, '^').replace(/:/g, '/')
      .replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/,/g, '.').replace(/[[{]/g, '(').replace(/[\]}]/g, ')')
      .replace(/[θδαβφωμστρλ]/g, g => GRIEKS[g]);
    if (leerling) {  // een grondtal: log_2, log_{2}, log_(2), en log2( of log10( vlak voor een haakje
      s = s.replace(/log_\(?(\d+(?:\.\d+)?)\)?/gi, 'log_$1').replace(/log(\d+(?:\.\d+)?)(?=\s*\()/gi, 'log_$1');
    }
    return s.replace(/\s+/g, '');
  }

  /* De langste naam die op plaats i begint: een functie, een constante of een van de letters. */
  const LEERLING = { ...FUNCTIES, log: Math.log10 };
  function naamOp(s, i, letters, leerling) {
    let best = null;
    const kandidaat = (lengte, token, voorrang) => {
      if (!best || lengte > best.lengte || (lengte === best.lengte && voorrang > best.voorrang)) best = { lengte, token, voorrang };
    };
    const klein = s.toLowerCase();
    const functies = leerling ? LEERLING : FUNCTIES;
    for (const n in functies) if (klein.startsWith(n, i)) kandidaat(n.length, { t: 'functie', f: functies[n] }, 1);
    const grondtal = leerling && /^log_(\d+(?:\.\d+)?)/i.exec(s.slice(i));
    if (grondtal) { const b = Math.log(+grondtal[1]); kandidaat(grondtal[0].length, { t: 'functie', f: x => Math.log(x) / b }, 4); }
    for (const n in CONSTANTEN) if (klein.startsWith(n, i)) kandidaat(n.length, { t: 'getal', w: CONSTANTEN[n], constante: true }, 1);
    for (const n of letters) {
      if (s.startsWith(n, i)) kandidaat(n.length, { t: 'letter', naam: n }, 3);
      else if (klein.startsWith(n.toLowerCase(), i) && letters.filter(m => m.toLowerCase() === n.toLowerCase()).length === 1) kandidaat(n.length, { t: 'letter', naam: n }, 2);
    }
    return best;
  }

  function tokens(s, letters, leerling) {
    const uit = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      const g = /^(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/.exec(s.slice(i));  // 1.2e-7 zoals in Python; 2e^x is 2·e^x
      if (g) { uit.push({ t: 'getal', w: parseFloat(g[0]) }); i += g[0].length; continue; }
      if ('+-*/^()|'.includes(c)) { uit.push({ t: c }); i++; continue; }
      if (/[A-Za-z_]/.test(c)) {
        const n = naamOp(s, i, letters, leerling);
        if (!n) {
          throw new Onleesbaar(letters.length ? `Ik ken „${c}” hier niet: gebruik alleen ${letters.join(', ')}.`
            : `Ik ken „${c}” hier niet: typ een getal, zoals 4,5 of 9pi/2 of 3/4.`);
        }
        uit.push(n.token); i += n.lengte; continue;
      }
      throw new Onleesbaar(LEES);
    }
    return uit;
  }

  /* Ontleedt de tokens tot een functie van een punt ({x: 1.3}). */
  function ontleed(lijst) {
    let i = 0, abs = 0;
    const kijk = () => lijst[i] && lijst[i].t;
    const neem = t => { if (kijk() !== t) throw new Onleesbaar(LEES); i++; };
    const begint = t => t === 'getal' || t === 'letter' || t === 'functie' || t === '(' || (t === '|' && abs === 0);
    const naNaam = () => kijk() === 'letter' || (kijk() === 'getal' && lijst[i].constante);
    function som() {
      let w = term();
      while (kijk() === '+' || kijk() === '-') {
        const plus = lijst[i++].t === '+', a = w, b = term();
        w = plus ? p => a(p) + b(p) : p => a(p) - b(p);
      }
      return w;
    }
    function term() {
      let w = teken();
      for (;;) {
        const t = kijk();
        if (t === '*' || t === '/') {
          i++;
          const a = w, b = teken();
          w = t === '*' ? p => a(p) * b(p) : p => a(p) / b(p);
          if (t === '/' && begint(kijk())) throw new Onleesbaar('Zet haakjes: na / weet ik niet waar de noemer stopt. Schrijf bijvoorbeeld 1/(2x) of (1/2)x.');
        } else if (begint(t)) {
          if (t === 'getal' && !lijst[i].constante) throw new Onleesbaar(LEES);  // x2, (x+1)2
          const a = w, b = machtVan();
          w = p => a(p) * b(p);
        } else return w;
      }
    }
    function teken() {
      if (kijk() === '-') { i++; const a = teken(); return p => -a(p); }
      if (kijk() === '+') { i++; return teken(); }
      return machtVan();
    }
    function machtVan() {
      const b = atoom();
      if (kijk() !== '^') return b;
      i++;
      const kaal = kijk() !== '(';
      const e = teken();
      if (kaal && (kijk() === 'letter' || (kijk() === 'getal' && !lijst[i].constante))) {
        throw new Onleesbaar('Zet haakjes rond de exponent: e^(2x) of e^2·x.');  // e^2x
      }
      return p => macht(b(p), e(p));
    }
    function atoom() {
      const t = lijst[i];
      if (!t) throw new Onleesbaar(LEES);
      if (t.t === 'getal') { i++; const w = t.w; return () => w; }
      if (t.t === 'letter') { i++; const n = t.naam; return p => p[n]; }
      if (t.t === '(') { i++; const w = som(); neem(')'); return w; }
      if (t.t === '|' && abs === 0) { i++; abs++; const w = som(); neem('|'); abs--; return p => Math.abs(w(p)); }
      if (t.t === 'functie') return functie();
      throw new Onleesbaar(LEES);
    }
    function functie() {
      const f = lijst[i++].f;
      let m = null;
      if (kijk() === '^') { i++; m = atoom(); }  // sin^2 x
      let arg;
      if (kijk() === '(' || f === Math.sqrt) arg = atoom();  // √2x is √2 · x
      else {
        arg = machtVan();  // sin 2x, ln x^2: het argument loopt tot een bewerking, een haakje of een functie
        while (naNaam()) {
          if (lijst[i].w === Math.E) throw new Onleesbaar('Zet haakjes rond het argument van de functie: sin(x)e^x of sin(xe^x).');
          const a = arg, b = machtVan();
          arg = p => a(p) * b(p);
        }
      }
      return m ? p => macht(f(arg(p)), m(p)) : p => f(arg(p));
    }
    const w = som();
    if (i !== lijst.length) throw new Onleesbaar(LEES);
    return w;
  }

  /* Leest een antwoord. Geeft { f, decimaal }: f rekent het uit in een punt, decimaal zegt of de leerling een
     gewoon decimaal getal typte (dan krijgt een exact antwoord een opmerking). Gooit Onleesbaar met de reden.
     leerling: true voor wat de leerling typt (log = grondtal 10), anders de schrijfwijze van de bank (log = ln). */
  function lees(ruw, { letters = [], eenheid = '', leerling = false } = {}) {
    const s = normaliseer(ruw, eenheid, leerling);
    if (!s) throw new Onleesbaar('');
    const cijfers = /^[-+]?\d*\.(\d+)$/.exec(s);  // zoveel cijfers na de komma, in een gewoon kommagetal
    return { f: ontleed(tokens(s, letters, leerling)), decimaal: /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s), cijfers: cijfers ? cijfers[1].length : 0 };
  }

  function leesGetal(ruw, eenheid = '') {
    try { return lees(ruw, { eenheid, leerling: true }).f({}); } catch (e) { if (e instanceof Onleesbaar) return NaN; throw e; }
  }

  /* Vaste punten per lijst letters (zoals controleer-bank: willekeurig tussen 0,3 en 2,7), met daarna de gehele
     getallen 1 tot 12 voor rijen als (-1)^n, die tussen de gehele getallen niet bestaan. */
  const PUNTEN = {};
  function punten(letters) {
    const sleutel = letters.join(' ');
    if (PUNTEN[sleutel]) return PUNTEN[sleutel];
    let z = 7;
    const toeval = () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const lijst = [];
    for (let k = 0; k < 40; k++) lijst.push(Object.fromEntries(letters.map(l => [l, 0.3 + 2.4 * toeval()])));
    for (let k = 1; k <= 12; k++) lijst.push(Object.fromEntries(letters.map((l, j) => [l, k + j])));
    return (PUNTEN[sleutel] = lijst);
  }

  /* Zijn twee uitdrukkingen gelijk? Vergelijkt in de punten waar de eerste (het juiste antwoord) bestaat:
     true, false, of null als dat nergens is. Een uitdrukking zonder letters is één punt. */
  function zelfde(juist, ander, letters) {
    let getest = 0;
    for (const p of letters.length ? punten(letters) : [{}]) {
      const a = juist(p);
      if (!isFinite(a)) continue;
      const b = ander(p);
      if (!isFinite(b) || Math.abs(a - b) > 1e-7 * Math.max(1, Math.abs(a), Math.abs(b))) return false;
      if (++getest >= 12) break;
    }
    return getest ? true : null;
  }

  const BANK = {};  // nakijken.uitdr en de foute antwoorden: één keer ontleden
  const uitBank = (tekst, letters) => (BANK[tekst + '|' + letters.join(' ')] ??= lees(tekst, { letters }).f);

  const EXACT = 'Klopt, maar geef ook de exacte waarde.';
  /* Is w de juiste waarde, maar afgerond op minder cijfers dan gevraagd? Dan is het geen denkfout: de leerling krijgt een
     melding en verliest geen poging. Alleen voor een getypt kommagetal, dus 0,86 bij 0,855, maar niet 1 bij 0,855. */
  const isAfgerond = (w, cijfers, waarde) => cijfers > 0 && w !== 0 && w * waarde > 0
    && Math.abs(Math.floor(Math.abs(waarde) * 10 ** cijfers + .5 + 1e-7) / 10 ** cijfers - Math.abs(w)) < 1e-9;
  const eindig = w => Math.abs(w * 1e4 - Math.round(w * 1e4)) < 1e-7;  // hoogstens vier cijfers na de komma: die kan je uitschrijven
  const meldAfgerond = velden => velden.every(v => eindig(v.waarde)) ? 'Bijna: je hebt te veel afgerond. Geef alle decimalen.'
    : 'Bijna: je hebt te veel afgerond. Geef meer decimalen, of de exacte waarde met een breuk of een wortel, zoals 5/3 of 2√3.';
  /* Eén getalveld: { waarde, tol, eenheid, exact }. exact: het antwoord is exact (met π, een breuk of een wortel) en
     waarde is afgerond (tol > 0); een decimaal getal binnen tol is dan goed, met een opmerking. */
  function beoordeel(veld, ruw) {
    let gelezen;
    try { gelezen = lees(ruw, { eenheid: veld.eenheid, leerling: true }); } catch (e) { if (e instanceof Onleesbaar) return { staat: 'onleesbaar', reden: e.message }; throw e; }
    const w = gelezen.f({});
    if (!isFinite(w)) return { staat: 'onleesbaar' };
    const tol = veld.tol ?? 1e-6, d = Math.abs(w - veld.waarde);
    const decimaal = veld.exact && gelezen.decimaal;
    if (d > tol + 1e-9 * Math.max(1, Math.abs(veld.waarde))) return { staat: 'fout', w, cijfers: gelezen.cijfers };
    return decimaal && tol > 0 ? { staat: 'goed', opmerking: EXACT, w } : { staat: 'goed', w };
  }

  /* Koppelt getallen aan velden in eender welke volgorde (volgorde: vrij). Geeft per getal het veld, of -1. */
  function koppel(waarden, velden) {
    const past = (w, v) => Math.abs(w - v.waarde) <= (v.tol ?? 1e-6) + 1e-9 * Math.max(1, Math.abs(v.waarde));
    const bij = velden.map(() => -1);
    const probeer = (i, gezien) => velden.some((v, j) => {
      if (gezien.has(j) || !past(waarden[i], v)) return false;
      gezien.add(j);
      if (bij[j] < 0 || probeer(bij[j], gezien)) { bij[j] = i; return true; }
      return false;
    });
    waarden.forEach((w, i) => { if (isFinite(w)) probeer(i, new Set()); });
    return waarden.map((_, i) => bij.indexOf(i));
  }

  const VORM = { ontbonden: 'ontbonden', uitgewerkt: 'uitgewerkt', product: 'als product', topvorm: 'in de topvorm' };
  /* Kijkt een antwoord na (zonder de pagina): ctrl is de controle uit oefeningen.js, invoer de getypte teksten.
     Geeft { staat: goed | fout | afgerond | onleesbaar, velden: de staat per veld, opmerking, uitleg (bij een gekende fout), reden }. */
  function kijkNa(ctrl, invoer) {
    if (ctrl.uitdr != null) {
      const letters = ctrl.letters || [];
      let student;
      try { student = lees(invoer[0], { letters, leerling: true }).f; } catch (e) {
        if (e instanceof Onleesbaar) return { staat: 'onleesbaar', velden: ['onleesbaar'], reden: e.message };
        throw e;
      }
      if (zelfde(uitBank(ctrl.uitdr, letters), student, letters)) {
        return { staat: 'goed', velden: ['goed'], opmerking: ctrl.vorm ? `Juist, de waarde klopt. Of je het ${VORM[ctrl.vorm] || ctrl.vorm} schreef, kijk je zelf na.` : '' };
      }
      const fout = (ctrl.fouten || []).find(f => zelfde(uitBank(f.antwoord, letters), student, letters));
      return { staat: 'fout', velden: ['fout'], uitleg: fout && fout.uitleg };
    }
    const uitslagen = ctrl.velden.map((v, i) => beoordeel(v, invoer[i]));
    const waarden = uitslagen.map(u => u.w);
    let staten = uitslagen.map(u => u.staat);
    if (ctrl.vrij) {
      const bij = koppel(waarden, ctrl.velden);
      staten = staten.map((s, i) => s === 'onleesbaar' ? s : bij[i] >= 0 ? 'goed' : 'fout');
    }
    const onleesbaar = uitslagen.find(u => u.staat === 'onleesbaar');
    const uit = { velden: staten, opmerking: uitslagen.map(u => u.opmerking).find(Boolean) || '' };
    if (staten.every(s => s === 'goed')) return { ...uit, staat: 'goed' };
    if (onleesbaar) return { ...uit, staat: 'onleesbaar', reden: onleesbaar.reden };
    /* Een gekend fout antwoord: een getal, of een lijst getallen in dezelfde volgorde (of vrij). */
    const fout = (ctrl.fouten || []).find(f => {
      const lijst = [].concat(f.antwoord);
      if (lijst.length !== waarden.length) return false;
      const velden = lijst.map((w, i) => ({ waarde: w, tol: Math.max(ctrl.velden[i].tol ?? 0, 1e-4 * Math.max(1, Math.abs(w))) }));
      return ctrl.vrij ? koppel(waarden, velden).every(j => j >= 0) : velden.every((v, i) => koppel([waarden[i]], [v])[0] === 0);
    });
    if (!fout) {  // is elk veld dat niet goed is, de afgeronde waarde van zijn veld (bij vrij: van een veld dat nog open is)?
      const open = ctrl.vrij ? (bij => ctrl.velden.filter((_, j) => !bij.includes(j)))(koppel(waarden, ctrl.velden)) : null, te = [];
      const rond = staten.map((s, i) => {
        if (s === 'goed') return s;
        const over = open || [ctrl.velden[i]], j = over.findIndex(v => isAfgerond(waarden[i], uitslagen[i].cijfers, v.waarde));
        if (j < 0) return 'fout';
        te.push(...over.splice(j, 1));
        return 'afgerond';
      });
      if (!rond.includes('fout')) return { ...uit, velden: rond, staat: 'afgerond', reden: meldAfgerond(te) };
    }
    return { ...uit, staat: 'fout', uitleg: fout && fout.uitleg };
  }

  /* Een meerkeuzevraag: k is het nummer van de gekozen knop. */
  function kijkKeuze(ctrl, k) {
    const fout = (ctrl.fouten || []).find(f => f.antwoord === k);
    return k === ctrl.juist ? { staat: 'goed' } : { staat: 'fout', uitleg: fout && fout.uitleg };
  }
  /* Knopjes voor tekens die niet op elk toetsenbord staan. Ze typen in het veld dat het laatst gekozen was. */
  const TEKENS = [['√', '√()', 'wortel'], ['a/b', '/', 'breukstreep'], ['xⁿ', '^', 'macht'], ['π', 'π', 'pi']];
  function tekenbalk(invoer) {
    const b = document.createElement('div');
    b.className = 'tekens'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Tekens invoegen');
    b.innerHTML = TEKENS.map(([t, , naam], i) => `<button type="button" data-t="${i}" aria-label="${naam}">${t}</button>`).join('');
    let veld = invoer[0];
    invoer.forEach(x => x.addEventListener('focus', () => { veld = x; }));
    b.addEventListener('pointerdown', e => e.preventDefault());  // het veld houdt de focus, dus het toetsenbord van een gsm blijft open
    $$('button', b).forEach(k => k.addEventListener('click', () => {
      if (veld.readOnly) return;
      const [, t] = TEKENS[+k.dataset.t], a = veld.selectionStart, z = veld.selectionEnd, keuze = veld.value.slice(a, z), wortel = t === '√()';
      veld.focus();
      veld.setRangeText(wortel ? `√(${keuze})` : t, a, z, 'end');
      if (wortel && !keuze) veld.setSelectionRange(a + 2, a + 2);  // tussen de haakjes
    }));
    return b;
  }
  Object.assign(AX, { leesGetal, lees, zelfde, beoordeel, kijkNa, kijkKeuze, tekenbalk, Onleesbaar });

  function schud(e) {
    if (rust()) return;
    e.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' }], { duration: 240, easing: 'ease-out' });
  }

  function toonIn(e) {
    e.hidden = false;
    if (!rust()) e.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }

  /* Enkele stipjes die wegspatten: alleen bij een eerste keer iets afronden. */
  function spat(e, n = 16) {
    if (rust()) return;
    const r = e.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.className = 'spat' + (i % 3 ? '' : ' spat-fel');
      s.style.left = r.left + r.width / 2 + 'px'; s.style.top = r.top + r.height / 2 + 'px';
      document.body.appendChild(s);
      const h = Math.random() * 6.283, a = 50 + Math.random() * 90;
      const an = s.animate([
        { transform: 'translate(-50%,-50%) scale(.8)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(h) * a}px), calc(-50% + ${Math.sin(h) * a - 16}px)) scale(.3)`, opacity: 0 },
      ], { duration: 520 + Math.random() * 260, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
      an.onfinish = () => s.remove();
    }
  }
  AX.spat = spat;

  /* --- antwoordvelden ----------------------------------------------------------------------- */
  let teller = 0;
  const TYP = { getal: 'Typ bijvoorbeeld 4,5 of 3/4 of 2√3 of 9π/2.', uitdr: 'Typ bijvoorbeeld 2x e^(x^2) of sin(3x)/x.' };
  /* Bouwt invulvelden of keuzeknoppen. op(uitslag) krijgt 'goed' of 'fout'. */
  function controleBlok(ctrl, op) {
    const b = document.createElement('div');
    b.className = 'ctrl';
    const meldIn = (bericht, html, soort) => { bericht.innerHTML = html; bericht.className = 'ctrl-bericht' + (soort ? ' ' + soort : ''); toonIn(bericht); };
    if (ctrl.keuze) {
      b.innerHTML = `<div class="keuzes">${ctrl.keuze.map((k, i) => `<button type="button" class="knop-keuze" data-i="${i}">${wiskunde(k)}</button>`).join('')}</div><p class="ctrl-bericht" role="status" hidden></p>`;
      const bericht = $('.ctrl-bericht', b);
      $$('button', b).forEach(k => k.addEventListener('click', () => {
        const u = kijkKeuze(ctrl, +k.dataset.i);
        if (u.staat === 'goed') {
          k.classList.add('goed'); $$('button', b).forEach(x => { x.disabled = true; });
          bericht.hidden = true;
          Geluid.goed(); op('goed');
        } else {
          k.classList.add('fout'); k.disabled = true; schud(k); Geluid.fout();
          if (u.uitleg) meldIn(bericht, wiskunde(u.uitleg), 'nee'); else bericht.hidden = true;
          op('fout');
        }
      }));
      return b;
    }
    const soort = ctrl.uitdr != null ? 'uitdr' : 'getal';
    const velden = soort === 'uitdr'
      ? [{ label: '', placeholder: `uitdrukking in ${(ctrl.letters || []).join(', ') || 'x'}` }]
      : ctrl.velden.map((v, i) => ({ ...v, label: v.label || (ctrl.velden.length > 1 ? `${i + 1}e waarde` : ''), placeholder: 'antwoord' }));
    const html = velden.map(v => {
      const id = 'veld-' + (++teller);
      return `<label class="veld${soort === 'uitdr' ? ' veld-uitdr' : ''}" for="${id}">${v.label ? `<span>${wiskunde(v.label)}</span>` : ''}<input id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" aria-label="${v.label ? v.label.replace(/[$\\{}]/g, '') : 'Antwoord'}" placeholder="${v.placeholder}">${v.eenheid ? `<em>${v.eenheid}</em>` : ''}</label>`;
    }).join('');
    const vrij = ctrl.vrij ? '<p class="ctrl-hint">De volgorde maakt niet uit.</p>' : '';
    b.innerHTML = `${vrij}<form class="invul" novalidate>${html}<button class="knop" type="submit">Controleer</button></form><p class="ctrl-bericht" role="status" hidden></p>`;
    const invoer = $$('input', b), bericht = $('.ctrl-bericht', b);
    bericht.before(tekenbalk(invoer));
    $('form', b).addEventListener('submit', e => {
      e.preventDefault();
      const u = kijkNa(ctrl, invoer.map(x => x.value));
      invoer.forEach((x, i) => {
        x.classList.toggle('goed', u.velden[i] === 'goed');
        x.classList.toggle('fout', u.velden[i] === 'fout');
      });
      if (u.staat === 'goed') {
        Geluid.goed();
        invoer.forEach(x => { x.readOnly = true; });
        $('.knop', b).hidden = true;
        meldIn(bericht, '', 'ok');
        bericht.textContent = u.opmerking || 'Juist.';
        spat($('.invul', b), 8);
        op('goed');
      } else if (u.staat === 'onleesbaar' || u.staat === 'afgerond') {
        Geluid.tik(.2);
        meldIn(bericht, '');
        bericht.textContent = u.reden && u.reden !== LEES ? u.reden : `${LEES} ${TYP[soort]}`;
      } else {
        Geluid.fout(); schud($('.invul', b));
        if (u.uitleg) meldIn(bericht, `Nog niet. ${wiskunde(u.uitleg)}`, 'nee');
        else { meldIn(bericht, '', 'nee'); bericht.textContent = 'Nog niet. Reken het na, of bekijk de uitwerking.'; }
        op('fout');
      }
    });
    return b;
  }

  /* Blok met tonen van antwoord en uitwerking, en eventueel zelf nakijken. */
  function onthulBlok({ antwoord, uitwerking, zelf, op }) {
    const b = document.createElement('div');
    b.className = 'onthul';
    const knoppen = [];
    if (antwoord) knoppen.push(`<button type="button" class="knop-licht" data-doe="antwoord">Toon antwoord</button>`);
    if (uitwerking) knoppen.push(`<button type="button" class="knop-licht" data-doe="uitwerking">Toon uitwerking</button>`);
    b.innerHTML = `<div class="onthul-knoppen">${knoppen.join('')}</div>
      ${antwoord ? `<div class="onthul-antwoord" hidden><span class="etiket">Antwoord</span> ${wiskunde(antwoord)}</div>` : ''}
      ${uitwerking ? `<div class="onthul-uitwerking" hidden><span class="etiket">Uitwerking</span> ${wiskunde(uitwerking)}</div>` : ''}
      ${zelf ? `<div class="zelf" hidden><span>Had je het juist?</span> <button type="button" class="knop-keuze" data-z="goed">Juist</button> <button type="button" class="knop-keuze" data-z="fout">Nog niet</button></div>` : ''}`;
    $$('[data-doe]', b).forEach(k => k.addEventListener('click', () => {
      Geluid.klik();
      const doel = $(k.dataset.doe === 'antwoord' ? '.onthul-antwoord' : '.onthul-uitwerking', b);
      if (doel.hidden) { toonIn(doel); k.textContent = k.dataset.doe === 'antwoord' ? 'Verberg antwoord' : 'Verberg uitwerking'; }
      else { doel.hidden = true; k.textContent = k.dataset.doe === 'antwoord' ? 'Toon antwoord' : 'Toon uitwerking'; }
      const z = $('.zelf', b);
      if (z && z.hidden && !z.dataset.af) toonIn(z);
    }));
    $$('[data-z]', b).forEach(k => k.addEventListener('click', () => {
      const z = $('.zelf', b);
      z.dataset.af = '1';
      $$('[data-z]', b).forEach(x => { x.classList.toggle('gekozen', x === k); });
      if (k.dataset.z === 'goed') { Geluid.goed(); } else Geluid.tik(.3);
      op(k.dataset.z);
    }));
    return b;
  }

  /* --- oefenkaart --------------------------------------------------------------------------- */
  const LETTERS = 'abcdefghijklmnop';
  const NIVEAUS = { 1: 'basis', 2: 'gevorderd', 3: 'uitdagend' };
  const RUBRIEK = { analyse: 'Analyse', algebra: 'Algebra', meetkunde: 'Meetkunde', discreet: 'Discrete wiskunde', data: 'Data en onzekerheid' };

  function zetStaat(oef, kaart, delen) {
    const uitslagen = [...delen.values()];
    const nodig = +kaart.dataset.nodig;
    let staat = null;
    if (uitslagen.includes('fout')) staat = 'fout';
    if (uitslagen.filter(u => u === 'goed').length >= nodig && nodig > 0) staat = 'goed';
    if (!staat) return;
    if (voortgang.oef[oef.id] !== staat) {
      const nieuwGoed = staat === 'goed' && voortgang.oef[oef.id] !== 'goed';
      voortgang.oef[oef.id] = staat; bewaar();
      if (nieuwGoed) spat($('.oef-nr', kaart), 14);
      document.dispatchEvent(new CustomEvent('oef-gewijzigd', { detail: { id: oef.id, staat } }));
    }
    kaart.dataset.staat = staat;
  }

  AX.oefenkaart = function (el, oef) {
    if (!oef) { el.textContent = 'Oefening niet gevonden.'; return; }
    const kaart = document.createElement('article');
    kaart.className = 'oef';
    kaart.id = oef.id;
    const uitslag = new Map();
    let nodig = 0;

    const kop = `<header class="oef-kop">
      <a class="oef-nr" href="#naar-${oef.id}" aria-label="Oefening ${oef.nr}">${oef.nr}</a>
      ${oef.niveau ? `<span class="niveau" data-n="${oef.niveau}" title="${NIVEAUS[oef.niveau]}" aria-label="Niveau: ${NIVEAUS[oef.niveau]}"><i></i><i></i><i></i></span>` : ''}
      ${oef.titel ? `<strong class="oef-titel">${oef.titel}</strong>` : ''}
      ${oef.koppel ? `<span class="koppel" data-r="${oef.koppel.rubriek}" title="${RUBRIEK[oef.koppel.rubriek]}">${oef.koppel.onderwerp}</span>` : ''}
      <span class="oef-vink" aria-hidden="true"></span>
    </header>`;
    const fig = oef.figuur ? `<div class="oef-fig">${oef.figuur}</div>` : oef.prent ? `<div class="oef-prent"><img src="assets/fig/prent-${oef.prent}.png" alt="" loading="lazy"></div>` : '';
    kaart.innerHTML = `${kop}<div class="oef-lijf ${fig ? 'met-fig' : ''}"><div class="oef-tekst"><div class="oef-opgave">${wiskunde(oef.opgave || '')}</div><div class="oef-delen" data-kol="${oef.lijst === 'reeks' ? oef.kolommen : 1}"></div>${oef.slot ? `<p>${wiskunde(oef.slot)}</p>` : ''}</div>${fig}</div><div class="oef-voet"></div>`;
    const delenEl = $('.oef-delen', kaart), voet = $('.oef-voet', kaart);

    const meld = sleutel => u => { uitslag.set(sleutel, u); zetStaat(oef, kaart, uitslag); if (u === 'fout') $('.vast', kaart)?.classList.add('open'); };

    (oef.delen || []).forEach((d, i) => {
      const r = document.createElement('div');
      r.className = 'deel';
      r.innerHTML = `<div class="deel-opgave"><b class="deel-letter">${LETTERS[i]}</b><div>${wiskunde(d.opgave)}</div></div>`;
      if (d.controle) { r.appendChild(controleBlok(d.controle, meld(i))); nodig++; }
      if (d.antwoord || d.uitwerking) {
        const zelf = !d.controle;
        if (zelf) nodig++;
        r.appendChild(onthulBlok({ antwoord: d.antwoord, uitwerking: d.uitwerking, zelf, op: meld(i) }));
      }
      delenEl.appendChild(r);
    });
    /* Antwoord of uitwerking voor de hele oefening. */
    if (oef.controle) { voet.appendChild(controleBlok(oef.controle, meld('heel'))); nodig++; }
    if (oef.antwoord || oef.uitwerking) {
      const antwoordVelden = (oef.delen || []).some(d => d.controle);
      const zelf = !oef.controle && !antwoordVelden;
      if (zelf) nodig++;
      voet.appendChild(onthulBlok({ antwoord: oef.antwoord, uitwerking: oef.uitwerking, zelf, op: meld('heel-zelf') }));
    }
    kaart.dataset.nodig = nodig;
    if (voortgang.oef[oef.id]) kaart.dataset.staat = voortgang.oef[oef.id];

    const hulp = AX.hulp[oef.id];
    if (hulp) {
      const lijst = [].concat(hulp);
      const v = document.createElement('div');
      v.className = 'vast';
      v.innerHTML = `<button type="button" class="knop-tekst">Ik zit vast</button><span class="vast-link" hidden>Kijk eerst naar ${lijst.map(h => `<a href="#naar-vb-${h}">voorbeeld ${AX.voorbeeldNr(h)}</a>`).join(' en ')}.</span>`;
      $('button', v).addEventListener('click', () => { Geluid.klik(); toonIn($('.vast-link', v)); $('button', v).hidden = true; });
      $$('a', v).forEach(a => a.addEventListener('click', () => Geluid.klik()));
      voet.appendChild(v);
    }
    el.appendChild(kaart);
  };

  /* --- reeksen: Opdrachten, Koppel, Test --------------------------------------------------- */
  AX.oefenreeks = function (el, soort) {
    const lijst = AX.alleOefeningen().filter(o => o.soort === soort);
    el.classList.add('reeks');
    let balk = null;
    if (soort === 'opdracht') {
      balk = document.createElement('div');
      balk.className = 'filter';
      balk.innerHTML = `<div class="seg" role="group" aria-label="Filter op niveau">
          <button type="button" data-n="0" class="aan">Alle</button>
          ${[1, 2, 3].map(n => `<button type="button" data-n="${n}" aria-label="${NIVEAUS[n]}"><span class="niveau" data-n="${n}"><i></i><i></i><i></i></span> ${NIVEAUS[n]}</button>`).join('')}
        </div>
        <p class="filter-stand" aria-live="polite"></p>`;
      el.appendChild(balk);
    }
    const kaarten = document.createElement('div');
    kaarten.className = 'kaarten';
    el.appendChild(kaarten);
    lijst.forEach(o => { const d = document.createElement('div'); d.dataset.niveau = o.niveau || 0; kaarten.appendChild(d); AX.oefenkaart(d, o); });
    if (balk) {
      const stand = () => { $('.filter-stand', balk).textContent = `${lijst.filter(o => voortgang.oef[o.id] === 'goed').length} van de ${lijst.length} juist`; };
      stand();
      document.addEventListener('oef-gewijzigd', stand);
      $$('.seg button', balk).forEach(k => k.addEventListener('click', () => {
        Geluid.klik();
        $$('.seg button', balk).forEach(x => x.classList.toggle('aan', x === k));
        $$('[data-niveau]', kaarten).forEach(d => { d.hidden = k.dataset.n !== '0' && d.dataset.niveau !== k.dataset.n; });
      }));
    }
  };

  /* --- Fout? Herhaal ------------------------------------------------------------------------ */
  AX.herhaalschema = function (el) {
    const rijen = AX.schema();
    el.className = 'schema';
    el.innerHTML = `<div class="schema-kop"><h3>Fout? Herhaal</h3><p class="schema-score" aria-live="polite"></p></div>
      <ul>${rijen.map(r => {
        const t = AX.oefening(r.test), o = AX.oefening(r.oefening);
        return `<li data-test="${r.test}"><a class="blok-nr" href="#naar-${r.test}">${t.nr}</a><span class="pijl" aria-hidden="true"></span>
          <span class="schema-doel"><a href="#naar-vb-${r.voorbeeld}">Voorbeeld ${AX.voorbeeldNr(r.voorbeeld)}</a> <span aria-hidden="true">+</span> <a href="#naar-${r.oefening}">Oefening ${o.nr}</a></span>
          <span class="schema-vink"></span></li>`;
      }).join('')}</ul>`;
    const werk = (viering) => {
      let goed = 0, gedaan = 0;
      rijen.forEach(r => {
        const s = voortgang.oef[r.test], li = $(`[data-test="${r.test}"]`, el);
        li.dataset.staat = s || '';
        if (s === 'goed') goed++;
        if (s) gedaan++;
      });
      $('.schema-score', el).textContent = gedaan ? `${goed} van de ${rijen.length} juist` : 'Maak eerst de test: dan zie je hier wat je moet herhalen.';
      if (viering && gedaan === rijen.length && goed === rijen.length) { Geluid.klaar(); spat($('.schema-kop', el), 40); }
    };
    werk(false);
    document.addEventListener('oef-gewijzigd', e => { if (rijen.some(r => r.test === e.detail.id)) werk(true); });
    $$('a', el).forEach(a => a.addEventListener('click', () => Geluid.klik()));
  };

  /* --- Nu jij ------------------------------------------------------------------------------- */
  AX.nuJij = function (el, id) {
    const n = AX.nujij[id];
    if (!n) return;
    const k = document.createElement('aside');
    k.className = 'nujij';
    k.id = 'nujij-' + id;
    k.innerHTML = `<p class="nujij-vraag"><span class="etiket-sterk">Nu jij</span> ${wiskunde(n.vraag)}</p>`;
    if (n.velden) k.appendChild(controleBlok({ velden: n.velden }, u => { if (u === 'goed') { voortgang.oef['nj-' + id] = 'goed'; bewaar(); } }));
    k.appendChild(onthulBlok({ antwoord: n.antwoord, op: () => {} }));
    el.appendChild(k);
  };

  /* --- de speler voor voorbeelden ----------------------------------------------------------- */
  AX.speler = function (el, id) {
    const v = AX.voorbeelden[id];
    if (!v) { el.textContent = 'Voorbeeld ' + id + ' ontbreekt.'; return; }
    const nr = AX.voorbeeldNr(id);
    const a = document.createElement('article');
    a.className = 'voorbeeld';
    a.id = 'vb-' + id;
    a.tabIndex = -1;
    a.innerHTML = `<header class="vb-kop"><span class="vb-nr">Voorbeeld ${nr}</span><div class="vb-opgave">${wiskunde(v.opgave)}</div></header>
      <p class="uitleg">${wiskunde(v.aanpak)}</p>
      <div class="vb-werk ${v.figuur ? 'met-fig' : ''}">
        ${v.figuur ? '<div class="vb-fig"></div>' : ''}
        <div class="vb-links">
          <p class="vb-denk">Wat zou jij als eerste doen? Denk even na, en klik dan op Eerste stap.</p>
          <ol class="vb-stappen">${v.stappen.map((s, i) => `<li data-i="${i}" hidden>${s.f ? `<div class="vb-formule">${tex(s.f, true)}</div>` : ''}<p class="uitleg">${wiskunde(s.t)}</p></li>`).join('')}</ol>
        </div>
      </div>
      <div class="vb-balk">
        <button type="button" class="knop-rond vb-terug" aria-label="Vorige stap" disabled>←</button>
        <div class="kralen" aria-hidden="true">${v.stappen.map(() => '<i></i>').join('')}</div>
        <button type="button" class="knop vb-verder">Eerste stap</button>
        <button type="button" class="knop-tekst vb-alles">Toon alles</button>
      </div>
      <div class="vb-slot" hidden>
        ${v.slot ? `<p>${wiskunde(v.slot)}</p>` : ''}
        ${v.probeer ? `<p class="probeer"><span class="etiket-sterk">Probeer het zelf</span> ${v.probeer.map(p => {
          const o = AX.oefening(p);
          return o ? `<a class="knop-link" href="#naar-${p}">Oefening ${o.nr} →</a>` : `<a class="knop-link" href="#naar-${p}">Nu jij →</a>`;
        }).join(' ')}</p>` : ''}
      </div>`;
    el.appendChild(a);
    const liKs = $$('.vb-stappen li', a), kralen = $$('.kralen i', a);
    const verder = $('.vb-verder', a), terug = $('.vb-terug', a), alles = $('.vb-alles', a), slot = $('.vb-slot', a);
    let figuur = v.figuur ? v.figuur($('.vb-fig', a)) : null;
    let stand = 0;
    const n = v.stappen.length;

    function toon(nieuw, { stil = false, animatie = true } = {}) {
      const vooruit = nieuw > stand;
      stand = nieuw;
      liKs.forEach((li, i) => {
        const was = !li.hidden;
        li.hidden = i >= stand;
        li.classList.toggle('laatst', i === stand - 1);
        if (!li.hidden && !was && animatie && !rust()) {
          li.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
          const f = $('.vb-formule', li);
          if (f) f.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 300, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
        }
      });
      kralen.forEach((k, i) => k.classList.toggle('aan', i < stand));
      $('.vb-denk', a).hidden = stand > 0;
      terug.disabled = stand === 0;
      verder.textContent = stand === 0 ? 'Eerste stap' : stand >= n ? 'Opnieuw bekijken' : 'Volgende stap';
      alles.hidden = stand >= n;
      if (figuur) figuur(stand, vooruit && animatie);
      if (stand >= n) {
        const eerste = !voortgang.voorbeeld[id];
        if (slot.hidden) toonIn(slot);
        if (!stil) {
          if (eerste) { voortgang.voorbeeld[id] = true; bewaar(); Geluid.klaar(); spat(verder, 18); }
          else Geluid.goed();
        }
      } else slot.hidden = true;
    }
    verder.addEventListener('click', () => {
      if (stand >= n) { Geluid.zwiep(); toon(0); return; }
      Geluid.stap(stand);
      toon(stand + 1);
      if (innerWidth < 900) liKs[stand - 1].scrollIntoView({ behavior: rust() ? 'auto' : 'smooth', block: 'nearest' });
    });
    terug.addEventListener('click', () => { Geluid.klik(); toon(stand - 1); });
    alles.addEventListener('click', () => { Geluid.zwiep(); toon(n); });
    a.addEventListener('keydown', e => {
      if (e.target.closest('input')) return;
      if (e.key === 'ArrowRight' && stand < n) { e.preventDefault(); Geluid.stap(stand); toon(stand + 1); }
      if (e.key === 'ArrowLeft' && stand > 0) { e.preventDefault(); Geluid.klik(); toon(stand - 1); }
    });
    $$('.vb-slot a', a).forEach(l => l.addEventListener('click', () => Geluid.klik()));
    if (figuur) figuur(0, false);
    if (voortgang.voorbeeld[id]) toon(n, { stil: true, animatie: false });
  };
})();
