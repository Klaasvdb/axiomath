# Limieten en afgeleiden: handboek

Cursus voor pakket 4 (B+S''), leerplandoelen 26-30, volgens de [ontwerpregels](../../../../../Ontwerp/ontwerpregels.md). De opmaak en de bouwscripts zijn gedeeld: zie [Opmaak/README.md](../../../../../Opmaak/README.md). Alle opgaven, contexten en figuren zijn eigen werk.

**Bron:** de hoofdstukken, oefeningen, `notatie.tex` en afbeeldingen staan één keer voor alle pakketten in [cursussen/Limieten en afgeleiden/](<../../../cursussen/Limieten en afgeleiden/>). Wat maar voor sommige pakketten geldt, staat daar in `\alleenvoor` (zie [Opmaak/pakketten.py](<../../../../../Opmaak/pakketten.py>)). Deze map kiest de hoofdstukken in `handboek.tex`. De oefenbundel (sinds 15 dec 2026) staat in de bron; wat erin staat en wat na te kijken is, staat in de [README van de bron](<../../../cursussen/Limieten en afgeleiden/README.md>).

| Hoofdstuk | Bestand | Leerplan | Status |
|---|---|---|---|
| 1. Limieten en continuïteit | `hoofdstukken/01-limieten.tex` | LPD 26-30 | tweede versie, nog na te lezen |
| 2. De afgeleide | `hoofdstukken/02-afgeleide.tex` | LPD 26-30 | tweede versie, nog na te lezen |
| 3. De kettingregel | `hoofdstukken/03-kettingregel.tex` | LPD 26-30 | tweede versie, nog na te lezen |
| 4. Toepassingen van afgeleiden | `hoofdstukken/04-toepassingen.tex` | LPD 26-30 | tweede versie, nog na te lezen |

De verdeling van de leerstof over de afzonderlijke doelen 26 tot 30 is nog na te kijken met de leerplantekst.

**Tweede versie** (2 december 2026): ontwerpregels, figuren en oefeningen nagerekend. De bron had toen geen eigen README; wat veranderde, staat hier. Het handboek telt 92 pagina's (was 94), de leerkrachtenversie 100 en de zelfstudieversie 102. Behouden en mee nagekeken: de drie schetsen bij de tekenwissel van $f'$ en de sectie over de regel van de l'Hôpital (1 dec 2026).

- **Ontwerpregels.** Elke sectie begint nu met een vraag (1.2, 1.3, 1.4, 2.2, 2.4, 3.2, 3.3, 4.2, 4.3, 4.4); *Afgeleide van de sinus* begon met een kader. H4: het voorbeeld bij l'Hôpital met twee limieten is gesplitst in twee voorbeelden (`vb:h4-hopital` en `vb:h4-hopital-twee`), en de waarschuwing over $\frac{\sin x}{x}$ spreekt de voorbeelden en opdrachten niet meer tegen: de regel mag niet dienen om $\lim \frac{\sin x}{x} = 1$ te *bewijzen* (cirkelredenering), wel om ermee te rekenen. De vraag aan het begin van 4.1 (*ligt de grootste waarde van $10x - x^3$ in 2?*) kreeg een antwoord, als deelvraag d van `h4-stijgen`. De noot bij l'Hôpital begint met `\doelen`. Notatie: $\lim_{x \to 0^+}$ werd `\limr{x}{0}` (`h4-o29`).
- **Oefeningen.** Nagerekend met SymPy: 87 limieten en 135 afgeleiden automatisch uit de LaTeX van opgave en antwoord, de rest (afgeronde waarden, contexten, extrema, raaklijnen, tabellen in de leerstof) met een eigen berekening. Geen fout antwoord gevonden. Verbeterd: de uitwerking van `h1-o9` (om $0{,}46$ te besluiten is $g(0{,}455)$ nodig), een tikfout in `h1-o27`, de halveermethode in voorbeeld 18 en `h1-continu` (begint nu bij een interval). Testvraag `h3-t6` gebruikte hetzelfde model als het probleem van H3 ($50(1 - \e^{-0{,}2t})$): nu $60(1 - \e^{-0{,}25t})$. Korte oefeningen: `h1-continu` en `h1-tws` vroegen twee keer naar $\frac1x$ en de tussenwaardestelling (al in de leerstof en in `h1-o22`); de deelvraag over een punt ernaast staat nu bij `h1-continupunt`, `h1-o22` c vraagt naar een tussenliggende waarde. Geen id's gewijzigd.
- **Figuren.** De getallen op de assen staan wit omrand bovenop (krommen liepen erdoor), vier krommen liepen buiten hun rooster (de hyperbolen in 1.3, grafiek A van `h1-o15`, voorbeeld 3 van H4), en de grafiek bij `h1-o23` loopt verder naar de asymptoot.
- **Bladspiegel.** Geen sectiekop of tabel alleen onderaan meer (*Maximum of minimum?*, *Overzicht* in H3), geen pagina met één korte oefening (`h4-interval`), voorbeeld 18 past op één pagina.

## Na te kijken

- **Tweede versie:** nog na te lezen door een leerkracht; de feedback van leerkrachten op axiomath.be is niet opgehaald (geen sleutel).
- **Pagina's met veel wit** op het einde van een sectie (19, 35, 45, 55, 60) of van de Opdrachten (29, 72, 92): elke sectie begint op een nieuwe pagina. Oplossen vraagt kortere voorbeelden of een andere volgorde.
- **Leerplandoelen:** alle noten verwijzen naar LPD 26-30 samen; de verdeling per doel is nog na te kijken (zie hierboven). Ook na te gaan: of de regel van de l'Hôpital in de KOV-versie blijft (een extra) of alleen voor GO! nodig is.
- **Opdrachten H1:** de korte oefeningen `h1-continu` en `h1-tws` zijn korter geworden; kijk of er genoeg oefening is op de tussenwaardestelling (`h1-o22`, `h1-o9`, `h1-o27`, test `h1-t8`).

## PDF's

De PDF's staan niet in git maar bij de [release](https://github.com/Klaasvdb/axiomath/releases/tag/v0.3-uitgebreide-theorie):

- [Handboek](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Limieten-en-afgeleiden-handboek.pdf)
- [Handboek, numerieke oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Limieten-en-afgeleiden-handboek-numerieke-oplossingen.pdf)
- [Handboek, uitgewerkte oplossingen](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Limieten-en-afgeleiden-handboek-uitgewerkte-oplossingen.pdf)
- [Leerkracht](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Limieten-en-afgeleiden-leerkracht.pdf)
- [Zelfstudie](https://github.com/Klaasvdb/axiomath/releases/download/v0.3-uitgebreide-theorie/p4-Limieten-en-afgeleiden-zelfstudie.pdf)

## Maken

```
python Opmaak/maak-pdf.py "4/Analyse/Limieten en afgeleiden"
python Opmaak/maak-pdf.py "4/Analyse/Limieten en afgeleiden" --versie oefenbundel
```

De tweede regel bouwt alleen de oefenbundel: `oefenbundel.pdf` (door elkaar), `oefenbundel - gesorteerd.pdf` en `oefenbundel - antwoorden.pdf`.

## Afbakening

- **Hoofdstuk 1:** limietbegrip (informeel en met $\varepsilon$-$\delta$, met bewijzen van de rekenregels), linker- en rechterlimiet, rekenregels, onbepaalde vormen $\frac00$ en $\frac{\infty}{\infty}$, asymptoten als limieten, continuïteit en de tussenwaardestelling.
- **Hoofdstuk 2:** differentiequotiënt, afgeleide in een punt, raaklijn, ogenblikkelijke snelheid, afgeleide functie, machtregel (bewijs voor gehele exponenten en voor $\frac12$, voor elke reële exponent bij $x > 0$ in hoofdstuk 3), de vier rekenregels met bewijs, afleidbaar en continu.
- **Hoofdstuk 3:** kettingregel (aannemelijk gemaakt), afgeleiden van $\sin$, $\cos$, $\tan$ (met bewijs, behalve $(\e^x)' = \e^x$), $\e^x$, $a^x$, $\ln x$, $\log_a x$.
- **Hoofdstuk 4:** stijgen, dalen en extrema met de tekentabel van $f'$, holheid en buigpunten met $f''$, de regel van de l'Hôpital (sectie 3, sinds 1 dec 2026: een extra bij KOV, verplicht bij GO! WD3_06.08.28; met korte oefening h4-hopital en opdrachten h4-o28 tot h4-o31, geen testvraag), optimaliseren (weide, blik, doos, redder).
- **Hol en bol:** hol is $\cup$ (zoals een dalparabool), bol is $\cap$. Er bestaan andere afspraken; het boek koppelt de woorden telkens aan de figuur.
- Integralen staan in een aparte cursus.

## Eigen macro's

Zoals in Algemene functies (`\R`, `\dom`, `\tekentabel`, `\kromme`, `\rooster`, ...); daarnaast `\e`, `\Z`, en `\limr`, `\liml` zoals in Integralen.

## Controle

Alle limieten, afgeleiden, extrema en buigpunten zijn nagerekend met SymPy, de contexten (blik, doos, redder, afkoeling) ook numeriek. Op 2 december 2026 alles opnieuw nagerekend en elke pagina bekeken (zie de tweede versie hierboven). Bewijzen en uitlegvragen zijn nagelezen, niet machinaal gecontroleerd. Niet getest: de afdruk op de schoolkopieerder en het gebruik in de klas. Geen prenten.
