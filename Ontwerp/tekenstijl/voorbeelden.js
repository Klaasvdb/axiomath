/* De tien voorbeelden van de tekenstijl. Elk voorbeeld is [breedte, hoogte, svg], zoals in Studiemateriaal/proeven/figuren.js, en 50 px
   is 1 cm op papier. De berekening staat erboven, en de code leidt de schalen en de pijlen eruit af. Alles eigen werk. */
const T = require('../../Studiemateriaal/proeven/teken.js'), S = require('../../Studiemateriaal/proeven/tonelen.js'), { sub, KM } = S;
const { hand, tekst, pijl, g } = T, abc = (x, y, t) => tekst(x, y, t, { maat: 17 }), rad = graden => graden * Math.PI / 180, Y = 34;  // Y = het plafond
/* Een veerunster aan een haak in het plafond, en de hoogte waarop iets aan haar haakje hangt */
const hangend = (x, F, max) => T.haak(x, Y) + T.veerunster(x, Y + 17, F, max), onder = (F, max) => Y + 17 + T.haakpunt(F, max);

/* De eerste drie zijn opstellingen uit de proeven, naast elkaar gezet. De plank is 100 cm lang en 60 cm hoog, dus een karretje van 4 N trekt met
   2,4 N aan de veerunster. Een blok van 6 N hou je met de vaste katrol omhoog met 6 N, met de losse met 3 N. De veer rekt 3,9 cm uit per 100 g. */
const naast = (x, s) => g(s, `translate(${x} 0)`);
const helling = () => [420, 356, naast(-10, S.hellingproef(60, 4, { krachten: 1 }))];
const katrollen = () => [370, 456, naast(-50, S.katrolproef('vast', 6, 6)) + naast(160, S.katrolproef('los', 6, 6)) + abc(100, 450, '(a)') + abc(300, 450, '(b)')];
const veer = () => [420, 420, naast(-50, S.veerproef(10, '')) + naast(160, S.veerproef(17.8, '200 g')) + abc(105, 412, '(a)') + abc(315, 412, '(b)')];

/* Een blok trekt een karretje, zonder wrijving, met m₁ = 3 m₂. Dan is a = g/4 en Fs = m₂(g − a) = 0,75 Fz. De spankracht is aan beide kanten van
   de katrol even groot, en kleiner dan Fz: daarom versnelt het blok naar onder. */
function karretje() {
  const Fz = 80, Fs = .75 * Fz, y = 86, rand = 250, r = 20, kx = rand + 26, ky = y - 26 + r, bx = kx + r, by = ky + 96, m = i => `<tspan font-style="italic" font-weight="400">m${sub(i)}</tspan>`;
  return [380, 302, hand(T.vloer(14, y, rand - 14) + T.muur(rand, y, 206, -1) + T.kar(`translate(70 ${y})`, m(1)) + T.touw(`M112 ${y - 26}H${kx}A${r} ${r} 0 0 1 ${bx} ${ky}V${by}`) + T.katrol(kx, ky, r) + g(T.beugel(0, 0, 64), `translate(${kx} ${ky}) rotate(90)`) + T.blok(bx, by, 56, 46)) + tekst(bx + 36, by + 28, 'm' + sub(2), { schuin: 1, anker: 'start' }) +
    pijl(112, y - 26, 112 + Fs, y - 26, 'F' + sub('s'), { stip: 1, dx: -22, dy: -12 }) + pijl(bx, by, bx, by - Fs, 'F' + sub('s'), { stip: 1, dx: 11, dy: 12 }) + pijl(bx, by + 23, bx, by + 23 + Fz, 'F' + sub('z'), { stip: 1, dx: 11, dy: 2 })];
}

/* Een slinger. In het uiterste punt, bij θ = 35°, staat de bol even stil. Daar is Fs = Fz cos θ = 0,82 Fz, en de resultante Fz sin θ = 0,57 Fz raakt
   aan de baan. In het laagste punt is de snelheid het grootst, ook rakend aan de baan. */
function slinger() {
  const t = rad(35), Fz = 92, l = 196, r = 17, x = 172, uit = [x - l * Math.sin(t), Y + l * Math.cos(t)], laag = [x, Y + l], bij = f => [uit[0] + f * Math.cos(t), uit[1] + f * Math.sin(t)], F = Fz * Math.sin(t), Fs = Fz * Math.cos(t), s = [uit[0] + Fs * Math.sin(t), uit[1] - Fs * Math.cos(t)];
  const boog = a => `${x + l * Math.sin(rad(a))} ${Y + l * Math.cos(rad(a))}`, bol = tot => T.touw(`M0 0V${l - r - 15}`) + T.kogel(0, l - r - 15, r, 'rood');
  return [320, 300, hand(T.plafond(20, Y, 280) + `<g opacity=".55">${g(bol(), `translate(${x} ${Y})`)}</g>` + g(bol(), `translate(${x} ${Y}) rotate(35)`)) + T.hulp(`M${boog(-35)}A${l} ${l} 0 0 0 ${boog(28)}M${s}L${bij(F)}L${uit[0]} ${uit[1] + Fz}`) + T.hoek(x, Y, 58, 235, 270, 'θ') +
    pijl(...laag, laag[0] + 82, laag[1], 'v', { soort: 'snelheid', stip: 1, dx: 10 }) + pijl(...uit, ...s, 'F' + sub('s'), { dx: -14, dy: 0, anker: 'end' }) + pijl(...uit, uit[0], uit[1] + Fz, 'F' + sub('z'), { dx: -11, dy: 0, anker: 'end' }) + pijl(...uit, ...bij(F), 'F' + sub('res'), { soort: 'resultante', stip: 1, dx: 2, dy: 20 })];
}

/* Een bol van 100 mL met Fz = 2,0 N, in lucht en in water. Ondergedompeld verplaatst hij 100 mL water, dus FA = ρ g V = 1,0 N, en de veerunster wijst
   nog 1,0 N aan: Fs + FA = Fz. */
function archimedes() {
  const Fz = 2, FA = 1, max = 5, N = 28, r = 30, a = 88, b = 290, tafel = 396, n = 276, m = n + 15 + r, stand = F => Y + 17 + 34 + 56 * F / max;
  const bol = (x, F) => hangend(x, F, max) + T.touw(`M${x} ${onder(F, max) - 6}V${n}`) + T.kogel(x, n, r, 'rood');
  const krachtenOp = (x, Fs) => pijl(x, n, x, n - Fs * N, 'F' + sub('s'), { stip: 1, dx: -11, dy: 14, anker: 'end' }) + pijl(x, m, x, m + Fz * N, 'F' + sub('z'), { stip: 1, dx: 11, dy: 2 }) + tekst(x + 25, stand(Fs) + 5, `${KM(Fs.toFixed(1))} N`, { anker: 'start' });
  return [390, 452, hand(T.plafond(20, Y, 350) + T.vloer(210, tafel, 160) + bol(a, Fz) + bol(b, Fz - FA) + T.beker(b - 60, tafel, 120, 160, .86, T.WATER, { dek: .5 })) + krachtenOp(a, Fz) + krachtenOp(b, Fz - FA) + pijl(b, m, b, m - FA * N, 'F' + sub('A'), { dx: 24, dy: 2 }) + abc(a, 444, '(a)') + abc(b, 444, '(b)')];
}

/* Titratie van een sterk zuur met NaOH. De buret telt van boven naar onder: er is 14 mL uitgelopen. Net voorbij het equivalentiepunt is er een beetje NaOH
   te veel, en dan pas kleurt fenolftaleïne lichtroze. */
function titratie() {
  const y = 400, x = 118, top = 12, h = 246, ml = q => top + 16 + (h - 98) * q / 50;
  return [400, 426, hand(T.vloer(14, y, 200) + T.statief(40, y, 356, x, ml(25))) + T.buret(x, top, h, 14, 50, T.WATER, { open: 1 }) + hand(T.druppel(x, top + h + 15, T.WATER) + T.erlenmeyer(x - 44, y - 9, 88, 98, .4, '#F7C3CF')) +
    T.naam(212, ml(35), ['buret met', 'NaOH-oplossing'], x, ml(35)) + T.naam(212, top + h - 46, 'kraan', x, top + h - 46) + T.naam(212, 322, 'erlenmeyer', x + 23, 340) + T.naam(212, 366, ['fenolftaleïne wordt', 'net lichtroze'], x + 24, 384)];
}

/* Het volume van een bol: zonder bol staat het water op 50 mL, met de bol op 60 mL, dus de bol is 10 mL groot. Hij is op schaal van de cilinder
   getekend. Je leest af onderaan de meniscus. (c) is hetzelfde onderdeel met maten die 2,4 keer groter zijn. */
function maatcilinder() {
  const b = 44, h = 208, y = 252, ml = q => y - 11 - (h - 40) * q / 100, r = Math.cbrt(3 / 4 * 20 ** 2 * (ml(50) - ml(60))), f = 2.4, p = [46, 144], x = 340, m = 132, R = 26;  // 20 = de binnenstraal
  const cilinder = (x, y, f, q) => T.maatcilinder(x, y, b * f, h * f, q, 100, T.WATER, { dek: .5 }), naar = i => `M${p[1] + 44} ${ml(60) + i * 10}L${x - R * f * .92} ${m + i * R * f * .39}`;
  return [410, 300, hand(T.vloer(8, y, 196) + T.bol(p[1], y - 11 - r, r, 'grijs')) + cilinder(p[0], y, 1, 50) + cilinder(p[1], y, 1, 60) + `<circle cx="${p[1] + 20}" cy="${ml(60)}" r="${R}" fill="none" stroke="${T.INKT}"/><path d="${naar(-1)}${naar(1)}" stroke="${T.INKT}"/>` +
    T.loep(x, m, R * f, cilinder(x - 20 * f, m + 11 + (h * f - 40) * .6, f, 60)) + tekst(x, 22, 'lees af onderaan') + tekst(x, 41, 'de meniscus') + T.naam(x - 20 * f + 12, 47, [], x - 20 * f, m) + abc(p[0], 292, '(a)') + abc(p[1], 292, '(b)') + abc(x, 292, '(c)')];
}

/* Water verwarmen. De luchtring staat open, dus de vlam is blauw en heet. Haar punt komt net tot aan het gaasje. */
function verwarmen() {
  const y = 296, x = 104;
  return [300, 322, hand(T.vloer(10, y, 190) + T.driepoot(x, y, 112, 150) + T.brander(x, y, 80, 56) + T.beker(x - 52, y - 150, 104, 120, .56, T.WATER)) +
    [[48, 'beker', x + 52, 66], [102, 'water', x + 24, 112], [152, 'gaasje', x + 60, 149], [188, 'vlam', x + 4, 192], [224, 'driepoot', x + 55, 234], [262, 'luchtring', x + 10, 262]].map(([v, t, px, py]) => T.naam(210, v, t, px, py)).join('')];
}

/* Dezelfde stof in drie toestanden, met even grote deeltjes. Vast: op een vaste plaats, ze trillen. Vloeibaar: dicht bij elkaar maar zonder orde, ze
   schuiven langs elkaar. Gas: ver uit elkaar, ze bewegen vrij en vullen de hele ruimte (in het echt zitten ze nog veel verder uit elkaar). */
const deeltjesmodel = () => [430, 176, hand(['vast', 'vloeibaar', 'gas'].map((t, i) => T.deeltjes(12 + 146 * i, 134, 114, 104, t)).join('')) + ['(a) vast', '(b) vloeibaar', '(c) gas'].map((t, i) => abc(69 + 146 * i, 166, t)).join('')];

/* Voor het overzichtsblad: de soorten pijlen en lijnen, en de kleuren met hun naam in teken.js */
const pijlen = () => [430, 176, ['kracht', 'component', 'resultante', 'snelheid'].map((t, i) => pijl(12, 24 + 42 * i, 92, 24 + 42 * i, '', { soort: t }) + tekst(108, 29 + 42 * i, t, { anker: 'start' })).join('') +
  T.hulp('M232 24H312') + `<path d="M296 53L240 84H312" fill="none" stroke="${T.INKT}"/>` + T.hoek(240, 84, 34, 0, 29, 'α') + T.naam(312, 108, [], 232, 108) + T.touw('M232 150H312') + ['hulplijn', 'hoek', 'aanwijslijn', 'touw'].map((t, i) => tekst(326, 29 + 42 * i, t, { anker: 'start' })).join('')];
const kleuren = () => [430, 176, hand(['t-oranje', 't-hout', 't-metaal', 't-messing', 't-glas'].map((t, i) => `<rect x="${12 + 144 * (i % 3)}" y="${8 + 60 * (i / 3 | 0)}" width="118" height="28" rx="3" fill="url(#${t})" stroke="${T.INKT}" stroke-width="1.5"/>`).join('') + `<rect x="300" y="68" width="118" height="28" rx="3" fill="${T.WATER}" stroke="${T.INKT}" stroke-width="1.5"/>` + ['schijf', 'rood', 'wit', 'grijs', 'blauw'].map((t, i) => T.bol(36 + 88 * i, 138, 14, t)).join('')) +
  ['t-oranje', 't-hout', 't-metaal', 't-messing', 't-glas', 'WATER'].map((t, i) => tekst(71 + 144 * (i % 3), 53 + 60 * (i / 3 | 0), t, { maat: 14 })).join('') + ['schijf', 'rood', 'wit', 'grijs', 'blauw'].map((t, i) => tekst(36 + 88 * i, 170, t, { maat: 14 })).join('')];

module.exports = { helling: helling(), katrollen: katrollen(), veer: veer(), karretje: karretje(), slinger: slinger(), archimedes: archimedes(), titratie: titratie(), maatcilinder: maatcilinder(), verwarmen: verwarmen(), deeltjesmodel: deeltjesmodel(), pijlen: pijlen(), kleuren: kleuren() };
