/* De tekeningen van het handboek Druk en drijven: elke functie tekent één opstelling, voor het boek (maak.js) en voor de
   proeven online. De onderdelen komen uit Studiemateriaal/proeven/teken.js. Elke deuk en elke pijl volgt uit een berekening,
   die in commentaar bij de functie staat. Alles eigen werk. */
(function (wereld) {
  const T = wereld.Teken || require('../../../../Studiemateriaal/proeven/teken.js'), { hand, tekst, pijl, r1, g } = T;
  const INKT = T.INKT, L = `stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`, KM = (n, d) => (d == null ? String(n) : n.toFixed(d)).replace('.', ',');
  const GZ = 9.81;         // N/kg
  const VLAK = '#1F6FB2';  // het contactoppervlak: blauw, altijd met arcering of een dikke lijn. Een kracht is rood en heeft een pijlpunt
  const lijn = (id, stops, r = 'x2="0" y2="1"') => `<linearGradient id="${id}" x1="0" y1="0" ${r}>${stops.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const verlopen = `<defs>${lijn('d-klinker', [[0, '#E3A584'], [1, '#C27A55']], 'x2=".5" y2="1"')}${lijn('d-schuim', [[0, '#FCE9A4'], [1, '#F2D06E']])}${lijn('d-grond', [[0, '#BC9A72'], [1, '#A17E58']])}
    ${lijn('d-geel', [[0, '#FFEBB0'], [.6, '#F8CE68'], [1, '#EDB23C']])}${lijn('d-laars', [[0, '#8DB398'], [1, '#547F62']])}${lijn('d-jas', [[0, '#FFD98C'], [1, '#F0AE47']])}${lijn('d-sneeuw', [[0, '#FFFFFF'], [1, '#CFE1ED']])}
    ${lijn('d-buis', [[0, '#93A0AB'], [.35, '#F4F7F9'], [1, '#7C8994']])}${lijn('d-veren', [[0, '#DCE3E9'], [1, '#93A3B1']])}${lijn('d-fond', [[0, '#FFF6E0'], [.62, '#FCE3B4'], [1, '#F3C98B']])}
    <pattern id="d-arcering" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#DCEBF8"/><path d="M1.5 0V6" stroke="${VLAK}" stroke-width="1.7"/></pattern></defs>`;
  const vorm = (d, kleur) => `<path d="${d}" fill="${kleur}" ${L}/>`, bol = (x, y, r, kleur) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${kleur}" ${L}/>`;
  /* Een arm, been of buis: een dikke lijn met een rand */
  const buis = (d, dik, kleur) => `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="${dik + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* Een contactoppervlak: van opzij een dikke blauwe lijn, van onderen een gearceerde rechthoek op ware vorm */
  const raakt = (x1, y1, x2, y2) => `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="${VLAK}" stroke-width="4.6"/>`;
  const vlak = (x, y, b, h) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(b)}" height="${r1(h)}" fill="url(#d-arcering)" stroke="${VLAK}" stroke-width="1.5"/>`;
  /* Uit pull request 65 (nog niet aanvaard), met dezelfde naam en argumenten: later te vervangen door T.muur */
  const muur = (x, y, h, kant = 1) => `<rect width="24" height="${h}" fill="url(#t-zij)" transform="translate(${x} ${y}) scale(${kant} 1)"/><path d="M${x} ${y}v${h}" ${L}/>`;
  /* Een grond of kussen in doorsnede: de bovenrand van x1 tot x2 op hoogte y, met kuilen [links, rechts, diepte], tot onder */
  const rand = (x1, x2, y, kuilen) => `M${x1} ${y}` + kuilen.map(([l, r, z]) => { const u = 4 + z * .5; return `H${r1(l - u)}Q${r1(l - 1)} ${y} ${r1(l)} ${r1(y + z)}H${r1(r)}Q${r1(r + 1)} ${y} ${r1(r + u)} ${y}`; }).join('') + `H${x2}`;

  // --- de klinker op schuimrubber ---
  /* Een balk in schuine projectie: (x, y) is linksonder vooraan; b, h en d in px. De diepte loopt naar rechtsboven, op halve lengte */
  const SCHUIN = .5 * Math.SQRT1_2, KLEUR = { klinker: ['url(#d-klinker)', '#F0C6AA', '#A9623F'], hout: ['url(#t-hout)', '#FDF6D8', '#D6B768'] };
  function balk(x, y, b, h, d, soort) {
    const s = r1(d * SCHUIN), [voor, boven, zij] = KLEUR[soort];
    const korrel = soort === 'hout' ? [.24, .5, .76].map(f => h > b ? `M${r1(x + b * f)} ${r1(y - h + 5)}q${f > .4 ? 3 : -3} ${r1(h * .5)} 0 ${r1(h - 10)}` : `M${x + 5} ${r1(y - h * f)}q${r1(b * .4)} ${f > .4 ? -3 : 3} ${b - 10} 0`).map(p => `<path d="${p}" fill="none" stroke="#C9A85C" stroke-width="1"/>`).join('')
      : [[.12, .3], [.3, .72], [.47, .28], [.63, .66], [.8, .36], [.9, .78]].map(([i, j]) => `<circle cx="${r1(x + b * i)}" cy="${r1(y - h * j)}" r="1.1" fill="#8E4F31"/>`).join('');
    return vorm(`M${x} ${r1(y - h)}l${s} ${-s}h${b}l${-s} ${s}z`, boven) + vorm(`M${x + b} ${r1(y)}l${s} ${-s}v${-h}l${-s} ${s}z`, zij) + `<rect x="${x}" y="${r1(y - h)}" width="${b}" height="${h}" rx="1.5" fill="${voor}" ${L}/>${korrel}`;
  }
  /* De blokken: 20 cm x 10 cm x 5,0 cm. Klinker 2,04 kg (2040 kg/m3), hout 0,70 kg (700 kg/m3). De stand: breed, hoog, diep in cm */
  const CM = 5, BLOK = { klinker: 2.04, hout: .70 }, STAND = { plat: [20, 5, 10], zijkant: [20, 10, 5], rechtop: [10, 20, 5] };
  /* Het schuimrubber is 20 cm dik en veert evenredig: 1,0 cm deuk per kPa. Bij hoogstens 4 kPa is de deuk 4 cm op 20 cm. Echt
     schuimrubber doet dat maar bij benadering, daarom heten de deuken berekend. Met F in N, A in cm2, p in Pa, deuk in cm */
  const SCHUIM = { b: 26, h: 20, d: 14, perkPa: 1.0 };
  const druk = (blok, stand) => { const [b, , d] = STAND[stand], F = BLOK[blok] * GZ, A = b * d, p = F / (A * 1e-4); return { F, A, p, deuk: SCHUIM.perkPa * p / 1000 }; };
  const newton = F => `${KM(F, F < 10 ? 1 : 0)} N`, PN = 2.5;  // PN: pixels per newton bij de pijl
  /* (x, y) is de linkerbovenhoek van het schuimrubber vooraan; de doorsnede loopt langs de voorkant van het blok.
     o.los: het blok hangt er nog boven, zonder deuk. o.kracht: de kracht van het blok op het schuimrubber, met o.stil zonder getal */
  function klinkerproef(x, y, blok, stand, o = {}) {
    const [bc, hc, dc] = STAND[stand], b = bc * CM, h = hc * CM, d = dc * CM, B = SCHUIM.b * CM, H = SCHUIM.h * CM, s = r1(SCHUIM.d * CM * SCHUIN), w = druk(blok, stand), z = o.los ? 0 : w.deuk * CM, l = x + (B - b) / 2, r = l + b;
    const gaten = [[.07, .3, 4], [.2, .62, 5], [.33, .88, 3.5], [.14, .86, 3], [.62, .88, 4], [.8, .74, 5], [.92, .9, 3], [.36, .68, 2.6], [.47, .93, 3]].map(([i, j, q]) => `<ellipse cx="${r1(x + B * i)}" cy="${r1(y + H * j)}" rx="${q}" ry="${r1(q * .7)}" fill="#DDB550" stroke="${INKT}" stroke-width=".8"/>`).join('');
    const boven = z ? rand(x, x + B, y, [[l, r, z]]) : `M${x} ${y}H${x + B}`;
    let t = vorm(`M${x} ${y}l${s} ${-s}h${B}l${-s} ${s}z`, '#FFF3C6') + vorm(`M${x + B} ${y}l${s} ${-s}v${H}l${-s} ${s}z`, '#E2BE5C');
    if (z) t += `<path d="M${r1(l - 9)} ${y - .8}H${r1(r + 9)}L${r} ${r1(y + z)}H${l}z" fill="#EBCB6C"/>`;
    t += balk(l, r1(y + z - (o.los ? 40 : 0)), b, h, d, blok) + `<path d="${boven}V${y + H}H${x}z" fill="url(#d-schuim)" ${L}/>${gaten}`;
    t = verlopen + hand(t);
    if (!o.los) t += raakt(l, y + z, r, y + z);
    if (o.kracht) t += pijl(l + b / 2, y + z, l + b / 2, y + z + w.F * PN, o.stil ? '' : newton(w.F), { dx: 9, dy: Math.max(-12, 23 - w.F * PN) });  // bij een korte pijl staat het getal lager, onder het blok
    return t;
  }
  /* Hetzelfde blok van onderen gezien, op dezelfde schaal: het contactoppervlak op ware vorm, met (x, y) als midden van de bovenrand */
  const voetafdruk = (x, y, stand) => { const [b, , d] = STAND[stand]; return vlak(x - b * CM / 2, y, b * CM, d * CM) + tekst(x, y + d * CM + 17, `${b * d} cm²`, { kleur: VLAK, vet: 1 }); };

  // --- de maaimachine in het rietland ---
  const riet = (x, y, h, k = 1) => `<path d="M${x} ${y}q${r1(2 * k)} ${r1(-h * .5)} ${r1(5 * k)} ${-h}" fill="none" stroke="#8EA36C" stroke-width="2"/><path d="M${r1(x + 1.6 * k)} ${r1(y - h * .42)}q${r1(9 * k)} -8 ${r1(12 * k)} -20" fill="none" stroke="#A9BC86" stroke-width="2"/><path d="M${r1(x + 5 * k)} ${-h + y}q${r1(-5 * k)} -9 ${r1(3 * k)} -20q${r1(6 * k)} 9 ${r1(-1 * k)} 20z" fill="#B79C7E" stroke="#7F6B56" stroke-width=".8"/>`;
  /* 60 px per meter. De machine: 11 000 kg op 6,9 m2, 15,6 kPa. De natuurwerker: 80 kg op één laars van 210 cm2, 37,4 kPa.
     Gekozen model voor deze natte grond: tot 20 kPa zakt iets 0,2 cm weg per kPa, daarboven bezwijkt ze en komt er per kPa 1 cm bij.
     Dat geeft 3,1 cm (1,9 px) en 21 cm (12,8 px). De echte diepte hangt ook van de grond en van de vorm af */
  function maaier() {
    const y = 172, px = kPa => .6 * (kPa < 20 ? .2 * kPa : 4 + kPa - 20), zm = px(11000 * GZ / 6.9 / 1000), zn = px(80 * GZ / .0210 / 1000), b = y + zm - 5, s = y + zn, l = 168, r = l + 240;
    const achter = [[186, 118], [204, 131], [222, 112], [262, 126], [404, 122], [418, 134], [432, 116], [446, 128], [458, 138], [470, 120]].map(([x, h], i) => riet(x, y + 4, h - 20, i % 2 ? 1 : -1)).join('');
    const stoppels = [44, 94, 110, 124, 140].map(x => `<path d="M${x} ${y + 1}v-9M${x + 5} ${y + 1}v-6" stroke="#8EA36C" stroke-width="2" stroke-linecap="round"/>`).join('');
    // de rups: band, loopwielen en de noppen, met onderaan 4,0 m op de grond. De lijn b loopt in het midden van de band, die 10 px dik is
    const band = `M${l} ${b}H${r}L${r + 21} ${b - 24}A17 17 0 0 0 ${r + 6} ${b - 50}H${l - 6}A17 17 0 0 0 ${l - 21} ${b - 24}z`;
    let m = vorm(`M${l + 4} ${b - 62}H${r - 2}L${r + 16} ${b - 44}V${b - 34}H${l - 8}V${b - 50}z`, '#8A96A1') + `<path d="${band}" fill="#E4E9ED" stroke="${INKT}" stroke-width="10" stroke-linejoin="round"/><path d="${band}" fill="none" stroke="#6B7782" stroke-width="7" stroke-linejoin="round"/>`;
    for (let x = l + 6; x < r; x += 13) m += `<path d="M${x} ${b - 1.5}v5M${x} ${b - 54}v5" stroke="${INKT}" stroke-width="3"/>`;
    m += [0, 1, 2, 3, 4].map(i => T.g(bol(0, 0, 18, 'url(#t-schijf)') + bol(0, 0, 5, '#6B7782'), `translate(${l + 24 + 48 * i} ${r1(b - 24)})`)).join('') + bol(l - 4, b - 32, 9, 'url(#t-schijf)') + bol(r + 4, b - 32, 9, 'url(#t-schijf)');
    // de motorkap, de cabine en de maaikop vooraan
    m += vorm(`M${l + 26} ${b - 96}V${b - 124}h7V${b - 96}z`, 'url(#t-metaal)') + vorm(`M${l + 2} ${b - 62}V${b - 92}Q${l + 2} ${b - 100} ${l + 11} ${b - 100}H${l + 118}V${b - 62}z`, 'url(#d-geel)') + [0, 1, 2].map(i => `<path d="M${l + 12} ${b - 74 - 7 * i}h16" ${L}/>`).join('');
    m += vorm(`M${l + 118} ${b - 62}V${b - 152}H${l + 200}L${l + 222} ${b - 100}V${b - 62}z`, 'url(#d-geel)') + `<path d="M${l + 126} ${b - 100}V${b - 143}H${l + 156}V${b - 100}zM${l + 164} ${b - 100}V${b - 143}H${l + 194}L${l + 212} ${b - 100}z" fill="#DDF0F6" ${L}/><path d="M${l + 160} ${b - 146}V${b - 62}M${l + 166} ${b - 86}h9" fill="none" ${L}/>` + vorm(`M${l + 112} ${b - 158}H${l + 206}V${b - 151}H${l + 112}z`, '#8A96A1');
    m += T.g(buis(`M${r + 6} ${b - 52}L${r + 34} ${b - 34}`, 6, '#A3AEB8') + vorm(`M${r + 22} ${b - 10}V${b - 34}Q${r + 24} ${b - 46} ${r + 40} ${b - 46}H${r + 60}V${b - 10}z`, 'url(#d-geel)') + bol(r + 42, b - 18, 11, '#C3CCD3') + [0, 60, 120].map(a => `<path d="M${r + 42} ${b - 28}V${b - 8}" ${L} transform="rotate(${a} ${r + 42} ${r1(b - 18)})"/>`).join(''), 'translate(0 8)');
    // de natuurwerker: het standbeen in de natte grond, het andere been komt uit de vorige kuil
    const laars = (x, yy, hoek = 0) => T.g(vorm('M-6 -23H6V-9Q15 -8 15 -3V0H-6z', 'url(#d-laars)') + `<path d="M-6 -3.5H15" ${L}/>`, `translate(${x} ${r1(yy)}) rotate(${hoek})`);
    let n = buis(`M58 ${y - 41}L42 ${y - 28}L24 ${y - 13}`, 9, '#7C93AE') + laars(20, y + 6, 24) + buis(`M58 ${y - 42}L68 ${y - 24}L67 ${r1(s - 24)}`, 9.5, '#8FA6C0') + laars(67, s);
    n += buis(`M80 ${y - 73}L118 ${y - 5}`, 1.4, '#C99C58') + `<path d="M110 ${y - 3}L127 ${y - 9}" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/>` + [0, 1, 2, 3].map(i => `<path d="M${111 + 5 * i} ${r1(y - 3 - 1.8 * i)}l2 6" ${L}/>`).join('');
    n += vorm(`M50 ${y - 40}Q48 ${y - 66} 58 ${y - 77}Q66 ${y - 82} 72 ${y - 76}Q77 ${y - 60} 70 ${y - 39}z`, 'url(#d-jas)') + buis(`M65 ${y - 70}Q70 ${y - 60} 87 ${y - 60}`, 6.5, '#F3B95A') + `<path d="M51 ${y - 52}L74 ${y - 51}" stroke="#F4F7F9" stroke-width="3.4"/>` + bol(88, y - 60, 3.4, '#E9C3A2');
    n += bol(70, y - 89, 8.5, '#E9C3A2') + vorm(`M60.5 ${y - 90}Q59 ${y - 101} 70 ${y - 101}Q79 ${y - 100} 79 ${y - 92}z`, '#5F8FA3');
    const grond = `<path d="${rand(-6, 486, y, [[10, 34, zn], [60, 83, zn], [l - 2, r + 4, zm]])}V${y + 60}H-6z" fill="url(#d-grond)" ${L}/>` + [[16, 32], [96, 20], [142, 34], [210, 26], [286, 36], [356, 25], [440, 33]].map(([x, d]) => `<path d="M${x} ${y + d}q9 -4 19 0" fill="none" stroke="#7F6142" stroke-width="1.4" stroke-linecap="round"/>`).join('');
    return verlopen + g(achter, '') + hand(grond + stoppels + m + n) + tekst(l + 74, b - 75, '11 000 kg', { maat: 17, vet: 1 }) + tekst(31, y - 90, '80 kg', { maat: 17, vet: 1 });
  }

  // --- een klemstang tussen twee muren ---
  /* 5 px per cm: de stang is 40 cm lang, de rubberen doppen hebben een diameter van 6,0 cm (30 px). De pijlen: 0,5 px per newton */
  function klemstang(F = 120) {
    const y = 62, a = 72, b = 272, dop = (x, k) => `<rect x="${k > 0 ? x : x - 13}" y="${y - 15}" width="13" height="30" rx="3" fill="#5E6A75" ${L}/>`;
    const stang = `<rect x="${a + 13}" y="${y - 9}" width="104" height="18" rx="2" fill="url(#d-buis)" ${L}/><rect x="${a + 117}" y="${y - 6}" width="${b - a - 130}" height="12" fill="url(#d-buis)" ${L}/><rect x="${a + 104}" y="${y - 11}" width="22" height="22" rx="3" fill="#8A96A1" ${L}/>` + [5, 10, 15].map(i => `<path d="M${a + 104 + i} ${y - 8}v16" stroke="${INKT}" stroke-width="1"/>`).join('');
    return verlopen + hand(muur(a, 8, 108, -1) + muur(b, 8, 108) + stang + dop(a, 1) + dop(b, -1)) + raakt(a, y - 15, a, y + 15) + raakt(b, y - 15, b, y + 15) + pijl(a, y, a - F * .5, y, `${F} N`, { dx: 6, dy: -12, anker: 'start' }) + pijl(b, y, b + F * .5, y, `${F} N`, { dx: -6, dy: -12, anker: 'end' });
  }

  // --- een reiger op twee poten en op één poot ---
  function reiger(x, y, poten) {
    const poot = (px, k) => `<path d="M${px} ${y - 62}L${px + 3 * k} ${y - 32}L${px} ${y - 2}M${px} ${y - 2}l15 1.5M${px} ${y - 2}l12 -3M${px} ${y - 2}l-9 2" fill="none" stroke="${INKT}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M${px} ${y - 62}L${px + 3 * k} ${y - 32}L${px} ${y - 2}M${px} ${y - 2}l15 1.5M${px} ${y - 2}l12 -3M${px} ${y - 2}l-9 2" fill="none" stroke="#B7A06A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    const benen = poten === 2 ? poot(x - 8, -1) + poot(x + 5, -1) : buis(`M${x + 5} ${y - 62}L${x + 16} ${y - 48}L${x - 4} ${y - 52}`, 2, '#B7A06A') + poot(x - 3, -1);
    const hals = `M${x + 13} ${y - 86}C${x + 34} ${y - 98} ${x + 4} ${y - 112} ${x + 12} ${y - 130}`;
    return benen + buis(hals, 8, '#EEF2F5') + vorm(`M${x - 46} ${y - 58}Q${x - 26} ${y - 88} ${x + 4} ${y - 98}Q${x + 26} ${y - 100} ${x + 23} ${y - 80}Q${x + 14} ${y - 58} ${x - 12} ${y - 58}Q${x - 30} ${y - 58} ${x - 46} ${y - 58}z`, 'url(#d-veren)') +
      vorm(`M${x + 6} ${y - 134}Q${x + 10} ${y - 143} ${x + 21} ${y - 140}L${x + 47} ${y - 133}L${x + 21} ${y - 129}Q${x + 8} ${y - 126} ${x + 6} ${y - 134}z`, '#F7F9FB') + vorm(`M${x + 22} ${y - 139}L${x + 48} ${y - 133}L${x + 22} ${y - 130}z`, '#EDB955') +
      `<path d="M${x + 15} ${y - 139}Q${x + 2} ${y - 143} ${x - 14} ${y - 130}Q${x} ${y - 135} ${x + 12} ${y - 135}z" fill="#46525D"/><circle cx="${x + 17}" cy="${y - 135}" r="1.6" fill="${INKT}"/><path d="M${x - 40} ${y - 60}Q${x - 14} ${y - 62} ${x + 4} ${y - 82}M${x - 30} ${y - 66}Q${x - 14} ${y - 68} ${x - 4} ${y - 80}" fill="none" stroke="#66747F" stroke-width="2" stroke-linecap="round"/><path d="M${x + 18} ${y - 112}l4 8m-8 -14l1 7" stroke="#66747F" stroke-width="1.4" stroke-linecap="round"/>`;
  }
  const ijs = (x, y, b) => `<rect x="${x}" y="${y}" width="${b}" height="20" fill="url(#d-sneeuw)"/><path d="M${x} ${y}h${b}" ${L}/><path d="M${x + 14} ${y + 9}h16M${x + b - 44} ${y + 12}h22M${x + b * .45} ${y + 7}h12" stroke="#9DBCCD" stroke-width="1.4" stroke-linecap="round"/>`;
  const reigers = () => verlopen + hand(ijs(8, 156, 136) + reiger(76, 156, 2) + ijs(172, 156, 136) + reiger(240, 156, 1));

  // --- vier voorwerpen met een groot of een klein contactoppervlak ---
  function voorwerpen() {
    // (a) een ijskrabber op een autoruit: alleen de scherpe rand raakt het ijs
    const ruit = `<path d="M6 122H156V134H6z" fill="#DDF0F6" ${L}/><path d="M78 122V115q5 -4 10 -1q6 -5 12 0q7 -4 13 0q6 -4 12 0q7 -4 13 0q8 -3 18 1V122z" fill="url(#d-sneeuw)" ${L}/><path d="M84 104l5 -6l3 6zM97 98l3 -6l5 5zM92 88l4 -4l2 5z" fill="#fff" ${L}/>`;
    const krabber = vorm('M76 120L58 96L66 90z', '#9CC4D8') + vorm('M55 98L68 87L62 78L46 91z', '#5F8FA3') + buis('M53 84L26 50', 10, '#5F8FA3') + `<path d="M46 72L28 50" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>`;
    // (b) een sneeuwschoen in de sneeuw: 60 cm lang, de zool eronder 28 cm
    const sneeuw = `<path d="${rand(186, 346, 116, [[204, 324, 6]])}V142H186z" fill="url(#d-sneeuw)" ${L}/>`;
    const schoen = vorm('M204 121Q202 117 206 116.500L318 116.500Q330 114 338 104L341 106Q335 120 322 121.500z', '#D98E4A') + vorm('M240 116V92H262V101Q283 103 283 112V116z', '#7A6A5C') + vorm('M241 100V54L261 50V100Q251 104 241 100z', '#8FA6C0') + `<path d="M240 111H283" ${L}/><path d="M264 103l5 5M270 105l4 5" ${L}/>`;
    // (c) een beitel in een balk hout
    const hout = `<path d="M372 108H424L433 118L441 108H520V142H372z" fill="url(#t-hout)" ${L}/><path d="M378 128q40 -5 70 0t66 -2M380 118h28" fill="none" stroke="#C9A85C" stroke-width="1"/><path d="M441 108q4 -12 15 -10q9 3 4 10q-5 4 -7 -1" fill="none" ${L}/>`;
    const beitel = vorm('M426 62H440V100L433 117L426 100z', 'url(#t-metaal)') + vorm('M425 62V57H441V62z', 'url(#t-messing)') + vorm('M426 57Q421 38 426 20Q433 14 440 20Q445 38 440 57z', 'url(#t-oranje)');
    // (d) een viltje onder een stoelpoot
    const poot = vorm('M600 20H628L623 102H605z', 'url(#t-hout)') + `<path d="M609 26L610 96M619 26L617 96" stroke="#C9A85C" stroke-width="1"/>` + vorm('M588 102H640V112H588z', '#8BB59B') + [595, 604, 613, 622, 631].map(x => `<path d="M${x} 105l2 4" stroke="#4F7B62" stroke-width="1.2"/>`).join('');
    const parket = `<path d="M548 112H680V126H548z" fill="#E3BE86" ${L}/><path d="M582 112v14M626 112v14M662 112v14" stroke="${INKT}" stroke-width="1"/>`;
    return verlopen + hand(ruit + krabber + sneeuw + schoen + hout + beitel + parket + poot) + raakt(73, 121, 79, 121) + raakt(204, 122, 324, 122) + raakt(430, 117.500, 436, 117.500) + raakt(588, 112, 640, 112) +
      [[80, '(a) ijskrabber'], [266, '(b) sneeuwschoen'], [446, '(c) beitel'], [614, '(d) viltje']].map(([x, t]) => tekst(x, 172, t)).join('');
  }

  // --- een kraan op stempels ---
  /* 22 px per meter: de platen zijn van opzij 2,5 m lang (55 px). De pijl: 0,1 px per kN, dus 49 px voor 490 kN */
  function kraan() {
    const y = 204, B = 128, R = 306, plaat = x => `<rect x="${x - 27.5}" y="${y - 6}" width="55" height="6" fill="url(#t-hout)" ${L}/>`;
    const stempel = x => `<rect x="${x - 5}" y="${y - 36}" width="10" height="26" fill="url(#t-metaal)" ${L}/><rect x="${x - 8}" y="${y - 46}" width="16" height="16" fill="url(#d-geel)" ${L}/>` + vorm(`M${x - 11} ${y - 6}Q${x - 10} ${y - 11} ${x} ${y - 11}T${x + 11} ${y - 6}z`, '#8A96A1');
    const wiek = (x, yy, l, a) => `<path d="M0 0Q5 ${-l * .3} 1 ${-l}Q-3 ${-l * .4} -3 0z" fill="#fff" stroke="#8E9BA6" stroke-width="1" transform="translate(${x} ${yy}) rotate(${a})"/>`;
    const molen = `<path d="M50 ${y}L53.500 58H56.500L60 ${y}z" fill="#F4F7F9" stroke="#8E9BA6" stroke-width="1"/>` + [20, 140, 260].map(a => wiek(55, 56, 46, a)).join('') + `<circle cx="55" cy="56" r="3.5" fill="#C9D2D9" stroke="#8E9BA6"/>`;
    const giek = (x1, x2, d) => `<rect x="${x1}" y="${-d / 2}" width="${x2 - x1}" height="${d}" rx="1.5" fill="url(#d-geel)" ${L}/>`;
    const grond = `<rect x="-10" y="${y}" width="500" height="75" fill="url(#d-grond)"/><path d="M-10 ${y}H490" ${L}/>` + [[24, 20], [86, 38], [186, 24], [238, 42], [386, 26], [440, 40]].map(([x, d]) => `<path d="M${x} ${y + d}q9 -4 19 0" fill="none" stroke="#7F6142" stroke-width="1.4" stroke-linecap="round"/>`).join('');
    let k = `<path d="M100 ${y - 46}H330V${y - 28}H100z" fill="#8A96A1" ${L}/>` + [160, 190, 246, 276].map(x => bol(x, y - 21, 14, '#6B7782') + bol(x, y - 21, 6.5, 'url(#t-schijf)')).join('') + stempel(B) + stempel(R) + plaat(B) + plaat(R);
    k += vorm(`M330 ${y - 20}V${y - 62}H352Q360 ${y - 60} 364 ${y - 44}V${y - 20}z`, 'url(#d-geel)') + `<path d="M337 ${y - 42}V${y - 56}H350Q355 ${y - 54} 357 ${y - 42}z" fill="#DDF0F6" ${L}/>`;
    k += g(giek(0, 96, 15) + giek(96, 172, 11) + giek(172, 240, 7), `translate(210 ${y - 74}) rotate(-30)`) + vorm(`M150 ${y - 46}V${y - 74}H232V${y - 46}z`, 'url(#d-geel)') + vorm(`M136 ${y - 48}V${y - 80}H158V${y - 48}z`, '#8A96A1') + `<path d="M208 ${y - 52}V${y - 82}H226L236 ${y - 64}V${y - 52}z" fill="#DDF0F6" ${L}/>`;
    const tx = 210 + 236 * Math.cos(Math.PI / 6), ty = y - 74 - 236 * Math.sin(Math.PI / 6);
    k += `<path d="M${r1(tx)} ${r1(ty)}V70M${r1(tx)} 70L${r1(tx - 24)} 90M${r1(tx)} 70L${r1(tx + 24)} 90" fill="none" ${L}/><rect x="${r1(tx - 32)}" y="90" width="64" height="40" rx="2" fill="#EEF2F5" ${L}/><path d="M${r1(tx - 32)} 97h64M${r1(tx - 32)} 123h64" stroke="${INKT}" stroke-width=".9"/>`;
    return verlopen + molen + hand(grond + k) + raakt(B - 27.5, y, B + 27.5, y) + raakt(R - 27.5, y, R + 27.5, y) + pijl(R, y, R, y + 49, '490 kN', { dx: 10, dy: -14 });
  }

  /* Voor de proef online: één stempel van een kraan op een vierkante plaat, in doorsnede. (x, y): midden van de plaat op de grond.
     40 px per meter; F in kN, de zijde in m, de grens in kPa. De pijl: 0,1 px per kN. Onder de grens blijft de grond liggen,
     erboven zakt de plaat 0,25 px weg per kPa te veel, hoogstens 40 px. Dat is alleen een beeld: hoe diep het echt gaat, hangt van de grond af */
  function stempel(x, y, zijde, F, grens) {
    const p = F / (zijde * zijde), z = Math.max(0, Math.min(40, (p - grens) * .25)), h = zijde * 20, b = y + z;
    const grond = z ? rand(x - 170, x + 170, y, [[x - h, x + h, z]]) : `M${x - 170} ${y}H${x + 170}`;
    const barst = z > 1 ? `<path d="M${r1(x - h)} ${r1(b)}l-8 9l3 5l-6 6M${r1(x + h)} ${r1(b)}l8 9l-3 5l6 6" fill="none" stroke="#6B5138" stroke-width="1.6"/>` : '';
    return verlopen + hand(`<path d="${grond}V${y + 100}H${x - 170}z" fill="url(#d-grond)" ${L}/>` + barst + `<rect x="${x - 22}" y="${r1(b - 118)}" width="44" height="46" rx="3" fill="url(#d-geel)" ${L}/><rect x="${x - 11}" y="${r1(b - 72)}" width="22" height="56" fill="url(#t-metaal)" ${L}/>` +
      vorm(`M${x - 18} ${r1(b - 9)}Q${x - 16} ${r1(b - 19)} ${x} ${r1(b - 19)}T${x + 18} ${r1(b - 9)}z`, '#8A96A1') + `<rect x="${r1(x - h)}" y="${r1(b - 9)}" width="${r1(2 * h)}" height="9" fill="url(#t-hout)" ${L}/>`) + raakt(x - h, b, x + h, b) + pijl(x, b, x, b + F * .1, `${F} kN`, { dx: 11, dy: -12 });
  }

  /* De voorkant. Links de klinker rechtop op schuimrubber (4,0 kPa, 4,0 cm diep). Rechts dezelfde klinker in een bakje op water:
     samen 2,30 kg, dus 2,30 liter water verplaatst; de bodem is 24 cm x 12 cm, dus het bakje ligt 8,0 cm diep (40 px).
     De pijlen: 20,0 N op het schuimrubber en 22,6 N van het water op het bakje, 2,5 px per newton */
  function omslag() {
    const v = 326, w = v - 5 - 20 * CM, x = 207, b = w + 8 * CM;
    const bak = `<path d="M${x + 28} ${b - 60}L${x + 36} ${b}H${x + 156}L${x + 164} ${b - 60}" fill="#FBF6EC" ${L}/>` + balk(x + 46, b - 1, 100, 25, 0, 'klinker');
    const glas = `<path d="M${x - 5} ${w - 46}V${v}H${x + 197}V${w - 46}M${x} ${w - 46}V${v - 5}H${x + 192}V${w - 46}" fill="none" ${L}/><path d="M${x + 10} ${w - 30}V${v - 22}" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${w}h30.5M${x + 161.5} ${w}h30.5" stroke="#2F7391" stroke-width="1.6"/>`;
    return `<rect width="1260" height="1180" fill="url(#d-fond)"/>` + g(verlopen + `<rect x="-10" y="${v}" width="440" height="80" fill="url(#t-neer)"/>` + hand(`<path d="M-10 ${v}H430" ${L}/>`) + klinkerproef(17, v - 100, 'klinker', 'rechtop', { kracht: 1, stil: 1 }) +
      hand(`<path d="M${x} ${w}H${x + 192}V${v - 5}H${x}z" fill="url(#t-zee)" fill-opacity=".8"/>${bak}<path d="M${x + 30.5} ${w}H${x + 161.5}L${x + 156} ${b}H${x + 36}z" fill="#8CC4D6" fill-opacity=".3"/>${glas}`) + pijl(x + 96, b, x + 96, r1(b - 2.30 * GZ * PN)), 'scale(3)');
  }

  wereld.Druk = { GZ, VLAK, KM, CM, SCHUIM, STAND, BLOK, verlopen, raakt, vlak, balk, druk, newton, klinkerproef, voetafdruk, maaier, klemstang, reigers, voorwerpen, kraan, stempel, omslag };
  if (typeof module !== 'undefined') module.exports = wereld.Druk;
})(typeof window !== 'undefined' ? window : globalThis);
