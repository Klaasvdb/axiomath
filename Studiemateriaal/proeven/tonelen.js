/* De opstellingen: elke functie tekent één proef in een bepaalde stand. Gebruikt door figuren.js (PDF) en de pagina's. */
(function (wereld) {
  const T = wereld.Teken || require('./teken.js'), { hand, tekst, pijl, r1 } = T, KM = n => String(n).replace('.', ',');
  const CM = 15;  // pixels per centimeter bij de veer
  /* De veer: lengte in cm, last = '' | '100 g' ... | 'appel' */
  function veerproef(lengte, last, o = {}) {
    const y0 = 34, y = y0 + lengte * CM, m = parseInt(last) || 0;
    return hand(T.plafond(60, y0, 190) + T.lat(o.latx ?? 196, y0, 20, CM) + T.veer(130, y0, y, 11, 16) +
      (last === 'appel' ? T.appel(130, y) : m ? T.gewicht(130, y, 34 + m / 14, 26 + m / 7, last) : '')) +
      `<path d="M146 ${r1(y)}H196" stroke="${T.KRACHT}" stroke-width="1.6" stroke-dasharray="5 4"/>` + (o.extra || '');
  }
  /* Het hellend vlak: plank van 100 cm = 330 px; hoogte in cm; gewicht Fz in N */
  function hellingproef(hoogte, Fz, o = {}) {
    const x = 46, y = 330, l = 330, { a, s, b } = T.helling(x, y, l, l * hoogte / 100), gr = -a * 180 / Math.PI, F = Fz * hoogte / 100;
    const punt = f => [x + b * f, y - l * hoogte / 100 * f], [kx, ky] = punt(.26), langs = d => [kx + d * Math.cos(a), ky - d * Math.sin(a)], op = d => [-d * Math.sin(a), -d * Math.cos(a)];
    const max = o.max || 5, hp = T.haakpunt(F, max), start = 46 + hp, [ox, oy] = langs(start), [nx, ny] = op(26), top = y - l * hoogte / 100, muur = x + b, eind = 330 * .74 + 26 * Math.tan(a), mid = [kx + op(30)[0], ky + op(30)[1]], P = 17;  // 17 px per newton
    let s2 = hand(T.vloer(20, y, 400) + `<rect x="${r1(muur)}" y="${r1(top - 74)}" width="24" height="74" fill="url(#t-zij)"/><path d="M${r1(muur)} ${r1(top - 74)}V${r1(top)}" stroke="${T.INKT}" stroke-width="1.5"/>` + s + T.kar(`translate(${r1(kx)} ${r1(ky)}) rotate(${r1(gr)})`)) +
      hand(T.veerunster(0, 0, F, max, `translate(${r1(ox + nx)} ${r1(oy + ny)}) rotate(${r1(gr + 90)})`) + `<path d="M${r1(ox + nx)} ${r1(oy + ny)}L${r1(langs(eind)[0] + nx)} ${r1(langs(eind)[1] + ny)}" ${`stroke="${T.INKT}" stroke-width="2"`}/>`);
    if (hoogte > 1) s2 += `<path d="M${r1(x + b + 14)} ${y}V${r1(y - l * hoogte / 100)}" stroke="${T.INKT}" stroke-width="1"/><path d="M${r1(x + b + 10)} ${y}h8M${r1(x + b + 10)} ${r1(y - l * hoogte / 100)}h8" stroke="${T.INKT}"/>` + tekst(x + b + 22, y - l * hoogte / 200 + 5, o.h ?? `${Math.round(hoogte)} cm`, { anker: 'start', schuin: !!o.h });
    if (o.l) { const [px, py] = punt(.07); s2 += tekst(px + op(14)[0], py + op(14)[1], o.l, { schuin: 1, maat: 18 }); }
    if (o.krachten) s2 += pijl(...mid, mid[0], mid[1] + Fz * P, 'F<tspan font-size="12" dy="4">z</tspan>', { dx: 9, dy: -10 }) + pijl(...mid, mid[0] - F * P * Math.cos(a), mid[1] + F * P * Math.sin(a), F > .4 ? 'F<tspan font-size="12" dy="4">∥</tspan>' : '', { kleur: '#1257B0', dx: -8, dy: -8, anker: 'end' });
    return s2;
  }
  /* De katrol. soort 'vast' of 'los'; trek = touw dat je binnenhaalt in cm (0-30), 2,4 px per cm */
  function katrolproef(soort, trek, G, o = {}) {
    const p = trek * 2.4, F = soort === 'vast' ? G : G / 2, max = o.max || 10, hp = T.haakpunt(F, max), los = soort === 'los';
    if (!los) {
      const r = 30, kx = 150, ky = 92, by = 360 - p, oog = 218 + p;  // trekken naar onder: de veerunster hangt omgekeerd
      return hand(T.plafond(60, 34, 190) + T.touw(`M${kx - r} ${by}V${ky}A${r} ${r} 0 0 1 ${kx + r} ${ky}V${oog - 60}`) + T.katrol(kx, ky, r, trek * 5.7) + T.beugel(kx, ky, 34) +
        T.blok(kx - r, by, 54, 50, `${KM(G)} N`) + T.veerunster(0, 0, F, max, `translate(${kx + r} ${oog - 60 + hp - 6}) rotate(180)`)) + pijl(kx + r, oog - 60 + hp, kx + r, oog - 60 + hp + 48, 'F', { dx: 10 });
    }
    const r = 30, kx = 140, ky = 330 - p / 2, oog = 132 - p;  // trekken naar boven
    return hand(T.plafond(60, 34, 100) + T.touw(`M${kx - r} 34V${ky}A${r} ${r} 0 0 0 ${kx + r} ${ky}V${oog + hp - 6}`) + T.katrol(kx, ky, r, -trek * 2.9) + T.beugel(kx, ky, ky + 50) + T.blok(kx, ky + 48, 54, 50, `${KM(G)} N`) +
      T.veerunster(kx + r, oog - 6, F, max)) + pijl(kx + r, oog - 6, kx + r, oog - 48, 'F', { dx: 10, dy: 12 });
  }
  const sub = t => `<tspan font-size="12" dy="4">${t}</tspan>`;
  /* Een beker met rodekoolsap; ph of null (nog geen sap) */
  function kleurproef(ph, o = {}) {
    const kl = ph == null ? '#DCECF3' : T.koolkleur(ph);
    return hand(T.beker(70, 300, 160, 175, .62, kl, { dek: ph == null ? .5 : .82 }) + T.pipet(150, 122, '#7C5CAC') + (o.druppel ? T.druppel(150, 142, '#7C5CAC') : '') + T.vloer(20, 301, 260));
  }
  /* 200 vaste plaatsen in een cirkel met straal 1, telkens zo ver mogelijk van de vorige: wie er n neemt, krijgt ze mooi verspreid */
  const PLAATSEN = (() => { const uit = []; let s = 7; const w = () => (s = (s * 16807) % 2147483647) / 2147483647; while (uit.length < 200) { let best, ver = -1; for (let k = 0; k < 24; k++) { const a = w() * 6.2832, d = Math.sqrt(w()), q = [d * Math.cos(a), d * Math.sin(a)], m = Math.min(9, ...uit.map(u => Math.hypot(u[0] - q[0], u[1] - q[1]))); if (m > ver) { ver = m; best = q; } } uit.push(best); } return uit; })();
  /* Verdunnen: beker met zuur en een loep met n plusjes */
  function verdunproef(n, ph) {
    const p = PLAATSEN.slice(0, n).map(([a, b]) => [360 + a * 86, 150 + b * 86]);
    return hand(T.beker(30, 300, 160, 175, .62, T.koolkleur(ph)) + T.vloer(10, 301, 200)) + `<path d="M150 235L292 90M150 245L300 222" stroke="${T.INKT}" stroke-width="1" stroke-dasharray="4 4"/>` +
      hand(T.loep(360, 150, 98, '')) + p.map(([a, b]) => `<circle cx="${r1(a)}" cy="${r1(b)}" r="7" fill="#FBE3E0" stroke="${T.KRACHT}"/><path d="M${r1(a - 3.6)} ${r1(b)}h7.2M${r1(a)} ${r1(b - 3.6)}v7.2" stroke="${T.KRACHT}" stroke-width="1.8"/>`).join('') + tekst(360, 275, 'H⁺ in evenveel vloeistof', { maat: 15 });
  }
  /* De zee, met CO2 dat oplost. n = aantal H+ (100 in 1985) */
  function zeeproef(n) {
    const M = T.molecule, p = PLAATSEN.slice(0, n).map(([a, b]) => [250 + a * 230, 192 + b * 62]);
    return `<svg width="500" height="340">` + hand(T.zee(500, 340, 92) + T.schelp(120, 318, 34) + T.schelp(178, 326, 20) + T.koraal(390, 312, 1.15) + T.koraal(440, 318, .8) + M.co2(90, 34, .9) + M.co2(250, 50, .9) + M.co2(410, 30, .9)) +
      [90, 250, 410].map(x => pijl(x, 62, x, 108, '', { kleur: '#434D57' })).join('') + tekst(128, 40, 'CO₂', { anker: 'start' }) + tekst(288, 56, 'CO₂', { anker: 'start' }) + tekst(448, 36, 'CO₂', { anker: 'start' }) +
      p.map(([a, b], i) => `<circle cx="${r1(a)}" cy="${r1(b)}" r="5" fill="${i < 100 ? '#fff' : '#FFD84D'}" stroke="${T.KRACHT}" stroke-width="${i < 100 ? 1 : 1.8}"/><path d="M${r1(a - 2.6)} ${r1(b)}h5.2M${r1(a)} ${r1(b - 2.6)}v5.2" stroke="${T.KRACHT}" stroke-width="1.4"/>`).join('') + '</svg>';
  }
  wereld.Tonelen = { CM, veerproef, hellingproef, katrolproef, kleurproef, verdunproef, zeeproef, sub, KM };
  if (typeof module !== 'undefined') module.exports = wereld.Tonelen;
})(typeof window !== 'undefined' ? window : globalThis);
