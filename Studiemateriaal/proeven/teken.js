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
    ${bolverloop('t-grijs', '#A9B2BB', '#6D7883', '#434D57')}${bolverloop('t-kool', '#D9A4D8', '#8E4A9B', '#592667')}${bolverloop('t-appel', '#FFD0A8', '#E5573F', '#A72B22')}${bolverloop('t-schelp', '#FFF6EA', '#F6CFAE', '#D69A72')}
    <filter id="t-hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="4" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="2.6"/></filter></defs>`;
  const g = (inhoud, tr = '') => `<g${tr ? ` transform="${tr}"` : ''}>${inhoud}</g>`;
  const hand = s => `<g filter="url(#t-hand)">${s}</g>`;
  const tekst = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.maat || 16}" text-anchor="${o.anker || 'middle'}" fill="${o.kleur || INKT}"${o.schuin ? ' font-style="italic"' : ''}${o.vet ? ' font-weight="600"' : ''}>${t}</text>`;
  const svg = (b, h, s, titel) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${h}" role="img" aria-label="${titel}" font-family="'Source Sans 3', sans-serif">${s}</svg>`;

  // --- fysica ---
  const plafond = (x, y, b) => `<rect x="${x}" y="${y - 22}" width="${b}" height="22" fill="url(#t-op)"/><path d="M${x} ${y}h${b}" ${L}/>`;
  const vloer = (x, y, b) => `<rect x="${x}" y="${y}" width="${b}" height="20" fill="url(#t-neer)"/><path d="M${x} ${y}h${b}" ${L}/>`;
  const haak = (x, y) => `<path d="M${x} ${y}v7a6.5 6.5 0 1 1 -6 9" fill="none" ${L}/>`;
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
  function pijl(x1, y1, x2, y2, t = '', o = {}) {
    const a = Math.atan2(y2 - y1, x2 - x1), k = o.kleur || KRACHT, l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return '';
    const kop = Math.min(12, l), bx = x2 - kop * Math.cos(a), by = y2 - kop * Math.sin(a), p = (h, d) => `${r1(x2 - d * Math.cos(a + h))} ${r1(y2 - d * Math.sin(a + h))}`;
    return `<path d="M${r1(x1)} ${r1(y1)}L${r1(bx)} ${r1(by)}" stroke="${k}" stroke-width="3.2"${o.streep ? ' stroke-dasharray="7 5"' : ''}/><path d="M${r1(x2)} ${r1(y2)}L${p(.42, kop + 1)}L${p(-.42, kop + 1)}z" fill="${k}"/>${t && tekst(x2 + (o.dx ?? 12), y2 + (o.dy ?? 5), t, { kleur: k, schuin: 1, vet: 1, maat: 18, anker: o.anker || 'start' })}`;
  }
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
  /* Een bekerglas: (x, y) linksonder, vol = 0..1 */
  function beker(x, y, b, h, vol, kleur, o = {}) {
    const top = y - h, ny = r1(y - 8 - (h - 26) * vol), e = b * .055 + 3; let s = '';
    if (vol > 0) s += `<path d="M${x + 3} ${ny}V${y - 10}q0 8 9 8h${b - 24}q9 0 9 -8V${ny}a${b / 2 - 3} ${e} 0 0 1 ${6 - b} 0z" fill="${kleur}" fill-opacity="${o.dek ?? .82}"/><path d="M${x + 3} ${ny}V${y - 10}q0 8 9 8h${b - 24}q9 0 9 -8V${ny}z" fill="url(#t-schaduw)"/><ellipse cx="${x + b / 2}" cy="${ny}" rx="${b / 2 - 3}" ry="${e}" fill="${kleur}" fill-opacity=".55" stroke="${INKT}" stroke-width=".8" stroke-opacity=".55"/><ellipse cx="${x + b / 2}" cy="${ny}" rx="${b / 2 - 3}" ry="${e}" fill="#fff" fill-opacity=".3"/>`;
    s += `<path d="M${x - 5} ${top - 3}q5 1 5 9V${y - 10}q0 10 11 10h${b - 22}q11 0 11 -10V${top + 5}q0 -4 4 -6" fill="url(#t-glas)" ${L}/><ellipse cx="${x + b / 2}" cy="${top}" rx="${b / 2 + 3}" ry="${e + 1}" fill="#fff" fill-opacity=".25" ${L}/>`;
    for (let i = 1; i <= 4; i++) s += `<path d="M${x + b - 8} ${r1(y - 8 - (h - 26) * i / 5)}h${i % 2 ? -9 : -15}" stroke="${INKT}" stroke-width="1" stroke-opacity=".6"/>`;
    return s + `<path d="M${x + 9} ${top + 22}V${y - 30}" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>`;
  }
  const buis = (x, y, h, kleur) => `<path d="M${x - 11} ${y + 16}V${y + h - 11}a11 11 0 0 0 22 0V${y + 16}z" fill="${kleur}" fill-opacity=".88"/><path d="M${x - 11} ${y + 16}V${y + h - 11}a11 11 0 0 0 22 0V${y + 16}z" fill="url(#t-schaduw)"/><path d="M${x - 14} ${y}q3 1 3 5V${y + h - 11}a11 11 0 0 0 22 0V${y + 5}q0 -4 3 -5z" fill="url(#t-glas)" ${L}/><path d="M${x - 6} ${y + 8}v${h - 32}" stroke="#fff" stroke-opacity=".75" stroke-width="2.6" stroke-linecap="round"/>`;
  const pipet = (x, y, kleur) => `<path d="M${x - 5} ${y - 62}h10v38l-3 6v16h-4v-16l-3 -6z" fill="${kleur}" fill-opacity=".75"/><path d="M${x - 5} ${y - 84}h10v60l-3 6v18h-4v-18l-3 -6z" fill="url(#t-glas)" ${L}/><path d="M${x - 8} ${y - 84}h16v-6q0 -6 -2 -14q-2 -13 -6 -13t-6 13q-2 8 -2 14z" fill="url(#t-rood)" ${L}/>`;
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
  const loep = (x, y, r, inhoud) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F7FBFD" ${L}/>${inhoud}`;
  wereld.Teken = { INKT, KRACHT, defs, g, hand, tekst, svg, plafond, vloer, haak, veer, gewicht, appel, blok, veerunster, haakpunt, touw, katrol, beugel, lat, pijl, helling, kar, koolkleur, beker, buis, pipet, druppel, kool, bol, molecule, schelp, koraal, zee, loep, r1 };
  if (typeof module !== 'undefined') module.exports = wereld.Teken;
})(typeof window !== 'undefined' ? window : globalThis);
