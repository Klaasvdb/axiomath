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
  wereld.Krachten = { PN, KM, unsterproef, hangproef, kartussen, auto, autoproef, gevolgen, metschaal, ketting, omslag };
  if (typeof module !== 'undefined') module.exports = wereld.Krachten;
})(typeof window !== 'undefined' ? window : globalThis);
