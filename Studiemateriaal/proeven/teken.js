/* Tekeningen voor fysica en chemie: dunne donkere lijnen, zachte kleuren met een verloop. Elke functie geeft SVG-tekst en
   krijgt haar maten mee, zodat dezelfde tekening in de PDF staat (figuren.js) en op de pagina beweegt. Alles eigen werk. */
(function (wereld) {
  const INKT = '#2F3842', L = `stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`, r1 = n => Math.round(n * 10) / 10;
  const verloop = (id, stops, richting = 'x2="1" y2="0"') => `<linearGradient id="${id}" x1="0" y1="0" ${richting}>${stops.map(([o, k, a]) => `<stop offset="${o}" stop-color="${k}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const bolverloop = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const defs = () => `<defs>
    ${verloop('t-metaal', [[0, '#8996A1'], [.3, '#EEF2F5'], [.62, '#BAC4CC'], [1, '#7C8994']])}
    ${verloop('t-messing', [[0, '#B98B35'], [.3, '#FBE9B0'], [.62, '#DDB458'], [1, '#A47A2A']])}
    ${verloop('t-oranje', [[0, '#FFC98A'], [.5, '#F9A24B'], [1, '#E8842B']], 'x2="1" y2="1"')}
    ${verloop('t-hout', [[0, '#FBF0C4'], [1, '#EFD793']], 'x2=".4" y2="1"')}
    ${verloop('t-op', [[0, '#C4AA84', 0], [1, '#C4AA84', .95]], 'x2="0" y2="1"')}${verloop('t-neer', [[0, '#C4AA84', .95], [1, '#C4AA84', 0]], 'x2="0" y2="1"')}
    ${verloop('t-zij', [[0, '#C4AA84', .95], [1, '#C4AA84', 0]])}
    ${verloop('t-glas', [[0, '#A9C6D6', .5], [.2, '#FFFFFF', .15], [.8, '#DDEBF2', .15], [1, '#9DBCCD', .55]])}
    ${verloop('t-schaduw', [[0, '#1B2A38', .2], [.25, '#FFFFFF', .22], [.7, '#FFFFFF', 0], [1, '#1B2A38', .2]])}
    ${verloop('t-lucht', [[0, '#E3F1F9'], [1, '#F8FCFE']], 'x2="0" y2="1"')}${verloop('t-zee', [[0, '#A9D8E3'], [.5, '#6DB3CB'], [1, '#3F87A8']], 'x2="0" y2="1"')}
    ${verloop('t-zand', [[0, '#F3DFB0'], [1, '#DDBE82']], 'x2="0" y2="1"')}
    ${bolverloop('t-schijf', '#F7F9FB', '#C0CAD2', '#7F8C97')}${bolverloop('t-rood', '#FFC0B2', '#E8695A', '#B8402F')}${bolverloop('t-wit', '#FFFFFF', '#EEF1F4', '#B9C3CC')}
    ${bolverloop('t-grijs', '#A9B2BB', '#6D7883', '#434D57')}${bolverloop('t-kool', '#D9A4D8', '#8E4A9B', '#592667')}${bolverloop('t-appel', '#FFD0A8', '#E5573F', '#A72B22')}${bolverloop('t-schelp', '#FFF6EA', '#F6CFAE', '#D69A72')}${bolverloop('t-blauw', '#E6F3FC', '#8FBDE3', '#4A7DAD')}
    ${verloop('t-vlam', [[0, '#7FA9F0', .55], [.6, '#4F86E6', .75], [1, '#8FC1F5', .8]], 'x2="0" y2="1"')}${verloop('t-geel', [[0, '#F6A02B', .9], [.7, '#FFD04F', .95], [1, '#FFE9A6', .9]], 'x2="0" y2="1"')}
    <filter id="t-hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="4" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="2.6"/></filter></defs>`;
  const g = (inhoud, tr = '') => `<g${tr ? ` transform="${tr}"` : ''}>${inhoud}</g>`;
  const hand = s => `<g filter="url(#t-hand)">${s}</g>`;
  const tekst = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.maat || 16}" text-anchor="${o.anker || 'middle'}" fill="${o.kleur || INKT}"${o.schuin ? ' font-style="italic"' : ''}${o.vet ? ' font-weight="600"' : ''}>${t}</text>`;
  const svg = (b, h, s, titel) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${h}" role="img" aria-label="${titel}" font-family="'Source Sans 3', sans-serif">${s}</svg>`;

  // --- fysica ---
  const plafond = (x, y, b) => `<rect x="${x}" y="${y - 22}" width="${b}" height="22" fill="url(#t-op)"/><path d="M${x} ${y}h${b}" ${L}/>`;
  const vloer = (x, y, b) => `<rect x="${x}" y="${y}" width="${b}" height="20" fill="url(#t-neer)"/><path d="M${x} ${y}h${b}" ${L}/>`;
  const haak = (x, y) => `<path d="M${x} ${y}v7a6.5 6.5 0 1 1 -6 9" fill="none" ${L}/>`;
  /* Een muur of de zijkant van een tafel: de lijn loopt van (x, y) naar onder, met de stof rechts (kant 1) of links (kant -1) */
  const muur = (x, y, h, kant = 1) => `<rect width="24" height="${h}" fill="url(#t-zij)" transform="translate(${x} ${y}) scale(${kant} 1)"/><path d="M${x} ${y}v${h}" ${L}/>`;
  /* Een schroefveer van y1 tot y2: achterkant eerst, dan de voorkant met glans */
  function veer(x, y1, y2, n = 11, r = 15) {
    const a = y1 + 12, p = (y2 - 12 - a) / n;
    let achter = '', voor = '';
    for (let i = 0; i < n; i++) {
      const y = a + i * p;
      voor += `M${x - r} ${r1(y)}C${x - r} ${r1(y + p * .42)} ${x + r} ${r1(y + p * .2)} ${x + r} ${r1(y + p * .55)}`;
      achter += `M${x + r} ${r1(y + p * .55)}C${x + r} ${r1(y + p * .85)} ${x - r} ${r1(y + p * .7)} ${x - r} ${r1(y + p)}`;
    }
    const eind = `M${x} ${y1}V${r1(a - 5)}Q${x} ${r1(a)} ${x - r} ${r1(a)}M${x - r} ${r1(a + n * p)}Q${x} ${r1(a + n * p)} ${x} ${r1(a + n * p + 6)}V${r1(y2)}`;
    const draad = (d, k, w) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/>`;
    return draad(achter, '#5F6B76', 3.2) + draad(achter, '#98A4AE', 1.4) + draad(voor + eind, INKT, 4.4) + draad(voor + eind, '#C9D2D9', 2.4) + draad(voor, '#FFFFFF', .9);
  }
  /* Een messing gewicht aan een haakje; y is de plaats van het haakje */
  const gewicht = (x, y, b, h, t = '') => `<path d="M${x} ${y + 15}v-7a4.5 4.5 0 1 0 -4.5 -4.5" fill="none" ${L}/><path d="M${x - b / 2} ${y + 20}v${h}a${b / 2} 6 0 0 0 ${b} 0v${-h}" fill="url(#t-messing)" ${L}/>
    <ellipse cx="${x}" cy="${y + 20}" rx="${b / 2}" ry="6" fill="#FBEBBB" ${L}/><ellipse cx="${x}" cy="${y + 19}" rx="5" ry="2" fill="#C99C40" stroke="none"/>${t && tekst(x, y + 26 + h / 2 + 5, t, { maat: 14, vet: 1 })}`;
  /* Een bol aan een haakje; (x, y) is de plaats van het haakje, het middelpunt ligt op y + 15 + r. De kleur k is die van bol */
  const kogel = (x, y, r, k = 'schijf') => `<path d="M${x} ${y + 15}v-7a4.5 4.5 0 1 0 -4.5 -4.5" fill="none" ${L}/><circle cx="${x}" cy="${y + 15 + r}" r="${r}" fill="url(#t-${k})" ${L}/><path d="M${x - 4} ${y + 13}h8v3.4q-4 -1 -8 0z" fill="url(#t-metaal)" ${L}/>`;
  const appel = (x, y) => `<path d="M${x} ${y}v16" fill="none" ${L}/><path d="M${x} ${y + 20}c-10 -9 -31 -5 -31 17c0 19 15 33 24 33c4 0 4 -2 7 -2s3 2 7 2c9 0 24 -14 24 -33c0 -22 -21 -26 -31 -17z" fill="url(#t-appel)" ${L}/>
    <path d="M${x + 1} ${y + 18}c4 -13 17 -14 22 -11c-4 9 -13 13 -22 11z" fill="#A8C97A" ${L}/><path d="M${x - 21} ${y + 31}c1 -6 5 -9 9 -10" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`;
  const blok = (x, y, b, h, t = '') => `<rect x="${x - b / 2}" y="${y}" width="${b}" height="${h}" rx="3" fill="url(#t-oranje)" ${L}/><path d="M${x - b / 2 + 5} ${y + 5}h${b - 14}" stroke="#fff" stroke-opacity=".65" stroke-width="2.5" stroke-linecap="round"/>${t && tekst(x, y + h / 2 + 6, t, { vet: 1 })}`;
  const UIT = 56;  // hoe ver de staaf op volle schaal uitschuift
  /* Een veerunster die F aanwijst op een schaal tot max; (x, y) is het oog bovenaan. Lengte zonder kracht: 150 */
  function veerunster(x, y, F, max, tr = '') {
    const u = UIT * Math.min(F, max) / max, top = y + 14;
    let s = `<circle cx="${x}" cy="${y + 6}" r="6" fill="none" ${L}/><rect x="${x - 3}" y="${top + 90}" width="6" height="${r1(24 + u)}" fill="url(#t-metaal)" ${L}/><path d="M${x} ${r1(top + 114 + u)}v5a6 6 0 1 1 -6 6" fill="none" ${L}/>
      <path d="M${x - 17} ${top + 10}q0 -10 10 -10h14q10 0 10 10v80q0 5 -5 5h-24q-5 0 -5 -5z" fill="url(#t-metaal)" ${L}/><rect x="${x - 5}" y="${top + 14}" width="10" height="${UIT + 12}" rx="4" fill="#FBFCFD" stroke="${INKT}" stroke-width="1"/>`;
    for (let i = 0; i <= 10; i++) s += `<path d="M${x + 5} ${r1(top + 20 + UIT * i / 10)}h${i % 5 ? 5 : 9}" stroke="${INKT}" stroke-width="${i % 5 ? .8 : 1.3}"/>`;
    s += `<rect x="${x - 6.5}" y="${r1(top + 18.2 + u)}" width="13" height="3.6" rx="1" fill="#D2402F"/>`;
    return g(s, tr);
  }
  const haakpunt = (F, max) => 14 + 114 + UIT * Math.min(F, max) / max + 11;  // afstand van het oog tot waar het touw hangt
  const touw = d => `<path d="${d}" fill="none" stroke="${INKT}" stroke-width="3.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#DCC59A" stroke-width="2" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#A98B58" stroke-width="2" stroke-dasharray="1.5 4"/>`;
  function katrol(x, y, r, draai = 0) {
    let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#t-schijf)" ${L}/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="none" stroke="${INKT}" stroke-width="1"/>`;
    for (let i = 0; i < 4; i++) s += `<ellipse cx="${x}" cy="${y - r * .47}" rx="${r * .17}" ry="${r * .2}" fill="#66727D" stroke="${INKT}" stroke-width="1" transform="rotate(${r1(draai + i * 90 + 45)} ${x} ${y})"/>`;
    return s;
  }
  const beugel = (x, y, tot) => `<path d="M${x - 6} ${tot}L${x - 6} ${y}a6 6 0 0 ${tot < y ? 0 : 1} 12 0L${x + 6} ${tot}z" fill="url(#t-metaal)" ${L}/><circle cx="${x}" cy="${y}" r="2.6" fill="${INKT}"/>`;
  function lat(x, y, cm, pxcm) {
    let s = `<rect x="${x}" y="${y - 8}" width="42" height="${cm * pxcm + 16}" rx="2" fill="url(#t-hout)" ${L}/>`;
    for (let i = 0; i <= cm * 2; i++) { const yy = r1(y + i * pxcm / 2), heel = i % 2 === 0; s += `<path d="M${x} ${yy}h${heel ? (i % 10 ? 10 : 15) : 6}" stroke="${INKT}" stroke-width="${i % 10 ? .8 : 1.4}"/>`; if (i % 10 === 0) s += tekst(x + 28, yy + 5, i / 2, { maat: 14 }); }
    return s;
  }
  const KRACHT = '#B3261E';
  /* Een pijl is een kracht, tenzij o.soort iets anders zegt. Een resultante is ook dikker en een snelheid heeft een open punt: dat zie je nog op
     een kopie in grijs. Met o.stip staat er een punt in het aangrijpingspunt (x1, y1) */
  const SOORT = { component: { kleur: '#1257B0' }, resultante: { dik: 1 }, snelheid: { kleur: '#2C7A4B', open: 1 } };
  function pijl(x1, y1, x2, y2, t = '', opties = {}) {
    const o = { ...SOORT[opties.soort], ...opties }, a = Math.atan2(y2 - y1, x2 - x1), k = o.kleur || KRACHT, l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return '';
    const kop = Math.min(o.dik ? 15 : 12, l), bx = x2 - kop * Math.cos(a), by = y2 - kop * Math.sin(a), p = (h, d) => `${r1(x2 - d * Math.cos(a + h))} ${r1(y2 - d * Math.sin(a + h))}`;
    return `<path d="M${r1(x1)} ${r1(y1)}L${r1(o.open ? x2 : bx)} ${r1(o.open ? y2 : by)}" stroke="${k}" stroke-width="${o.dik ? 5.4 : 3.2}"${o.streep ? ' stroke-dasharray="7 5"' : ''}/>` +
      (o.open ? `<path d="M${p(.5, kop + 2)}L${r1(x2)} ${r1(y2)}L${p(-.5, kop + 2)}" fill="none" stroke="${k}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${r1(x2)} ${r1(y2)}L${p(.42, kop + 1)}L${p(-.42, kop + 1)}z" fill="${k}"/>`) +
      (o.stip ? `<circle cx="${r1(x1)}" cy="${r1(y1)}" r="3.6" fill="${INKT}"/>` : '') + (t && tekst(x2 + (o.dx ?? 12), y2 + (o.dy ?? 5), t, { kleur: k, schuin: 1, vet: 1, maat: 18, anker: o.anker || 'start' }));
  }
  /* Hulplijn, hoek en naam: dunne donkere lijnen rond de tekening */
  const hulp = d => `<path d="${d}" fill="none" stroke="${INKT}" stroke-dasharray="4 4"/>`;
  /* Een hoek tussen twee richtingen in graden, vanaf rechts en tegen de wijzers van de klok in */
  function hoek(x, y, r, van, tot, t) {
    const p = (a, d) => [x + d * Math.cos(a * Math.PI / 180), y - d * Math.sin(a * Math.PI / 180)].map(r1), [tx, ty] = p((van + tot) / 2, r + 13);
    return `<path d="M${p(van, r).join(' ')}A${r} ${r} 0 0 0 ${p(tot, r).join(' ')}" fill="none" stroke="${INKT}"/>` + tekst(tx, ty + 5, t, { schuin: 1 });
  }
  /* Een naam (of een lijst met regels) bij (x, y), met een lijn naar het deel op (px, py). Met een lege lijst blijft alleen de lijn over */
  const naam = (x, y, t, px, py) => `<path d="M${r1(x)} ${r1(y)}L${r1(px)} ${r1(py)}" stroke="${INKT}"/><circle cx="${r1(px)}" cy="${r1(py)}" r="2.4" fill="${INKT}"/>` + [].concat(t).map((r, i) => tekst(x + (px < x ? 6 : -6), y + 5 + 19 * i, r, { anker: px < x ? 'start' : 'end' })).join('');
  /* Hellend vlak: rechterhoek rechtsonder, lengte l (px) en hoogte h (px); geeft ook de hoek */
  function helling(x, y, l, h) {
    const b = Math.sqrt(l * l - h * h), a = Math.asin(h / l), nerf = [.25, .5, .74].map(f => `M${r1(x + b * (1 - f) + 14)} ${r1(y - h * (1 - f) * .42)}Q${r1(x + b * (1 - f / 2))} ${r1(y - h * (1 - f) * .5 - 4)} ${r1(x + b - 5)} ${r1(y - h * (1 - f) * .46)}`).join('');
    return { b, a, s: h < 2 ? `<path d="M${x} ${y - 1.5}h${b}" stroke="${INKT}" stroke-width="4"/>` : `<path d="M${x} ${y}L${r1(x + b)} ${r1(y - h)}V${y}z" fill="url(#t-hout)" ${L}/><path d="${nerf}" fill="none" stroke="#D3B468" stroke-width="1"/>` };
  }
  const wiel = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="url(#t-schijf)" ${L}/><circle cx="${x}" cy="${y}" r="2.4" fill="${INKT}"/>`;
  const kar = (tr, t = '') => g(`<rect x="-30" y="-46" width="60" height="30" rx="3" fill="url(#t-oranje)" ${L}/><path d="M-25 -41h44" stroke="#fff" stroke-opacity=".65" stroke-width="2.5" stroke-linecap="round"/><rect x="-36" y="-17" width="72" height="6" rx="2" fill="url(#t-metaal)" ${L}/>${wiel(-21, -9)}${wiel(21, -9)}<circle cx="38" cy="-26" r="4" fill="none" ${L}/>${t && tekst(0, -25, t, { maat: 15, vet: 1 })}`, tr);

  // --- chemie ---
  /* De kleur van rodekoolsap bij een pH (bij benadering) */
  const KOOL = [[1, [214, 40, 62]], [3, [222, 74, 110]], [5, [186, 92, 160]], [7, [124, 92, 172]], [8, [78, 110, 186]], [9.5, [58, 146, 170]], [11, [70, 160, 112]], [12.5, [150, 182, 70]], [14, [226, 200, 60]]];
  function koolkleur(ph) {
    ph = Math.max(1, Math.min(14, ph)); let i = KOOL.findIndex(k => k[0] >= ph); if (i < 1) i = 1;
    const [a, A] = KOOL[i - 1], [b, B] = KOOL[i], f = (ph - a) / (b - a);
    return '#' + A.map((v, j) => Math.round(v + f * (B[j] - v)).toString(16).padStart(2, '0')).join('');
  }
  /* De voorkant van een vloeistof is een donkere lijn: op een kopie in grijs valt een lichte kleur weg, en dan zie je alleen nog die lijn */
  const WATER = '#A9D6EC', VLAK = `stroke="${INKT}" stroke-width="1.2" stroke-opacity=".85"`;
  /* Een bekerglas: (x, y) linksonder, vol = 0..1. Water krijgt vooraan de donkere lijn VLAK */
  function beker(x, y, b, h, vol, kleur, o = {}) {
    const top = y - h, ny = r1(y - 8 - (h - 26) * vol), e = b * .055 + 3; let s = '';
    if (vol > 0) s += `<path d="M${x + 3} ${ny}V${y - 10}q0 8 9 8h${b - 24}q9 0 9 -8V${ny}a${b / 2 - 3} ${e} 0 0 1 ${6 - b} 0z" fill="${kleur}" fill-opacity="${o.dek ?? .82}"/><path d="M${x + 3} ${ny}V${y - 10}q0 8 9 8h${b - 24}q9 0 9 -8V${ny}z" fill="url(#t-schaduw)"/><ellipse cx="${x + b / 2}" cy="${ny}" rx="${b / 2 - 3}" ry="${e}" fill="${kleur}" fill-opacity=".55" stroke="${INKT}" stroke-width=".8" stroke-opacity=".55"/><ellipse cx="${x + b / 2}" cy="${ny}" rx="${b / 2 - 3}" ry="${e}" fill="#fff" fill-opacity=".3"/>${kleur === WATER ? `<path d="M${x + b - 3} ${ny}a${b / 2 - 3} ${e} 0 0 1 ${6 - b} 0" fill="none" ${VLAK}/>` : ''}`;
    s += `<path d="M${x - 5} ${top - 3}q5 1 5 9V${y - 10}q0 10 11 10h${b - 22}q11 0 11 -10V${top + 5}q0 -4 4 -6" fill="url(#t-glas)" ${L}/><ellipse cx="${x + b / 2}" cy="${top}" rx="${b / 2 + 3}" ry="${e + 1}" fill="#fff" fill-opacity=".25" ${L}/>`;
    for (let i = 1; i <= 4; i++) s += `<path d="M${x + b - 8} ${r1(y - 8 - (h - 26) * i / 5)}h${i % 2 ? -9 : -15}" stroke="${INKT}" stroke-width="1" stroke-opacity=".6"/>`;
    return s + `<path d="M${x + 9} ${top + 22}V${y - 30}" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>`;
  }
  const buis = (x, y, h, kleur) => `<path d="M${x - 11} ${y + 16}V${y + h - 11}a11 11 0 0 0 22 0V${y + 16}z" fill="${kleur}" fill-opacity=".88"/><path d="M${x - 11} ${y + 16}V${y + h - 11}a11 11 0 0 0 22 0V${y + 16}z" fill="url(#t-schaduw)"/><path d="M${x - 14} ${y}q3 1 3 5V${y + h - 11}a11 11 0 0 0 22 0V${y + 5}q0 -4 3 -5z" fill="url(#t-glas)" ${L}/><path d="M${x - 6} ${y + 8}v${h - 32}" stroke="#fff" stroke-opacity=".75" stroke-width="2.6" stroke-linecap="round"/>`;
  const pipet = (x, y, kleur) => `<path d="M${x - 5} ${y - 62}h10v38l-3 6v16h-4v-16l-3 -6z" fill="${kleur}" fill-opacity=".75"/><path d="M${x - 5} ${y - 84}h10v60l-3 6v18h-4v-18l-3 -6z" fill="url(#t-glas)" ${L}/><path d="M${x - 8} ${y - 84}h16v-6q0 -6 -2 -14q-2 -13 -6 -13t-6 13q-2 8 -2 14z" fill="url(#t-rood)" ${L}/>`;
  /* Een erlenmeyer: (x, y) linksonder, vol = 0..1 tot aan de hals. Elk streepje is een vijfde van dat volume: naar boven toe staan ze verder uit elkaar */
  function erlenmeyer(x, y, b, h, vol, kleur, o = {}) {
    const m = x + b / 2, w = b / 2, n = w * .33, k = h * .7, q = (w - n) / (k - 8), r = t => w - 3 - q * (t - 8), A = r(3) ** 3, B = r(k) ** 3;
    const hoogte = v => 8 + (w - 3 - Math.cbrt(A - v * (A - B))) / q, l = hoogte(vol), ny = r1(y - l), rx = r1(r(l)), ry = r1(Math.min(rx * .11 + 3.3, l - 3)), P = (t, d) => `${r1(m + d * (r(t) + 3))} ${r1(y - t)}`; let s = '';
    if (vol > 0) {
      const z = Math.min(12, l), d = `M${r1(m - rx)} ${ny}L${r1(m - r(z))} ${r1(y - z)}Q${r1(m - r(3))} ${y - 2} ${r1(m - r(3) + 9)} ${y - 2}H${r1(m + r(3) - 9)}Q${r1(m + r(3))} ${y - 2} ${r1(m + r(z))} ${r1(y - z)}L${r1(m + rx)} ${ny}`;
      s += `<path d="${d}a${rx} ${ry} 0 0 1 ${-2 * rx} 0z" fill="${kleur}" fill-opacity="${o.dek ?? .82}"/><path d="${d}z" fill="url(#t-schaduw)"/><ellipse cx="${m}" cy="${ny}" rx="${rx}" ry="${ry}" fill="${kleur}" fill-opacity=".55" stroke="${INKT}" stroke-width=".8" stroke-opacity=".55"/><ellipse cx="${m}" cy="${ny}" rx="${rx}" ry="${ry}" fill="#fff" fill-opacity=".3"/><path d="M${r1(m + rx)} ${ny}a${rx} ${ry} 0 0 1 ${-2 * rx} 0" fill="none" ${VLAK}/>`;
    }
    s += `<path d="M${r1(m - n - 4)} ${y - h - 2}q4 1 4 7V${r1(y - k - 9)}Q${r1(m - n)} ${r1(y - k)} ${P(k - 9, -1)}L${P(14, -1)}Q${r1(m - w - 3)} ${y} ${r1(m - w + 9)} ${y}H${r1(m + w - 9)}Q${r1(m + w + 3)} ${y} ${P(14, 1)}L${P(k - 9, 1)}Q${r1(m + n)} ${r1(y - k)} ${r1(m + n)} ${r1(y - k - 9)}V${y - h + 5}q0 -6 4 -7" fill="url(#t-glas)" ${L}/><ellipse cx="${m}" cy="${y - h}" rx="${r1(n + 3.5)}" ry="${r1(n * .11 + 3.5)}" fill="#fff" fill-opacity=".25" ${L}/>`;
    for (let i = 1; i <= 4; i++) s += `<path d="M${r1(m + r(hoogte(i / 5)) - 5)} ${r1(y - hoogte(i / 5))}h${i % 2 ? -7 : -12}" stroke="${INKT}" stroke-width="1" stroke-opacity=".6"/>`;
    return s + `<path d="M${r1(m - r(k * .8) + 7)} ${r1(y - k * .8)}L${r1(m - r(k * .3) + 7)} ${r1(y - k * .3)}" stroke="#fff" stroke-opacity=".8" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  /* Vloeistof in een smalle buis met halve breedte w, tot op hoogte ny. De meniscus is hol: ny is het laagste punt, waar je afleest.
     d loopt van de linkerwand langs de bodem naar de rechterwand, en begint en eindigt op ny - rand(w) */
  const rand = w => r1(w * .24);
  function nat(d, x, ny, w, kleur, dek = .82) {
    const m = rand(w), hol = `C${r1(x + w * .9)} ${r1(ny - m * .1)} ${r1(x + w * .5)} ${ny} ${x} ${ny}S${r1(x - w * .9)} ${r1(ny - m * .1)} ${x - w} ${r1(ny - m)}`;
    return `<path d="${d}${hol}z" fill="${kleur}" fill-opacity="${dek}"/><path d="${d}${hol}z" fill="url(#t-schaduw)"/><path d="M${x + w} ${r1(ny - m)}${hol}a${w} ${r1(w * .11 + 2)} 0 0 1 ${2 * w} 0z" fill="${kleur}" fill-opacity=".35" stroke="${INKT}" stroke-width=".8" stroke-opacity=".55"/><path d="M${x + w} ${r1(ny - m)}${hol}" fill="none" ${VLAK}/>`;
  }
  /* De schaal rechts van een buis met halve breedte w: streepjes om de stap / delen en getallen om de stap. De buis komt in hand, de getallen niet:
     die moeten scherp blijven. Zet een maatcilinder of een buret dus zelf niet meer in hand */
  function metSchaal(buis, x, w, op, max, van, o) {
    const stap = o.stap || max / 5, delen = o.delen || 4; let s = '', t = tekst(x + w + 6, Math.min(op(0), op(max)) - 14, 'mL', { anker: 'start' });
    for (let i = van; i <= max / stap * delen; i++) {
      const heel = i % delen === 0, y = r1(op(i * stap / delen));
      s += `<path d="M${x + w} ${y}h${r1(-w * (heel ? .8 : .45))}" stroke="${INKT}" stroke-width="${heel ? 1.3 : .8}"/>`; if (heel) t += tekst(x + w + 6, y + 5, i / delen * stap, { anker: 'start' });
    }
    return hand(buis + s) + t;
  }
  /* Een maatcilinder: (x, y) midden onderaan, ml = wat erin zit op een schaal tot max. Hij telt van onder naar boven */
  function maatcilinder(x, y, b, h, ml, max, kleur = WATER, o = {}) {
    const w = b / 2, v = w - 2, top = y - h, y0 = y - 11, op = q => y0 - (h - 40) * q / max, ny = r1(op(ml)), t = r1(ny - rand(v));
    return metSchaal(`<path d="M${x - w - 12} ${y}v-4q0 -3 4 -3H${x + w + 8}q4 0 4 3v4z" fill="url(#t-metaal)" ${L}/>` + (ml > 0 ? nat(`M${x - v} ${t}V${y0 - 4}q0 4 4 4H${x + v - 4}q4 0 4 -4V${t}`, x, ny, v, kleur, o.dek) : '') +
      `<path d="M${x - w - 5} ${top - 2}q5 1 5 8V${y - 12}q0 4 5 4H${x + w - 5}q5 0 5 -4V${top + 5}q0 -5 4 -7" fill="url(#t-glas)" ${L}/><ellipse cx="${x}" cy="${top}" rx="${w + 3}" ry="${r1(w * .11 + 3.5)}" fill="#fff" fill-opacity=".25" ${L}/>
      <path d="M${r1(x - w * .7)} ${top + 16}V${y - 26}" stroke="#fff" stroke-opacity=".75" stroke-width="${r1(w * .13)}" stroke-linecap="round"/>`, x, w, op, max, 1, o);
  }
  /* Een buret: (x, y) midden bovenaan, de punt zit op y + h, de kraan 46 erboven. ml = wat er al uitgelopen is: de schaal telt van boven naar onder */
  function buret(x, y, h, ml, max, kleur = WATER, o = {}) {
    const w = 8.5, v = 7, y0 = y + 16, eind = y + h - 82, op = q => y0 + (eind - y0) * q / max, ny = r1(op(ml)), t = r1(ny - rand(v)), k = y + h - 46;
    return metSchaal(`<path d="M${x - 24} ${y}h48" fill="none"/><path d="M${x - 3} ${k}V${k + 24}L${x - 1.4} ${y + h - 1}h2.8L${x + 3} ${k + 24}V${k}z" fill="${kleur}" fill-opacity=".82"/>` + nat(`M${x - v} ${t}V${eind + 9}q0 5 4 7V${k}h6V${eind + 16}q4 -2 4 -7V${t}`, x, ny, v, kleur) +
      `<path d="M${x - w - 2} ${y - 1}q2 1 2 4V${eind + 9}q0 6 ${w - 4} 9V${k + 24}L${x - 2} ${y + h}h4L${x + 4} ${k + 24}V${eind + 18}q${w - 4} -3 ${w - 4} -9V${y + 3}q0 -3 2 -4" fill="url(#t-glas)" ${L}/><ellipse cx="${x}" cy="${y}" rx="${w + 1.5}" ry="2.6" fill="#fff" fill-opacity=".25" ${L}/>
      <rect x="${x - 10}" y="${k - 6}" width="20" height="12" rx="3" fill="#F4F7F9" ${L}/><rect x="${x - 3.5}" y="${k - 15}" width="7" height="30" rx="3.5" fill="url(#t-rood)" ${L}${o.open ? '' : ` transform="rotate(90 ${x} ${k})"`}/>`, x, w, op, max, 0, { delen: 5, ...o });
  }
  /* Een statief met zijn voet op (x, y) en een staaf van h hoog; de klem houdt iets met breedte b vast op (xk, yk) */
  function statief(x, y, h, xk, yk, b = 17) {
    const u = xk - x;
    return `<rect x="${x - 3.5}" y="${y - h}" width="7" height="${h - 6}" rx="2.5" fill="url(#t-metaal)" ${L}/><rect x="${x - 18}" y="${y - 9}" width="${r1(u * 1.65 + 18)}" height="9" rx="2.5" fill="url(#t-metaal)" ${L}/>
      <rect x="${x + 6}" y="${yk - 3}" width="${u + b / 2 - 6}" height="6" rx="1" fill="url(#t-metaal)" ${L}/><rect x="${x - 8}" y="${yk - 8}" width="16" height="16" rx="2.5" fill="url(#t-metaal)" ${L}/><circle cx="${x}" cy="${yk}" r="3.4" fill="url(#t-schijf)" stroke="${INKT}" stroke-width="1"/>
      <rect x="${xk - b / 2 - 7}" y="${yk - 8}" width="7" height="16" rx="2" fill="url(#t-hout)" ${L}/><rect x="${xk + b / 2}" y="${yk - 8}" width="7" height="16" rx="2" fill="url(#t-hout)" ${L}/>`;
  }
  /* Een brander: (x, y) midden onderaan, h = hoogte van de buis, vlam = lengte van de vlam (0 is uit). Met de luchtring open is de vlam
     blauw en heet, met de ring dicht (o.dicht) geel */
  function brander(x, y, h, vlam = 60, o = {}) {
    const t = y - h, r = r1(y - h * .42), v = (b, f) => `M${x - b * .55} ${t}C${x - b * 1.25} ${r1(t - f * .34)} ${x - b * .55} ${r1(t - f * .66)} ${x} ${r1(t - f)}C${x + b * .55} ${r1(t - f * .66)} ${x + b * 1.25} ${r1(t - f * .34)} ${x + b * .55} ${t}z`;
    const slang = `M${x - 24} ${y - 19}C${x - 46} ${y - 19} ${x - 44} ${y - 5} ${x - 72} ${y - 5}`;
    return (vlam > 0 ? `<path d="${v(10, vlam)}" fill="url(#t-${o.dicht ? 'geel' : 'vlam'})" stroke="${o.dicht ? '#B26A12' : '#2F5F9E'}" stroke-width="1.1"/><path d="${v(6, vlam * .5)}" fill="${o.dicht ? '#FFF3C9' : '#E4F4FF'}" stroke="${o.dicht ? '#C98A2B' : '#5B8FCB'}" stroke-width=".8"/>` : '') +
      `<path d="${slang}" fill="none" stroke="${INKT}" stroke-width="10"/><path d="${slang}" fill="none" stroke="#E39A62" stroke-width="7"/><path d="${slang}" fill="none" stroke="#F8CFA9" stroke-width="2" transform="translate(0 -1.6)"/><rect x="${x - 27}" y="${y - 23}" width="24" height="8" rx="1.5" fill="url(#t-metaal)" ${L}/>
      <path d="M${x - 32} ${y}q0 -6 7 -7q17 -2 18 -12h14q1 10 18 12q7 1 7 7z" fill="url(#t-metaal)" ${L}/><rect x="${x - 7}" y="${t}" width="14" height="${h - 18}" fill="url(#t-metaal)" ${L}/><rect x="${x - 8.5}" y="${t}" width="17" height="6" rx="1.5" fill="url(#t-metaal)" ${L}/>
      <rect x="${x - 10}" y="${r - 8}" width="20" height="16" rx="2" fill="url(#t-metaal)" ${L}/>${o.dicht ? '' : `<circle cx="${x}" cy="${r}" r="4" fill="${INKT}"/>`}`;
  }
  /* Een driepoot met een gaasje: (x, y) midden onderaan, b = breedte bovenaan. Wat erop staat, staat op y - h */
  function driepoot(x, y, b, h) {
    const t = y - h, poot = (x1, x2, tot, k) => `<path d="M${r1(x1)} ${t + 8}L${r1(x2)} ${tot}" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/><path d="M${r1(x1)} ${t + 8}L${r1(x2)} ${tot}" stroke="${k}" stroke-width="4.2" stroke-linecap="round"/>`;
    return poot(x + b * .2, x + b * .27, y - 9, '#87939D') + poot(x - b * .43, x - b * .54, y - 3, '#C9D2D9') + poot(x + b * .43, x + b * .54, y - 3, '#C9D2D9') + `<rect x="${x - b / 2}" y="${t + 5}" width="${b}" height="6" rx="2.5" fill="url(#t-metaal)" ${L}/>
      <rect x="${x - b * .56}" y="${t}" width="${b * 1.12}" height="5" rx="1.5" fill="#F1F4F6" ${L}/><path d="M${x - b * .54} ${t + 2.5}h${b * 1.08}" stroke="${INKT}" stroke-width="3" stroke-dasharray="1 3" stroke-opacity=".6"/>`;
  }
  /* Het deeltjesmodel in een gesloten potje: (x, y) linksonder. toestand = 'vast', 'vloeibaar' of 'gas', of een eigen lijst waarmee een pagina
     de deeltjes laat bewegen. Een deeltje is [van links, van onder, richting, afstand]: plaats en afstand in honderdsten van de breedte, de
     richting in graden. Met een richting zonder afstand trilt het op zijn plaats, zonder richting staat er geen pijltje */
  const TOESTAND = {
    vast: [[17.3, 7.7], [31.8, 7.7], [46.3, 7.7, -25], [60.8, 7.7], [75.3, 7.7], [24.6, 20.3], [39.1, 20.3, 35], [53.6, 20.3], [68.1, 20.3], [82.6, 20.3, -55], [17.3, 32.9], [31.8, 32.9, -40], [46.3, 32.9], [60.8, 32.9, 10], [75.3, 32.9], [24.6, 45.5, 70], [39.1, 45.5], [53.6, 45.5], [68.1, 45.5, 40], [82.6, 45.5]],
    vloeibaar: [[35.9, 47.3], [64.5, 47.3, 237, 12], [21.4, 46.8], [79.1, 46.8], [50.5, 44.1], [8.6, 39.5], [91.8, 39.5], [40.9, 33.6], [24.1, 30], [65, 29.5], [85.5, 25.5, 134, 12], [9.1, 25], [53.2, 20.9], [35.9, 20, 187, 12], [73.6, 17.3], [9.5, 9.5], [61.8, 9.1, 346, 12], [90.5, 9.1, 71, 12], [25.5, 8.6], [45.5, 8.6]],
    gas: [[25, 73.6, 200, 13], [60, 72.7, -25, 19], [87.3, 46.4, 75, 15], [40.9, 44.5, 20, 19], [15.5, 16.4, 65, 21], [63.6, 14.5, 160, 18], [88.2, 22.7, -120, 9]],
  };
  function deeltjes(x, y, b, h, toestand, k = 'blauw') {
    const f = b / 100, lijst = TOESTAND[toestand] || toestand, op = ([u, v], a, d) => g(`<path d="${d}" fill="none" stroke="${SOORT.snelheid.kleur}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`, `translate(${r1(x + u * f)} ${r1(y - v * f)}) rotate(${-a})`);
    const weg = lijst.map(p => p[3] ? op(p, p[2], `M0 0H${r1((p[3] + 7) * f)}m-5 -3.6l5 3.6l-5 3.6`) : ''), tril = lijst.map(p => p[2] == null || p[3] ? '' : op(p, p[2], `M${r1(-5.4 * f)} 0H${r1(5.4 * f)}m-3 -2.6l3 2.6l-3 2.6M${r1(-5.4 * f + 3)} -2.6l-3 2.6l3 2.6`));
    return `<path d="M${x} ${y - h}V${y - 6}q0 6 6 6h${b - 12}q6 0 6 -6V${y - h}z" fill="url(#t-glas)" ${L}/>` + weg.join('') + lijst.map(([u, v]) => bol(x + u * f, y - v * f, r1(7 * f), k)).join('') + tril.join('') +
      `<path d="M${x + 6} ${y - h + 18}v${r1(h * .3)}" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/><rect x="${x - 4}" y="${y - h - 8}" width="${b + 8}" height="9" rx="2.5" fill="url(#t-metaal)" ${L}/>`;
  }
  const druppel = (x, y, kleur) => `<path d="M${x} ${y - 9}q6 8 6 12a6 6 0 0 1 -12 0q0 -4 6 -12z" fill="${kleur}" stroke="${INKT}" stroke-width="1"/>`;
  /* Een halve rode kool: bladeren als golvende ringen rond de witte kern */
  function kool(x, y, r) {
    const ring = (f, a, seed) => { let d = ''; for (let i = 0; i <= 60; i++) { const t = i / 60 * 2 * Math.PI, w = 1 + a * Math.sin(t * 5 + seed) + a * .7 * Math.sin(t * 9 + seed * 2.3), kn = 1 - .07 * Math.exp(-Math.pow((t - Math.PI / 2) / .3, 2)); d += `${i ? 'L' : 'M'}${r1(x + r * f * w * kn * Math.cos(t))} ${r1(y + r * f * w * kn * .96 * Math.sin(t))}`; } return d + 'z'; };
    let s = `<path d="${ring(1, .012, 1)}" fill="url(#t-kool)" ${L}/>`;
    [.88, .77, .66, .55, .44, .33, .22].forEach((f, i) => { s += `<path d="${ring(f, .03 + .012 * i, 2 + i * 1.7)}" fill="${i % 2 ? '#8A4797' : '#A565AF'}" fill-opacity=".8" stroke="#F6EAF6" stroke-width="${r1(3.4 - i * .25)}"/><path d="${ring(f * .965, .03 + .012 * i, 2 + i * 1.7)}" fill="none" stroke="#5A2A68" stroke-width="1" stroke-opacity=".7"/>`; });
    const tak = [[-.42, -.02], [.42, .02], [-.28, -.34], [.3, -.32], [0, -.46]].map(([a, b]) => `M${x} ${r1(y + r * .35)}Q${r1(x + r * a * .3)} ${r1(y + r * .1)} ${r1(x + r * a)} ${r1(y + r * b)}`).join('');
    return s + `<path d="${tak}" fill="none" stroke="#F8EFF6" stroke-width="5" stroke-linecap="round"/><path d="M${x - r * .16} ${y + r * .93}Q${x - r * .1} ${y + r * .4} ${x} ${y + r * .1}Q${x + r * .1} ${y + r * .4} ${x + r * .16} ${y + r * .93}z" fill="#FBF4EE" ${L}/>`;
  }
  const bol = (x, y, r, k) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#t-${k})" stroke="${INKT}" stroke-width="1.1"/>`;
  const molecule = {  // O rood, H wit, C grijs
    water: (x, y, s = 1) => bol(x - 11 * s, y + 8 * s, 7 * s, 'wit') + bol(x + 11 * s, y + 8 * s, 7 * s, 'wit') + bol(x, y, 11 * s, 'rood'),
    hydronium: (x, y, s = 1) => bol(x, y - 13 * s, 7 * s, 'wit') + bol(x - 12 * s, y + 8 * s, 7 * s, 'wit') + bol(x + 12 * s, y + 8 * s, 7 * s, 'wit') + bol(x, y, 11 * s, 'rood') + tekst(x + 19 * s, y - 9 * s, '+', { maat: 20 * s, vet: 1, kleur: KRACHT }),
    hydroxide: (x, y, s = 1) => bol(x + 12 * s, y + 6 * s, 7 * s, 'wit') + bol(x, y, 11 * s, 'rood') + tekst(x + 19 * s, y - 9 * s, '−', { maat: 22 * s, vet: 1, kleur: '#1257B0' }),
    co2: (x, y, s = 1) => bol(x - 15 * s, y, 9 * s, 'rood') + bol(x + 15 * s, y, 9 * s, 'rood') + bol(x, y, 9.5 * s, 'grijs'),
  };
  function schelp(x, y, r) {
    let rand = '', rib = ''; const n = 9;
    for (let i = 0; i <= n; i++) { const a = Math.PI * (1.12 + (1.88 - 1.12) * i / n), px = x + r * Math.cos(a), py = y + r * Math.sin(a); if (i === 0) rand = `M${x - 6} ${y}L${r1(px)} ${r1(py)}`; else { const m = Math.PI * (1.12 + .76 * (i - .5) / n); rand += `Q${r1(x + r * 1.1 * Math.cos(m))} ${r1(y + r * 1.1 * Math.sin(m))} ${r1(px)} ${r1(py)}`; if (i < n) rib += `M${x} ${y - 3}L${r1(px)} ${r1(py)}`; } }
    return `<path d="${rand}L${x + 6} ${y}z" fill="url(#t-schelp)" ${L}/><path d="${rib}" stroke="#B5744C" stroke-width="1.1" fill="none"/><path d="M${x - 11} ${y + 5}L${x - 6} ${y - 4}h12L${x + 11} ${y + 5}z" fill="url(#t-schelp)" ${L}/>`;
  }
  const koraal = (x, y, s = 1) => { const d = 'M0 0V-26M0 -14Q-14 -20 -16 -38M0 -20Q12 -26 13 -46M0 -26Q-4 -38 -5 -54M13 -36Q20 -40 23 -50M-15 -30Q-23 -34 -25 -42'; return g(`<path d="${d}" fill="none" stroke="${INKT}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#EE9C86" stroke-width="7.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFD9CC" stroke-width="2" stroke-linecap="round" transform="translate(-1.5 -1)"/>`, `translate(${x} ${y}) scale(${s})`); };
  function zee(b, h, op) {
    const golf = `M0 ${op}` + Array.from({ length: Math.ceil(b / 60) }, () => 'q15 -9 30 0t30 0').join(''), bodem = h - 34;
    return `<rect width="${b}" height="${op + 6}" fill="url(#t-lucht)"/><path d="${golf}V${h}H0z" fill="url(#t-zee)"/><path d="${golf}" fill="none" ${L}/><path d="M0 ${op + 14}q15 -7 30 0t30 0t30 0M${b * .55} ${op + 20}q15 -7 30 0t30 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>
      <path d="M0 ${bodem}Q${b * .25} ${bodem - 16} ${b * .5} ${bodem}T${b} ${bodem - 4}V${h}H0z" fill="url(#t-zand)" ${L}/>`;
  }
  /* Een loep: de inhoud wordt afgesneden op de cirkel */
  const loep = (x, y, r, inhoud) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F7FBFD" ${L}/>` + (inhoud && `<clipPath id="loep-${x}-${y}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#loep-${x}-${y})">${inhoud}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" ${L}/>`);
  wereld.Teken = { INKT, KRACHT, defs, g, hand, tekst, svg, plafond, vloer, haak, veer, gewicht, appel, blok, veerunster, haakpunt, touw, katrol, beugel, lat, pijl, helling, kar, koolkleur, beker, buis, pipet, druppel, kool, bol, molecule, schelp, koraal, zee, loep, r1, muur, kogel, SOORT, hulp, hoek, naam, WATER, erlenmeyer, maatcilinder, buret, statief, brander, driepoot, TOESTAND, deeltjes };
  if (typeof module !== 'undefined') module.exports = wereld.Teken;
})(typeof window !== 'undefined' ? window : globalThis);
