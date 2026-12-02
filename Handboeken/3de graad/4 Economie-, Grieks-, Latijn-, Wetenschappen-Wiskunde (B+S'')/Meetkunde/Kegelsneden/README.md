# Kegelsneden: handboek

Cursus voor pakket 4 (B+S''), als uitbreiding: bij GO! hoort ze bij de doelen van Gevorderde wiskunde (WD3\_06.08.11), bij KOV bij het leerplan Complementair (III-WiCo-d) voor richtingen met meer dan 6 uur wiskunde. Volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). Alle opgaven zijn eigen werk. De omslag is *Een filosoof geeft uitleg bij het planetarium* van Joseph Wright of Derby (publiek domein): de ringen van het planetarium zijn ellipsen, de banen van de planeten. De voorkant komt uit `Ontwerp/voorkanten/` (motief `kegelsneden`).

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Kegelsneden/](<../../../cursussen/Kegelsneden/README.md>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`.

Dit is de eerste cursus volgens de regel *Vertrekken vanuit een probleem* (16 nov 2026): elk hoofdstuk begint met een blok Probleem, de theorie ontstaat uit dat probleem, en een voorbeeld "Terug naar het probleem" lost het op.

| Hoofdstuk | Bestand | Probleem | Leerplan | Status |
|---|---|---|---|---|
| 1. Doorsneden van een kegel | `hoofdstukken/01-doorsneden-van-een-kegel.tex` | de lichtvlek van een zaklamp: welke vormen, en ellips of ei? | KOV Complementair LPD 4; GO! WD3\_06.08.11 subdoel 1 en 2 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 2. De parabool | `hoofdstukken/02-parabool.tex` | waar staat de ontvanger van een schotelantenne? | LPD 4-7; subdoel 2 en 3 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 3. De ellips | `hoofdstukken/03-ellips.tex` | hoe plat is de aardbaan, en waar staat de zon? | LPD 4-7; subdoel 2 en 3 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 4. De hyperbool | `hoofdstukken/04-hyperbool.tex` | waar sloeg de bliksem in, als twee mensen de donder met 3 s verschil horen? | LPD 4-7; subdoel 2 en 3 | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |
| 5. Eén familie | `hoofdstukken/05-een-familie.tex` | welk getal beslist of een komeet terugkeert? | LPD 5, 7 en 10 (poolvergelijking); synthese | tweede versie (2 dec 2026), nog na te lezen door een leerkracht |

## Inhoud

1. De dubbelkegel en de vier soorten doorsneden (de hoek tussen vlak en as tegenover de halve tophoek), meetkundige plaatsen, de vergelijking van een cirkel, de bollen van Dandelin, de drie kegelsneden als meetkundige plaats.
2. De parabool met brandpunt en richtlijn, de vier standaardvergelijkingen, het brandpunt van $y = ax^2$, verschoven parabolen, de raaklijn (ontdubbelen), de normaal en de spiegeleigenschap.
3. De ellips: $a$, $b$, $c$, de vergelijking (twee wortels wegwerken, en het omgekeerde met de brandpuntsstralen), excentriciteit, de samengedrukte cirkel met parametervergelijking en oppervlakte $\pi ab$, verschoven ellipsen, de raaklijn (bewezen met "de ellips ligt aan één kant") en de spiegeleigenschap (met de spiegeling van Heron).
4. De hyperbool: vergelijking, asymptoten en hulprechthoek, de grafiek van $xy = k$ als gelijkzijdige hyperbool (met brandpunten), excentriciteit, verschoven hyperbolen en de raaklijn.
5. Eén definitie met brandpunt, richtlijn en excentriciteit, de richtlijnen van ellips en hyperbool, de soort herkennen aan $Ax^2 + Cy^2 + Dx + Ey + F = 0$ (ook ontaard), een woord over de term in $xy$, en de poolvergelijking $r = \frac{p}{1 + e\cos\theta}$.

## Afbakening

- **Opgenomen buiten het strikte GO!-doel:** raaklijnen, normalen en spiegeleigenschappen (ze lossen de problemen van hoofdstuk 2 en 3 op), parametervergelijkingen en de poolvergelijking (KOV Complementair noemt cartesische, parameter- en poolvergelijkingen).
- **Weggelaten:** het draaien van assen om een term in $xy$ weg te werken (alleen vermeld, met een opdracht en een Koppel met matrices), projectieve meetkunde, kegelsneden in homogene coördinaten.
- **Notatie:** de richtlijn heet $l$, de afstand $d(P, l)$ (macro `\afst`). De parameter $p$ van een parabool is de afstand van het brandpunt tot de richtlijn, met de standaardvorm $x^2 = 2py$; in de poolvergelijking is $p = ed$, wat voor de parabool samenvalt.

## Oefeningen

De 194 oefeningen staan in `oefeningen/*.yaml`, per hoofdstuk (38, 39, 41, 39 en 37; 7 korte oefeningen per hoofdstuk, 8 in H2, en telkens 6 testvragen), met Start, korte oefeningen, Opdrachten op drie niveaus, Koppel en Test jezelf. Vijf opgaven hebben een kleine prent (beker, auto, hangbrug, komeet, biljart); de bron staat in `afbeeldingen/prenten/README.md` van de bron. Zie de README van Integralen en `Opmaak/oefeningenbank.py` voor de werkwijze.

## Eigen macro's

In `notatie.tex`: de grafiekmacro's van Integralen (`\rooster`, `\kromme`, `\naast`, `\figuren`, `metgrafiek` ...), en voor deze cursus `\ellips`, `\hyperbool`, `\hyperboolv`, `\parabool`, `\paraboolv`, `\brandpunt`, `\stip`, `\rechte`, `\afst`, en voor ruimtelijke figuren de stijl `kegel` met `\dubbelkegel`, `\snijvlak`, `\kegelsnede` en `\hyperboolsnede`.

## Maken

```
py -3.13 -P Opmaak/maak-pdf.py 4/Meetkunde/Kegelsneden
py -3.13 -P Opmaak/maak-pdf.py 4/Meetkunde/Kegelsneden --hoofdstuk 3
```

## Controle

Op 18 nov 2026 nagelezen: alle voorbeelden, figuren en oefeningen nagerekend, de antwoorden van de oefeningen ook met een SymPy-script (177 controles, waaronder de afgeronde getallen van planeetbanen, komeet van Halley, tunnel, koeltoren, onweer, satelliet en Ramanujan). Tweede versie (2 dec 2026): 620 controles met SymPy op alle antwoorden, uitwerkingen, voorbeelden, de theorie en de coördinaten van de figuren, geen fout antwoord. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. De leerkracht moet de opgaven nog nalezen.

## Tweede versie (2 dec 2026)

Herwerkt na een eerste controle (ontwerpregels, figuren, oefeningen nagerekend); wat er veranderde, staat in de [README van de bron](<../../../cursussen/Kegelsneden/README.md>). Kort: de leerplannoten met `\doelen[Complementair (III-WiCo-d)]{...}` (ze noemden de module krommen en meetkundige plaatsen, LPD 8-10, in plaats van de kegelsneden, LPD 4-7), de normaal uit LPD 6 erbij (een onderdeel in H2, een deelvraag en twee opdrachten) en de middellijn uit LPD 7 (een opdracht van niveau 3), drie bewijzen in het theoriekader, negen onderdelen die nu met een vraag beginnen, zeven figuren verbeterd (Dandelin, de spiegelfiguur van de parabool, de lichtvlek van `h1-o15`, labels), drie bijna lege pagina's minder. Handboek 73 pagina's (was 74), leerkrachtenversie 78, zelfstudie 91. 620 controles met SymPy: geen fout antwoord. Logs zonder fouten, `undefined`, `??` of Overfull boven 2 pt; geen 0 in *Fout? Herhaal*. Feedback van leerkrachten niet opgehaald (geen sleutel).

## Na te kijken

- Nalezen door een leerkracht, vooral de normaal en de nieuwe opdrachten (`h2-normaal`, `h2-o18` d, `h3-o22`, `h3-o23`, `h4-o21`); open feedback op axiomath.be is bij de tweede versie niet opgehaald (geen sleutel).
- **GO!-koppeling.** Sinds 2 dec 2026 koppelt `Ontwerp/doelen/go.yaml` (deel `rechtstreeks`) III-WiCo-d LPD 4-7 aan WD3_06.08.11: de GO!-versie toont dat nummer; de noten noemen daarna de subdoelen.
- Pagina's met veel wit zijn alleen nog het einde van een sectie of een Koppel en een test op een eigen pagina.
