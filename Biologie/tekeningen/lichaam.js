/* Het menselijk lichaam, vooraan opengesneden: hoofd en romp met de organen op hun plaats. x is gemeten vanaf het midden;
   negatief is links op de prent, dus de rechterkant van de persoon. */
const W = require('./weefsel.js'), { INKT, r1, lijn, toeval, glad, punten, buis, vlak, streep, licht, met, rond, naam } = W;
const B = 1080, H = 960, CX = 540, beide = f => f(-1) + f(1), maal = (k, p) => p.map(([x, y]) => [k * x, y]), spiegel = p => [...p, ...[...p].reverse().map(([x, y]) => [-x, y])];
const defs = () => `<defs>${licht('l-org', { bol: 6, hoog: 8, glans: .42, ruw: [.05, .1], schaduw: 3 })}${licht('l-buis', { bol: 4, hoog: 6, glans: .5, schaduw: 2 })}${licht('l-dun', { bol: 1.8, hoog: 2.4, glans: .35 })}
  ${licht('l-long', { bol: 9, hoog: 9, glans: .22, ruw: [.13, .2, 'fractalNoise', 3], schaduw: 3 })}${licht('l-brein', { bol: 5, hoog: 5, glans: .3, ruw: [.05, .9, 'turbulence', 1], zaad: 8 })}
  ${licht('l-spier', { bol: 3, hoog: 4, glans: .25, ruw: [.09, .3] })}${licht('l-huid', { bol: 16, hoog: 7, glans: .07 })}${licht('l-lever', { bol: 9, hoog: 9, glans: .45, ruw: [.16, .07, 'fractalNoise', 3], schaduw: 4 })}
  <linearGradient id="l-vel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D59F7C"/><stop offset=".3" stop-color="#F0C6A6"/><stop offset=".6" stop-color="#EBBC9A"/><stop offset="1" stop-color="#C98F6C"/></linearGradient>
  ${rond('l-hol', '#8E3F3A', '#7A302E', '#4B1A1C', '.5 .5 .6')}${rond('l-l', '#F6C4BD', '#E29A94', '#B8666A')}${rond('l-snee', '#FBDAD2', '#F2B9B0', '#D98D88', '.6 .5 .7')}${rond('l-hart', '#E8685A', '#BE352F', '#7D1B1E')}
  ${rond('l-le', '#B5614A', '#8C3B2C', '#5C2019')}${rond('l-maag', '#F6BFA6', '#E2917A', '#B45F50')}${rond('l-milt', '#A85A76', '#7C3350', '#4F1B32')}${rond('l-gal', '#BFD77C', '#7FA63C', '#4C6E1E')}${rond('l-blaas', '#FBE3B0', '#ECBE74', '#BE8740')}
  <linearGradient id="l-weg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset=".985" stop-color="#000"/></linearGradient>
  <mask id="l-m2" maskUnits="userSpaceOnUse" x="-400" y="0" width="800" height="${H}"><rect x="-400" width="800" height="${H}" fill="url(#l-weg2)"/></mask>
  <filter id="l-waas" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><clipPath id="l-in"><path d="${HOLTE(0)}"/></clipPath></defs>`;

/* De snede: halve breedte van de holte op elke hoogte; d is de afstand naar buiten */
const HB = [[17, 250], [20, 286], [48, 308], [92, 326], [124, 366], [140, 430], [147, 510], [146, 580], [141, 650], [142, 720], [146, 780], [128, 836], [84, 872], [34, 886]];
function HOLTE(d) { return glad(spiegel(HB.map(([x, y], i) => [x + d * (i < 2 ? .55 : i > 11 ? .7 : 1), y + (i < 2 ? -d * .3 : i > 10 ? d * .75 : i < 4 ? -d * .55 : 0)]))); }

function lijf() {
  /* Romp en armen in één omtrek; bij de heupen vervaagt de prent */
  const om = [[44, 190], [47, 236], [56, 268], [100, 292], [160, 306], [212, 322], [244, 350], [259, 396], [262, 470], [266, 540], [277, 600], [283, 660], [278, 760], [268, 860], [262, 1000], [226, 1000], [223, 860], [220, 760], [217, 660], [212, 600], [204, 520], [197, 460], [192, 430], [189, 470], [185, 540], [177, 610], [179, 690], [190, 770], [202, 860], [206, 1000]];
  return `<g mask="url(#l-m2)">${met('l-huid', vlak(glad(spiegel(om)), 'url(#l-vel)', { lijn: 1.7 }))}${beide(k => streep(`M${k * 192} 430Q${k * 200} 396 ${k * 218} 380M${k * 250} 588Q${k * 240} 602 ${k * 226} 604`, '#B27A58', 1.6, .55))}</g>`;
}
function hoofd() {
  const oor = k => `${met('l-huid', vlak(glad(maal(k, [[68, 136], [80, 126], [90, 134], [88, 156], [80, 176], [70, 178]])), '#E6B493', { lijn: 1.4 }))}<g transform="scale(${k} 1)">${streep('M78 140Q84 134 86 142Q85 156 80 166M80 148q4 3 1 9', '#A66E4E', 1.2, .8)}</g>`;
  const vorm = [[26, 38], [54, 54], [72, 86], [76, 128], [72, 168], [60, 206], [38, 234], [14, 243]];
  let s = oor(1) + oor(-1) + `<ellipse cx="0" cy="252" rx="46" ry="15" fill="#8A4F35" fill-opacity=".5" filter="url(#l-waas)"/>` + met('l-huid', vlak(glad(spiegel(vorm)), 'url(#l-vel)', { lijn: 1.7 }));
  /* Gezicht: zachte schaduw, dan dunne lijnen; de ogen zijn gesloten */
  s += `<g fill="#A9694A" fill-opacity=".38" filter="url(#l-waas)"><ellipse cx="-31" cy="147" rx="19" ry="9"/><ellipse cx="31" cy="147" rx="19" ry="9"/><ellipse cx="9" cy="180" rx="9" ry="8"/><ellipse cx="0" cy="222" rx="16" ry="4"/><path d="M52 160L64 196L44 226L48 190z"/><path d="M-52 160L-64 196L-44 226L-48 190z"/></g>`;
  for (const k of [1, -1]) s += `<g transform="scale(${k} 1)">${streep('M14 137Q28 128 47 135', '#5B3A2A', 3.4, .85)}<path d="M17 152Q31 141 46 153Q31 160 17 152z" fill="#EDC3A5"/>${streep('M17 153Q31 162 46 154', '#4A2E22', 1.9)}${streep('M20 158l-2 3M27 160l-1 4M34 160l1 4M41 158l3 3', '#4A2E22', 1)}${streep('M19 147Q31 140 45 149', '#9A6246', 1, .7)}${streep('M14 186Q15 178 9 177M5 189Q9 186 13 187', '#8A5238', 1.4)}</g>`;
  return s + streep('M-6 150Q-9 168 -8 177', '#B27A58', 1.2, .6) + `<path d="M-22 206Q-9 199 0 203Q9 199 22 206Q10 217 0 217Q-10 217 -22 206z" fill="#C97A6C" ${lijn(.9, '#8A4A40')}/>` + streep('M-22 206Q-8 208 0 207Q8 208 22 206', '#6E332D', 1.3);
}
/* De hersenen in de opengezaagde schedel */
function hersenen() {
  const op = d => glad([[-62 - d, 112 + d * .4], [-64 - d, 84], [-50 - d * .8, 58 - d * .6], [-24, 45 - d], [0, 42 - d], [24, 45 - d], [50 + d * .8, 58 - d * .6], [64 + d, 84], [62 + d, 112 + d * .4], [34, 122 + d], [0, 125 + d], [-34, 122 + d]]);
  let s = vlak(op(5), '#B5483F', { lijn: 1.2 }) + met('l-dun', vlak(op(2.5), '#F6E8CB', { lijn: 1 })) + vlak(op(-4), '#5C2324', { lijn: 1 });
  const helft = k => `${met('l-brein', vlak(glad(maal(k, [[2, 54], [20, 49], [42, 57], [56, 78], [57, 102], [44, 115], [20, 119], [2, 118]])), k > 0 ? '#EFB9AE' : '#F0BDB1', { lijn: 1.2, kleur: '#7D3B38' }))}`;
  return s + helft(1) + helft(-1) + streep('M0 52Q2 80 0 119', '#6E2D2C', 2.2);
}
/* De buikwand in doorsnede: huid, vet, spier, met de doorgesneden ribben, sleutelbeenderen en bekken */
function wand() {
  let s = vlak(HOLTE(19), '#F3CBAF', { lijn: 1.4 }) + met('l-spier', vlak(HOLTE(15.5), '#F5D27A', { lijn: .8, kleur: '#A9772B' })) + met('l-spier', vlak(HOLTE(9.5), '#C24A41', { lijn: .9, kleur: '#6B1F1E' })) + vlak(HOLTE(0), 'url(#l-hol)', { lijn: 1.2 });
  const been = (x, y, a, b, h) => `<g transform="translate(${x} ${y}) rotate(${h})">${met('l-dun', `<ellipse rx="${a}" ry="${b}" fill="#FBF0D6" ${lijn(1.1)}/>`)}<ellipse rx="${a * .6}" ry="${b * .55}" fill="#D9A07C"/><ellipse rx="${a * .6}" ry="${b * .55}" fill="none" stroke="#B5744C" stroke-width=".8" stroke-dasharray="1.5 1.8"/></g>`;
  for (const k of [-1, 1]) { s += been(k * 74, 312, 12, 7, k * 18); [[117, 344, 40], [138, 384, 68], [148, 424, 78], [153, 464, 84], [155, 504, 90], [154, 544, 92]].forEach(([x, y, h]) => { s += been(k * x, y, 10, 5, k * h); }); s += been(k * 150, 790, 25, 6.5, k * 100); }
  return s;
}
const RINGEN = (p, r, n) => punten(p, n).slice(1, -1).map(q => { const a = [q[0] + q[2] * r, q[1] + q[3] * r], b = [q[0] - q[2] * r, q[1] - q[3] * r], c = [q[0] + q[3] * r * .45, q[1] - q[2] * r * .45]; return `M${r1(a[0])} ${r1(a[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(b[0])} ${r1(b[1])}`; }).join('');
function luchtpijp() {
  const p = [[0, 284], [0, 330], [0, 378]], l = [[-2, 374], [-20, 394], [-46, 410]], r = [[2, 374], [22, 396], [50, 412]];
  let s = met('l-buis', vlak(buis(l, 7), '#EFD5C3') + vlak(buis(r, 7), '#EFD5C3') + vlak(buis(p, 10.5), '#F4DDCB')) + streep(RINGEN(p, 9.5, 7), '#B98468', 1.8, .75) + streep(RINGEN(l, 6, 6) + RINGEN(r, 6, 6), '#B98468', 1.4, .75);
  return s + met('l-buis', vlak(glad([[-10, 248], [0, 254], [10, 248], [16, 258], [13, 276], [9, 288], [-9, 288], [-13, 276], [-16, 258]]), '#F1DFCF', { lijn: 1.2 })) + streep('M0 256V274M-12 279Q0 285 12 279', '#A97459', 1.2, .8);
}
/* Vertakkingen van de luchtpijptak */
function takken(x, y, h, l, b, r, uit) { const u = x + l * Math.cos(h), v = y + l * Math.sin(h); uit.push([[x, y], [(x + u) / 2 + (r() - .5) * l * .25, (y + v) / 2 + (r() - .5) * l * .25], [u, v], b]); if (b < .9) return; const n = r() < .35 ? 3 : 2; for (let i = 0; i < n; i++) takken(u, v, h + (i - (n - 1) / 2) * (.75 + r() * .4) + (r() - .5) * .3, l * (.72 + r() * .16), b * .66, r, uit); }
function longen() {
  const R = [[-56, 326], [-92, 344], [-118, 390], [-133, 455], [-139, 520], [-137, 556], [-112, 540], [-74, 531], [-36, 538], [-20, 520], [-18, 450], [-22, 385], [-34, 342]], L = [[52, 326], [90, 344], [118, 390], [134, 455], [140, 520], [138, 562], [112, 550], [80, 546], [62, 540], [70, 500], [56, 455], [26, 420], [22, 380], [32, 342]];
  let s = met('l-long', vlak(glad(L), 'url(#l-l)', { lijn: 1.5 })) + streep('M30 372Q70 430 104 470Q122 494 134 538', '#7E3B40', 2) + streep('M31 370Q71 428 105 468Q123 492 135 536', '#FBD9D2', .9, .7);
  /* De andere long is opengesneden */
  s += met('l-long', vlak(glad(R), 'url(#l-l)', { lijn: 1.5 }));
  const midden = [-78, 446], K = R.map(([x, y]) => [midden[0] + (x - midden[0]) * .87, midden[1] + (y - midden[1]) * .93]), r = toeval(5), t = [];
  s += met('l-spier', vlak(glad(K), 'url(#l-snee)', { lijn: 1, kleur: '#9A4C4C' })) + `<clipPath id="l-k"><path d="${glad(K)}"/></clipPath>`;
  takken(-44, 408, -2.15, 34, 4.4, r, t); takken(-50, 412, 2.55, 34, 4.4, r, t); takken(-46, 414, 1.95, 46, 4.8, r, t);
  const teken = (k, d) => t.map(([a, b, c, w]) => streep(glad([a, b, c], false), k, w * d + (d > 1.9 ? 1.6 : 0))).join('');
  s += `<g clip-path="url(#l-k)">${streep('M-26 446Q-70 440 -128 462M-24 500Q-52 470 -76 444', '#A85A58', 1.8, .8)}${met('l-dun', teken('#8A4A40', 2) + teken('#F8E6D6', 2))}</g>`;
  return s + met('l-buis', vlak(buis([[-16, 392], [-32, 403], [-50, 413]], 6.4), '#F4DDCB', { lijn: 1.1 }));
}
function hart() {
  const vat = (p, r, k) => met('l-buis', vlak(buis(p, r), k, { lijn: 1.3 }));
  let s = vat([[-27, 344], [-29, 385], [-25, 440]], 8.5, '#6F8FC4') + vat([[-52, 338], [-36, 344], [-27, 354]], 5.5, '#6F8FC4') + vat([[48, 336], [22, 341], [-24, 351]], 5.5, '#6F8FC4');
  s += vat([[34, 364], [36, 344], [46, 330]], 4.6, '#D24B40') + vat([[16, 360], [16, 330], [14, 312]], 4.6, '#D24B40') + vat([[-2, 366], [-12, 340], [-15, 312]], 5, '#D24B40');
  s += vat([[-6, 440], [-10, 398], [4, 371], [28, 368], [42, 388], [44, 420]], 11, '#D9534A') + vat([[14, 446], [18, 416], [34, 402], [56, 404]], 10, '#7D9BCC');
  s += met('l-org', vlak(glad([[-24, 428], [2, 432], [28, 426], [54, 442], [72, 478], [78, 516], [66, 540], [36, 540], [2, 528], [-28, 506], [-41, 470], [-37, 442]]), 'url(#l-hart)', { lijn: 1.5 })) + met('l-org', vlak(glad([[-36, 436], [-20, 430], [-8, 444], [-14, 466], [-32, 478], [-43, 462]]), '#C9473F', { lijn: 1.1 }) + vlak(glad([[34, 424], [52, 428], [60, 446], [48, 452], [34, 442]]), '#C9473F', { lijn: 1.1 }));
  /* Kransslagaders en aders, met wat vet ertussen */
  s += streep('M20 440Q34 480 60 530', '#F4CF86', 5.5, .85) + streep('M-10 446Q-20 480 -8 512', '#F4CF86', 5, .8);
  const kr = 'M20 440Q36 480 62 532M29 462Q44 468 58 486M37 482Q52 490 66 508M33 474Q24 494 28 512M46 502Q40 516 44 528M-10 446Q-20 480 -6 514M-15 474Q0 486 4 504M-14 488Q-24 492 -28 500';
  return s + streep(kr, '#7C1518', 2.6) + streep(kr, '#E8574B', 1.4) + streep('M24 444Q42 482 67 528M40 478Q54 480 66 494M-6 450Q-14 482 0 516', '#4F6FA8', 1.3, .85);
}
function middenrif() { return met('l-spier', vlak('M-147 566Q-138 548 -104 540Q-66 530 -30 543Q0 553 34 549Q84 545 118 556Q140 562 147 574L146 590Q120 566 84 560Q40 560 0 564Q-60 545 -100 556Q-136 566 -147 588z', '#C9564A', { lijn: 1.3 })) + streep(Array.from({ length: 34 }, (_, i) => `M${r1(-140 + i * 8.5)} ${r1(560 - 9 * Math.sin(i / 33 * Math.PI) + 3)}l${r1((i - 16.5) * .12)} 9`).join(''), '#7E2723', .9, .55); }
function buik() {
  let s = '';
  s += met('l-org', vlak(glad([[122, 582], [138, 594], [141, 626], [132, 654], [118, 646], [112, 612]]), 'url(#l-milt)', { lijn: 1.4 }));
  s += met('l-org', vlak(buis([[-34, 672], [-10, 674], [30, 668], [72, 656], [116, 644]], t => 13 - 6 * t + 1.3 * Math.sin(t * 34)), '#EBC07B', { lijn: 1.3 })) + streep('M-24 672Q40 672 104 647', '#A9772B', 1, .6);
  s += met('l-buis', vlak(buis([[-8, 654], [-30, 651], [-46, 660], [-48, 682], [-36, 700]], 8.5), '#E8A588', { lijn: 1.3 }));
  /* Slokdarm en maag */
  s += met('l-buis', vlak(buis([[14, 548], [18, 566], [30, 584]], 7.5), '#E29A86', { lijn: 1.2 }));
  s += met('l-org', vlak(glad([[34, 578], [52, 562], [80, 558], [106, 572], [116, 602], [106, 636], [78, 660], [42, 670], [6, 668], [-20, 660], [-22, 646], [0, 645], [30, 640], [46, 622], [44, 598]]), 'url(#l-maag)', { lijn: 1.5 }));
  s += streep('M56 578Q84 600 70 634Q50 654 12 656M74 570Q104 598 90 634Q72 658 34 662M48 602Q60 622 40 644', '#9C4C3F', 1.3, .45) + streep('M48 606Q60 624 34 648M108 580Q118 606 100 640', '#B8332C', 1.2, .6);
  s += met('l-org', vlak(glad([[-66, 640], [-56, 648], [-54, 668], [-64, 680], [-76, 672], [-78, 652]]), 'url(#l-gal)', { lijn: 1.3 }));
  s += met('l-lever', vlak(glad([[-143, 604], [-138, 574], [-112, 557], [-74, 551], [-32, 560], [14, 569], [56, 573], [76, 580], [58, 594], [24, 607], [-12, 624], [-46, 643], [-84, 658], [-122, 672], [-139, 662]]), 'url(#l-le)', { lijn: 1.5 })) + streep('M2 567Q-4 590 -8 622', '#4B1812', 2) + streep('M4 568Q-1 590 -5 620', '#D58A70', 1, .7);
  return s;
}
function darmen() {
  let s = `<path d="M-100 690H105V835H-90z" fill="#C9776B" filter="url(#l-waas)"/>`;
  /* Dunne darm: één lange kronkel, met enkele lussen erbovenop */
  const golf = (x, y) => [x, y + 4.5 * Math.sin(x / 17 + y / 60)], rij = (a, b, y) => Array.from({ length: 11 }, (_, i) => golf(a + (b - a) * i / 10, y));
  const kronkel = [...rij(-84, 76, 716), [92, 728], ...rij(76, -76, 740), [-92, 752], ...rij(-78, 74, 764), [92, 776], ...rij(76, -66, 788), [-84, 800], ...rij(-68, 58, 812)];
  const lus = [[[-60, 836], [-34, 832], [-8, 836], [14, 828]], kronkel, [[-66, 730], [-48, 722], [-34, 734], [-38, 754], [-56, 762], [-70, 776], [-62, 792], [-44, 792]], [[2, 726], [20, 734], [18, 754], [0, 764], [-10, 780], [2, 796], [22, 792]], [[72, 738], [54, 734], [42, 746], [48, 764], [66, 772], [66, 792], [50, 802]]];
  lus.forEach((p, i) => { const d = glad(p, false); s += met('l-buis', (i ? '' : `<path d="M-80 800H30V860H-80z" fill="none"/>`) + streep(d, '#7D3B34', 23.6) + streep(d, ['#E99F8D', '#EDAA97', '#F2B7A4', '#F0B09D', '#F2B7A4'][i], 21.2)) + streep(RINGEN(p, 7.5, 9), '#B8665A', .8, .35); });
  /* Dikke darm met bobbels (haustra), en het wormvormig aanhangsel */
  const dik = [[-112, 812], [-116, 780], [-118, 736], [-114, 698], [-92, 686], [-48, 696], [0, 704], [50, 696], [96, 678], [116, 690], [120, 736], [118, 786], [100, 818], [66, 822], [46, 836], [22, 838], [8, 852], [4, 872]];
  s += met('l-buis', vlak(buis([[-104, 818], [-96, 838], [-78, 846], [-72, 860]], 4.4), '#D98873', { lijn: 1.2 }));
  s += met('l-buis', vlak(buis(dik, (t, a) => (t > .86 ? 12.5 : 14) + 3.4 * Math.abs(Math.sin(a * Math.PI / 21)), 2), '#D98B72', { lijn: 1.4 }));
  const q = punten(dik, 2); let naad = ''; for (let i = 11; i < q.length - 14; i += 10.5) { const v = q[Math.round(i)]; naad += `M${r1(v[0] + v[2] * 14)} ${r1(v[1] + v[3] * 14)}Q${r1(v[0] + v[3] * 4)} ${r1(v[1] - v[2] * 4)} ${r1(v[0] - v[2] * 14)} ${r1(v[1] - v[3] * 14)}`; }
  return s + streep(naad, '#8C4636', 1.2, .6) + streep(glad(dik.slice(0, -1).map(([x, y]) => [x + 1, y]), false), '#F6C9B2', 3, .75);
}
function blaas() { return met('l-org', vlak(glad([[-4, 847], [-28, 849], [-40, 861], [-31, 876], [-6, 883], [18, 877], [28, 862], [18, 850]]), 'url(#l-blaas)', { lijn: 1.4 })) + streep('M-24 858Q-8 853 10 857', '#fff', 2, .5); }
const L1 = 214, L2 = 866, NAMEN = [[-34, 80, L1, 80, 'grote hersenen', -1], [-9, 268, L1, 206, 'strottenhoofd', -1], [-7, 320, L1, 268, 'luchtpijp', -1], [-82, 398, L1, 350, 'rechterlong|(opengesneden)', -1], [-153, 464, L1, 430, 'rib', -1], [-120, 549, L1, 500, 'middenrif', -1], [-104, 612, L1, 570, 'lever', -1], [-69, 652, L1, 626, 'galblaas', -1], [-47, 667, L1, 676, 'twaalfvingerige darm', -1], [-116, 740, L1, 734, 'dikke darm', -1], [-80, 845, L1, 790, 'appendix|(wormvormig aanhangsel)', -1], [-26, 864, L1, 876, 'urineblaas', -1],
  [14, 320, L2, 268, 'halsslagader', 1], [36, 378, L2, 328, 'aorta', 1], [108, 420, L2, 390, 'linkerlong', 1], [56, 498, L2, 450, 'hart', 1], [15, 557, L2, 512, 'slokdarm', 1], [92, 604, L2, 574, 'maag', 1], [132, 622, L2, 636, 'milt', 1], [92, 651, L2, 698, 'alvleesklier', 1], [68, 760, L2, 760, 'dunne darm', 1], [20, 841, L2, 822, 'endeldarm', 1]];
function lichaam({ namen = true } = {}) {
  const s = lijf() + hoofd() + hersenen() + wand() + `<g clip-path="url(#l-in)">${luchtpijp() + longen() + hart() + middenrif() + buik() + darmen() + blaas()}<path d="${HOLTE(0)}" fill="none" stroke="#2A0C10" stroke-width="12" stroke-opacity=".5" filter="url(#l-waas)"/></g>`;
  return [B, H, defs() + `<g transform="translate(${CX} 0)"><g filter="url(#t-hand)">${s}</g></g>` + (namen ? NAMEN.map(([x, ...n]) => naam(x + CX, ...n)).join('') : '')];
}
module.exports = { lichaam };
