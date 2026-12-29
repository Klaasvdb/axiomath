"""Test van het automatisch nakijken van de website (assets/oefen.js), met node. Uitvoeren vanuit deze map:

    py -3.13 -P test-nakijken.py

1. De rekenaar van oefen.js geeft voor elke uitdr in de hele bank (nakijken en fouten, oefeningen/ en oefenbundel/
   van alle cursussen van de 2de en de 3de graad) dezelfde waarden als de rekenaar van Opmaak/controleer-bank.py, in een
   paar punten. Waar Python geen reëel getal geeft (een fout of een complex getal), slaat controleer-bank het punt
   over; oefen.js mag daar een reële derdemachtswortel geven (x^(1/3) voor x < 0): dat telt apart.
2. Elke controle die maak-site.py van de bank zou maken: het juiste antwoord is goed, een fout antwoord is fout,
   en een gekend fout antwoord (fouten) geeft zijn uitleg. Voor hoofdstuk 1 van Integralen uit assets/h1/oefeningen.js
   (draai eerst maak-site.py), voor de rest van de bank rechtstreeks uit de YAML.
3. Wat een leerling typt: 2x, xe^x, sin 2x, ln x^2, sqrt, |x|, π, ², 3,5 ... en wat dubbelzinnig is (1/2x, e^2x).
Stopt met code 1 bij een fout. Nodig: node.
"""
import glob
import importlib.util
import json
import random
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml

HIER = Path(__file__).resolve().parent


def module(naam, pad):
    spec = importlib.util.spec_from_file_location(naam, pad)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


bank_check = module("controleer_bank", HIER.parent / "Opmaak" / "controleer-bank.py")
site = module("maak_site", HIER / "maak-site.py")


class Kaal:
    """Omzetter zonder figuren: de uitleg blijft LaTeX, dat is genoeg om na te kijken."""
    @staticmethod
    def html(t):
        return t


def stukken():
    """(plaats, stuk) voor elke oefening en deelvraag met nakijken, in de hele bank (2de en 3de graad)."""
    for f in sorted(glob.glob(str(HIER.parent / "Handboeken" / "*" / "cursussen" / "*" / "oefen*" / "*.yaml"))):
        p = Path(f)
        for oef in yaml.load(p.read_text(encoding="utf-8"), Loader=bank_check.LADER) or []:
            for i, s in enumerate([oef] + list(oef.get("delen") or [])):
                if s.get("nakijken"):
                    yield f"{p.parts[-3]}/{p.parts[-2]}/{p.name} {oef['id']}{' ' + chr(96 + i) if i else ''}", s


def python_waarde(uitdr, punt):
    try:
        w = bank_check.waarde(uitdr, punt)
    except bank_check.NIET_TE_LEZEN:
        return None
    return None if isinstance(w, complex) else float(w)


def data():
    rng = random.Random(11)
    uitdrukkingen, controles = [], []
    for plaats, s in stukken():
        c = site.controle(s, Kaal, plaats, [])
        controles.append({"plaats": plaats, "controle": c})
        if c["soort"] != "uitdr":
            continue
        for tekst in [c["uitdr"]] + [f["antwoord"] for f in c.get("fouten", [])]:
            punten = [{l: rng.uniform(0.3, 2.7) for l in c["letters"]} for _ in range(4)]
            punten.append({l: -rng.uniform(0.3, 2.7) for l in c["letters"]})  # ook negatief: wortels, ln
            uitdrukkingen.append({"plaats": plaats, "tekst": tekst, "letters": c["letters"], "punten": punten,
                                  "python": [python_waarde(tekst, p) for p in punten]})
    h1 = HIER / "assets" / "h1" / "oefeningen.js"
    return {"uitdrukkingen": uitdrukkingen, "bank": controles, "h1": str(h1)}


NODE = r"""
const fs = require('fs'), vm = require('vm');
const data = JSON.parse(fs.readFileSync(process.argv[1], 'utf8'));
const ctx = { window: { Axiomath: { voortgang: { oef: {} } } }, matchMedia: () => ({ matches: true }), console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname_site + '/assets/oefen.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync(data.h1, 'utf8'), ctx);
const AX = ctx.window.Axiomath, H1 = ctx.window.AXIOMATH_H1;
const fouten = [], tel = {}, letOp = [];
const telOp = k => { tel[k] = (tel[k] || 0) + 1; };
const fout = (...m) => { if (fouten.length < 60) fouten.push(m.join(' ')); telOp('FOUTEN'); };

/* 1. JS tegen Python, punt per punt */
for (const u of data.uitdrukkingen) {
  let f;
  try { f = AX.lees(u.tekst, { letters: u.letters }).f; } catch (e) { fout('onleesbaar in JS:', u.plaats, u.tekst, e.message); continue; }
  telOp('uitdrukkingen');
  u.punten.forEach((p, i) => {
    const py = u.python[i], js = f(p);
    if (py === null) {
      telOp(isFinite(js) ? 'punten: Python niet reëel, JS wel' : 'punten: allebei niet reëel');
      if (isFinite(js) && !/\^\(1\/3\)|\^\(1\/5\)|\^\(2\/3\)/.test(u.tekst)) letOp.push('JS reëel waar Python niet: ' + u.plaats + ' ' + u.tekst);
      return;
    }
    if (!isFinite(js) || Math.abs(js - py) > 1e-9 * Math.max(1, Math.abs(py))) fout('waarde verschilt:', u.plaats, u.tekst, JSON.stringify(p), 'Python', py, 'JS', js);
    else telOp('punten: gelijk');
  });
}

/* 2. Juiste, foute en gekende foute antwoorden voor een controle */
const getal = w => String(+w.toPrecision(12)).replace('.', ',');
const alsLeerling = t => t.replace(/\blog\(/g, 'ln(');  // in de bank is log = ln; een leerling schrijft ln
function simuleer(plaats, c, soort) {
  telOp(soort + ': ' + c.soort);
  if (c.keuze) {
    if (AX.kijkKeuze(c, c.juist).staat !== 'goed') fout('keuze juist niet goed:', plaats);
    const ander = (c.juist + 1) % c.keuze.length;
    if (AX.kijkKeuze(c, ander).staat !== 'fout') fout('keuze fout niet fout:', plaats);
    for (const f of c.fouten || []) if (AX.kijkKeuze(c, f.antwoord).uitleg !== f.uitleg) fout('keuze: geen uitleg', plaats);
    return;
  }
  if (c.uitdr != null) {
    const z = AX.zelfde(AX.lees(c.uitdr, { letters: c.letters }).f, AX.lees(c.uitdr, { letters: c.letters }).f, c.letters);
    if (z !== true) { fout('uitdr niet na te kijken (geen enkel punt):', plaats, c.uitdr); return; }
    const goed = AX.kijkNa(c, [alsLeerling(c.uitdr)]);
    if (goed.staat !== 'goed') fout('uitdr juist niet goed:', plaats, c.uitdr, goed.staat, goed.reden || '');
    if (c.vorm && !goed.opmerking) fout('vorm zonder opmerking:', plaats);
    const mis = AX.kijkNa(c, ['(' + alsLeerling(c.uitdr) + ')+1']);
    if (mis.staat !== 'fout') fout('uitdr fout niet fout:', plaats, c.uitdr);
    for (const f of c.fouten || []) {
      const u = AX.kijkNa(c, [alsLeerling(f.antwoord)]);
      if (u.staat !== 'fout' || u.uitleg !== (c.fouten.find(g => AX.zelfde(AX.lees(g.antwoord, { letters: c.letters }).f, AX.lees(f.antwoord, { letters: c.letters }).f, c.letters)) || {}).uitleg)
        fout('uitdr: gekende fout zonder uitleg:', plaats, f.antwoord, u.staat);
      else telOp('fouten met uitleg');
    }
    return;
  }
  const juist = c.velden.map(v => getal(v.waarde) + (v.eenheid ? ' ' + v.eenheid : ''));
  const u = AX.kijkNa(c, juist);
  if (u.staat !== 'goed') fout('juist niet goed:', plaats, JSON.stringify(juist), u.staat, u.reden || '');
  if (c.vrij && c.velden.length > 1) {
    const om = [...juist].reverse();
    if (AX.kijkNa(c, om).staat !== 'goed') fout('vrije volgorde niet goed:', plaats, JSON.stringify(om));
  }
  const mis = c.velden.map((v, i) => getal(i === c.velden.length - 1 ? v.waarde + Math.max(1, Math.abs(v.waarde) / 100) + 2 * (v.tol || 0) : v.waarde));
  const m = AX.kijkNa(c, mis);
  if (m.staat !== 'fout') fout('fout niet fout:', plaats, JSON.stringify(mis), m.staat);
  for (const f of c.fouten || []) {
    const invoer = [].concat(f.antwoord).map(getal);
    if (invoer.length !== c.velden.length) { letOp.push('fout antwoord met een ander aantal getallen (online niet te herkennen): ' + plaats); continue; }
    const r = AX.kijkNa(c, invoer);
    if (r.staat === 'goed') { letOp.push('gekend fout antwoord dat als juist geldt: ' + plaats + ' ' + JSON.stringify(f.antwoord)); continue; }
    if (!r.uitleg) fout('gekende fout zonder uitleg:', plaats, JSON.stringify(invoer), r.staat);
    else telOp('fouten met uitleg');
  }
}
for (const b of data.bank) simuleer(b.plaats, b.controle, 'bank');

/* hoofdstuk 1 zoals de website het laadt, met ook een decimaal getal bij een exact antwoord */
let opmerking = 0;
H1.oefeningen.forEach(o => {
  const lijst = [[String(o.nr), o.controle]].concat((o.delen || []).map((d, i) => [o.nr + 'abcdefghij'[i], d.controle]));
  for (const [p, c] of lijst) {
    if (!c) continue;
    simuleer('h1 ' + p, c, 'h1');
    if (c.velden && c.velden[0].exact && c.velden[0].tol > 0) {
      const u = AX.kijkNa(c, [c.velden[0].waarde.toFixed(3).replace('.', ',')]);
      if (u.staat !== 'goed' || !u.opmerking) fout('exact: decimaal zonder opmerking', p); else opmerking++;
    }
  }
});
tel['h1: decimaal bij exact antwoord, met opmerking'] = opmerking;

/* 3. Wat een leerling typt */
const L = ['x'];
const gelijk = [
  ['2x', '2*x'], ['xe^x', 'x*exp(x)'], ['x e^x', 'x*exp(x)'], ['sin x', 'sin(x)'], ['sin 2x', 'sin(2*x)'], ['sinx cosx', 'sin(x)*cos(x)'],
  ['2sin(x)cos(x)', 'sin(2*x)'], ['ln x^2', 'log(x^2)'], ['ln(x)', 'log(x)'], ['log(x)', 'log(x)/log(10)'], ['log10(x)', 'log(x)/log(10)'],
  ['log x^2', 'log(x^2)/log(10)'], ['log_2(x)', 'log(x)/log(2)'], ['log_{2} x', 'log(x)/log(2)'], ['log2(x)', 'log(x)/log(2)'], ['log_3(x+1)', 'log(x+1)/log(3)'], ['√x', 'sqrt(x)'], ['√2x', 'sqrt(2)*x'],
  ['x²', 'x^2'], ['x³+1', 'x^3+1'], ['e^(2x)', 'exp(2*x)'], ['e^-x', 'exp(-x)'], ['|x-2|', 'abs(x-2)'], ['sin^2 x + cos^2 x', '1'],
  ['3,5x', '3.5*x'], ['y = 2x', '2*x'], ["f'(x) = 3x^2", '3*x^2'], ['(x+1)(x-1)', 'x^2-1'], ['x(x+1)', 'x^2+x'], ['2^-x', '2^(-x)'],
  ['-x^2', '-(x^2)'], ['xsinx', 'x*sin(x)'], ['1/sin x', '1/sin(x)'], ['2πx', '2*pi*x'], ['x^2e^x', 'x^2*exp(x)'], ['2·x', '2*x'],
  ['x**2', 'x^2'], ['X^2', 'x^2'], ['tan x', 'sin(x)/cos(x)'], ['e^x^2', 'exp(x^2)'], ['(x-2)^(1/3)', '-(2-x)^(1/3)'],
  ['1/(2x)', '1/(2*x)'], ['(1/2)x', 'x/2'], ['asin(x/3)', 'asin(x/3)'], ['sqrt(x^2+1)', '(x^2+1)^(1/2)'], ['−2x', '-2*x'],
];
for (const [leerling, bank] of gelijk) {
  try {
    const z = AX.zelfde(AX.lees(bank, { letters: L }).f, AX.lees(leerling, { letters: L, leerling: true }).f, L);
    if (z !== true) fout('leerling:', leerling, 'is niet', bank); else telOp('leerling: gelezen');
  } catch (e) { fout('leerling onleesbaar:', leerling, e.message); }
}
for (const leerling of ['1/2x', 'e^2x', 'x2', 'sin x e^x', 'y^2', '2x+', '((x)', '']) {
  try { AX.lees(leerling, { letters: L, leerling: true }); fout('had onleesbaar moeten zijn:', JSON.stringify(leerling)); }
  catch (e) { if (!(e instanceof AX.Onleesbaar)) throw e; telOp('leerling: terecht onleesbaar'); }
}
const getallen = [['9pi/2', 9 * Math.PI / 2], ['4,5', 4.5], ['3/4', 0.75], ['x = 3', 3], ['12 000', 12000], ['20 km', 20, 'km'], ['√2', Math.SQRT2], ['ln 2', Math.LN2], ['1,5e', 1.5 * Math.E], ['1,2e-7', 1.2e-7], ['2e', 2 * Math.E],
  ['log(100)', 2], ['log 1000', 3], ['log10(0,01)', -2], ['log_2(8)', 3], ['log2(32)', 5], ['ln(e^2)', 2], ['log 2', Math.log10(2)]];
for (const [t, w, e] of getallen) { const v = AX.leesGetal(t, e); if (Math.abs(v - w) > 1e-12) fout('leesGetal', t, v, w); else telOp('leesGetal: gelezen'); }

/* log in de bank (= ln) tegen log en ln van een leerling (log = grondtal 10) */
const c7 = { soort: 'uitdr', uitdr: '7^x*log(7)', letters: ['x'] };
for (const [t, staat] of [['7^x*ln 7', 'goed'], ['7^x ln(7)', 'goed'], ['7^x*log(7)', 'fout'], ['7^x*log 7', 'fout']]) {
  const u = AX.kijkNa(c7, [t]);
  if (u.staat !== staat) fout('log/ln:', t, u.staat, 'in plaats van', staat); else telOp('log/ln: leerling tegen bank');
}
const c10 = { soort: 'uitdr', uitdr: '1/(x*log(10))', letters: ['x'] };
for (const [t, staat] of [['1/(x ln 10)', 'goed'], ['1/(x*log(10))', 'fout']]) {
  const u = AX.kijkNa(c10, [t]);
  if (u.staat !== staat) fout('log/ln:', t, u.staat, 'in plaats van', staat); else telOp('log/ln: leerling tegen bank');
}

/* te veel afgerond: een melding, geen fout; een exact antwoord met een wortel of een breuk is goed */
const veld = (...w) => ({ velden: w.map(x => ({ waarde: x, tol: 0 })) });
for (const [c, invoer, staat] of [
  [veld(0.855), ['0,86'], 'afgerond'], [veld(0.855), ['0,9'], 'afgerond'], [veld(0.855), ['0,85'], 'fout'], [veld(0.855), ['1'], 'fout'],
  [veld(0.855), ['0,855'], 'goed'], [veld(0.855), ['171/200'], 'goed'], [veld(-2.375), ['-2,38'], 'afgerond'], [veld(-2.375), ['2,38'], 'fout'],
  [veld(12), ['12,5'], 'fout'], [veld(0.04), ['0,0'], 'fout'], [veld(Math.sqrt(12)), ['3,46'], 'afgerond'], [veld(Math.sqrt(12)), ['√12'], 'goed'],
  [veld(Math.sqrt(12)), ['2√(3)'], 'goed'], [veld(5 / 3), ['1,67'], 'afgerond'], [veld(0.855, 2), ['0,86', '2'], 'afgerond'], [veld(0.855, 2), ['0,86', '3'], 'fout'],
  [{ ...veld(0.855, 2), vrij: true }, ['2', '0,86'], 'afgerond'], [{ ...veld(0.855, 0.125), vrij: true }, ['0,13', '0,13'], 'fout'],
  [{ ...veld(0.855), fouten: [{ antwoord: 0.86, uitleg: 'eigen uitleg' }] }, ['0,86'], 'fout'],
]) {
  const u = AX.kijkNa(c, invoer);
  if (u.staat !== staat || (staat === 'afgerond' && !u.reden)) fout('afgerond:', JSON.stringify(invoer), u.staat, 'in plaats van', staat); else telOp('afgerond en exact');
}

console.log(JSON.stringify({ tel, fouten, letOp }));
"""


def main():
    d = data()
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as t:
        json.dump(d, t)
    code = NODE.replace("__dirname_site", json.dumps(str(HIER)))
    r = subprocess.run(["node", "-e", code, t.name], capture_output=True, text=True, encoding="utf-8")
    Path(t.name).unlink()
    if r.returncode:
        sys.exit(r.stderr)
    uit = json.loads(r.stdout)
    for k, v in sorted(uit["tel"].items()):
        print(f"  {k}: {v}")
    for f in uit["letOp"]:
        print("  LET OP", f)
    for f in uit["fouten"]:
        print("  FOUT", f)
    print(f"{uit['tel'].get('FOUTEN', 0)} fouten")
    return 1 if uit["tel"].get("FOUTEN") else 0


if __name__ == "__main__":
    sys.exit(main())
