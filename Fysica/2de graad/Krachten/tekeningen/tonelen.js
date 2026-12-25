/* De tekeningen van het handboek Krachten: elke functie tekent één opstelling in een bepaalde stand, voor het boek (maak.js)
   en voor de proeven online. De onderdelen komen uit Studiemateriaal/proeven/teken.js. Alles eigen werk. */
(function (wereld) {
  const T = wereld.Teken || require('../../../../Studiemateriaal/proeven/teken.js'), { hand, tekst, pijl, r1, g } = T;
  const INKT = T.INKT, L = `stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`, KM = n => String(n).replace('.', ',');
  const PN = 10;  // pixels per newton bij de pijlen
  /* Een veerunster die horizontaal ligt, met het oog links in (x, y). Geeft ook waar de haak eindigt */
  const liggend = (x, y, F, max) => ({ s: T.veerunster(0, 0, F, max, `translate(${r1(x)} ${y}) rotate(-90)`), haak: x + T.haakpunt(F, max) - 6 });
  const muur = (x, y1, y2) => `<rect x="${x - 24}" y="${y1}" width="24" height="${y2 - y1}" fill="#E4D6BF"/><path d="M${x} ${y1}V${y2}" ${L}/>`;
  /* Trekken aan een veerunster van 10 N. tegen: 'muur' of 'sem' (die trekt even hard terug). verberg: de schaal afgedekt */
  function unsterproef(F, tegen, o = {}) {
    const y = 78, ox = 150, u = liggend(ox, y, F, 10), eind = Math.max(u.haak + 34, 380), k = `fill="#fff" ${L}`;
    const links = tegen === 'muur' ? muur(60, 24, 132) + T.touw(`M62 ${y}H${ox}`) : T.touw(`M96 ${y}H${ox}`);
    let s = hand(links + u.s + T.touw(`M${r1(u.haak)} ${y}H${eind}`));
    if (o.verberg) s += `<rect x="${ox + 24}" y="${y - 13}" width="76" height="26" rx="4" ${k}/>` + tekst(ox + 62, y + 7, '?', { maat: 20, vet: 1 });
    s += pijl(eind, y, eind + F * PN, y, o.zonder ? '' : `${KM(F)} N`, { dx: -F * PN / 2, dy: -14, anker: 'middle' });
    if (tegen !== 'muur') s += pijl(96, y, 96 - F * PN, y, o.zonder ? '' : `${KM(F)} N`, { dx: F * PN / 2, dy: -14, anker: 'middle' });
    return s;
  }
  /* Een veerunster van 5 N aan het plafond, met massa's eronder. gewichten in N */
  function hangproef(x, gewichten) {
    const F = gewichten.reduce((a, b) => a + b, 0); let y = 34 + T.haakpunt(F, 5), s = T.plafond(x - 60, 34, 120) + T.veerunster(x, 34, F, 5);
    gewichten.forEach((n, i) => { const h = 22 + n * 12; if (i) s += `<circle cx="${x}" cy="${y - 1}" r="5" fill="none" ${L}/>`; s += T.gewicht(x, y + 3, 36 + n * 8, h, `${n} N`); y += 26 + h + 8; });
    return hand(s);
  }
  /* Een karretje tussen twee veerunsters: links trekt Fl, rechts Fr (N, tot 5) */
  function kartussen(Fl, Fr, o = {}) {
    const y = 150, x = 330 + (o.dx || 0), ly = y - 26, a = T.haakpunt(Fl, 5) - 6, b = T.haakpunt(Fr, 5) - 6, l = x - 38 - 22 - a, r = x + 42 + 22 + b;
    return hand(T.vloer(20, y, 620) + T.veerunster(0, 0, Fl, 5, `translate(${r1(l)} ${ly}) rotate(-90)`) + T.touw(`M${r1(l + a)} ${ly}H${x - 36}`) + T.veerunster(0, 0, Fr, 5, `translate(${r1(r)} ${ly}) rotate(90)`) + T.touw(`M${x + 42} ${ly}H${r1(r - b)}`) + T.kar(`translate(${x} ${y})`)) +
      pijl(l, ly, l - Fl * 18, ly, `${KM(Fl)} N`, { dx: Fl * 9, dy: -14, anker: 'middle' }) + pijl(r, ly, r + Fr * 18, ly, `${KM(Fr)} N`, { dx: -Fr * 9, dy: -14, anker: 'middle' });
  }
  /* Een auto met de neus naar rechts; (x, y) linksonder op de grond, 214 lang */
  const auto = (x, y) => g(`<defs><linearGradient id="k-auto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDEFF3"/><stop offset=".6" stop-color="#A9CFD9"/><stop offset="1" stop-color="#7FB0BE"/></linearGradient></defs>
    <path d="M6 -24V-46Q7 -58 22 -60L50 -64L74 -92Q80 -99 92 -99H132Q145 -99 152 -92L176 -64L198 -58Q210 -54 210 -42V-24Q210 -18 203 -18H13Q6 -18 6 -24z" fill="url(#k-auto)" ${L}/>
    <path d="M60 -65L80 -88Q83 -92 91 -92H107V-65zM113 -92H131Q141 -92 146 -87L164 -65H113z" fill="#F4FAFC" ${L}/><path d="M110 -62V-22M118 -52h12" fill="none" stroke="${INKT}" stroke-width="1"/>
    <path d="M203 -50q6 1 6 8h-8q-3 -6 2 -8z" fill="#FFE9A8" ${L}/><path d="M6 -50h7v10H6z" fill="#E8695A" ${L}/><path d="M20 -54Q60 -60 100 -59" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.5" stroke-linecap="round"/>
    ${[48, 166].map(w => `<circle cx="${w}" cy="-18" r="20" fill="#59636D" ${L}/><circle cx="${w}" cy="-18" r="11" fill="url(#t-schijf)" ${L}/><circle cx="${w}" cy="-18" r="2.5" fill="${INKT}"/>`).join('')}`, `translate(${x} ${y})`);
  function modder(b, y) {
    const rand = `M0 ${y - 9}Q40 ${y - 13} 100 ${y - 9}Q116 ${y - 8} 122 ${y - 17}Q146 ${y - 7} 170 ${y - 17}Q178 ${y - 8} 210 ${y - 10}T240 ${y - 17}Q264 ${y - 7} 288 ${y - 17}Q296 ${y - 8} 330 ${y - 10}T${b} ${y - 9}`;
    return `<path d="${rand}V${y + 34}H0z" fill="#B08D66"/><path d="${rand}" fill="none" ${L}/><path d="M34 ${y + 4}q12 -5 24 0M200 ${y + 6}q14 -5 28 0M352 ${y + 4}q12 -5 24 0M150 ${y + 18}q14 -5 28 0M80 ${y + 20}h16M400 ${y + 18}h18" fill="none" stroke="#7F6142" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  /* De auto in de modder; 0,2 px per newton */
  function autoproef(o = {}) {
    const x = 98, y = 146, S = .2, p = (px, py, F) => pijl(px, py, px + F * S, py, `${F} N`, { dx: -F * S / 2, dy: -8, anker: 'middle' });
    return hand(auto(x, y) + modder(480, y) + T.touw(`M${x + 210} ${y - 30}H400`)) + (o.krachten === false ? '' : pijl(x - 78, y - 74, x + 2, y - 74, '400 N', { dx: -42, dy: -9, anker: 'middle' }) + pijl(x - 68, y - 38, x + 2, y - 38, '350 N', { dx: -37, dy: -9, anker: 'middle' }) + p(400, y - 30, 300));
  }
  /* Drie gevolgen van een kracht */
  function gevolgen() {
    const spons = `<path d="M22 150V112Q22 104 30 104H66Q74 104 76 114Q78 122 88 122H132Q142 122 144 114Q146 104 154 104H190Q198 104 198 112V150z" fill="#FBE08A" ${L}/>` + [[36, 118, 4], [56, 132, 5], [84, 138, 4], [116, 134, 5], [146, 140, 4], [172, 120, 5], [184, 138, 3.5], [44, 142, 3], [160, 126, 3]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * .7}" fill="#D9B24C" stroke="${INKT}" stroke-width=".8"/>`).join('');
    const kar = T.kar('translate(330 150)') + T.touw('M372 124H414') + `<path d="M262 116h18M254 128h26M262 140h18" stroke="#8996A1" stroke-width="2" stroke-linecap="round"/>`;
    const magneet = `<path d="M604 34h40a32 32 0 0 1 0 64h-40v-20h38a12 12 0 0 0 0 -24h-38z" fill="#E8695A" ${L}/><path d="M590 34h16v20h-16zM590 78h16v20h-16z" fill="#DDE4E9" ${L}/>`;
    return hand(T.vloer(10, 150, 200) + spons + T.blok(110, 74, 60, 48, '')) + pijl(110, 80, 110, 114, '', {}) + hand(T.vloer(244, 150, 200) + kar) + pijl(414, 124, 450, 124) +
      hand(magneet + `<circle cx="546" cy="93" r="11" fill="url(#t-schijf)" ${L}/>`) + `<path d="M472 150Q514 132 537 100" fill="none" stroke="#8996A1" stroke-width="2.4" stroke-dasharray="6 5"/>` + pijl(546, 93, 578, 74) +
      ['(a) een spons deukt in', '(b) een karretje rijdt weg', '(c) een stalen kogel buigt af'].map((t, i) => tekst([110, 344, 574][i], 192, t, { maat: 16 })).join('');
  }
  /* Een veerunster met getallen bij de schaal */
  const metschaal = (x, y, F, max) => hand(T.plafond(x - 40, y, 80) + T.veerunster(x, y, F, max)) + [0, .5, 1].map(f => tekst(x + 23, y + 34 + 56 * f + 5, KM(max * f), { maat: 13, anker: 'start' })).join('');
  /* Drie veerunsters onder elkaar, elk 1 N zwaar, met een last van 5 N */
  function ketting() {
    let y = 34, s = T.plafond(70, 34, 120), t = ''; const x = 130;
    ['C', 'B', 'A'].forEach((n, i) => { const F = 7 - i; s += T.veerunster(x, y, F, 10); t += `<rect x="${x - 12}" y="${y + 26}" width="24" height="72" rx="4" fill="#fff" ${L}/>` + tekst(x, y + 69, '?', { maat: 20, vet: 1 }) + tekst(x + 34, y + 68, n, { maat: 20, anker: 'start', vet: 1 }); y += T.haakpunt(F, 10) - 5; });
    return hand(s + T.gewicht(x, y + 6, 66, 52, '5 N')) + t;
  }
  /* De voorkant: een veer met een massa van 200 g naast een lat (k = 25 N/m: 10,0 cm wordt 17,8 cm) */
  function omslag() {
    const S = 2.55, c = 15;
    return `<defs><linearGradient id="k-fond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E0"/><stop offset=".62" stop-color="#FCE3B4"/><stop offset="1" stop-color="#F3C98B"/></linearGradient></defs><rect width="1260" height="1180" fill="url(#k-fond)"/>` +
      g(hand(T.plafond(-20, 34, 540) + T.veer(112, 34, 184, 11, 16) + T.lat(212, 34, 25, c) + T.veer(330, 34, 34 + 17.8 * c, 11, 16) + T.gewicht(330, 34 + 17.8 * c, 50, 56, '200 g')) +
        `<path d="M128 184H212M254 ${34 + 17.8 * c}H314" stroke="${T.KRACHT}" stroke-width="1.6" stroke-dasharray="5 4"/>` + pijl(362, 34 + 17.8 * c + 46, 362, 34 + 17.8 * c + 116), `scale(${S})`);
  }

  // ----- Hoofdstuk 2: zwaartekracht, normaalkracht en veerkracht -----
  /* De zwaarteveldsterkte (N/kg) per plaats. lengte: hoe lang een veer is (cm) als er m kg stil aan hangt, met l0 in cm en k in N/m */
  const VELD = { aarde: 9.81, maan: 1.62, mars: 3.73 }, lengte = (l0, k, m, plaats = 'aarde') => l0 + 100 * m * VELD[plaats] / k;
  const verloop = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const hulp = d => `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="1" stroke-dasharray="4 4"/>`;
  /* Een maat naast een tekening: een dunne lijn met twee punten van (x1, y1) tot (x2, y2), en een tekst */
  function maat(x1, y1, x2, y2, t, o = {}) {
    const a = Math.atan2(y2 - y1, x2 - x1), punt = (x, y, h) => [-.45, .45].map(d => `M${r1(x)} ${r1(y)}l${r1(8 * Math.cos(h + d))} ${r1(8 * Math.sin(h + d))}`).join('');
    return `<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}${punt(x1, y1, a)}${punt(x2, y2, a + Math.PI)}" fill="none" stroke="${INKT}" stroke-width="1.2" stroke-linecap="round"/>` + tekst((x1 + x2) / 2 + (o.dx ?? 8), (y1 + y2) / 2 + (o.dy ?? 5), t, { anker: o.anker || 'start' });
  }
  /* Een landschap achter een opstelling: de grond begint op y + d. De id's krijgen de plaats en (x, y) mee, zodat er meer dan één in een tekening past */
  function landschap(x, y, b, h, d, plaats) {
    const [l1, l2, g1, g2] = { aarde: ['#D3EAF6', '#F6FBFD', '#D6E8BC', '#A9CB8C'], maan: ['#C2CBD5', '#EEF1F4', '#E6E8EA', '#B4BAC1'], mars: ['#F2DCC8', '#FCF3E9', '#EBBB98', '#C98A66'] }[plaats];
    const id = `k-${plaats}-${x}-${y}`, gy = y + d, X = f => r1(x + b * f), op = (cx, cy, s, d) => g(d, `translate(${cx} ${cy}) scale(${s})`);
    const wolk = (cx, cy, s) => op(cx, cy, s, '<path d="M-30 8a11 11 0 0 1 4 -21a16 16 0 0 1 29 -6a13 13 0 0 1 21 8a10 10 0 0 1 2 19z" fill="#fff" stroke="#A9C3D1" stroke-width="1.2"/>');
    const krater = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r1(r * .3)}" fill="#A6ADB5"/><path d="M${r1(cx - r)} ${cy}a${r} ${r1(r * .3)} 0 0 0 ${2 * r} 0" fill="none" stroke="#F8F9FA" stroke-width="2"/><path d="M${r1(cx - r)} ${cy}a${r} ${r1(r * .3)} 0 0 1 ${2 * r} 0" fill="none" stroke="#7D8790" stroke-width="1.2"/>`;
    const steen = (cx, cy, s) => op(cx, cy, s, '<path d="M-14 0L-10 -10L-1 -14L9 -9L14 0z" fill="#B87652" stroke="#7E4E33" stroke-width="1.2" stroke-linejoin="round"/><path d="M-10 -10L-3 -6L9 -9" fill="none" stroke="#7E4E33" stroke-width=".8"/>');
    const achter = {
      aarde: () => wolk(X(.17), y + 34, .9) + wolk(X(.82), y + 42, .7) + `<path d="M${x} ${gy + 2}V${gy - 16}Q${X(.2)} ${gy - 34} ${X(.45)} ${gy - 12}T${x + b} ${gy - 20}V${gy + 2}z" fill="#C5DDAA" stroke="#8FB374" stroke-width="1.2"/>`,
      maan: () => [[.08, 22, 1.5], [.24, 58, 1.1], [.4, 20, 1.3], [.6, 44, 1.1], [.95, 78, 1.5], [.68, 16, 1.1]].map(([f, dy, r]) => `<circle cx="${X(f)}" cy="${y + dy}" r="${r}" fill="#6C7782"/>`).join('') +
        `<circle cx="${x + b - 36}" cy="${y + 32}" r="17" fill="url(#k-bol)" stroke="${INKT}" stroke-width="1.2"/>` + op(x + b - 36, y + 32, 1, '<path d="M-12 -7q6 -6 11 -3q3 4 -3 7q-5 4 -8 -4zM2 1q7 -3 9 1q0 7 -6 9q-5 -3 -3 -10z" fill="#9CC48A"/><path d="M-13 5q8 -3 14 1M-2 -13q6 1 11 5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'),
      mars: () => `<circle cx="${X(.94)}" cy="${y + 28}" r="8" fill="#FFFDF6" stroke="#DDB693" stroke-width="1.2"/><path d="M${x} ${gy + 2}V${gy - 14}L${X(.1)} ${gy - 30}H${X(.24)}L${X(.34)} ${gy - 8}Q${X(.55)} ${gy - 18} ${X(.66)} ${gy - 6}L${X(.74)} ${gy - 20}H${X(.9)}L${x + b} ${gy - 4}V${gy + 2}z" fill="#DDA27C" stroke="#B4764F" stroke-width="1.2"/>` }[plaats]();
    const voor = { aarde: () => `<path d="M${X(.07)} ${gy + 18}l-3 -8m5 8l1 -9m3 9l4 -7M${X(.93)} ${gy + 20}l-3 -8m5 8l1 -9m3 9l4 -7" fill="none" stroke="#7FA664" stroke-width="1.6" stroke-linecap="round"/>`,
      maan: () => krater(X(.09), gy + 17, 13) + krater(X(.93), gy + 14, 11) + krater(X(.5), gy + 22, 19), mars: () => steen(X(.08), gy + 22, 1) + steen(X(.94), gy + 18, .8) }[plaats]();
    return `<defs>${verloop(id + 'l', l1, l2)}${verloop(id + 'g', g1, g2)}<radialGradient id="k-bol" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#E4F3FC"/><stop offset=".55" stop-color="#8CBDE4"/><stop offset="1" stop-color="#4A7DAD"/></radialGradient><clipPath id="${id}"><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="10"/></clipPath></defs>
      <g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${b}" height="${d + 4}" fill="url(#${id}l)"/>${achter}<path d="M${x} ${gy}Q${X(.5)} ${gy - 5} ${x + b} ${gy}V${y + h}H${x}z" fill="url(#${id}g)" stroke="${INKT}" stroke-width="1.2" stroke-opacity=".6"/>${voor}</g><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="10" fill="none" stroke="#B5C0C9" stroke-width="1.2"/>`;
  }
  /* Een tafel: het blad begint op x, is b breed en heeft de bovenkant op y. De poten staan op de grond */
  const tafel = (x, y, b, grond) => `<path d="M${x + 14} ${y + 9}V${grond}h11V${y + 9}zM${x + b - 25} ${y + 9}V${grond}h11V${y + 9}z" fill="url(#t-hout)" ${L}/><rect x="${x}" y="${y}" width="${b}" height="10" rx="2" fill="url(#t-hout)" ${L}/>`;
  /* Een kartonnen pakje; (x, y) midden onderaan */
  const pakje = (x, y, b, h) => `<defs>${verloop('k-karton', '#EBCD9A', '#CDA266')}</defs><rect x="${x - b / 2}" y="${y - h}" width="${b}" height="${h}" rx="2" fill="url(#k-karton)" ${L}/><path d="M${x - 8} ${y - h}h16v${h}h-16z" fill="#F6E8C8" fill-opacity=".85" stroke="#A98550" stroke-width="1"/><rect x="${x + b / 2 - 27}" y="${y - 22}" width="20" height="14" fill="#fff" stroke="${INKT}" stroke-width="1"/><path d="M${x + b / 2 - 24} ${y - 17}h13M${x + b / 2 - 24} ${y - 13}h8" stroke="${INKT}" stroke-width="1"/>`;
  /* Een weegschaal met een wijzer: de plaat ligt op (x, y), het geheel is 128 hoog. De schaal loopt van 0 tot max kg over 300 graden */
  function weegschaal(x, y, kg, max) {
    const cy = y + 74, p = (w, r) => { const h = (300 * w / max - 150) * Math.PI / 180; return [r1(x + r * Math.sin(h)), r1(cy - r * Math.cos(h))]; };
    let streep = '', getal = '';
    for (let i = 0; i <= max * 2; i++) { streep += `<path d="M${p(i / 2, 45)}L${p(i / 2, i % 2 ? 41 : 38)}" stroke="${INKT}" stroke-width="${i % 2 ? .9 : 1.5}"/>`; if (i % 2 === 0) getal += tekst(p(i / 2, 28)[0], p(i / 2, 28)[1] + 5, i / 2, { maat: 15 }); }
    return `<defs>${verloop('k-schaal', '#F7D9C4', '#E3A98B')}</defs>` + hand(`<rect x="${x - 9}" y="${y + 8}" width="18" height="14" fill="url(#t-metaal)" ${L}/><path d="M${x - 46} ${y + 120}h16v8h-16zM${x + 30} ${y + 120}h16v8h-16z" fill="#59636D" ${L}/><path d="M${x - 53} ${y + 28}q1 -9 10 -9h86q9 0 10 9l7 88q0 6 -6 6h-108q-6 0 -6 -6z" fill="url(#k-schaal)" ${L}/>
      <rect x="${x - 60}" y="${y}" width="120" height="9" rx="4" fill="url(#t-metaal)" ${L}/><circle cx="${x}" cy="${cy}" r="47" fill="#FDFEFE" ${L}/>`) + streep + tekst(x, cy + 40, 'kg', { maat: 13 }) +
      `<path d="M${p(kg, -10)}L${p(kg, 41)}" stroke="${INKT}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${cy}" r="4" fill="${INKT}"/>` + g(getal).replace('<g>', '<g stroke="#FDFEFE" stroke-width="4" stroke-linejoin="round" paint-order="stroke">');
  }
  /* Een pakje van m kg op een weegschaal die voor de aarde gemaakt is: ze deelt de kracht door 9,81 */
  const pakjeproef = (x, plaats, m) => landschap(x, 6, 228, 236, 196, plaats) + hand(tafel(x + 44, 190, 140, 217) + pakje(x + 114, 62, 92, 48)) + weegschaal(x + 114, 62, m * VELD[plaats] / VELD.aarde, 5);
  /* Een balans met twee schalen: (x, y) midden onderaan. links en rechts zijn SVG rond (0, 0), het midden van de schaal. Een positieve kantel (graden) laat links zakken */
  function balans(x, y, links, rechts, kantel = 0) {
    const t = y - 178, a = kantel * Math.PI / 180, eind = k => [r1(x + k * 88 * Math.cos(a)), r1(t - k * 88 * Math.sin(a))];
    const schaal = ([px, py], in_) => `<path d="M${px} ${py}L${px - 41} ${py + 96}M${px} ${py}L${px + 41} ${py + 96}" fill="none" stroke="${INKT}" stroke-width="1.1"/>` + g(in_, `translate(${px} ${py + 100})`) + `<path d="M${px - 46} ${py + 96}h92q-4 14 -26 14h-40q-22 0 -26 -14z" fill="url(#t-metaal)" ${L}/>`;
    return `<path d="M${x - 5} ${t}h10v164h-10z" fill="url(#t-metaal)" ${L}/><path d="M${x - 46} ${y}q0 -9 12 -10q24 -2 25 -8h18q1 6 25 8q12 1 12 10z" fill="url(#t-metaal)" ${L}/><path d="M${x - 24} ${t + 58}Q${x} ${t + 66} ${x + 24} ${t + 58}" fill="none" ${L}/><path d="M${x} ${t + 54}v13" stroke="${INKT}" stroke-width="1.4"/>
      <path d="M${x} ${t}L${r1(x + 54 * Math.sin(a))} ${r1(t + 54 * Math.cos(a))}" stroke="${INKT}" stroke-width="2.2" stroke-linecap="round"/><path d="M${eind(-1)}L${eind(1)}" stroke="${INKT}" stroke-width="10" stroke-linecap="round"/><path d="M${eind(-1)}L${eind(1)}" stroke="#C9D2D9" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${t}" r="6" fill="url(#t-messing)" ${L}/>` + schaal(eind(-1), links) + schaal(eind(1), rechts);
  }
  /* Een messing massastuk met een knop; (x, y) midden onderaan */
  const massastuk = (x, y, b, h, t = '') => `<path d="M${x - 3} ${y - h}v-5a4 4 0 1 1 6 0v5" fill="url(#t-messing)" ${L}/><path d="M${x - b / 2} ${y - h}v${h - 2}a${b / 2} 3.4 0 0 0 ${b} 0v${2 - h}" fill="url(#t-messing)" ${L}/><ellipse cx="${x}" cy="${y - h}" rx="${b / 2}" ry="3.4" fill="#FBEBBB" ${L}/>${t && tekst(x, y - h / 2 + 7, t, { maat: 14, vet: 1 })}`;
  /* Een statief met een arm naar rechts: de voet staat op (x, y), de staaf is h hoog en de haak hangt op x + arm */
  const statief = (x, y, h, arm) => `<rect x="${x - 34}" y="${y - 9}" width="${arm + 58}" height="9" rx="2.5" fill="url(#t-metaal)" ${L}/><rect x="${x - 3.5}" y="${y - h}" width="7" height="${h - 9}" rx="2" fill="url(#t-metaal)" ${L}/><rect x="${x - 10}" y="${y - h + 8}" width="${arm + 22}" height="7" rx="2" fill="url(#t-metaal)" ${L}/>`;
  /* Twee gelijke blokken van m kg: een op een balans met massastukken, een aan een veerunster van 10 N. o.F: de kracht onderweg tussen twee plaatsen (online) */
  function plaatsproef(plaats, m, o = {}) {
    const F = o.F ?? m * VELD[plaats], s = .84, ux = 362, uy = 33, y = 262, onder = r1(uy + s * T.haakpunt(F, 10)), w = o.waarde ?? `${KM(F.toFixed(1))} N`, blok = T.blok(0, -36, 52, 36, '') + tekst(0, -12, o.naam || 'blok', { maat: 15, vet: 1 });
    return landschap(6, 6, 448, 292, 226, plaats) + hand(tafel(26, y, 408, 292) + statief(300, y, 246, 62) + T.veerunster(0, 0, F, 10, `translate(${ux} ${uy}) scale(${s})`) + `<circle cx="${ux}" cy="${onder}" r="5" fill="none" ${L}/>` + balans(150, y, blok, o.rechts ?? massastuk(0, 0, 46, 34, '500 g'), o.kantel) + g(blok, `translate(${ux} ${onder + 41})`)) + (w && tekst(ux + 24, uy + 72, w, { anker: 'start', maat: 18, vet: 1 }));
  }
  /* Hetzelfde blok van 10 kg op een matras, een plank en een tafel; 3 px per cm. Elke steun duwt terug met 98 N en zakt daarvoor in: de matras (2 kN/m)
     4,9 cm, de plank (5 kN/m) 2,0 cm, de tafel (1 MN/m) 0,1 mm: dat zie je niet */
  function steunen() {
    const y = 96, v = 152, F = 10 * VELD.aarde, zak = k => 3 * 100 * F / k, kist = (x, d) => T.blok(x, y - 50 + d, 66, 50, ''), stip = (a, b) => `<circle cx="${a}" cy="${r1(b)}" r="3.4" fill="${INKT}"/>`,
      krachten = (x, d) => stip(x, y - 25 + d) + pijl(x, y - 25 + d, x, y - 25 + d + .7 * F, '98 N', { dx: -9, dy: -13, anker: 'end' }) + stip(x + 17, y + d) + pijl(x + 17, y + d, x + 17, y + d - .7 * F, '98 N', { dx: 9, dy: 8 });
    const a = zak(2000), b = zak(5000), matras = `<path d="M14 ${y + 10}q0 -10 10 -10H52C66 ${y} 64 ${r1(y + a)} 78 ${r1(y + a)}H146C160 ${r1(y + a)} 158 ${y} 172 ${y}H200q10 0 10 10V${v - 6}q0 6 -6 6H20q-6 0 -6 -6z" fill="#E6EDF7" ${L}/><path d="M16 ${y + 34}H208M46 ${y + 34}V${v}M80 ${y + 34}V${v}M112 ${y + 34}V${v}M144 ${y + 34}V${v}M178 ${y + 34}V${v}" fill="none" stroke="#9FB2CC" stroke-width="1.2"/>`;
    const plank = `<path d="M252 ${y + 10}h18v${v - y - 10}h-18zM410 ${y + 10}h18v${v - y - 10}h-18z" fill="#D9A08A" ${L}/><path d="M240 ${y}Q340 ${r1(y + 2 * b)} 440 ${y}v9Q340 ${r1(y + 9 + 2 * b)} 240 ${y + 9}z" fill="url(#t-hout)" ${L}/>`;
    return hand(T.vloer(4, v, 216) + matras + kist(112, a) + T.vloer(230, v, 220) + plank + kist(340, b) + T.vloer(460, v, 216) + tafel(474, y, 188, v) + kist(568, 0)) + krachten(112, a) + krachten(340, b) + krachten(568, 0) + ['(a) matras', '(b) plank', '(c) tafel'].map((t, i) => tekst([112, 340, 568][i], 196, t, { maat: 17 })).join('');
  }
  /* Een koffer van m kg aan een kofferweger, terwijl iemand hem met Fh ondersteunt; 0,42 px per N. toon: wat de weger aanwijst */
  function kofferproef(m, Fh, o = {}) {
    const x = 150, F = m * VELD.aarde, S = .42, y = 157, w = o.toon ?? `${KM(((F - Fh) / VELD.aarde).toFixed(1))} kg`;
    const koffer = `<defs>${verloop('k-koffer', '#A9D3DC', '#6FA5B4')}</defs><path d="M${x - 20} ${y + 12}V${y + 4}q0 -7 7 -7h26q7 0 7 7v8" fill="none" stroke="${INKT}" stroke-width="7"/><path d="M${x - 20} ${y + 12}V${y + 4}q0 -7 7 -7h26q7 0 7 7v8" fill="none" stroke="#C08A5A" stroke-width="4"/><rect x="${x - 74}" y="${y + 10}" width="148" height="96" rx="12" fill="url(#k-koffer)" ${L}/><path d="M${x - 50} ${y + 11}v94M${x + 50} ${y + 11}v94" stroke="${INKT}" stroke-width="1.2"/><path d="M${x - 62} ${y + 24}v40" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/><path d="M${x - 58} ${y + 10}h16v7h-16zM${x + 42} ${y + 10}h16v7h-16z" fill="url(#t-messing)" ${L}/>`;
    const weger = `<path d="M${x - 10} 34q0 20 10 20t10 -20" fill="none" stroke="${INKT}" stroke-width="6"/><path d="M${x - 10} 34q0 20 10 20t10 -20" fill="none" stroke="#8FA0AE" stroke-width="3.4"/><rect x="${x - 46}" y="54" width="92" height="50" rx="12" fill="#59636D" ${L}/><rect x="${x - 38}" y="62" width="76" height="34" rx="5" fill="#E4F0DC" ${L}/>`, haak = [[INKT, 5], ['#C9D2D9', 2.4]].map(([k, d]) => `<path d="M${x} 104v46a8 8 0 0 1 -16 0v-4" fill="none" stroke="${k}" stroke-width="${d}" stroke-linecap="round"/>`).join('');
    const stip = (a, b) => `<circle cx="${a}" cy="${b}" r="3.4" fill="${INKT}"/>`;
    return hand(T.plafond(x - 90, 34, 180) + koffer + haak + weger) + tekst(x, 86, w, { maat: 20, vet: 1 }) + (o.krachten === false ? '' : stip(x, y + 62) + pijl(x, y + 62, x, y + 62 + S * F, `${Math.round(F)} N`, { dx: -14, dy: 2, anker: 'end' }) + stip(x - 8, 158) + pijl(x - 8, 158, x - 8, 158 - S * (F - Fh), `${Math.round(F - Fh)} N`, { dx: -12, dy: 30, anker: 'end' }) + stip(x + 14, y + 106) + pijl(x + 14, y + 107 + S * Fh, x + 14, y + 107, `${KM(Fh.toFixed(1))} N`, { dx: 12, dy: 20 }));
  }
  /* Een veer zonder en met m kg eraan, met een lat ertussen; 12 px per cm */
  function veermeting(l0, k, m) {
    const c = 12, t = 34, a = t + c * l0, l = lengte(l0, k, m), b = t + c * l, cm = w => `${KM(w.toFixed(1))} cm`;
    return hand(T.plafond(82, t, 316) + T.veer(118, t, a, 11, 15) + T.lat(168, t, 24, c) + T.veer(350, t, b, 11, 15) + T.gewicht(350, b, 52, 40, `${1000 * m} g`)) + hulp(`M134 ${a}H168M210 ${a}H252M210 ${r1(b)}H334`) +
      maat(74, t + 1, 74, a, cm(l0), { dx: -8, anker: 'end' }) + maat(238, a, 238, b, 'verlenging', { dy: -4 }) + tekst(246, (a + b) / 2 + 15, cm(l - l0), { anker: 'start' }) + maat(402, t + 1, 402, b, cm(l), {});
  }
  /* Dezelfde veer naast een lat, zonder en met m kg: om af te lezen. 12 px per cm */
  function veeraflezen(l0, k, m) {
    const c = 12, t = 34, a = t + c * l0, b = t + c * lengte(l0, k, m), paar = (x, y, s) => T.plafond(x - 34, t, 116) + T.veer(x, t, y, 9, 14) + T.lat(x + 32, t, 18, c) + s;
    return hand(paar(48, a, '') + paar(208, b, T.gewicht(208, b, 44, 38, `${1000 * m} g`))) + hulp(`M62 ${r1(a)}H80M222 ${r1(b)}H240`);
  }
  /* De veerproef online: een veer van l cm (l0 zonder massastuk) naast een lat, met t op het massastuk. De verlenging staat ernaast. 12 px per cm */
  function veerproef(l, l0, t) {
    const c = 12, y = 34, a = y + c * l0, b = r1(y + c * l);
    return hand(T.plafond(20, y, 156) + T.veer(62, y, b, 11, 15) + T.lat(114, y, 24, c) + (t && T.gewicht(62, b, 54, 40, t))) + hulp(`M80 ${b}H114`) + (b - a < 13 ? '' : hulp(`M156 ${a}H206M156 ${b}H206`) + maat(188, a, 188, b, 'verlenging', {}));
  }
  /* Een veer die te ver uitgerekt wordt, liggend: 9 px per cm. Ze was 12,0 cm lang, en blijft daarna 17,0 cm lang */
  function verveer() {
    const c = 9, x = 34, ligt = (y, l) => g(T.veer(0, 0, c * l, 11, 13), `translate(${x} ${y}) rotate(-90)`), wand = y => muur(x, y - 24, y + 24);
    return hand([34, 98, 162].map(wand).join('') + ligt(34, 12) + ligt(98, 40) + ligt(162, 17)) + pijl(x + 40 * c, 98, x + 40 * c + 60, 98) + hulp(`M${x + 12 * c} 14V186`) +
      [['nieuw: 12,0 cm', x + 12 * c + 16, 39], ['weer los: 17,0 cm', x + 17 * c + 14, 167]].map(([t, a, b]) => tekst(a, b, t, { anker: 'start' })).join('') + ['(a)', '(b)', '(c)'].map((t, i) => tekst(-12, 40 + 64 * i, t, { maat: 17 })).join('');
  }

  wereld.Krachten = { PN, KM, unsterproef, hangproef, kartussen, auto, autoproef, gevolgen, metschaal, ketting, omslag,
    VELD, lengte, maat, landschap, weegschaal, pakjeproef, balans, massastuk, plaatsproef, steunen, kofferproef, veermeting, veeraflezen, veerproef, verveer };
  if (typeof module !== 'undefined') module.exports = wereld.Krachten;
})(typeof window !== 'undefined' ? window : globalThis);
