/* De tekeningen van het handboek Meten en bewegen: elke functie tekent één toestel of opstelling in een bepaalde stand, voor het
   boek (maak.js) en voor de proeven online. De onderdelen komen uit Studiemateriaal/proeven/teken.js. Alles eigen werk.
   Wat een toestel aanwijst, volgt uit het getal dat de functie krijgt. De schaal van een lat, een thermometer en een wijzerplaat staat niet in
   hand(): haar streepjes staan juist. Bij de maatcilinder trilt ze mee met het water. */
(function (wereld) {
  const T = wereld.Teken || require('../../../../Studiemateriaal/proeven/teken.js'), { hand, tekst, r1, g } = T;
  const INKT = T.INKT, L = `stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`, KM = n => String(n).replace('.', ',').replace(/^-/, '−');
  const MEET = '#2E8BCF';  // een meetlijn: blauw, lichter dan het rood van een kracht (ook in grijs), en met een streepje aan elk uiteinde
  const SCHERM = '#E9F0E1', G = (o, k) => `<stop offset="${o}" stop-color="${k}"/>`;
  const defs = () => `<defs><linearGradient id="m-blauw" x1="0" y1="0" x2="1" y2="1">${G(0, '#CFE4F3')}${G(.5, '#8FBBDB')}${G(1, '#5E90B5')}</linearGradient>
    <linearGradient id="m-baan" x1="0" y1="0" x2="0" y2="1">${G(0, '#F1BFA6')}${G(1, '#E3A285')}</linearGradient><linearGradient id="m-kom" x1="0" y1="0" x2="1" y2="0">${G(0, '#D5E2EA')}${G(.35, '#FFFFFF')}${G(1, '#A9BFCC')}</linearGradient></defs>`;
  const streep = (d, b = .9) => `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="${b}"/>`;
  const hulp = d => `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="1" stroke-dasharray="5 4" stroke-opacity=".75"/>`;
  /* Het karretje van teken.js, met een staafje tussen de bak en het ringetje. Zijn voorkant (het ringetje) zit 42 px voor het midden */
  const kar = tr => g(T.kar('') + `<path d="M30 -26h4" ${L}/>`, tr);
  /* Een meetlijn van (x1, y1) naar (x2, y2), met een dwarsstreepje aan elk uiteinde */
  function maatlijn(x1, y1, x2, y2, t = '', o = {}) {
    const l = Math.hypot(x2 - x1, y2 - y1), a = (y2 - y1) / l * 6, b = (x2 - x1) / l * 6, eind = (x, y) => `M${r1(x + a)} ${r1(y - b)}L${r1(x - a)} ${r1(y + b)}`;
    return `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}${eind(x1, y1)}${eind(x2, y2)}" fill="none" stroke="${MEET}" stroke-width="2.2"/>${t && tekst((x1 + x2) / 2 + (o.dx || 0), (y1 + y2) / 2 + (o.dy ?? -8), t, { schuin: o.schuin, anker: o.anker })}`;
  }

  // --- lengte ---
  /* Een lat: de nul staat op (x, y), op de bovenrand. cm = tot waar de schaal loopt, px = pixels per cm.
     o.deel = één schaaldeel in cm, o.getal = om de hoeveel cm er een getal staat, o.voor en o.na = het hout voor de nul en na de schaal, in cm */
  function liniaal(x, y, cm, px, o = {}) {
    const deel = o.deel || .1, om = o.getal || 1, v = (o.voor ?? .4) * px, na = (o.na ?? .9) * px, h = o.h || 46; let s = '';
    for (let i = 0; i <= Math.round(cm / deel); i++) {
      const c = i * deel, xx = r1(x + c * px), op = q => Math.abs(c / q - Math.round(c / q)) < 1e-6, heel = op(om);
      s += streep(`M${xx} ${y}v${heel ? 17 : op(om / 2) ? 13 : 8}`, heel ? 1.4 : .9); if (heel) s += tekst(xx, y + 33, Math.round(c), { maat: 15 });
    }
    return hand(`<rect x="${r1(x - v)}" y="${y}" width="${r1(cm * px + v + na)}" height="${h}" rx="3" fill="url(#t-hout)" ${L}/>`) + s + tekst(x + cm * px + na - 6, y + 33, 'cm', { maat: 15, anker: 'end' });
  }
  /* Een potlood van x tot x + l, met de punt rechts en zijn as op y; d = de dikte */
  function potlood(x, y, l, k = 'geel', d = 16) {
    const [a, b, c] = { geel: ['#FFE596', '#F8C146', '#DB9A2C'], blauw: ['#B5D7F0', '#6AA6D8', '#447FB2'], groen: ['#CDE6B4', '#8CC069', '#5E9444'] }[k], h = d / 2, e = x + l, s = e - d * 1.5, r = x + d * 1.25, vlak = (y1, y2, f) => `<rect x="${r1(r)}" y="${r1(y1)}" width="${r1(s - r)}" height="${r1(y2 - y1)}" fill="${f}"/>`;
    const bocht = `L${r1(s)} ${r1(y + h)}q${r1(d * .3)} ${r1(-d / 6)} 0 ${r1(-d / 3)}q${r1(d * .3)} ${r1(-d / 6)} 0 ${r1(-d / 3)}q${r1(d * .3)} ${r1(-d / 6)} 0 ${r1(-d / 3)}`;
    return `<path d="M${r1(s)} ${r1(y - h)}L${r1(e)} ${y}${bocht}z" fill="#F6DDB4" ${L}/><path d="M${r1(e - d * .5)} ${r1(y - h / 3)}L${r1(e)} ${y}L${r1(e - d * .5)} ${r1(y + h / 3)}z" fill="${INKT}" stroke="${INKT}" stroke-width="1" stroke-linejoin="round"/>` +
      vlak(y - h, y - h / 3, a) + vlak(y - h / 3, y + h / 3, b) + vlak(y + h / 3, y + h, c) + `<path d="M${r1(s)} ${r1(y - h)}H${r1(r)}V${r1(y + h)}${bocht}" fill="none" ${L}/>` +
      `<path d="M${r1(x + d * .6)} ${r1(y - h)}H${r1(x + 4)}q-4 0 -4 4v${r1(d - 8)}q0 4 4 4H${r1(x + d * .6)}z" fill="#F2A7A0" ${L}/><rect x="${r1(x + d * .6)}" y="${r1(y - h - .5)}" width="${r1(d * .65)}" height="${d + 1}" fill="url(#t-messing)" ${L}/>`;
  }
  /* Een gom van x tot x + l met de onderkant op y */
  const gom = (x, y, l, h = 42) => `<rect x="${r1(x + l * .5)}" y="${y - h + 1.5}" width="${r1(l * .5)}" height="${h - 1.5}" rx="5" fill="#FBF7F1" ${L}/><rect x="${x}" y="${y - h}" width="${r1(l * .64)}" height="${h}" rx="2" fill="url(#m-blauw)" ${L}/><path d="M${x + 1} ${y - h * .64}h${r1(l * .64 - 2)}v${r1(h * .28)}H${x + 1}z" fill="#fff" fill-opacity=".85"/>`;

  // --- volume: dezelfde namen en argumenten als in het voorstel voor de tekenstijl (teken.js), dat nog niet aanvaard is. Alleen het water is hier anders ---
  const WATER = '#A9D6EC';
  const rand = w => r1(w * .24);
  /* Vloeistof in een buis met halve breedte w, tot op hoogte ny. Je oog staat op de hoogte van het water, dus zie je het oppervlak van opzij en niet als
     een ovaal. De meniscus is hol: ny is het laagste punt, waar je afleest */
  function nat(d, x, ny, w, kleur, dek = .82) {
    const m = rand(w), hol = `C${r1(x + w * .9)} ${r1(ny - m * .1)} ${r1(x + w * .5)} ${ny} ${x} ${ny}S${r1(x - w * .9)} ${r1(ny - m * .1)} ${x - w} ${r1(ny - m)}`;
    return `<path d="${d}${hol}z" fill="${kleur}" fill-opacity="${dek}"/><path d="${d}${hol}z" fill="url(#t-schaduw)"/><path d="M${x + w} ${r1(ny - m)}${hol}" fill="none" stroke="${INKT}" stroke-width="1.5"/>`;
  }
  /* De schaal rechts van een buis: streepjes om de stap / delen en getallen om de stap */
  function metSchaal(buis, x, w, op, max, van, o) {
    const stap = o.stap || max / 5, delen = o.delen || 4; let s = '', t = tekst(x + w + 6, Math.min(op(0), op(max)) - 14, 'mL', { anker: 'start' });
    for (let i = van; i <= max / stap * delen; i++) {
      const heel = i % delen === 0, y = r1(op(i * stap / delen));
      s += `<path d="M${x + w} ${y}h${r1(-w * (heel ? .8 : .45))}" stroke="${INKT}" stroke-width="${heel ? 1.3 : .8}"/>`; if (heel) t += tekst(x + w + 6, y + 5, KM(i / delen * stap), { anker: 'start' });
    }
    return hand(buis + s) + t;
  }
  /* Een maatcilinder: (x, y) midden onderaan, ml = wat erin zit op een schaal tot max */
  function maatcilinder(x, y, b, h, ml, max, kleur = WATER, o = {}) {
    const w = b / 2, v = w - 2, top = y - h, y0 = y - 11, op = q => y0 - (h - 40) * q / max, ny = r1(op(ml)), t = r1(ny - rand(v));
    return metSchaal(`<path d="M${x - w - 12} ${y}v-4q0 -3 4 -3H${x + w + 8}q4 0 4 3v4z" fill="url(#t-metaal)" ${L}/>` + (ml > 0 ? nat(`M${x - v} ${t}V${y0 - 4}q0 4 4 4H${x + v - 4}q4 0 4 -4V${t}`, x, ny, v, kleur, o.dek) : '') +
      `<path d="M${x - w - 5} ${top - 2}q5 1 5 8V${y - 12}q0 4 5 4H${x + w - 5}q5 0 5 -4V${top + 5}q0 -5 4 -7" fill="url(#t-glas)" ${L}/><ellipse cx="${x}" cy="${top}" rx="${w + 3}" ry="${r1(w * .11 + 3.5)}" fill="#fff" fill-opacity=".25" ${L}/>
      <path d="M${r1(x - w * .7)} ${top + 16}V${y - 26}" stroke="#fff" stroke-opacity=".75" stroke-width="${r1(w * .13)}" stroke-linecap="round"/>`, x, w, op, max, 1, o);
  }

  /* Een stuk van een maatcilinder, vergroot: de stapjes tussen 30 en 40 mL krijgen een boogje en een nummer, en van het laagste punt van het water
     loopt een lijn naar de schaal. (x, y) = het streepje van 30 mL op de wand, px = pixels per stapje van 2 mL */
  function stapjes(x, y, ml, px) {
    const w = 58, op = q => y - (q - 30) * px / 2, m = x - w, laag = op(ml), wand = q => `M${q} ${op(41.6)}V${op(28.4)}`; let s = '';
    for (let q = 30; q <= 40; q += 2) { const heel = q % 10 === 0; s += streep(`M${x} ${r1(op(q))}h${heel ? -30 : -19}`, heel ? 1.6 : 1.1); if (heel) s += tekst(x + 31, op(q) + 5.5, q, { anker: 'start', maat: 17 }); }
    for (let i = 0; i < 5; i++) s += `<path d="M${x + 3} ${r1(op(30 + 2 * i) - 1)}q15 ${r1(-px / 2 + 1)} 0 ${-px + 2}" fill="none" stroke="${MEET}" stroke-width="1.8"/>` + tekst(x + 20, op(31 + 2 * i) + 5, i + 1, { maat: 14, kleur: MEET, vet: 1 });
    return hand(nat(`M${m - w + 2} ${r1(laag - rand(w - 2))}V${op(28.4)}H${x - 2}V${r1(laag - rand(w - 2))}`, m, laag, w - 2, WATER) + `<path d="${wand(m - w)}${wand(x)}" fill="none" ${L}/>`) + s +
      `<path d="M${m} ${laag}H${x - 21}" stroke="${MEET}" stroke-width="1.8" stroke-dasharray="7 4"/><circle cx="${m}" cy="${laag}" r="3.6" fill="${MEET}" stroke="${INKT}" stroke-width=".8"/>` + streep(`M${m} ${laag - 22}V${laag - 7}M${m - 3.5} ${laag - 11.5}L${m} ${laag - 6}L${m + 3.5} ${laag - 11.5}`, 1.2) + tekst(m, laag - 40, 'laagste', { maat: 14 }) + tekst(m, laag - 26, 'punt', { maat: 14 });
  }

  // --- tijd, massa en temperatuur ---
  /* Een digitale chronometer met het midden op (x, y), 80 breed; t = wat op het scherm staat, s = de schaal van de tekening */
  function chrono(x, y, t, s = 1) {
    const knop = (dx, h) => `<rect x="${dx - 7}" y="-46" width="14" height="13" rx="3" fill="url(#t-metaal)" ${L}${h ? ` transform="rotate(${h})"` : ''}/>`;
    return hand(g(`${knop(0, -42)}${knop(0, 42)}${knop(0, 0)}<rect x="-40" y="-37" width="80" height="72" rx="28" fill="url(#m-blauw)" ${L}/><path d="M-31 -14Q-28 -29 -12 -31" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/><rect x="-32" y="-15" width="64" height="30" rx="5" fill="${SCHERM}" ${L}/>`, `translate(${x} ${y}) scale(${s})`)) +
      tekst(x, y + 7 * s, t, { maat: (t.length > 5 ? 17 : 20) * s, vet: 1 });
  }
  /* Een kom met bloem erin: (x, y) midden onderaan */
  const kom = (x, y, b = 92, h = 34) => `<path d="M${x - b * .42} ${y - h}Q${x - b * .2} ${y - h - 20} ${x + 4} ${y - h - 21}T${x + b * .42} ${y - h}z" fill="#FFFDF6" ${L}/><path d="M${x - b / 2} ${y - h}Q${x - b * .44} ${y - 3} ${x - b * .2} ${y}H${x + b * .2}Q${x + b * .44} ${y - 3} ${x + b / 2} ${y - h}z" fill="url(#m-kom)" ${L}/>`;
  /* Een digitale keukenbalans: (x, y) midden onderaan, t = wat op het scherm staat, erop = wat erop staat (op y - 45) */
  const balans = (x, y, t, erop = '') => hand(erop + `<path d="M${x - 64} ${y - 37}h128l9 31q1 6 -6 6h-134q-7 0 -6 -6z" fill="url(#t-metaal)" ${L}/><rect x="${x - 68}" y="${y - 45}" width="136" height="8" rx="3" fill="#F6F8FA" ${L}/><rect x="${x - 36}" y="${y - 30}" width="72" height="23" rx="4" fill="${SCHERM}" ${L}/>`) + tekst(x, y - 12.5, t, { maat: 18, vet: 1 });
  /* Een keukenbalans met een wijzer: (x, y) is het midden van de wijzerplaat met straal r. De schaal gaat één keer rond, van 0 tot max,
     met een getal om de stap en telkens een streepje om de stap / delen. hoek = 360 graden maal massa / max. o.appels = hoeveel appels erop liggen */
  const appels = (x, y, n, s) => Array.from({ length: n }, (_, i) => g(T.appel(0, 0), `translate(${r1(x + (i - (n - 1) / 2) * 60 * s)} ${r1(y - 70 * s)}) scale(${s})`)).join('');
  function wijzerbalans(x, y, r, massa, max, o = {}) {
    const stap = o.stap || max / 5, delen = o.delen || 10, n = max / stap * delen, op = (q, d) => { const a = 2 * Math.PI * q / max; return [r1(x + d * Math.sin(a)), r1(y - d * Math.cos(a))]; }; let s = '';
    for (let i = 0; i < n; i++) {
      const heel = i % delen === 0, q = i * stap / delen, half = i % delen === delen / 2;
      s += streep(`M${op(q, r - 5).join(' ')}L${op(q, r - (heel ? 17 : half ? 13 : 10)).join(' ')}`, heel ? 1.5 : .9); if (heel) { const n = i / delen * stap, h = 2 * Math.PI * q / max, [a, b] = op(q, r - 21 - Math.abs(Math.sin(h)) * 3.9 * String(n).length - Math.abs(Math.cos(h)) * 5.5); s += tekst(a, b + 5, n, { maat: 15 }); }  // een breed getal staat verder van zijn streepje
    }
    const [px, py] = op(massa, r - 9), [ax, ay] = op(massa + max / 2, 14);
    return hand(`<path d="M${x - r - 4} ${y - r + 6}h${2 * r + 8}l10 ${2 * r + 10}h${-2 * r - 28}z" fill="url(#m-blauw)" ${L}/><path d="M${x - 9} ${y - r + 6}v-12h18v12z" fill="url(#t-metaal)" ${L}/>${o.appels ? appels(x, y - r - 9, o.appels, .62) : ''}<path d="M${x - r * .95} ${y - r - 22}Q${x - r * .8} ${y - r - 5} ${x - r * .4} ${y - r - 5}H${x + r * .4}Q${x + r * .8} ${y - r - 5} ${x + r * .95} ${y - r - 22}z" fill="url(#m-kom)" ${L}/><circle cx="${x}" cy="${y}" r="${r}" fill="#FDFEFE" ${L}/>`) +
      s + tekst(x, y + r * .42, o.eenheid || 'g', { maat: 15 }) + `<path d="M${ax} ${ay}L${px} ${py}" stroke="${MEET}" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="${INKT}"/>`;
  }
  /* Een thermometer: (x, y) is het midden van het bolletje, h de lengte van de schaal van min tot max */
  function thermometer(x, y, h, temp, min, max, o = {}) {
    const stap = o.stap || 10, delen = o.delen || 10, op = q => r1(y - 24 - h * (q - min) / (max - min)); let s = '';
    for (let i = 0; i <= (max - min) / stap * delen; i++) { const heel = i % delen === 0, q = min + i * stap / delen, half = i % delen === delen / 2; s += streep(`M${x + 9} ${op(q)}h${heel ? 15 : half ? 11 : 7}`, heel ? 1.4 : .9); if (heel) s += tekst(x + 29, op(q) + 5, KM(q), { maat: 15, anker: 'start' }); }
    return hand(`<rect x="${x - 26}" y="${op(max) - 34}" width="88" height="${r1(y + 20 - op(max) + 34)}" rx="10" fill="#F6F1E4" ${L}/><path d="M${x - 5} ${y - 9}V${op(max) - 10}a5 5 0 0 1 10 0V${y - 9}" fill="#fff" ${L}/><circle cx="${x}" cy="${y}" r="11" fill="${MEET}" ${L}/>`) +
      `<path d="M${x} ${y - 6}V${op(temp)}" stroke="${MEET}" stroke-width="5.5"/>` + s + tekst(x + 30, op(max) - 15, '°C', { maat: 15, anker: 'start' });
  }

  // --- meetfouten ---
  /* Een oog dat naar rechts kijkt, met de pupil op (x, y) */
  const oog = (x, y) => g(`<path d="M-24 1Q-8 -14 9 1Q-8 13 -24 1z" fill="#fff" ${L}/><circle cx="-1.5" cy="-.4" r="6.4" fill="#7FB2DB" stroke="${INKT}" stroke-width="1"/><circle cx="0" cy="-.4" r="3" fill="${INKT}"/><path d="M-24 -9Q-10 -21 7 -10" fill="none" ${L}/>`, `translate(${x} ${r1(y)})`);
  /* De maatcilinder van opzij. De schaal staat op de wand aan de kant van het oog, het laagste punt van het water op de as, een straal R verder.
     Het oog staat op afstand A van de as en h px hoger dan het water. De kijklijn snijdt de schaal dan h * R / A px te hoog (gelijkvormige
     driehoeken). De breking in het glas en het water laten we weg: voor een oog onder het water is de fout in het echt iets kleiner. */
  const R = 40, A = 300, verschuiving = h => h * R / A;
  /* (x, y) = het laagste punt van het water. ml = het volume, pm = pixels per mL, deel = één schaaldeel, max = tot waar de schaal loopt, ogen = [[h, tekst], ...] */
  function opzij(x, y, ml, pm, o = {}) {
    const deel = o.deel || 1, max = o.max || 25, boven = r1((max - ml) * pm + 28), onder = r1(ml * pm), w = x - R, op = q => y - (q - ml) * pm; let s = '';
    for (let i = 0; i <= max / deel; i++) { const q = i * deel, heel = q % 10 === 0; s += streep(`M${w} ${r1(op(q))}h${heel ? 22 : q % 5 === 0 ? 17 : q % 1 === 0 ? 11 : 7}`, heel ? 1.5 : .9); if (heel) s += tekst(w - 7, op(q) + (q ? 5 : 1), q, { anker: 'end' }); }
    const m = rand(R - 3), buis = `<path d="M${x - R - 16} ${y + onder + 12}v-4q0 -3 4 -3H${x + R + 12}q4 0 4 3v4z" fill="url(#t-metaal)" ${L}/>` + nat(`M${x - R + 3} ${r1(y - m)}V${y + onder - 5}q0 5 5 5H${x + R - 8}q5 0 5 -5V${r1(y - m)}`, x, y, R - 3, WATER) +
      `<path d="M${x - R - 5} ${y - boven - 2}q5 1 5 8V${y + onder - 2}q0 5 6 5H${x + R - 6}q6 0 6 -5V${y - boven + 5}q0 -5 4 -7" fill="url(#t-glas)" ${L}/><ellipse cx="${x}" cy="${y - boven}" rx="${R + 3}" ry="7" fill="#fff" fill-opacity=".25" ${L}/>`;
    return hand(buis) + s + (o.ogen || []).map(([h, t]) => `<path d="M${x - A} ${r1(y - h)}L${x} ${y}" stroke="${MEET}" stroke-width="1.8"${h ? ' stroke-dasharray="7 4"' : ''}/><circle cx="${w}" cy="${r1(y - verschuiving(h))}" r="3.6" fill="${MEET}" stroke="${INKT}" stroke-width=".8"/>` + oog(x - A, y - h) + (t ? tekst(x - A + 16, y - h + (h < 0 ? 30 : -13), t, { anker: 'start' }) : '')).join('');
  }
  /* Een slinger: een moer aan een touwtje van l px, opgehangen in (x, y), a graden opzij */
  const moer = (x, y, a, o) => g(`<path d="M-15 0L-7.5 -13H7.5L15 0L7.5 13H-7.5z" fill="url(#t-metaal)" ${L}/><circle r="6" fill="#fff" ${L}/>`, `translate(${r1(x)} ${r1(y)}) rotate(${r1(-a)})${o ? ` scale(${o})` : ''}`);
  function slinger(x, y, l, a, o = {}) {
    const b = a * Math.PI / 180, mx = x + l * Math.sin(b), my = y + l * Math.cos(b), f = (l - 6) / l;
    return `<g opacity="${o.vaag || 1}"><path d="M${x} ${y}L${r1(x + (mx - x) * f)} ${r1(y + (my - y) * f)}" fill="none" stroke="${INKT}" stroke-width="1.8"/>${moer(mx, my, a)}</g>`;
  }
  /* De klasproef: een slinger aan een potlood dat over de rand van de tafel steekt */
  function slingerproef() {
    const x = 196, y = 42, l = 176, a = 14, b = a * Math.PI / 180, p = (h, d) => `${r1(x + d * Math.sin(h))} ${r1(y + d * Math.cos(h))}`;
    return hand(`<rect x="34" y="50" width="16" height="190" fill="url(#t-hout)" ${L}/><rect x="6" y="38" width="126" height="13" rx="2" fill="url(#t-hout)" ${L}/>` + potlood(76, 30, 148, 'groen', 14) + `<path d="M92 21h26v19h-26z" fill="#E8EEF2" fill-opacity=".85" ${L}/>` + slinger(x, y - 4, l + 4, -a, { vaag: .3 }) + slinger(x, y - 4, l + 4, a, { vaag: .3 }) + slinger(x, y - 4, l + 4, 0) + [-3.5, 0, 3.5].map(d => `<path d="M${x + d - 1} 38Q${x + d - 3} 30 ${x + d + 1} 22" fill="none" stroke="${INKT}" stroke-width="1.8" stroke-linecap="round"/>`).join('')) +
      `<path d="M${p(-b, l + 26)}A${l + 26} ${l + 26} 0 0 0 ${p(b, l + 26)}" fill="none" stroke="${INKT}" stroke-width="1.2" stroke-dasharray="5 4"/>` + [[-b, 1], [b, -1]].map(([h, k]) => `<path d="M-8 -4.5L0 0L-8 4.5" fill="none" stroke="${INKT}" stroke-width="1.4" transform="translate(${p(h, l + 26)}) rotate(${r1((k > 0 ? 180 : 0) - h * 180 / Math.PI)})"/>`).join('') + hulp(`M${x + 26} ${y - 4}H278M${x + 20} ${y + l}H278`) + maatlijn(270, y - 4, 270, y + l, 'l', { schuin: 1, dx: 14, dy: 5 });
  }

  // --- hele tonelen ---
  /* De acht handtijden van het probleem, op twee stroken van een atletiekbaan */
  function finish(rijen) {
    const strook = (y, n) => { let s = `<rect x="0" y="${y}" width="410" height="82" fill="url(#m-baan)"/><path d="M0 ${y}H410M0 ${y + 82}H410" stroke="#fff" stroke-width="4"/>`; for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) s += `<rect x="${394 + 8 * j}" y="${r1(y + 2 + i * 7.8)}" width="8" height="7.8" fill="${(i + j) % 2 ? '#fff' : INKT}"/>`; return s + tekst(8, y + 47, n, { maat: 17, vet: 1, anker: 'start' }); };
    return rijen.map(([n, tijden], i) => strook(8 + 100 * i, n) + tijden.map((t, j) => chrono(103 + 83 * j, 52 + 100 * i, t, .93)).join('')).join('');
  }
  /* Een plank die 4 lange potloden (120 px) of 6 korte (80 px) lang is */
  const plank = (x, y) => hand(`<rect x="${x}" y="${y}" width="480" height="40" rx="2" fill="url(#t-hout)" ${L}/><path d="M${x + 14} ${y + 12}q90 -7 190 2t250 -4M${x + 30} ${y + 26}q120 8 230 0t200 4" fill="none" stroke="#D3B468" stroke-width="1"/>` + [0, 1, 2, 3].map(i => potlood(x + 120 * i, y - 14, 120, 'geel')).join('') + [0, 1, 2, 3, 4, 5].map(i => potlood(x + 80 * i, y + 54, 80, 'blauw')).join(''));
  /* De baan van de tweede proef online: een karretje (klasse rijdt, met zijn voorkant op x = 0), twee vlaggen op VLAG (hun doek heeft de klasse doek)
     en een chronometer met t op het scherm. De proef verschuift het karretje en kleurt een vlag zodra het er voorbij is */
  const VLAG = [140, 340];
  const vlag = (x, y, t) => hand(`<path d="M${x} ${y}V${y - 92}" stroke="${INKT}" stroke-width="3.4" stroke-linecap="round"/><path class="doek" d="M${x + 1.5} ${y - 91}h34l-9 11l9 11h-34z" fill="#fff" ${L}/>`) + tekst(x, y + 36, t);
  const rit = t => chrono(240, 46, t, .95) + vlag(VLAG[0], 150, 'start') + vlag(VLAG[1], 150, 'stop') + hand(T.vloer(0, 150, 400)) + `<g class="rijdt">${hand(kar('translate(-42 150)'))}</g>`;
  /* De voorkant: een karretje langs een lat, om de seconde getekend. Het rijdt met een constante snelheid van 3,0 cm per seconde */
  function omslag() {
    const S = 2.55, px = 36, y = 352, x0 = 40, tijden = [0, 1, 2, 3], plaats = t => 2 + 3 * t;
    return `<defs><linearGradient id="m-fond" x1="0" y1="0" x2="0" y2="1">${G(0, '#FFF6E0')}${G(.62, '#FCE3B4')}${G(1, '#F3C98B')}</linearGradient></defs><rect width="1260" height="1180" fill="url(#m-fond)"/>` +
      g(tijden.map(t => { const x = x0 + plaats(t) * px; return `<g opacity="${[.28, .42, .62, 1][t]}">${hand(kar(`translate(${x - 42} ${y})`))}</g><path d="M${x} ${y - 78}V${y}" stroke="${MEET}" stroke-width="1.6" stroke-dasharray="5 4"/>`; }).join('') + liniaal(x0, y, 13, px, { voor: 2, na: 2, h: 60 }) + chrono(176, 138, '3,00', 2.25) + maatlijn(x0 + plaats(2) * px, y - 90, x0 + plaats(3) * px, y - 90), `scale(${S})`);
  }
  wereld.Meten = { INKT, MEET, KM, R, A, verschuiving, defs, maatlijn, hulp, liniaal, potlood, gom, maatcilinder, stapjes, chrono, kom, balans, wijzerbalans, thermometer, oog, opzij, slinger, slingerproef, finish, plank, VLAG, rit, omslag };
  if (typeof module !== 'undefined') module.exports = wereld.Meten;
})(typeof window !== 'undefined' ? window : globalThis);
