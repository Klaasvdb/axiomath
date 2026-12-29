/* Een dierlijke cel, bovenaan opengesneden. Niet op schaal: ribosomen, membraan en centriolen zijn veel te groot getekend. */
const W = require('./weefsel.js'), { INKT, r1, lijn, toeval, glad, punten, buis, vlak, streep, licht, met, rond, naam } = W;
const B = 1120, H = 800, CX = 560, CY = 372, RX = 372, RY = 288, gr = Math.PI / 180;
const defs = () => `<defs>${licht('c-org', { bol: 5, hoog: 7, schaduw: 4 })}${licht('c-dun', { bol: 2.4, hoog: 3.4, glans: .35, schaduw: 2.5 })}${licht('c-klein', { bol: 2, hoog: 2.6, glans: .45 })}
  ${licht('c-huid', { bol: 12, hoog: 9, glans: .22, ruw: [.05, .13, 'fractalNoise', 3] })}${licht('c-korrel', { bol: 5, hoog: 6, glans: .3, ruw: [.09, .22], schaduw: 5 })}
  ${rond('c-cyto', '#FFFDF6', '#EAF3EE', '#A9CBCF', '.52 .56 .62')}${rond('c-buiten', '#CDE7EC', '#8CC0CE', '#4C8AA0', '.4 .1 .95')}
  ${rond('c-kern', '#D9C6EC', '#A98BCB', '#6B4C97')}${rond('c-plasma', '#F6ECFA', '#DCC6EB', '#A98AC9', '.55 .6 .65')}${rond('c-nucl', '#C77BB4', '#96437F', '#5E2350')}
  ${rond('c-lyso', '#D8EDB2', '#9CC66B', '#5E8E3B')}${rond('c-blaas', '#FFF3CF', '#F2CF7C', '#C6963A')}${rond('c-ribo', '#F0A08C', '#B94A3C', '#7C2A24')}
  <filter id="c-waas"><feGaussianBlur stdDeviation="9"/></filter><clipPath id="c-in"><path d="${rand(.955)}"/></clipPath></defs>`;
/* De rand van de snede: een licht onregelmatige ellips */
const straal = t => 1 + .007 * Math.sin(3 * t + 1) + .012 * Math.sin(5 * t + 2.2) + .006 * Math.sin(9 * t);
const op = (t, f = 1, diep = 1) => [CX + RX * f * straal(t) * Math.cos(t), CY + RY * f * straal(t) * Math.sin(t) * (Math.sin(t) > 0 ? diep : 1)];
function rand(f, diep) { return glad(Array.from({ length: 48 }, (_, i) => op(i / 24 * Math.PI, f, diep))); }

function membraan() {
  let s = met('c-huid', vlak(rand(1, 1.27), 'url(#c-buiten)', { lijn: 1.6 }));
  /* De dubbele laag: twee rijen kopjes met staartjes ertussen */
  s += vlak(rand(1), '#F3D9A6', { lijn: 1.4 }) + vlak(rand(.957), 'url(#c-cyto)', { lijn: 1.1 });
  const n = 330; let st = '', k = '';
  for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, a = op(t, .992), b = op(t, .965), m = op(t, .979); st += `M${r1(a[0])} ${r1(a[1])}L${r1(m[0])} ${r1(m[1])}L${r1(b[0])} ${r1(b[1])}`; for (const p of [a, b]) k += `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="2.7"/>`; }
  s += streep(st, '#B88A45', .8, .8) + `<g fill="#5FA3B8" stroke="${INKT}" stroke-width=".55">${k}</g>`;
  for (const t of [.35, 1.02, 1.9, 2.65, 3.5, 4.35, 5.05, 5.85]) { const [x, y] = op(t, .979); s += met('c-klein', `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="12" ry="7.5" transform="rotate(${r1(Math.atan2(RX * Math.sin(t), RY * Math.cos(t)) / gr)} ${r1(x)} ${r1(y)})" fill="#D98C6A" ${lijn(1)}/>`); }
  return s;
}
/* Diepte in de kom, draden van het celskelet en losse ribosomen */
function binnenkant() {
  const r = toeval(7); let s = `<path d="${rand(.955)}" fill="none" stroke="#2D6073" stroke-width="44" stroke-opacity=".42" filter="url(#c-waas)"/>`;
  for (let i = 0; i < 34; i++) { const t = r() * 6.28, u = t + 1.4 + r() * 2.4, a = op(t, .95), b = op(u, .95), m = [CX + (r() - .5) * 420, CY + (r() - .5) * 300]; s += streep(glad([a, m, b], false), i % 3 ? '#7FA9AE' : '#B79C74', i % 3 ? .8 : 1.5, .42); }
  return `<g clip-path="url(#c-in)">${s}</g>`;
}
const ribo = (x, y, m = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${m})"><ellipse cy="1.6" rx="3.7" ry="2.9" fill="url(#c-ribo)" stroke="${INKT}" stroke-width=".6"/><ellipse cy="-1.7" rx="2.7" ry="1.9" fill="#D9705F" stroke="${INKT}" stroke-width=".6"/></g>`;
function los() { const r = toeval(21); let s = ''; for (let i = 0; i < 150; i++) { const t = r() * 6.28, [x, y] = op(t, .93 * Math.sqrt(.12 + .88 * r())); s += ribo(x, y, .85); } return s; }

const KX = 440, KY = 335, KR = 114;
function kern() {
  let s = `<circle cx="${KX}" cy="${KY}" r="${KR}" fill="url(#c-kern)" ${lijn(1.6)}/>`, por = '';
  /* Kernporiën op de bol, in perspectief */
  for (let b = -75; b <= 75; b += 15) for (let l = -84; l <= 84; l += 15 / Math.cos(b * gr)) {
    const x = Math.cos(b * gr) * Math.sin(l * gr), y = Math.sin(b * gr), z = Math.cos(b * gr) * Math.cos(l * gr); if (z < .16) continue;
    por += `<g transform="translate(${r1(KX + KR * x)} ${r1(KY + KR * y)}) rotate(${r1(Math.atan2(y, x) / gr)})"><ellipse rx="${r1(5 * z + .4)}" ry="5" fill="#CDB6E4" stroke="#4B3270" stroke-width=".9"/><ellipse rx="${r1(2.3 * z)}" ry="2.3" fill="#452B69"/></g>`;
  }
  s = met('c-korrel', s) + por;
  /* De opening, met de twee membranen van het kernomhulsel */
  const o = (f, dx = 0, dy = 0) => glad(Array.from({ length: 22 }, (_, i) => { const t = i / 11 * Math.PI, w = 1 + .035 * Math.sin(3 * t + .6) + .03 * Math.sin(5 * t); return [KX + 20 + dx + 80 * f * w * Math.cos(t), KY + 12 + dy + 76 * f * w * Math.sin(t)]; }));
  s += vlak(o(1.03), '#8A69B6', { lijn: 1.4 }) + vlak(o(.97), '#F0E3F7', { lijn: .8 }) + vlak(o(.925), '#8A69B6', { lijn: .8 }) + vlak(o(.865), 'url(#c-plasma)', { lijn: 1.2 }) + `<clipPath id="c-kop"><path d="${o(.86)}"/></clipPath>`;
  const r = toeval(12); let dr = '';
  for (let i = 0; i < 26; i++) { let x = KX + 20 + (r() - .5) * 120, y = KY + 12 + (r() - .5) * 116, h = r() * 6.28; const p = [[x, y]]; for (let j = 0; j < 9; j++) { h += (r() - .5) * 2.6; x += 11 * Math.cos(h); y += 11 * Math.sin(h); p.push([x, y]); } const d = glad(p, false); dr += streep(d, '#4B2F72', 4) + streep(d, i % 3 ? '#8E6BBB' : '#B08AD0', 2.6); }
  s += `<g clip-path="url(#c-kop)">${met('c-klein', dr)}<path d="${o(.86)}" fill="none" stroke="#3E2560" stroke-width="16" stroke-opacity=".4" filter="url(#c-waas)"/></g>`;
  return s + met('c-korrel', `<circle cx="${KX + 32}" cy="${KY + 22}" r="27" fill="url(#c-nucl)" ${lijn(1.2)}/>`);
}
/* Ruw ER: één gevouwen vlies rond de kern, bezet met ribosomen */
function ruwER() {
  let s = '', rb = ''; const lagen = 5;
  const L = Array.from({ length: lagen }, (_, k) => { const R = KR + 19 + k * 19, a0 = -50 + k * 5 + (k % 2) * 6, a1 = 88 - k * 8 + (k % 2) * 9; return Array.from({ length: 15 }, (_, i) => { const t = (a0 + (a1 - a0) * i / 14) * gr, w = R + 2.2 * Math.sin(i * 1.3 + k); return [KX + w * Math.cos(t), KY + w * Math.sin(t)]; }); });
  for (let k = lagen - 1; k > 0; k--) { const e = k % 2 ? 14 : 0, a = L[k][e], b = L[k - 1][e], n = L[k][e ? 13 : 1], u = [(a[0] - n[0]) * .5, (a[1] - n[1]) * .5]; s += vlak(buis([a, [(a[0] + b[0]) / 2 + u[0], (a[1] + b[1]) / 2 + u[1]], b], 5.4), '#7E9CD6', { lijn: 1.1 }); }
  L.forEach(p => { s += vlak(buis(p, 6), '#8FABE0', { lijn: 1.1 }) + streep(glad(p, false), '#C9D8F5', 2.4, .9); punten(p, 13).forEach((q, i) => { const z = i % 2 ? 1 : -1; rb += ribo(q[0] + q[2] * 7.5 * z, q[1] + q[3] * 7.5 * z, .9); }); });
  return met('c-dun', s) + rb;
}
/* Glad ER: een netwerk van buisjes, zonder ribosomen */
function gladER() {
  const n = [[446, 484], [488, 512], [540, 508], [584, 478], [462, 546], [512, 556], [566, 542], [618, 520], [486, 594], [542, 598], [596, 580], [642, 562]], v = [[0, 1], [1, 2], [2, 3], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [6, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [7, 10], [7, 11], [10, 11], [9, 10], [8, 9], [4, 5]];
  const d = v.map(([a, b], i) => { const p = n[a], q = n[b]; return glad([p, [(p[0] + q[0]) / 2 + (i % 2 ? 6 : -6), (p[1] + q[1]) / 2 + (i % 3 ? 5 : -6)], q], false); }).join('');
  return met('c-dun', streep(d, INKT, 13.4) + streep(d, '#74BFAE', 11) + streep(d, '#B7E4D8', 3, .8));
}
function golgi() {
  let s = ''; const k = 6;
  for (let i = 0; i < k; i++) { const l = 74 - Math.abs(i - 2) * 7, y = i * 15; s += vlak(buis([-1, -.6, -.2, .2, .6, 1].map(u => [u * l, y - 26 * u * u + 2.5 * Math.sin(4 * u + i)]), t => 5 + 4.6 * Math.pow(Math.abs(2 * t - 1), 5)), ['#F6D58A', '#F3C76F', '#EFB95B', '#EAAA4C', '#E39B43', '#DA8B3C'][i], { lijn: 1.2 }); }
  const bl = [[-84, -8, 8], [-94, 24, 7], [88, 0, 8], [92, 38, 9], [60, 92, 11], [22, 104, 9], [-20, 108, 12], [-62, 92, 8], [-30, 134, 9], [34, 132, 11], [2, 160, 10], [-6, -22, 7], [26, -24, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#c-blaas)" ${lijn(1.1)}/>`).join('');
  return `<g transform="translate(722 262) rotate(-72)">${met('c-dun', s + bl)}</g>`;
}
/* Een mitochondrie; open: opengesneden, met de plooien van het binnenmembraan */
function mito(x, y, l, b, hoek, open) {
  const caps = d => { const L = l / 2 - d, R = b / 2 - d; return `M${-L + R} ${-R}Q0 ${-R - 4} ${L - R} ${-R}A${R} ${R} 0 0 1 ${L - R} ${R}Q0 ${R - 4} ${-L + R} ${R}A${R} ${R} 0 0 1 ${-L + R} ${-R}z`; };
  let s = met('c-org', vlak(caps(0), '#E07A4B', { lijn: 1.5 }));
  if (open) {
    const L = l / 2 - 12, R = b / 2 - 12, n = Math.floor(2 * (L - R * .5) / 13), p = [], q = []; s += vlak(caps(7), '#FBE3C2', { lijn: 1 });
    /* De matrix, met inhammen om de beurt van boven en van onder */
    let d = `M${-L} 0Q${-L} ${-R} ${-L + R * .8} ${-R}`; const xs = Array.from({ length: n }, (_, i) => -L + R * .8 + (i + .5) * (2 * L - 1.6 * R) / n), g = x => R * .92 * Math.min(1, 1.15 - Math.abs(x) / L * .35);
    xs.forEach((u, i) => { if (i % 2 === 0) d += `L${r1(u - 3.6)} ${r1(-R - 1)}C${r1(u - 1)} ${r1(-R + 8)} ${r1(u - 5)} ${r1(g(u) * .1)} ${r1(u - 3)} ${r1(g(u) * .5)}A3 3 0 0 0 ${r1(u + 3)} ${r1(g(u) * .5)}C${r1(u + 1)} ${r1(g(u) * .1)} ${r1(u + 3)} ${r1(-R + 8)} ${r1(u + 3.6)} ${r1(-R - 1)}`; });
    d += `L${L - R * .8} ${-R}Q${L} ${-R} ${L} 0Q${L} ${R} ${L - R * .8} ${R}`;
    [...xs].reverse().forEach((u, i) => { if ((n - 1 - i) % 2) d += `L${r1(u + 3.6)} ${r1(R - 2)}C${r1(u + 1)} ${r1(R - 8)} ${r1(u + 5)} ${r1(-g(u) * .1)} ${r1(u + 3)} ${r1(-g(u) * .5)}A3 3 0 0 0 ${r1(u - 3)} ${r1(-g(u) * .5)}C${r1(u - 1)} ${r1(-g(u) * .1)} ${r1(u - 3)} ${r1(R - 8)} ${r1(u - 3.6)} ${r1(R - 2)}`; });
    s += met('c-dun', vlak(d + `L${-L + R * .8} ${R}Q${-L} ${R} ${-L} 0z`, '#E88F55', { lijn: 1.2, kleur: '#8C3B1E' }));
  } else s += [-.55, -.25, .05, .35, .62].map(u => streep(`M${r1(u * l / 2)} ${r1(-b * .3)}q6 ${r1(b * .3)} 0 ${r1(b * .58)}`, '#A44A26', 1.6, .55)).join('');
  return `<g transform="translate(${x} ${y}) rotate(${hoek})">${s}</g>`;
}
function lysosoom(x, y, r, zaad) { const t = toeval(zaad); let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#c-lyso)" ${lijn(1.3)}/>`, k = ''; for (let i = 0; i < 15; i++) { const a = t() * 6.28, d = r * .74 * Math.sqrt(t()); k += `<circle cx="${r1(x + d * Math.cos(a))}" cy="${r1(y + d * Math.sin(a))}" r="${r1(1.4 + t() * 2.2)}" fill="${i % 2 ? '#4F7A30' : '#C9643F'}" fill-opacity=".8"/>`; } return met('c-org', s) + k; }
/* Een centriool: negen drietallen van buisjes in een kring, schuin van opzij */
function centriool(x, y, hoek) {
  const R = 19, l = 46, P = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 2 * Math.PI; return [R * Math.cos(a), R * .52 * Math.sin(a), a]; }); let s = '';
  for (const [a, b] of [...P].sort((u, v) => u[1] - v[1])) s += `<path d="M${r1(a - 5)} ${r1(b)}v${l}a5 2.6 0 0 0 10 0v${-l}z" fill="#EFC36A" ${lijn(1)}/><path d="M${r1(a - 1.4)} ${r1(b + 3)}v${l - 2}M${r1(a + 2)} ${r1(b + 3)}v${l - 2}" stroke="#A9772B" stroke-width=".8"/>`;
  s += `<ellipse rx="${R - 3}" ry="${(R - 3) * .5}" fill="#8A6226"/>`;
  for (const [a, b, h] of P) for (const j of [-1, 0, 1]) s += `<circle cx="${r1(a - j * 4 * Math.sin(h + .6))}" cy="${r1(b + j * 2.4 * Math.cos(h + .6))}" r="2.6" fill="#FFF0C4" stroke="${INKT}" stroke-width=".8"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${hoek})">${met('c-dun', s)}</g>`;
}
const NAMEN = [[252, 240, 158, 150, 'lysosoom', -1], [258, 372, 158, 262, 'mitochondrie', -1], [372, 300, 158, 350, 'kernomhulsel|met kernporiën', -1], [414, 352, 158, 440, 'kern met|chromatine (DNA)', -1], [468, 360, 158, 524, 'kernlichaampje', -1], [332, 566, 158, 600, 'centriolen', -1],
  [640, 152, 962, 84, 'mitochondrie|(opengesneden)', 1], [616, 268, 962, 176, 'ruw ER met|ribosomen', 1], [756, 250, 962, 268, 'golgiapparaat', 1], [874, 310, 962, 348, 'blaasje', 1], [930, 392, 962, 420, 'celmembraan', 1], [815, 545, 962, 492, 'celplasma', 1], [691, 580, 962, 576, 'vrij ribosoom', 1], [600, 580, 962, 660, 'glad ER', 1]];
function cel({ namen = true } = {}) {
  const s = membraan() + binnenkant() + los() + gladER() + ruwER() + kern() + mito(268, 372, 128, 62, 74) + mito(424, 158, 132, 60, -10) + mito(640, 158, 150, 68, 12, true) + mito(756, 490, 196, 88, -24, true) + golgi() + centriool(312, 484, -28) + centriool(362, 556, 68) +
    lysosoom(262, 238, 26, 4) + lysosoom(884, 440, 23, 9) + lysosoom(566, 630, 20, 15) + lysosoom(420, 600, 17, 18) + ribo(688, 578, 1.5);
  return [B, H, defs() + `<g filter="url(#t-hand)">${s}</g>` + (namen ? NAMEN.map(n => naam(...n)).join('') : '')];
}
module.exports = { cel };
