/* De tekeningen van het handboek Licht: elke functie tekent één opstelling in een bepaalde stand, voor het boek (maak.js)
   en voor de proeven online. De onderdelen komen uit Studiemateriaal/proeven/teken.js. Elke schaduw is berekend: een rechte
   straal van de lamp, net langs de rand van het voorwerp, tot op het scherm. Alles eigen werk. */
(function (wereld) {
  const T = wereld.Teken || require('../../../../Studiemateriaal/proeven/teken.js'), { hand, tekst, r1, g } = T;
  const INKT = T.INKT, L = `stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`, dun = `fill="none" stroke="${INKT}" stroke-width="1" stroke-linecap="round"`;
  /* Dezelfde kleuren als in notatie.tex: een straal is amber, met het pijltje halverwege. Een kracht is rood, met de punt op het einde */
  const STRAAL = '#B86400', VOL = '#FFF2C9', HALF = '#C6CCD2', KERN = '#6A737D', LAMP = '#FFCF4D';
  const verloop = (id, stops, richting = 'x2="0" y2="1"') => `<linearGradient id="${id}" x1="0" y1="0" ${richting}>${stops.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const rond = (id, stops, waar = '') => `<radialGradient id="${id}" ${waar}>${stops.map(([o, k, a = 1]) => `<stop offset="${o}" stop-color="${k}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  const defs = () => `<defs>${rond('l-gloed', [[0, '#FFE28A', .95], [.4, '#FFE28A', .4], [1, '#FFE28A', 0]])}${rond('l-koel', [[0, '#BFE3FA', .9], [.5, '#CFEAFB', .45], [1, '#CFEAFB', 0]])}${rond('l-peer', [[0, '#FFFFFF'], [.45, '#FFF0B8'], [1, '#F9C74A']], 'cx=".45" cy=".4" r=".65"')}
    ${verloop('l-doek', [[0, '#FFFDF4'], [1, '#F8EFD6']])}${verloop('l-karton', [[0, '#E6C595'], [1, '#C99C62']], 'x2=".5" y2="1"')}${verloop('l-scherm', [[0, '#F2FAFF'], [1, '#B9DDF6']])}
    ${verloop('l-schemer', [[0, '#1C2745'], [.55, '#46507A'], [.88, '#C98A62'], [1, '#EFB26F']])}${verloop('l-avond', [[0, '#A9C9E2'], [.55, '#E4E2D2'], [1, '#F9D396']])}${verloop('l-nacht', [[0, '#1C2745'], [1, '#34426A']])}
    ${verloop('l-zaal', [[0, '#2C3650'], [1, '#46506C']])}${verloop('l-planken', [[0, '#8F765C'], [1, '#6E5945']])}${verloop('l-wand', [[0, '#F8EEDC'], [1, '#EBDCC2']])}${verloop('l-tafel', [[0, '#CFA374'], [1, '#B58656']])}
    ${rond('l-maan', [[0, '#FFFBEA'], [.6, '#EFE7CD'], [1, '#CFC5A6']], 'cx=".5" cy=".5" r=".55"')}${rond('l-kroon', [[.4, '#FFFFFF', .95], [.5, '#F4F6FF', .6], [.7, '#DCE4FF', .22], [1, '#DCE4FF', 0]])}
    ${verloop('l-vaas', [[0, '#8FC4C9'], [.4, '#D7EFEF'], [1, '#5E9AA3']], 'x2="1" y2="0"')}
    ${[1.2, 3, 5.5, 11].map((s, i) => `<filter id="l-wazig${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`).join('')}</defs>`;

  /* Een lichtstraal van (x1, y1) naar (x2, y2), met het pijltje op het deel f van de lijn */
  function straal(x1, y1, x2, y2, f = .55, o = {}) {
    const a = Math.atan2(y2 - y1, x2 - x1), px = x1 + (x2 - x1) * f + 6 * Math.cos(a), py = y1 + (y2 - y1) * f + 6 * Math.sin(a), p = h => `${r1(px - 13 * Math.cos(a + h))} ${r1(py - 13 * Math.sin(a + h))}`, k = o.kleur || STRAAL;
    return `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" fill="none" stroke="${k}" stroke-width="${o.dik || 2}" stroke-linecap="round"/><path d="M${r1(px)} ${r1(py)}L${p(.4)}L${p(-.4)}z" fill="${k}"/>`;
  }
  const gloed = (x, y, r) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#l-gloed)"/>`;
  /* Een oog van opzij, met de pupil in (x, y). Het kijkt naar links, of naar rechts met kant -1 */
  const oog = (x, y, s = 1, draai = 0, kant = 1) => g(`<path d="M7 -15C-1 -9 -2 8 7 14C20 17 34 11 46 4C36 -8 22 -16 7 -15z" fill="#fff" ${L}/><path d="M3.6 -10C-.6 -5 -.6 5 3.4 10C9 8 9.4 -7.6 3.6 -10z" fill="#86AE9C" ${L}/><path d="M1.6 -4.6C-.6 -2 -.6 2.4 1.5 4.8C4.8 3.8 5 -3.4 1.6 -4.6z" fill="${INKT}"/>
    <path d="M3 -17C18 -20 36 -10 49 4" fill="none" stroke="${INKT}" stroke-width="2.6" stroke-linecap="round"/><path d="M4 -17l-9 -6M10 -18.4l-7 -8M17 -18l-4 -8.6" ${dun}/><path d="M3 -33C17 -43 39 -38 53 -23" fill="none" stroke="#7A5B45" stroke-width="4.5" stroke-linecap="round"/>`, `translate(${r1(x)} ${r1(y)}) scale(${s * kant} ${s}) rotate(${draai})`);
  /* Een gloeilamp met het midden van de bol in (x, y) */
  const peer = (x, y, r = 30) => g(`<path d="M-9 26L-8 41H8L9 26z" fill="url(#t-metaal)" ${L}/><path d="M-9 31H9M-8.6 36H8.6" ${dun}/><path d="M-5 41q5 6 10 0z" fill="${INKT}"/><path d="M-10 27C-10 19 -30 14 -30 -4A30 30 0 1 1 30 -4C30 14 10 19 10 27z" fill="url(#l-peer)" ${L}/><path d="M-6 26L-9 2Q-4 8 0 2Q4 8 9 2L6 26" fill="none" stroke="#C98A1E" stroke-width="1.6" stroke-linejoin="round"/><path d="M-20 -8Q-17 -20 -6 -24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`, `translate(${x} ${y}) scale(${r1(r / 30)})`);
  /* Een klein ledlampje op een steun: het licht vertrekt in (x, y), de voet staat op y2 */
  const ledje = (x, y, y2) => `<path d="M${r1(x)} ${r1(y + 5)}V${r1(y2)}" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><path d="M${r1(x - 9)} ${r1(y2)}h18" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><rect x="${r1(x - 7)}" y="${r1(y + 3)}" width="14" height="7" rx="2" fill="url(#t-metaal)" ${L}/><circle cx="${r1(x)}" cy="${r1(y)}" r="5" fill="url(#l-peer)" ${L}/>`;

  /* Een kartonnen kat, 10 hoog, met de poten op 0. u naar rechts, v naar boven: vlak() zet ze in de ruimte */
  const KAT = 'M-4.4 0L-4.2 3.7C-4.7 4.2 -5.7 4.4 -6.2 5.2C-6.8 6.2 -6.7 7.2 -6.5 7.9L-6.8 10L-5.3 8.8C-4.7 8.95 -4 8.95 -3.4 8.8L-1.9 10L-2.2 7.9C-2 7.2 -2 6.5 -2.2 5.9C-.6 5.6 1.6 5.9 3.2 5.5C4.2 5.3 4.7 5.9 4.7 7C4.7 8.2 4.4 9 5 9.4C5.8 9.8 6.5 9.2 6.2 8.5C5.9 7.9 6.3 7 6.1 5.6C5.95 4.5 5.4 3.6 5.3 3L5.3 0L4.1 0L3.9 2.1C3.6 2.4 3.3 2.4 3 2.3L2.9 0L1.7 0L1.5 2.5C0 2.2 -1.2 2.2 -2 2.5L-2.1 0L-3.1 0L-3.2 2L-3.4 2L-3.4 0z';
  const STREPEN = 'M-.8 5.6C-.5 4.8 -.6 4 -.9 3.5M.6 5.6C.9 4.8 .8 4 .5 3.5M2 5.6C2.3 4.8 2.2 4 1.9 3.5M3.5 5.4C3.8 4.7 3.7 4 3.4 3.5M4.8 7.3L6.1 7.1M4.7 6.3L6.1 6.1M-4.9 8.8L-4.7 8M-4.3 8.9L-4.3 8M-3.8 8.8L-3.9 8';
  /* Een schimmenspel, schuin gezien van links vooraan. Alles staat op één lat, in cm: de lamp op `lamp`, de kat (h cm hoog) op
     `kat`, het doek op `doek`. De lamp hangt even hoog als de poten. Een straal naar een punt van de kat op hoogte v boven de lamp en
     diepte u komt op het doek op hoogte v·m en diepte u·m, met m = (doek - lamp) / (kat - lamp). Dat is de hele berekening */
  function schimmen({ lamp = 0, kat, doek, h = 10, S = 3.7, x0 = 24, y0 = 236, yl = 8, H = 50, B = 34, onder = 4, stralen, lat, max = 100, vloer }) {
    const ex = S * .72, ey = S * .34, f = h / 10, m = (doek - lamp) / (kat - lamp), R = n => Math.round(n * 1000) / 1000;
    const P = (x, y, z) => [x0 + S * x - ex * z, y0 - S * y - ey * z], p = (x, y, z) => P(x, y, z).map(r1).join(' ');
    const vlak = (x, n) => `matrix(${[-ex * f * n, -ey * f * n, 0, -S * f * n, x0 + S * x, y0 - S * yl].map(R).join(' ')})`, stok = `M-.3 2.2V${R(-yl / f)}H.3V2.2z`, w = n => R(n / (S * f * .86));
    const doekrand = `M${p(doek, onder, -B / 2)}L${p(doek, H + onder, -B / 2)}L${p(doek, H + onder, B / 2)}L${p(doek, onder, B / 2)}z`, K = n => `stroke="${INKT}" stroke-width="${w(n)}" stroke-linejoin="round" stroke-linecap="round"`;
    let s = defs() + `<clipPath id="l-knip"><path d="${doekrand}"/></clipPath>`, bank = '';
    if (lat) {
      bank = `<rect x="${r1(x0 - 12)}" y="${y0}" width="${r1(max * S + 24)}" height="27" rx="2" fill="url(#t-hout)" ${L}/>`;
      for (let i = 0; i <= max; i += 5) bank += `<path d="M${r1(x0 + S * i)} ${y0}v${i % 10 ? 5 : 9}" stroke="${INKT}" stroke-width="${i % 10 ? .8 : 1.4}"/>`;
    } else bank = T.vloer(...(vloer ? [vloer[0], y0, vloer[1]] : [r1(x0 - 24), y0, r1(max * S + 40)]));
    const [dx, dy] = P(doek, 0, 0), poot = z => { const [a, b] = P(doek, onder, z), [c, d] = P(doek, H + onder, z); return `M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d - 5)}`; };
    s += hand(bank) + hand(`<path d="M${r1(dx)} ${r1(dy)}V${r1(dy - onder * S - 2)}" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><path d="M${r1(dx - 11)} ${r1(dy)}h22" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><path d="${doekrand}" fill="url(#l-doek)" ${L}/>`);
    s += `<g clip-path="url(#l-knip)">${gloed(...P(doek, H * .4, 0), S * 26)}<g transform="${vlak(doek, m)}"><path d="${stok}" fill="${KERN}"/><path d="${KAT}" fill="${KERN}"/></g></g>` + hand(`<path d="${poot(-B / 2)}${poot(B / 2)}M${p(doek, H + onder, -B / 2)}L${p(doek, H + onder, B / 2)}M${p(doek, onder, -B / 2)}L${p(doek, onder, B / 2)}" fill="none" stroke="${INKT}" stroke-width="2.6" stroke-linecap="round"/>`);
    const A = P(lamp, yl, 0), rand = (u, v) => { const [a, b] = P(doek, yl + v * f * m, u * f * m); return straal(A[0], A[1], a, b, .5 * (kat - lamp) / (doek - lamp)); };
    if (stralen) s += rand(-1.9, 10) + rand(-4.4, 0);
    s += hand(`<path d="M${r1(x0 + S * kat - 9)} ${y0}h18" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><g transform="${vlak(kat, 1)}"><path d="${stok}" fill="#8B6A43" ${K(1.2)}/><path d="${KAT}" fill="url(#l-karton)" ${K(1.5)}/><path d="${STREPEN}" fill="none" stroke="#7A4F22" stroke-width="${w(1.7)}" stroke-linecap="round"/><path d="M-5.2 6.4L-6.9 6.7M-5.2 6.1L-6.8 5.9M-3.4 6.4L-1.8 6.7M-3.4 6.1L-1.8 5.9M-4.3 6.3V5.9" fill="none" ${K(.9)}/><path d="M-4.65 6.6H-3.95L-4.3 6.2z" fill="${INKT}"/>${[-5.25, -3.35].map(u => `<circle cx="${u}" cy="7.3" r=".52" fill="#fff" ${K(1.1)}/><circle cx="${u}" cy="7.3" r=".2" fill="${INKT}"/>`).join('')}</g>`);
    s += gloed(A[0], A[1], 26) + hand(ledje(A[0], A[1], y0));
    if (lat) for (let i = 0; i <= max; i += 10) s += tekst(x0 + S * i, y0 + 24, i);
    return { s, m, hoogte: h * m, P };
  }
  /* Verken: de kat wordt naar de lamp geschoven. De uitkomst staat er niet bij */
  function katproef() {
    const o = { kat: 46, doek: 88, h: 15, S: 3.5, x0: 34, y0: 206, yl: 7, H: 43, B: 42, vloer: [4, 402] }, { s, P } = schimmen(o), [kx] = P(o.kat, 0, 0), [dx] = P(o.doek, 0, 0), y = 98;
    return s + `<path d="M${r1(kx - 4)} ${y}H${r1(kx - 66)}" ${dun} stroke-width="1.6" stroke-dasharray="7 5"/><path d="M${r1(kx - 62)} ${y - 6}L${r1(kx - 72)} ${y}L${r1(kx - 62)} ${y + 6}" fill="none" ${L}/>` + tekst(kx - 36, y - 11, 'schuif') + tekst(P(0, 0, 0)[0], 244, 'lamp') + tekst(kx, 244, 'kat') + tekst(dx, 244, 'doek');
  }

  /* Wanneer zie je iets? (a) een scherm is zelf een bron; (b) een strip wordt verlicht door een lamp */
  function zien() {
    const tel = g(`<rect width="74" height="132" rx="10" fill="#59636D" ${L}/><rect x="6" y="10" width="62" height="110" rx="4" fill="url(#l-scherm)" ${L}/><path d="M14 24h32a5 5 0 0 1 5 5v8a5 5 0 0 1 -5 5h-25l-7 6z" fill="#fff" stroke="#6E9FC0"/><path d="M60 62h-30a5 5 0 0 0 -5 5v8a5 5 0 0 0 5 5h23l7 6z" fill="#CDEBC9" stroke="#74A874"/><path d="M14 98h26M14 107h18" stroke="#6E9FC0" stroke-width="2.4" stroke-linecap="round"/>`, 'matrix(.72 -.2 0 1 34 34)');
    const strip = g(`<path d="M0 52L22 6Q46 0 70 8L66 54Q34 46 0 52z" fill="#FFFEFA" ${L}/><path d="M66 54L70 8Q96 0 122 6L140 52Q102 46 66 54z" fill="#FFFEFA" ${L}/>
      <path d="M22 11L43 8.4L36 26L14 28z" fill="#BFE0F0" stroke="${INKT}"/><path d="M48 8.6L66 11.4L64 27L41 25.6z" fill="#FFE3A1" stroke="${INKT}"/><path d="M12 32L62 31L61 48Q34 42 5 46z" fill="#D5EBC9" stroke="${INKT}"/><path d="M74 11.6Q94 6 119 10L125 26L73 28z" fill="#F9D2B0" stroke="${INKT}"/><path d="M72 32L100 30L104 46Q88 45 71 49z" fill="#BFE0F0" stroke="${INKT}"/><path d="M105 30L126 30L133 46.6Q122 45.6 109 46z" fill="#FFE3A1" stroke="${INKT}"/>`, 'translate(398 122)');
    const lamp = `<path d="M318 172h52a26 9 0 0 0 -52 0z" fill="url(#t-metaal)" ${L}/><path d="M344 164L330 104L366 58" fill="none" stroke="${INKT}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M344 164L330 104L366 58" fill="none" stroke="#BAC4CC" stroke-width="2.4" stroke-linejoin="round"/><circle cx="330" cy="104" r="4.5" fill="#EEF2F5" ${L}/>` +
      g(`<circle cx="0" cy="24" r="10" fill="url(#l-peer)" ${L}/><path d="M-7 -8Q0 -16 7 -8L23 22H-23z" fill="url(#t-oranje)" ${L}/><path d="M-10 0L-17 16" stroke="#fff" stroke-opacity=".7" stroke-width="2.6" stroke-linecap="round"/>`, 'translate(372 54) rotate(-32)');
    return defs() + `<circle cx="66" cy="92" r="74" fill="url(#l-koel)"/>` + hand(tel + oog(236, 92, 1.05)) + straal(72, 74, 234, 91, .56) + straal(72, 116, 234, 93, .56) + tekst(72, 192, 'telefoon') +
      g(gloed(386, 76, 62) + hand(lamp + strip + oog(566, 56, 1.05, -28)) + straal(388, 80, 452, 144, .55) + straal(452, 144, 563, 58, .55) + tekst(346, 192, 'leeslampje') + tekst(468, 192, 'strip'), 'translate(8 0)');
  }
  /* Dezelfde lamp, half achter een glasplaat, een vel bakpapier en een stuk karton */
  function doorlaten() {
    const cel = (x, soort) => {
      const plaat = `x="${x + 4}" y="6" width="88" height="126"`, id = `l-plaat${soort}`;
      const achter = gloed(x, 66, 78) + hand(Array.from({ length: 12 }, (_, i) => i * Math.PI / 6 + .26).map(a => `<path d="M${r1(x + 44 * Math.cos(a))} ${r1(62 + 44 * Math.sin(a))}L${r1(x + 56 * Math.cos(a))} ${r1(62 + 56 * Math.sin(a))}" stroke="${STRAAL}" stroke-width="2.2" stroke-linecap="round"/>`).filter((_, i) => i !== 2 && i !== 3).join('') + peer(x, 66));
      if (soort === 'a') return achter + `<rect ${plaat} rx="2" fill="#CFE6EE" fill-opacity=".28"/>` + hand(`<rect ${plaat} rx="2" fill="none" ${L}/><path d="M${x + 62} 16L${x + 40} 48M${x + 80} 14L${x + 38} 74M${x + 84} 32L${x + 62} 64" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-opacity=".9"/><path d="M${x + 92} 9l5 3v124l-5 -4zM${x + 4} 132l5 4h88l-5 -4z" fill="#A9CFD9" ${L}/>`);
      if (soort === 'b') return achter + `<clipPath id="${id}"><path d="M${x + 4} 6H${x + 92}V118L${x + 78} 132H${x + 4}z"/></clipPath><path d="M${x + 4} 6H${x + 92}V118L${x + 78} 132H${x + 4}z" fill="#F1E9D8"/><g clip-path="url(#${id})"><circle cx="${x}" cy="62" r="46" fill="#FFF6CF" filter="url(#l-wazig3)"/><circle cx="${x}" cy="62" r="24" fill="#FFFDF0" filter="url(#l-wazig3)"/></g>` + hand(`<path d="M${x + 4} 6H${x + 92}V118L${x + 78} 132H${x + 4}z" fill="none" ${L}/><path d="M${x + 92} 118q-12 -2 -13 3l-1 11z" fill="#FBF6EA" ${L}/>`);
      return achter + hand(`<rect ${plaat} fill="url(#l-karton)" ${L}/><path d="M${x + 92} 6l6 4v126l-6 -4zM${x + 4} 132l6 4h88l-6 -4z" fill="#A97E48" ${L}/><path d="M${x + 16} 30h30M${x + 58} 52h22M${x + 22} 84h44M${x + 48} 108h30" stroke="#B88A52" stroke-width="1.4" stroke-linecap="round"/>`);
    };
    return defs() + ['a', 'b', 'c'].map((s, i) => cel(94 + 210 * i, s)).join('') + ['(a) glasplaat', '(b) bakpapier', '(c) karton'].map((t, i) => tekst(120 + 210 * i, 164, t, { maat: 17 })).join('');
  }

  /* Een zangeres van 84 hoog, met haar voeten in (0, 0) */
  const zangeres = `<path d="M-9 0L-6 -36H7L10 0H3L1 -26L-2 0z" fill="#4C6A94" ${L}/><path d="M-9 -61Q0 -66 10 -61L9 -34H-8z" fill="#F2B24C" ${L}/><path d="M8 -59L18 -50L25 -62" fill="none" stroke="${INKT}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 -59L18 -50L25 -62" fill="none" stroke="#C98F67" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-9 -78Q-9 -86 1 -86Q11 -86 11 -76Q12 -66 14 -60L6 -62H-3z" fill="#4A342A" ${L}/><path d="M-7 -75Q-7 -82 1 -82Q7 -81 7 -74Q6 -66 0 -65Q-6 -66 -7 -75z" fill="#D9A37B" ${L}/><path d="M-7 -58L-15 -49L-9 -64" fill="none" stroke="${INKT}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 -58L-15 -49L-9 -64" fill="none" stroke="#C98F67" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -61L-7 -70" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/><circle cx="-6.6" cy="-71" r="3" fill="#8996A1" ${L}/>`;
  /* Een podium met een spot. De bundel loopt van de spot (sx, sy) langs twee rechte randen naar de vloer. De schaduw van de zangeres
     (84 hoog, voeten in fx) reikt op de vloer tot waar de straal over haar hoofd de vloer raakt */
  function podium(x, mist) {
    const B = 330, vy = 176, sx = 88, sy = 34, fx = 168, k = 84, reik = (fx - sx) * k / (vy - sy - k), links = 118, rechts = fx + reik + 22, mx = (links + rechts) / 2, rx = (rechts - links) / 2, ry = 13;
    let z = 7; const lot = () => (z = (z * 16807) % 2147483647) / 2147483647; let druppels = '';
    for (let i = 0; i < 150; i++) { const t = .06 + .94 * Math.sqrt(lot()), u = lot(), y = sy + (vy - sy) * t, a = sx + (links - sx) * t, b = sx + (rechts - sx) * t; druppels += `<circle cx="${r1(a + 3 + (b - a - 6) * u)}" cy="${r1(y)}" r="${r1(.7 + lot())}" fill="#fff" fill-opacity="${r1(.5 + .5 * lot())}"/>`; }
    const plooi = [0, 1, 2, 3].map(i => `M${8 + i * 13} 0Q${2 + i * 13} 80 ${8 + i * 13} 158`).join(''), gordijn = `<path d="M0 0H52Q44 80 54 158H0z" fill="#5A5F8C" ${L}/><path d="${plooi}" fill="none" stroke="#3F4470" stroke-width="2"/>`;
    const id = `l-podium${mist ? 2 : 1}`;
    return g(`<clipPath id="${id}"><rect width="${B}" height="204" rx="6"/></clipPath><g clip-path="url(#${id})"><rect width="${B}" height="204" fill="url(#l-zaal)"/><rect y="150" width="${B}" height="54" fill="url(#l-planken)"/><path d="M0 150H${B}M0 163H${B}M0 182H${B}" fill="none" stroke="#5C4A39" stroke-width="1.2"/>` +
      hand(gordijn + g(gordijn, `translate(${B} 0) scale(-1 1)`)) + `<ellipse cx="${r1(mx)}" cy="${vy}" rx="${r1(rx)}" ry="${ry}" fill="${VOL}"/><path d="M${fx - 9} ${vy + 2}L${r1(fx + reik * .72)} ${vy - 4}Q${r1(fx + reik)} ${vy - 8} ${r1(fx + reik)} ${vy - 1}Q${r1(fx + reik)} ${vy + 5} ${r1(fx + reik * .72)} ${vy + 3}L${fx + 10} ${vy + 3}z" fill="#4A3C30" fill-opacity=".8"/>` +
      (mist ? `<path d="M${sx - 7} ${sy + 5}L${links} ${vy}A${r1(rx)} ${ry} 0 0 0 ${r1(rechts)} ${vy}L${sx + 9} ${sy - 1}z" fill="#FFEDB0" fill-opacity=".55"/><path d="M${fx + 2} ${vy - k}L${r1(fx + reik)} ${vy - 2}L${fx + 4} ${vy + 2}z" fill="#3A4159" fill-opacity=".3"/>` : '') + hand(g(zangeres, `translate(${fx} ${vy})`)) + (mist ? druppels : '') +
      hand(`<path d="M0 12H${B}" stroke="${INKT}" stroke-width="5"/><path d="M0 12H${B}" stroke="#8996A1" stroke-width="2.4"/><path d="M${sx - 6} 12V26" stroke="${INKT}" stroke-width="4"/>` + g(`<path d="M-13 -20H13L15 8H-15z" fill="#59636D" ${L}/><path d="M-9 -14V2" stroke="#fff" stroke-opacity=".5" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="0" cy="8" rx="15" ry="4.6" fill="url(#l-peer)" ${L}/>`, `translate(${sx - 4} ${sy - 6}) rotate(-32)`)) + `</g><rect width="${B}" height="204" rx="6" fill="none" ${L}/>`, `translate(${x} 0)`);
  }

  /* De zon en de maan op 12 augustus 2026. In Ukkel was de maan 1,033 keer zo breed als de zon (schijnbaar), en was 0,911 van de middellijn
     bedekt. De middelpunten liggen dan R + 1,033 R - 2·0,911 R = 0,211 R uit elkaar, onder een hoek van 168° vanaf boven, tegen de klok in */
  function sikkel(x, y, R, verhouding = 1.033, bedekt = .911, V = 168) {
    const r = R * verhouding, d = R + r - 2 * R * bedekt, w = V * Math.PI / 180, ux = -Math.sin(w), uy = -Math.cos(w), a = (d * d + R * R - r * r) / (2 * d), h = Math.sqrt(R * R - a * a), q = t => `${r1(x + a * ux - t * h * uy)} ${r1(y + a * uy + t * h * ux)}`;
    return `M${q(1)}A${R} ${R} 0 ${a > 0 ? 1 : 0} 1 ${q(-1)}A${r1(r)} ${r1(r)} 0 0 0 ${q(1)}z`;
  }
  function eclips() {
    const B = 184, H = 148, R = 27, cx = 92, cy = 58, kader = (x, id, s) => g(`<clipPath id="${id}"><rect width="${B}" height="${H}" rx="6"/></clipPath><g clip-path="url(#${id})">${s}</g><rect width="${B}" height="${H}" rx="6" fill="none" ${L}/>`, `translate(${x} 1)`);
    const slierten = [8, 34, 62, 88, 117, 146, 171, 199, 226, 252, 281, 308, 335].map((h, i) => { const a = h * Math.PI / 180, l = R * [2.9, 2.1, 2.5, 1.9][i % 4], p = (hh, q) => `${r1(cx + q * Math.cos(hh))} ${r1(cy + q * Math.sin(hh))}`; return `<path d="M${p(a - .3, R)}L${p(a, l)}L${p(a + .3, R)}z" fill="#fff" fill-opacity=".34"/>`; }).join('');
    const spanje = `<rect width="${B}" height="${H}" fill="url(#l-schemer)"/>${[[22, 20], [150, 26], [40, 74], [166, 70], [128, 14]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.3" fill="#fff"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="${R * 2.4}" fill="url(#l-kroon)"/><g filter="url(#l-wazig1)">${slierten}</g><circle cx="${cx}" cy="${cy}" r="${r1(R * 1.04)}" fill="#141B2E" stroke="#fff" stroke-width="1.2"/>` + hand(`<path d="M-4 128Q24 104 52 120Q84 98 112 118Q146 100 190 124V152H-4z" fill="#3A3E58" ${L}/><path d="M-4 142Q50 126 100 138T190 134V152H-4z" fill="#262B42" ${L}/>`);
    const boom = (x, h) => `<path d="M${x} 134V${134 - h * .4}" stroke="${INKT}" stroke-width="2.4"/><path d="M${x} ${134 - h}Q${x + h * .3} ${134 - h * .6} ${x + h * .2} ${134 - h * .25}H${x - h * .2}Q${x - h * .3} ${134 - h * .6} ${x} ${134 - h}z" fill="#6E8F62" ${L}/>`;
    const belgie = `<rect width="${B}" height="${H}" fill="url(#l-avond)"/><circle cx="${cx + 5}" cy="${cy - 23}" r="44" fill="url(#l-gloed)" opacity=".8"/><path d="${sikkel(cx, cy, R)}" fill="#FFFDF0" stroke="#E79A1C" stroke-width="1.2" stroke-linejoin="round"/>` + hand(`<path d="M-4 134H190V152H-4z" fill="#A9BC85" ${L}/>${[14, 32, 50].map((x, i) => boom(x, 34 - i * 3)).join('')}<path d="M124 134V118H160V134z" fill="#E9D5BE" ${L}/><path d="M119 119L130 104H154L165 119z" fill="#B0705A" ${L}/><path d="M138 134V124H146V134" fill="#8B6A43" ${L}/>`);
    return defs() + kader(1, 'l-e1', spanje) + kader(195, 'l-e2', belgie) + tekst(93, 170, '(a) Noord-Spanje', { maat: 17 }) + tekst(287, 170, '(b) België', { maat: 17 });
  }

  /* Halvemaan: de grens tussen licht en donker is recht. Maansverduistering: ze is een boog. De kernschaduw van de aarde is bij de maan
     ongeveer 2,6 keer zo breed als de maan. Hier is 0,6 van de middellijn bedekt: de middelpunten liggen 2,6 r + r - 1,2 r = 2,4 r uit elkaar */
  function maan() {
    const r = 48, cy = 68, vlek = (x, f = .16) => [[-16, -18, 11, 8], [9, -26, 8, 5], [20, -4, 12, 9], [-6, 6, 9, 7], [-26, 10, 6, 5], [12, 22, 10, 6], [-12, 30, 7, 4], [30, 16, 4, 3]].map(([a, b, p, q]) => `<ellipse cx="${x + a}" cy="${cy + b}" rx="${p}" ry="${q}" fill="#7C7358" fill-opacity="${f}"/>`).join('');
    const doos = (x, s) => `<rect x="${x}" y="1" width="156" height="134" rx="6" fill="url(#l-nacht)"/>${[[18, 20], [138, 30], [26, 112], [130, 118], [146, 78]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="1.2" fill="#fff"/>`).join('')}${s}<rect x="${x}" y="1" width="156" height="134" rx="6" fill="none" ${L}/>`;
    const a = 79, b = 251, hx = b - .8 * 2.4 * r, hy = cy + .6 * 2.4 * r;
    return defs() + doos(1, `<circle cx="${a}" cy="${cy}" r="${r}" fill="#2E3A58"/><path d="M${a} ${cy - r}A${r} ${r} 0 0 1 ${a} ${cy + r}z" fill="url(#l-maan)"/><clipPath id="l-m1"><path d="M${a} ${cy - r}A${r} ${r} 0 0 1 ${a} ${cy + r}z"/></clipPath><g clip-path="url(#l-m1)">${vlek(a)}</g><circle cx="${a}" cy="${cy}" r="${r}" fill="none" stroke="#7E8AA6" stroke-width=".8"/>`) +
      doos(173, `<circle cx="${b}" cy="${cy}" r="${r}" fill="url(#l-maan)"/>${vlek(b)}<clipPath id="l-m2"><circle cx="${b}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#l-m2)"><circle cx="${r1(hx)}" cy="${r1(hy)}" r="${r1(2.6 * r)}" fill="#33242A" fill-opacity=".9" filter="url(#l-wazig0)"/></g><circle cx="${b}" cy="${cy}" r="${r}" fill="none" stroke="#7E8AA6" stroke-width=".8"/>`) +
      tekst(a, 158, '(a) halvemaan', { maat: 17 }) + tekst(b, 158, '(b) verduistering', { maat: 17 });
  }

  /* Twee foto's van dezelfde vaas: met een kleine flitser en met een groot ledpaneel, op hoogte 150. De muur staat 1,25 keer zo ver als de
     vaas, dus een punt op hoogte z heeft zijn schaduw op 150 + 1,25 (z - 150) = 1,25 z - 37,5. Het onderste deel valt op de tafel */
  function fotos() {
    const vaas = 'M-15 0Q-24 -20 -15 -36Q-9 -44 -9 -52H9Q9 -44 15 -36Q24 -20 15 0z', tak = 'M0 -50Q-3 -70 4 -92M1 -66Q-12 -72 -18 -84M2 -74Q14 -78 20 -90', blad = [[4, -97, 6, 9, 10], [-20, -89, 5, 8, -30], [22, -95, 5, 8, 30], [-8, -70, 4, 7, -50], [12, -80, 4, 7, 50]];
    const bloem = k => blad.map(([x, y, p, q, w]) => `<ellipse cx="${x}" cy="${y}" rx="${p}" ry="${q}" transform="rotate(${w} ${x} ${y})" ${k}/>`).join('');
    const foto = (x, zacht) => { const id = `l-f${zacht ? 2 : 1}`, S = `fill="#6F6253" stroke="#6F6253"`; return g(`<rect x="1" y="1" width="182" height="152" rx="3" fill="#fff" ${L}/><clipPath id="${id}"><rect x="10" y="10" width="164" height="134"/></clipPath><clipPath id="${id}w"><rect x="10" y="10" width="164" height="102"/></clipPath><g clip-path="url(#${id})"><rect x="10" y="10" width="164" height="104" fill="url(#l-wand)"/><rect x="10" y="112" width="164" height="34" fill="url(#l-tafel)"/>
      <g${zacht ? ' filter="url(#l-wazig2)"' : ''} opacity="${zacht ? .62 : .7}"><path d="M50 130L100 112H144L82 131z" fill="#6F6253"/></g><g clip-path="url(#${id}w)"><g opacity="${zacht ? .72 : .7}"${zacht ? ' filter="url(#l-wazig2)"' : ''}>${g(`<path d="${vaas}" ${S}/><path d="${tak}" fill="none" stroke="#6F6253" stroke-width="3"/>${bloem(S)}`, 'translate(122 149.5) scale(1.25)')}</g></g></g>` +
      hand(`<path d="M10 112H174" ${dun}/>` + g(`<path d="${tak}" fill="none" stroke="#5F7F4E" stroke-width="2.6" stroke-linecap="round"/>${bloem(`fill="#F2A35E" ${L}`)}<path d="${vaas}" fill="url(#l-vaas)" ${L}/>`, 'translate(66 130)')) + `<rect x="10" y="10" width="164" height="134" fill="none" stroke="${INKT}" stroke-width=".8"/>`, `translate(${x} 0)`); };
    return defs() + foto(1, false) + foto(195, true) + tekst(93, 176, '(a)', { maat: 17 }) + tekst(287, 176, '(b)', { maat: 17 });
  }

  /* Een brede lamp: een ronde lamp van s cm breed, een rond stuk karton van 12 cm op 40 cm van de lamp, en een scherm op 100 cm.
     zicht: het deel van de lamp dat je ziet vanaf een punt van het scherm, y cm boven het midden. Van op 60 cm bedekt het karton
     op de plaats van de lamp een cirkel van 12·100/60 = 20 cm breed, met het midden 2y/3 cm lager dan dat van de lamp */
  function zicht(s, y) {
    const a = s / 2, b = 10, e = Math.abs(y) * 2 / 3;
    if (e >= a + b) return 1; if (e <= b - a) return 0;
    const A = Math.acos((e * e + a * a - b * b) / (2 * e * a)), C = Math.acos((e * e + b * b - a * a) / (2 * e * b));
    return 1 - (a * a * (A - Math.sin(2 * A) / 2) + b * b * (C - Math.sin(2 * C) / 2)) / (Math.PI * a * a);
  }
  const meng = (f) => '#' + [1, 3, 5].map(i => { const k = parseInt(KERN.slice(i, i + 2), 16), v = parseInt(VOL.slice(i, i + 2), 16); return Math.round(k + (v - k) * f).toString(16).padStart(2, '0'); }).join('');
  /* De proef van opzij, op schaal. Met gelijkvormige driehoeken: de kernschaduw is 12·100/40 - s·60/40 = 30 - 1,5 s hoog, en elke
     halfschaduw 1,5 s. Het scherm is in elk punt zo helder als het deel van de lamp dat je daar ziet. Met hemel: true is de lamp de
     zon, het karton de maan en het scherm de aarde */
  function breed({ s, y = 0, hemel }) {
    const K = 3.5, cy = 138, X = d => r1(46 + K * d), Y = h => r1(cy - K * h), kern = 30 - 1.5 * s, buiten = 15 + .75 * s, a = s / 2, vlak = (h, k, o) => `<path d="M${X(40)} ${Y(6)}L${X(100)} ${Y(h)}V${Y(-h)}L${X(40)} ${Y(-6)}z" fill="${k}" fill-opacity="${o}"/>`;
    let t = defs() + gloed(X(0), cy, r1(Math.min(46, 28 + a * K))) + vlak(buiten, HALF, .6) + vlak(kern / 2, KERN, .7);
    for (let h = -34; h < 34; h++) t += `<rect x="${X(100)}" y="${Y(h + 1)}" width="12" height="${K + .4}" fill="${meng(zicht(s, h + .5))}"/>`;
    t += `<rect x="${X(100)}" y="${Y(34)}" width="12" height="${68 * K}" fill="none" ${L}/>`;
    [a, -a].forEach(h => { const opKarton = h + (y - h) * .4, vrij = Math.abs(opKarton) >= 6; t += vrij ? straal(X(0), Y(h), X(100), Y(y), .62) : straal(X(0), Y(h), X(40), Y(opKarton), .55); });
    t += hand(hemel ? `<circle cx="${X(0)}" cy="${cy}" r="${a * K}" fill="${LAMP}" ${L}/><circle cx="${X(40)}" cy="${cy}" r="${6 * K}" fill="#C9CED6" ${L}/><path d="M${X(100) + 12} ${Y(34)}h10q14 ${34 * K} 0 ${68 * K}h-10z" fill="#A9CFE8" ${L}/><path d="M${X(100) + 12} ${Y(27)}q9 2 8 12t-8 14zM${X(100) + 12} ${Y(-14)}q13 8 11 24t-11 22z" fill="#A9C79A" ${dun}/>`
      : `<rect x="${X(0) - 10}" y="${Y(a)}" width="10" height="${r1(s * K)}" rx="2" fill="${LAMP}" ${L}/><path d="M${X(40)} ${Y(6)}V${Y(-6)}" stroke="${INKT}" stroke-width="6" stroke-linecap="butt"/><path d="M${X(40)} ${Y(5.7)}V${Y(-5.7)}" stroke="#C99C62" stroke-width="3"/>`);
    t += oog(X(100) + 13, Y(y), .5) + tekst(X(0), 278, hemel ? 'zon' : 'lamp') + tekst(X(40), 278, hemel ? 'maan' : 'karton') + tekst(X(100), 278, hemel ? 'aarde' : 'scherm');
    return t + (hemel ? tekst(220, 299, 'niet op schaal') : tekst(X(40), 299, 'op 40 cm') + tekst(X(100), 299, 'op 100 cm'));
  }
  /* Wat het oog ziet als het van daar terugkijkt naar de lamp, of naar de zon met de maan ervoor */
  function terugblik({ s, y, hemel }) {
    const k = 3.4, c = 75, totaal = zicht(s, y) === 0, dy = c + y * 2 / 3 * k, lucht = hemel ? (totaal ? '#2A3658' : '#BFD8EA') : '#FBF3E2';
    return defs() + `<clipPath id="l-blik"><rect x="1" y="1" width="148" height="148" rx="8"/></clipPath><g clip-path="url(#l-blik)"><rect width="150" height="150" fill="${lucht}"/>${hemel && totaal ? `<circle cx="${c}" cy="${r1(dy)}" r="${r1(10 * k * 2)}" fill="url(#l-kroon)"/>` : gloed(c, c, r1(s / 2 * k + 26))}<circle cx="${c}" cy="${c}" r="${r1(s / 2 * k)}" fill="${LAMP}" ${L}/><circle cx="${c}" cy="${r1(dy)}" r="${r1(10 * k)}" ${hemel ? `fill="${totaal ? '#141B2E' : '#A9C6DB'}"` : 'fill="url(#l-karton)"'} ${L}/></g><rect x="1" y="1" width="148" height="148" rx="8" fill="none" ${L}/>`;
  }

  /* De voorkant: een schimmenspel met de schaduw op ware verhouding, en twee stralen net langs de rand van de kat */
  function omslag() {
    const F = 2.62, { s } = schimmen({ kat: 38, doek: 84, h: 19, S: 3.9, x0: 46, y0: 368, yl: 10, H: 62, B: 60, onder: 5, stralen: true, vloer: [-20, 540] });
    return `<defs><linearGradient id="l-fond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E0"/><stop offset=".62" stop-color="#FCE3B4"/><stop offset="1" stop-color="#F3C98B"/></linearGradient></defs><rect width="1260" height="1180" fill="url(#l-fond)"/>` + g(s, `scale(${F})`);
  }
  wereld.Licht = { STRAAL, VOL, HALF, KERN, LAMP, defs, straal, gloed, oog, peer, ledje, schimmen, katproef, zien, doorlaten, podium, sikkel, eclips, maan, fotos, zicht, breed, terugblik, omslag };
  if (typeof module !== 'undefined') module.exports = wereld.Licht;
})(typeof window !== 'undefined' ? window : globalThis);
