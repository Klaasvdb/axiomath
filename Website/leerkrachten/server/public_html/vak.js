/* Het menu van de apps fysica en chemie (/fysica/ en /chemie/). Laadt vóór app.js en gebruikt eruit h(), scherm(), api() enz.
     #/                                  de handboeken, met het menu op koepel, graad, finaliteit en richting
     #/richting/<koepel>/<graad>/<naam>  hetzelfde, met een richting gekozen (om te delen)
     #/proeven                           alle proeven online
     #/proef/<id>                        één proef (proeven/<id>.html, gemaakt door vakken.py)
   Aanmelden, een handboek, de lezer en mijn feedback komen uit app.js. De gegevens: GET vak/<vak> (vakken.py). */
"use strict";

const VAK_GEDEELD = ["aanmelden", "boek", "lees", "mijn", "privacy"];  // pagina's van app.js die ook hier werken
const vakNaam = () => S.menu.vakken[VAK].naam;
const vakLinks = () => [["#/", "Handboeken", "boeken"], ["#/proeven", "Proeven", "proeven"], ...(S.ik ? [["#/mijn", "Mijn feedback", "mijn"]] : [])];

/* Logo en vak, met de keuze van een ander vak. */
function vakMerk() {
  return h("div", { class: "vak-merk" },
    h("a", { href: "#/", "aria-label": `Axiomath ${vakNaam()}, naar de handboeken` }, h("img", { class: "logo", src: "/logo.svg", alt: "" }), h("img", { class: "vak-icoon", src: `/${VAK}/icoon.svg`, alt: "" })),
    h("select", { "aria-label": "Kies een vak", onchange: (e) => { location.href = e.target.value; } },
      h("option", { value: "/" }, "Wiskunde"),
      Object.entries(S.menu.vakken).map(([v, x]) => h("option", { value: `/${v}/`, selected: v === VAK }, x.naam))));
}

async function routeVak(delen, q) {
  const [een, ...rest] = delen;
  if (!een) await toonVakKast();
  else if (een === "richting") await toonVakKast(rest.map(decodeURIComponent));
  else if (een === "proeven") await toonProeven();
  else if (een === "proef") await toonProef(rest[0]);
  else if (VAK_GEDEELD.includes(een)) return false;
  else location.replace("/" + location.hash);  // over, klassen, lesopdracht, beheer ...: op de site van wiskunde
  return true;
}

// --- handboeken -----------------------------------------------------------------------------------
/* De voorkant, of een getekende omslag in de kleur van het vak als er nog geen PDF is. */
function vakOmslag(b) {
  return b.omslag ? h("div", { class: "omslag" }, h("img", { src: b.omslag, alt: "", loading: "lazy" }))
    : h("div", { class: "omslag vak-leeg" }, h("span", {}, vakNaam()), h("b", {}, b.titel));
}
const hoofdstukTekst = (b) => { const n = b.hoofdstukken.filter((x) => x.klaar).length, t = b.hoofdstukken.length; return n === 0 ? "gepland" : n === t ? statusNaam(b.status) : `${n} van ${t} hoofdstukken`; };
const leesEditie = (b) => b.edities.find((e) => e.editie === "handboek");
const proefTekst = (b) => b.proeven.length === 1 ? "Proeven online" : `Proeven, hoofdstuk ${b.proeven.map((p) => p.hoofdstuk).join(" en ")}`;

function vakKaart(b) {
  const e = leesEditie(b), link = `#/boek/${sleutelUrl(b.sleutel)}`;
  return h("article", { class: "vak-boek" + (e ? "" : " gepland") },
    h("a", { href: link, tabindex: "-1", "aria-hidden": "true" }, vakOmslag(b)),
    h("div", { class: "vak-tekst" },
      h("h4", {}, h("a", { href: link }, b.titel)),
      h("p", { class: "zacht klein" }, `${hoofdstukTekst(b)} · ${b.lestijden} lestijden`),
      h("ol", {}, b.hoofdstukken.map((x) => h("li", { class: x.klaar ? "klaar" : null }, x.titel, x.klaar && h("span", { class: "sr" }, " (geschreven)")))),
      (e || b.proeven.length > 0) && h("div", { class: "knoppen" },
        e && h("a", { class: "knop klein", href: `#/lees/${e.hash}` }, "Lees"),
        b.proeven.length > 0 && h("a", { class: "knop klein licht", href: b.proeven.length === 1 ? `#/proef/${b.proeven[0].id}` : link }, proefTekst(b)))));
}
const jarenVak = (boeken) => [...new Set(boeken.map((b) => b.jaar))].sort().map((j) => {
  const van = boeken.filter((b) => b.jaar === j);
  return h("section", { class: "vak-jaar" },
    h("h3", {}, `${j}de jaar`, h("span", { class: "zacht" }, ` ${van.length} handboeken, ${van.reduce((s, b) => s + b.lestijden, 0)} lestijden`)),
    h("div", { class: "vak-boeken" }, van.map(vakKaart)));
});

async function toonVakKast(uitLink) {
  const d = await boeken(true);
  const graadLijst = Object.keys(d.koepels.graden).sort();
  // de keuze: graad, finaliteit en richting; ze blijft bewaard per vak, de koepel geldt voor alle vakken
  let keuze = { graad: "2", fin: "D", richting: "" };
  try { keuze = { ...keuze, ...JSON.parse(opslag.lees(`kast-${VAK}`) || "{}") }; } catch { /* oude keuze */ }
  const richtingen = (g) => koepelRichtingen(g);
  if (uitLink) {
    const [k, g, naam] = uitLink;
    if (koepelLijst().some((x) => x.id === k)) zetKoepel(k);
    if (richtingen(g)[naam]) { keuze = { graad: g, fin: richtingen(g)[naam].finaliteit, richting: naam }; opslag.zet(`kast-${VAK}`, JSON.stringify(keuze)); }
  }
  const finVan = (g) => ["D", "DA", "A"].filter((f) => Object.values(richtingen(g)).some((x) => x.finaliteit === f));
  const klopt = () => {
    if (!graadLijst.includes(keuze.graad)) keuze.graad = graadLijst[0];
    if (!finVan(keuze.graad).includes(keuze.fin)) keuze.fin = finVan(keuze.graad)[0];
    if (richtingen(keuze.graad)[keuze.richting]?.finaliteit !== keuze.fin) keuze.richting = "";
  };
  let zoek = "";
  const kies = (nieuw) => {
    keuze = { ...keuze, ...nieuw }; klopt();
    opslag.zet(`kast-${VAK}`, JSON.stringify(keuze));
    history.replaceState(null, "", keuze.richting ? `#/richting/${[koepel(), keuze.graad, keuze.richting].map(encodeURIComponent).join("/")}` : "#/");
    teken();
  };

  const segment = (naam, opties, nu, bij) => h("div", { class: "vak-keuze" }, h("span", {}, naam),
    h("div", { class: "segment", role: "group", "aria-label": naam }, opties.map(([k, l]) => h("button", { type: "button", "aria-pressed": String(k === nu), "data-k": `${naam}-${k}`, onclick: () => bij(k) }, l))));
  const keuzes = h("div", { class: "vak-keuzes" });
  const lijst = h("div", { class: "vak-richtingen" });
  const inhoud = h("div", { class: "vak-inhoud" });
  const samenvatting = h("span", {});
  const menuKnop = h("button", { class: "vak-menuknop", type: "button", "aria-expanded": "false", onclick: () => zetMenu(menuKnop.getAttribute("aria-expanded") !== "true") }, samenvatting, icoon("neer"));
  const zetMenu = (open) => { menuKnop.setAttribute("aria-expanded", String(open)); menu.classList.toggle("open", open); };

  const richtingKnop = (g, naam, x, metGraad) => h("button", { type: "button", class: "vak-richting" + (x.boeken ? " met" : ""), "data-k": `r-${g}-${naam}`,
    "aria-pressed": String(keuze.richting === naam && keuze.graad === g),
    onclick: () => { zoekveld.value = zoek = ""; kies({ graad: g, fin: x.finaliteit, richting: naam }); zetMenu(false); if (matchMedia("(max-width: 900px)").matches) window.scrollTo(0, 0); } },
    h("span", {}, naam, metGraad && h("small", {}, graadFin({ graad: g, finaliteit: x.finaliteit }))), x.boeken && h("b", { title: `${x.boeken.length} handboeken` }, x.boeken.length));
  const opNaam = ([a], [b]) => a.localeCompare(b, "nl");
  const tekenLijst = () => {
    if (zoek) {  // zoeken gaat over alle graden en finaliteiten van de koepel
      const z = zoek.toLowerCase();
      const raak = graadLijst.flatMap((g) => Object.entries(richtingen(g)).filter(([n]) => n.toLowerCase().includes(z)).sort(opNaam).map(([n, x]) => richtingKnop(g, n, x, true)));
      return lijst.replaceChildren(...(raak.length ? raak : [h("p", { class: "zacht klein" }, "Geen richting gevonden.")]));
    }
    const alle = Object.entries(richtingen(keuze.graad)).filter(([, x]) => x.finaliteit === keuze.fin).sort(opNaam);
    const groep = (titel, xs) => xs.length ? [h("h3", {}, titel), xs.map(([n, x]) => richtingKnop(keuze.graad, n, x))] : [];
    lijst.replaceChildren(...[groep("Met handboeken", alle.filter(([, x]) => x.boeken)), groep("Indeling volgt nog", alle.filter(([, x]) => !x.boeken))].flat(3));
  };

  const tekenInhoud = () => {
    const graadBoeken = d.boeken.filter((b) => String(b.graad) === keuze.graad && finaliteit(b) === keuze.fin);
    const waar = graadFin({ graad: keuze.graad, finaliteit: keuze.fin });
    const vak = vakNaam().toLowerCase();
    if (!keuze.richting) {
      return inhoud.replaceChildren(h("h2", {}, `${waar[0].toUpperCase()}${waar.slice(1)}`),
        ...(graadBoeken.length ? [h("p", { class: "zacht" }, "Alle handboeken. Kies je richting om te zien wat je ervan nodig hebt."), ...jarenVak(graadBoeken)]
          : [h("p", { class: "leeg" }, `Voor de ${waar} zijn er nog geen handboeken ${vak}.`)]));
    }
    const x = richtingen(keuze.graad)[keuze.richting];
    const van = (x.boeken || []).map((s) => d.boeken.find((b) => b.sleutel === s)).filter(Boolean);
    inhoud.replaceChildren(h("h2", {}, keuze.richting),
      h("p", { class: "zacht" }, `${waar} · ${koepelNaam()}`, x.leerplan && ` · leerplan ${x.leerplan}`),
      ...(van.length ? [...jarenVak(van), h("p", { class: "zacht klein" }, "Het leerjaar en de lestijden zijn een voorstel: je school kiest zelf in welk jaar ze wat ziet.")]
        : [h("div", { class: "leeg" }, h("p", {}, `We zochten nog niet uit welke handboeken ${vak} deze richting nodig heeft bij ${koepelNaam()}`, /[.!?]$/.test(koepelNaam()) ? "" : "."),
          graadBoeken.length > 0 && h("p", { style: { marginTop: "14px" } }, h("button", { class: "knop klein licht", type: "button", onclick: () => kies({ richting: "" }) }, "Bekijk alle handboeken van deze graad")))]));
  };

  const teken = () => {
    const focus = document.activeElement?.dataset?.k;  // de knoppen worden opnieuw gemaakt: de focus blijft op dezelfde
    keuzes.replaceChildren(
      segment("Leerplannen", koepelLijst().map((k) => [k.id, k.id === "KOV" ? "KOV" : k.naam]), koepel(), (k) => { zetKoepel(k); kies({}); }),
      segment("Graad", graadLijst.map((g) => [g, `${g}de graad`]), keuze.graad, (g) => kies({ graad: g, richting: "" })),
      segment("Finaliteit", finVan(keuze.graad).map((f) => [f, { D: "Doorstroom", DA: "Dubbele", A: "Arbeidsmarkt" }[f]]), keuze.fin, (f) => kies({ fin: f, richting: "" })));
    samenvatting.replaceChildren(h("b", {}, keuze.richting || "Kies je richting"), h("small", {}, `${koepelKort()} · ${graadFin({ graad: keuze.graad, finaliteit: keuze.fin })}`));
    tekenLijst(); tekenInhoud();
    if (focus) [...menu.querySelectorAll("[data-k]")].find((el) => el.dataset.k === focus)?.focus({ preventScroll: true });
  };
  const zoekveld = h("input", { type: "search", placeholder: "Zoek je richting", "aria-label": "Zoek je richting", oninput: (e) => { zoek = e.target.value.trim(); tekenLijst(); } });
  const menu = h("div", { class: "vak-menu" }, keuzes, h("button", { type: "button", class: "knop-tekst klein vak-ovsg", onclick: ovsgPov }, "OVSG of POV?"), zoekveld, lijst);

  const klaar = d.boeken.flatMap((b) => b.hoofdstukken).filter((x) => x.klaar).length, totaal = d.boeken.flatMap((b) => b.hoofdstukken).length;
  scherm("boeken",
    h("div", { class: "paginakop" }, h("div", {}, h("h1", {}, vakNaam()),
      h("p", {}, `Vrije handboeken ${vakNaam().toLowerCase()}, met proeven online. ${klaar} van de ${totaal} hoofdstukken zijn geschreven. Het is een eerste versie, die een vakleerkracht nog moet nalezen.`))),
    appTip(),
    h("div", { class: "vak-raam" }, h("aside", { "aria-label": "Kies je richting" }, menuKnop, menu), inhoud));
  klopt(); teken();
}

// --- één handboek (toonBoek in app.js) ----------------------------------------------------------------
function vakGegevens(d, b) {
  const volgt = Object.entries(koepelRichtingen(b.graad)).filter(([, x]) => x.boeken?.includes(b.sleutel)).map(([n]) => n);
  const rij = (t, ...w) => [h("dt", {}, t), h("dd", {}, ...w)];
  return h("dl", { class: "gegevens" },
    rij("Graad", `${b.graad}de graad ${FINALITEIT_VOLUIT[finaliteit(b)]}`),
    rij("Koepel", koepelNaam(), " · ", h("a", { href: "#/" }, "kies een andere")),
    rij("Richtingen", volgt.join(", ") || "nog geen indeling"),
    b.doelen[koepel()] && rij("Doelen", b.doelen[koepel()]),
    rij("Leerjaar", `voorstel: ${b.jaar}de jaar`, h("span", { class: "zacht" }, " · je school kiest")),
    rij("Lestijden", `ongeveer ${b.lestijden}`),
    rij("Status", hoofdstukTekst(b)));
}
function vakInhoud(b) {
  return h("section", { class: "kaart vak-hoofdstukken" }, h("h2", {}, "Hoofdstukken"),
    h("ol", {}, b.hoofdstukken.map((x) => {
      const proef = b.proeven.find((p) => p.hoofdstuk === x.nr);
      return h("li", { class: x.klaar ? "klaar" : null }, h("span", {}, x.titel, !x.klaar && h("small", {}, "gepland")), proef && h("a", { class: "knop klein licht", href: `#/proef/${proef.id}` }, "Proeven online"));
    })),
    b.dossiers.map((x) => h("p", {}, "Dossier: ", h("a", { href: x.url, target: "_blank", rel: "noopener" }, x.titel), " (PDF)")));
}

// --- proeven ------------------------------------------------------------------------------------------
async function toonProeven() {
  const d = await boeken();
  const met = d.boeken.filter((b) => b.proeven.length);
  scherm("proeven", h("div", { class: "paginakop" }, h("div", {}, h("h1", {}, "Proeven"),
    h("p", {}, "Voorspel eerst, doe dan de proef op je scherm en vergelijk. Het zijn berekende proeven, geen metingen. We bewaren niets over jou."))),
    h("div", { class: "vak-proeven" }, met.flatMap((b) => b.proeven.map((p) => h("a", { class: "kaart", href: `#/proef/${p.id}` },
      h("span", { class: "zacht klein" }, `${b.titel}, hoofdstuk ${p.hoofdstuk}`), h("b", {}, p.titel))))));
}
async function toonProef(id) {
  const d = await boeken();
  const b = d.boeken.find((x) => x.proeven.some((p) => p.id === id));
  if (!b) return scherm("proeven", h("p", { class: "leeg" }, "Deze proef bestaat niet. ", h("a", { href: "#/proeven" }, "Naar alle proeven")));
  const p = b.proeven.find((x) => x.id === id), e = leesEditie(b);
  const kader = h("iframe", { src: `/${VAK}/proeven/${p.id}.html`, title: `Proeven: ${p.titel}` });
  // het kader is zo hoog als zijn inhoud: één schuifbalk
  kader.addEventListener("load", () => {
    const doc = kader.contentDocument; if (!doc?.body) return;
    const pas = () => { kader.style.height = `${Math.ceil(doc.body.getBoundingClientRect().height)}px`; };
    const kijk = new ResizeObserver(pas); kijk.observe(doc.body); S.opruimen.push(() => kijk.disconnect()); pas();
  });
  scherm("proeven", h("div", { class: "vak-proefbalk" }, h("a", { class: "knop-tekst", href: "#/proeven" }, "← Alle proeven"),
    e && h("a", { class: "knop klein licht", href: `#/lees/${e.hash}` }, `Lees ${b.titel}`)), kader);
  document.querySelector("main.pagina").classList.add("met-proef");
}
