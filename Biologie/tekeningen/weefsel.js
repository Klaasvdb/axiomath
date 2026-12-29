/* Gereedschap voor de prenten van biologie: vloeiende vormen, buizen en belichting. Bouwt voort op Studiemateriaal/proeven/teken.js
   (zelfde inktlijn en letters), maar met volume, glans en weefseltextuur. Alles eigen werk. */
const T = require('../../Studiemateriaal/proeven/teken.js'), { INKT, r1 } = T;
const lijn = (w = 1.3, k = INKT) => `stroke="${k}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* Vast toeval: dezelfde prent bij elke bouw */
function toeval(zaad) { let a = zaad; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* Een vloeiende kromme (Catmull-Rom) door de punten */
function glad(p, dicht = true) {
  const n = p.length, q = i => dicht ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
  for (let i = 0; i < (dicht ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${r1(b[0] + (c[0] - a[0]) / 6)} ${r1(b[1] + (c[1] - a[1]) / 6)} ${r1(c[0] - (e[0] - b[0]) / 6)} ${r1(c[1] - (e[1] - b[1]) / 6)} ${r1(c[0])} ${r1(c[1])}`; }
  return d + (dicht ? 'z' : '');
}
/* Punten op gelijke afstand op diezelfde kromme, met de normaal: [x, y, nx, ny] */
function punten(p, stap = 3) {
  const q = i => p[Math.max(0, Math.min(p.length - 1, i))], ruw = [];
  for (let i = 0; i < p.length - 1; i++) for (let j = 0; j < 40; j++) { const t = j / 40, [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; ruw.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t * t * t))); }
  ruw.push(p[p.length - 1]); const uit = [ruw[0]]; let rest = 0;
  for (let i = 1; i < ruw.length; i++) { const l = Math.hypot(ruw[i][0] - ruw[i - 1][0], ruw[i][1] - ruw[i - 1][1]); rest += l; if (rest >= stap) { uit.push(ruw[i]); rest = 0; } }
  return uit.map((v, i) => { const a = uit[Math.max(0, i - 1)], b = uit[Math.min(uit.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [v[0], v[1], -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
}
/* De omtrek van een buis langs de kromme; straal(t, s) met t van 0 tot 1 en s in px */
function buis(p, straal, stap = 3) {
  const q = punten(p, stap), n = q.length - 1, f = typeof straal === 'function' ? straal : () => straal, R = q.map((_, i) => f(i / n, i * stap));
  const a = q.map((v, i) => [v[0] + v[2] * R[i], v[1] + v[3] * R[i]]), b = q.map((v, i) => [v[0] - v[2] * R[i], v[1] - v[3] * R[i]]).reverse(), P = l => l.map(v => `${r1(v[0])} ${r1(v[1])}`).join('L');
  return `M${P(a)}A${r1(R[n])} ${r1(R[n])} 0 0 0 ${r1(b[0][0])} ${r1(b[0][1])}L${P(b)}A${r1(R[0])} ${r1(R[0])} 0 0 0 ${r1(a[0][0])} ${r1(a[0][1])}z`;
}
const vlak = (d, vul, o = {}) => `<path d="${d}" fill="${vul}" ${o.lijn === 0 ? '' : lijn(o.lijn || 1.3, o.kleur || INKT)}${o.dek ? ` fill-opacity="${o.dek}"` : ''}/>`;
const streep = (d, k, w, dek = 1) => `<path d="${d}" fill="none" ${lijn(w, k)} stroke-opacity="${dek}"/>`;
/* Een filter dat een vorm belicht van linksboven. bol: hoe breed de ronding is; ruw: textuur [frequentie, sterkte, soort, octaven] */
function licht(id, { bol = 5, hoog = 9, glans = .4, ruw, schaduw, zaad = 3 } = {}) {
  return `<filter id="${id}" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${bol}" result="h0"/>` +
    (ruw ? `<feTurbulence type="${ruw[2] || 'fractalNoise'}" baseFrequency="${ruw[0]}" numOctaves="${ruw[3] || 2}" seed="${zaad}"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${ruw[1]} 0 0 0 0" result="n"/><feComposite in="h0" in2="n" operator="arithmetic" k2="${r1((1 - ruw[1] * .6) * 100) / 100}" k3="1" result="h"/>` : '<feOffset in="h0" result="h"/>') +
    `<feDiffuseLighting in="h" surfaceScale="${hoog * 3}" diffuseConstant="1.14" lighting-color="#fff"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feGaussianBlur stdDeviation="${ruw ? .7 : Math.max(.7, bol / 4)}" result="d"/>
    <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".66" k2=".37" result="c"/>
    <feSpecularLighting in="h" surfaceScale="${hoog * 3}" specularConstant="${glans}" specularExponent="20" lighting-color="#fff"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feGaussianBlur stdDeviation="${ruw ? .8 : Math.max(.8, bol / 6)}" result="g"/>
    <feComposite in="c" in2="g" operator="arithmetic" k2="1" k3=".8"/><feComposite in2="SourceAlpha" operator="in" result="r"/>` +
    (schaduw ? `<feDropShadow in="r" dx="${schaduw}" dy="${schaduw * 1.5}" stdDeviation="${schaduw}" flood-color="#1D2B3A" flood-opacity=".34"/>` : '') + '</filter>';
}
const met = (filter, s) => `<g filter="url(#${filter})">${s}</g>`;
const rond = (id, a, b, c, f = '.36 .3 .75') => { const [x, y, r] = f.split(' '); return `<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`; };
/* Een naam met een lijntje naar (x, y). kant: -1 links, 1 rechts */
const naam = (x, y, tx, ty, t, kant, maat = 21) => { const k = tx - kant * 6; return `<path d="M${k} ${ty}H${r1(k - kant * 14)}L${x} ${y}" fill="none" stroke="#fff" stroke-width="3.6" stroke-opacity=".75"/><path d="M${k} ${ty}H${r1(k - kant * 14)}L${x} ${y}" fill="none" stroke="${INKT}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="3.2" fill="${INKT}" stroke="#fff" stroke-width="1"/>` + t.split('|').map((r, i) => T.tekst(tx, ty + maat * .33 + i * maat * 1.02, r, { maat: i ? maat * .82 : maat, anker: kant < 0 ? 'end' : 'start' })).join(''); };
module.exports = { T, INKT, r1, lijn, toeval, glad, punten, buis, vlak, streep, licht, met, rond, naam };
