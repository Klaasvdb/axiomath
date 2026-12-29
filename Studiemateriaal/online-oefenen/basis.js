/* Wat Website/assets/oefen.js nodig heeft, zonder de navigatie van de voorbeeldcursus (kern.js). Alles blijft in deze browser. */
(function () {
  const MACROS = {
    '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\Q': '\\mathbb{Q}', '\\Z': '\\mathbb{Z}', '\\abs': '\\lvert #1\\rvert', '\\Abs': '\\bigl\\lvert #1\\bigr\\rvert',
    '\\ivgg': '\\mathopen{[}#1{,}\\;#2\\mathclose{]}', '\\ivoo': '\\mathopen{]}#1{,}\\;#2\\mathclose{[}',
    '\\ivgo': '\\mathopen{[}#1{,}\\;#2\\mathclose{[}', '\\ivog': '\\mathopen{]}#1{,}\\;#2\\mathclose{]}',
    '\\pinf': '{+\\infty}', '\\minf': '{-\\infty}', '\\rep': '#1\\overline{#2}', '\\hoek': '\\widehat{#1}', '\\drieh': '\\triangle #1', '\\lengte': '\\lvert #1\\rvert', '\\gv': '\\sim',
    '\\dom': '\\operatorname{dom}', '\\ber': '\\operatorname{ber}', '\\vak': '\\square', '\\eur': '\\text{€}', '\\texteuro': '\\text{€}',
    '\\stelsel': '\\left\\{\\begin{array}{l}#1\\\\#2\\end{array}\\right.',
  };
  /* Een komma tussen cijfers is een decimale komma (icomma in het boek), en KaTeX wil iets voor een losse ^ */
  const net = s => s.replace(/(\d),(?=\d)/g, '$1{,}').replace(/(\\[,;: ])\s*\^/g, '$1{}^');
  const tex = (s, display = false) => katex.renderToString(net(s), { displayMode: display, macros: { ...MACROS }, throwOnError: false, strict: false });
  const wiskunde = html => String(html).replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => tex(m, true)).replace(/\$([^$]+?)\$/g, (_, m) => tex(m));
  const SLEUTEL = 'axiomath-oefenen';
  let voortgang = {};
  try { voortgang = JSON.parse(localStorage.getItem(SLEUTEL)) || {}; } catch (e) { /* zonder opslag werkt alles, alleen onthoudt de pagina niets */ }
  const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(voortgang)); } catch (e) {} };
  window.Axiomath = { tex, wiskunde, voortgang, bewaar, labs: {}, figuren: {}, voorbeelden: {}, hulp: {}, nujij: {},
    $: (s, o = document) => o.querySelector(s), $$: (s, o = document) => [...o.querySelectorAll(s)] };
})();
