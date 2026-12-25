/* De tekeningen van Stoffen en mengsels, met de onderdelen uit Studiemateriaal/proeven/teken.js. Gebruikt door maak.js (het boek) en
   de proeven in online/. Kleur van atomen: O rood, H wit, C donkergrijs, N blauw. Alles eigen werk. */
(function (wereld) {
  const T = wereld.Teken || require('../../../../Studiemateriaal/proeven/teken.js'), { hand, tekst, r1, INKT, g } = T, L = `stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`;
  const defs = `<defs><radialGradient id="m-blauw" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#C3DBFA"/><stop offset=".55" stop-color="#5B8FD6"/><stop offset="1" stop-color="#2C5596"/></radialGradient>
    <linearGradient id="m-plaat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F6F8"/><stop offset="1" stop-color="#B9C3CC"/></linearGradient><linearGradient id="m-kaars" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9D9B4"/><stop offset=".35" stop-color="#FFFBEF"/><stop offset="1" stop-color="#D9C290"/></linearGradient></defs>`;
  const WATER = '#CFE6F1';
  /* n plaatsen in een cirkel met straal 1, telkens zo ver mogelijk van de vorige; vast voor elk zaad */
  function plaatsen(n, zaad = 7) {
    const uit = []; let s = zaad; const w = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) w();
    while (uit.length < n) { let best, ver = -1; for (let k = 0; k < 60; k++) { const a = w() * 6.2832, d = Math.sqrt(w()), q = [d * Math.cos(a), d * Math.sin(a), w() * 360]; const m = Math.min(9, ...uit.map(u => Math.hypot(u[0] - q[0], u[1] - q[1]))); if (m > ver) { ver = m; best = q; } } uit.push(best); }
    return uit;
  }
  /* Zoals plaatsen(), maar van veertig pogingen die waar de deeltjes het verst uit elkaar liggen */
  function verspreid(n, zaad) {
    let best, ver = -1;
    for (let z = 0; z < 40; z++) { const p = plaatsen(n, zaad + z * 101); let m = 9; p.forEach((a, i) => { for (let j = 0; j < i; j++) m = Math.min(m, Math.hypot(a[0] - p[j][0], a[1] - p[j][1])); }); if (m > ver) { ver = m; best = p; } }
    return best;
  }
  // --- deeltjes ---
  const bolB = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#m-blauw)" stroke="${INKT}" stroke-width="1.1"/>`;
  const klein = s => g(s, 'scale(.72)');
  const molecule = {
    H2Ok: () => klein(T.molecule.water(0, -2, .95)), O2k: () => `<circle r="17" fill="#FFE38A"/>` + klein(T.bol(-7, 0, 10, 'rood') + T.bol(7, 0, 10, 'rood')), CO2k: () => klein(T.molecule.co2(0, 0, .95)),  // k: in een vloeistof
    O2: () => T.bol(-7, 0, 9, 'rood') + T.bol(7, 0, 9, 'rood'), N2: () => bolB(-7, 0, 9) + bolB(7, 0, 9),
    H2O: () => T.molecule.water(0, -2, .8), CO2: () => T.molecule.co2(0, 0, .8),
  };
  /* Een loep met moleculen: soorten = lijst van namen; dicht = vloeistof op een lichtblauwe achtergrond */
  function loep(x, y, r, soorten, o = {}) {
    const n = soorten.length, p = verspreid(n, o.zaad || 7), f = 1 - (o.rand || 19) / r;
    return hand(`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fond || '#F9FCFE'}" ${L}/>`) + soorten.map((s, i) => g(molecule[s](), `translate(${r1(x + p[i][0] * r * f)} ${r1(y + p[i][1] * r * f)}) rotate(${r1(p[i][2])})`)).join('');
  }
  const keer = (n, s) => Array(n).fill(s);
  // --- toestellen ---
  function thermometer(x, y, h, f) {  // (x, y) de bol onderaan, f = 0..1
    const top = y - h;
    return `<path d="M${x - 5} ${y - 6}V${top + 5}a5 5 0 0 1 10 0V${y - 6}a9 9 0 1 1 -10 0z" fill="#FBFDFE" ${L}/><path d="M${x - 2} ${y}V${r1(y - 14 - (h - 26) * f)}h4V${y}z" fill="#D2402F"/><circle cx="${x}" cy="${y + 1.5}" r="6.2" fill="#D2402F"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${x + 5} ${r1(y - 20 - (h - 34) * i / 8)}h${i % 2 ? -3 : -5}" stroke="${INKT}" stroke-width=".9"/>`).join('');
  }
  /* Een kookplaat met een beker; vuur 0..1, bel = plaatsverschuiving van de bellen (0..1), temp = tekst, f = stand van de thermometer */
  function kookproef(x, y, o = {}) {
    const v = o.vuur ?? .4, n = o.kookt === false ? 0 : Math.round(4 + v * 20), p = plaatsen(24, 11), schuif = o.bel || 0; let bel = '';
    for (let i = 0; i < n; i++) { const h = ((p[i][1] + 1) / 2 + 1 - schuif) % 1; bel += `<circle cx="${r1(x + 80 + p[i][0] * 50)}" cy="${r1(y - 34 - (1 - h) * 74)}" r="${r1(2.6 + (1 - h) * 4)}" fill="#fff" fill-opacity=".7" stroke="${INKT}" stroke-width=".9"/>`; }
    const damp = n ? [0, 1, 2].slice(0, v > .5 ? 3 : 1).map(i => `<path d="M${x + (v > .5 ? 34 : 56) + i * 24} ${y - 172}q-9 -10 0 -20t0 -20" fill="none" stroke="#AEBBC5" stroke-width="${v > .5 ? 3.4 : 2.4}" stroke-linecap="round"/>`).join('') : '';
    const hoek = (-130 + 260 * v) * Math.PI / 180;
    return defs + hand(`<path d="M${x - 14} ${y + 6}h188l8 40h-204z" fill="url(#m-plaat)" ${L}/><path d="M${x + 6} ${y}h148v7h-148z" fill="${v > .05 ? '#E8695A' : '#59636D'}" ${L}/><circle cx="${x + 80}" cy="${y + 27}" r="12" fill="#FBFCFD" ${L}/><path d="M${x + 80} ${y + 27}l${r1(10 * Math.sin(hoek))} ${r1(-10 * Math.cos(hoek))}" stroke="#D2402F" stroke-width="3" stroke-linecap="round"/>` +
      T.beker(x + 14, y, 132, 150, .66, o.kleur || WATER, { dek: .6 }) + damp) + bel + hand(thermometer(x + 116, y - 34, 176, o.f ?? .8)) + (o.temp ? tekst(x + 130, y - 180, o.temp, { maat: 18, vet: 1, anker: 'start' }) : '');
  }
  function balans(x, y, waarde, inhoud = '') {
    return hand(`<path d="M${x} ${y}h150l8 34h-166z" fill="url(#m-plaat)" ${L}/><path d="M${x + 14} ${y - 9}h122v9h-122z" fill="url(#t-metaal)" ${L}/><rect x="${x + 36}" y="${y + 7}" width="78" height="21" rx="3" fill="#DCEBD8" ${L}/>` + inhoud) + tekst(x + 75, y + 23.5, waarde, { maat: 16, vet: 1 });
  }
  const etiket = (x, y, t) => `<rect x="${x - 15}" y="${y - 15}" width="30" height="24" rx="2" fill="#FFFDF4" stroke="${INKT}" stroke-width="1"/>` + tekst(x, y + 3.5, t, { maat: 18, vet: 1 });
  const tweebekers = () => hand(T.vloer(10, 190, 380) + T.beker(48, 189, 118, 140, .62, WATER, { dek: .6 }) + T.beker(232, 189, 118, 140, .62, WATER, { dek: .6 })) + etiket(107, 146, 'A') + etiket(291, 146, 'B');
  const wegen = () => defs + [['A', '49,9 g', 40], ['B', '53,5 g', 260]].map(([n, w, x]) => balans(x, 170, w, T.beker(x + 24, 160, 100, 116, .5, WATER, { dek: .6 })) + etiket(x + 74, 126, n)).join('');
  /* Een horlogeglas na het indampen; soort 0 niets, 1 dun wit laagje, 2 kristallen */
  function horlogeglas(x, y, soort) {
    let rest = '';
    if (soort === 1) rest = `<ellipse cx="${x}" cy="${y}" rx="48" ry="11" fill="none" stroke="#fff" stroke-width="7"/><ellipse cx="${x}" cy="${y}" rx="48" ry="11" fill="none" stroke="#9AA8B3" stroke-width="1.6" stroke-dasharray="1.5 4"/><ellipse cx="${x + 3}" cy="${y + 1}" rx="34" ry="6" fill="none" stroke="#B4BFC8" stroke-width="1.3" stroke-dasharray="1.5 5"/>`;
    if (soort === 2) rest = plaatsen(34, 5).map(([a, b, h]) => { const s = 7 + (h % 5); return `<rect x="${r1(-s / 2)}" y="${r1(-s / 2)}" width="${r1(s)}" height="${r1(s)}" fill="#fff" stroke="${INKT}" stroke-width="1" transform="translate(${r1(x + a * 48)} ${r1(y + 1 + b * 10)}) rotate(${r1(h % 90)})"/>`; }).join('');
    return hand(`<path d="M${x - 80} ${y}q80 46 160 0" fill="#E9F3F8" ${L}/><ellipse cx="${x}" cy="${y}" rx="80" ry="19" fill="#F4FAFD" ${L}/><path d="M${x - 62} ${y - 5}q14 -8 34 -10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`) + rest;
  }
  // --- mengsels: wat je ziet, met ernaast wat de microscoop toont ---
  const kleur = { limonade: '#F08A8E', modder: '#B99A6E', melk: '#FBFAF3', zeep: '#D8EAF2' };
  function kijk(x, y, r, soort) {
    const id = `m-k${soort}${Math.round(x)}`, p = plaatsen(60, 3), in_ = s => `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r - 1}"/></clipPath><g clip-path="url(#${id})">${s}</g>`, q = (i, f = 1) => [r1(x + p[i][0] * r * f), r1(y + p[i][1] * r * f)];
    let fond = '#fff', s = '';
    if (soort === 'limonade') fond = kleur.limonade + 'AA';
    if (soort === 'modder') { fond = '#EFE6D3'; for (let i = 0; i < 20; i++) { const [a, b] = q(i), k = 5 + p[i][2] % 6; s += `<path d="M${r1(-k)} ${r1(k * .4)}L${r1(-k * .5)} ${r1(-k * .8)}L${r1(k * .6)} ${r1(-k * .7)}L${k} ${r1(k * .3)}L${r1(k * .2)} ${r1(k * .9)}z" fill="${i % 3 ? '#9A7446' : '#6E5233'}" stroke="${INKT}" stroke-width="1" transform="translate(${a} ${b}) rotate(${r1(p[i][2])})"/>`; } }
    if (soort === 'melk') { fond = '#EDF3F4'; for (let i = 0; i < 26; i++) { const [a, b] = q(i), k = r1(3.5 + p[i][2] % 6); s += `<circle cx="${a}" cy="${b}" r="${k}" fill="#FFF0B8" stroke="${INKT}" stroke-width="1"/><circle cx="${r1(a - k * .3)}" cy="${r1(b - k * .3)}" r="${r1(k * .28)}" fill="#fff"/>`; } }
    if (soort === 'zeep') { fond = '#CFE4EE'; for (let i = 0; i < 17; i++) { const [a, b] = q(i), k = r1(r * .2 + p[i][2] % 5); s += `<circle cx="${a}" cy="${b}" r="${k}" fill="#FDFEFF" stroke="${INKT}" stroke-width="1.1"/><path d="M${r1(a - k * .55)} ${b}a${r1(k * .55)} ${r1(k * .55)} 0 0 1 ${r1(k * .4)} ${r1(-k * .5)}" fill="none" stroke="#9CC7DA" stroke-width="1.8" stroke-linecap="round"/>`; } }
    if (soort === 'nevel') { fond = '#F8FBFD'; for (let i = 0; i < 18; i++) { const [a, b] = q(i), k = r1(3 + p[i][2] % 5); s += `<circle cx="${a}" cy="${b}" r="${k}" fill="#7DB9D6" stroke="${INKT}" stroke-width="1"/><circle cx="${r1(a - k * .3)}" cy="${r1(b - k * .3)}" r="${r1(k * .28)}" fill="#fff"/>`; } }
    if (soort === 'rook') { fond = '#F6F5F3'; for (let i = 0; i < 26; i++) { const [a, b] = q(i), k = r1(2.4 + p[i][2] % 3); s += `<path d="M${a - k} ${b}l${r1(k * .7)} ${-k}l${r1(k * 1.1)} ${r1(k * .5)}l${r1(-k * .2)} ${r1(k * 1.2)}z" fill="#3E464E"/>`; } }
    return in_(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fond}"/>${s}`) + hand(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" ${L}/>`);
  }
  const wolk = (x, y, s) => g(`<path d="M-60 20q-24 0 -22 -20q2 -16 20 -15q2 -24 28 -24q16 0 23 12q30 -8 36 16q22 -2 22 16q0 15 -18 15z" fill="#EEF4F8" ${L}/><path d="M-48 -4q6 -14 20 -15M2 -10q10 -6 20 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, `translate(${x} ${y}) scale(${s})`);
  function voorwerp(soort, x, y) {  // (x, y) linksonder, ongeveer 100 breed
    if (soort === 'nevel') return hand(`<path d="M${x - 6} ${y}q16 -52 42 -62q18 24 30 18q22 14 42 44z" fill="#B9CDA8" ${L}/>` + T.vloer(x - 10, y, 124) + wolk(x + 40, y - 22, .62) + wolk(x + 72, y - 6, .5));
    if (soort === 'rook') return hand(`<path d="M${x + 36} ${y - 2}v-56h28v56z" fill="url(#m-kaars)" ${L}/><ellipse cx="${x + 50}" cy="${y - 58}" rx="14" ry="4" fill="#FFFBEF" ${L}/><path d="M${x + 50} ${y - 58}q1 -8 4 -12" fill="none" stroke="${INKT}" stroke-width="2.6" stroke-linecap="round"/><path d="M${x + 54} ${y - 72}q-16 -14 0 -26t2 -30" fill="none" stroke="#9AA3AB" stroke-width="7" stroke-linecap="round" stroke-opacity=".7"/>` + T.vloer(x - 10, y, 124));
    const schuim = soort === 'zeep' ? plaatsen(26, 9).map(([a, b, h]) => `<circle cx="${r1(x + 50 + a * 38)}" cy="${r1(y - 78 + b * 17)}" r="${r1(7 + h % 5)}" fill="#FDFEFF" stroke="${INKT}" stroke-width=".9"/>`).join('') : '';
    const bodem = soort === 'modder' ? `<path d="M${x + 4} ${y - 12}q22 -12 46 -4t46 0v5q0 8 -9 8h-74q-9 0 -9 -8z" fill="#7F6142"/>` : '';
    return hand(T.vloer(x - 10, y + 1, 124) + T.beker(x, y, 100, 112, .62, kleur[soort], { dek: soort === 'limonade' ? .7 : .97 }) + bodem + schuim);
  }
  const mengsels = () => defs + [['limonade', 'oplossing', '(a) limonade'], ['modder', 'suspensie', '(b) modderwater'], ['melk', 'emulsie', '(c) melk'], ['zeep', 'schuim', '(d) zeepschuim'], ['nevel', 'nevel', '(e) mist'], ['rook', 'rook', '(f) rook van een kaars']].map(([s, , t], i) => {
    const x = 24 + (i % 3) * 262, y = 140 + Math.floor(i / 3) * 190; return voorwerp(s, x, y) + `<path d="M${x + 78} ${y - 46}L${x + 140} ${y - 100}M${x + 78} ${y - 38}L${x + 142} ${y - 24}" stroke="${INKT}" stroke-width=".9" stroke-dasharray="4 4"/>` + kijk(x + 180, y - 62, 48, s) + tekst(x + 112, y + 34, t, { maat: 17 });
  }).join('');
  /* Voor de proef online: glas met daarnaast wat je ziet bij een vergroting */
  function zoomproef(soort, keerG) {
    const stap = keerG >= 400 ? 2 : keerG >= 100 ? 1 : 0, p = plaatsen(60, 3), x = 330, y = 118, r = 92;
    let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="${soort === 'melk' ? (stap ? '#F1F5F4' : kleur.melk) : kleur.limonade + 'AA'}"/>`;
    if (soort === 'melk' && stap) s += p.slice(0, stap === 2 ? 26 : 60).map(([a, b, h]) => { const k = stap === 2 ? 6 + h % 9 : 1.6 + h % 1.6; return `<circle cx="${r1(x + a * (r - 16))}" cy="${r1(y + b * (r - 16))}" r="${r1(k)}" fill="#FFF0B8" stroke="${INKT}" stroke-width="${stap === 2 ? 1 : .6}"/>`; }).join('');
    return defs + voorwerp(soort, 30, 190) + `<path d="M108 144L258 62M108 152L262 180" stroke="${INKT}" stroke-width=".9" stroke-dasharray="4 4"/>` + s + hand(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" ${L}/>`) + tekst(x, 234, `${keerG}× vergroot`, { maat: 17 });
  }
  /* Dossier: een olympisch zwembad en alle PFAS daaruit op een balans */
  function zwembad() {
    const lijn = [1, 2, 3, 4, 5, 6, 7].map(i => { const f = i / 8; return `<path d="M${r1(30 + 90 * f)} ${r1(150 - 96 * f)}L${r1(310 + 90 * f)} ${r1(150 - 96 * f)}" stroke="#E8695A" stroke-width="2" stroke-dasharray="7 4"/>`; }).join('');
    return defs + hand(`<path d="M12 158L116 44H424L330 158z" fill="#EFE4CF" ${L}/><path d="M12 158v14H330v-14M330 172L424 58V44" fill="#D8C7A4" ${L}/><path d="M30 150L120 54H400L310 150z" fill="url(#t-zee)" ${L}/><path d="M30 150L120 54H400L310 150z" fill="#CDEBF5" fill-opacity=".55"/>` + lijn + [[60, 128], [150, 128], [246, 110], [190, 78], [330, 74]].map(([a, b]) => `<path d="M${a} ${b}q8 -5 16 0t16 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`).join('')) + tekst(170, 194, '2 500 000 liter water', { maat: 16 }) +
      T.pijl(446, 104, 496, 104, '', { kleur: INKT }) + balans(520, 132, '0,25 g', `<path d="M572 123q10 -9 23 -9t23 9z" fill="#fff" ${L}/>`) + tekst(595, 194, 'alle PFAS bij de wettelijke norm', { maat: 16 });
  }
  /* De voorkant: olie op water, een oplossing en een loep met lucht */
  function omslag() {
    const S = 2.6, erlen = (x, y, k) => `<path d="M${x - 50} ${y - 34}L${x - 58} ${y - 10}q-3 10 8 10h100q11 0 8 -10l-34 -76h-48z" fill="${k}" fill-opacity=".85"/><path d="M${x - 14} ${y - 150}v48l-44 92q-5 10 8 10h100q13 0 8 -10l-44 -92v-48" fill="url(#t-glas)" ${L}/><ellipse cx="${x}" cy="${y - 86}" rx="24" ry="5" fill="#fff" fill-opacity=".35" stroke="${INKT}" stroke-width=".8"/><ellipse cx="${x}" cy="${y - 150}" rx="17" ry="4.5" fill="#fff" fill-opacity=".4" ${L}/><path d="M${x - 40} ${y - 22}l26 -56" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>`;
    const olie = T.beker(30, 330, 130, 170, .5, '#A9D5E6', { dek: .8 }) + `<path d="M33 250V206a62 10 0 0 1 124 0V250a62 10 0 0 1 -124 0z" fill="#F3C544" fill-opacity=".92"/><ellipse cx="95" cy="206" rx="62" ry="10" fill="#FBE18C" stroke="${INKT}" stroke-width=".8"/>` + [[70, 270, 7], [112, 282, 5], [92, 296, 4], [126, 264, 4]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#F3C544" stroke="${INKT}" stroke-width=".9"/>`).join('');
    return defs + `<defs><linearGradient id="m-fond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3ECFA"/><stop offset=".6" stop-color="#E4D5F0"/><stop offset="1" stop-color="#CDB4DF"/></linearGradient></defs><rect width="1260" height="1180" fill="url(#m-fond)"/>` +
      g(hand(`<rect x="-20" y="330" width="540" height="150" fill="#B79BCB"/><path d="M-20 330h540" ${L}/>` + olie + erlen(262, 330, '#C2539A') + T.buis(410, 176, 150, '#4FA58E') + `<path d="M372 330v-96h76v96M372 262h76" fill="none" stroke="${INKT}" stroke-width="6" stroke-linejoin="round"/><path d="M372 330v-96h76v96M372 262h76" fill="none" stroke="#E2BE85" stroke-width="3.4" stroke-linejoin="round"/>`) +
        loep(330, 82, 66, [...keer(7, 'N2'), 'O2', 'O2'], { zaad: 21 }) + `<path d="M264 176L290 134M268 176L340 148" stroke="${INKT}" stroke-width="1" stroke-dasharray="4 4"/>`, `scale(${S})`);
  }
  wereld.Mengsels = { defs, loep, keer, kookproef, balans, tweebekers, wegen, horlogeglas, mengsels, zoomproef, kijk, voorwerp, zwembad, omslag, thermometer, WATER };
  if (typeof module !== 'undefined') module.exports = wereld.Mengsels;
})(typeof window !== 'undefined' ? window : globalThis);
