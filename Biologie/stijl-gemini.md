# De tekenstijl van Biologie, voor Gemini

Zo maak je met Gemini een prent in de stijl van `afbeeldingen/cel-blind.png` en `afbeeldingen/lichaam-blind.png`, maar realistischer. De opdracht is in het Engels, want daar volgen beeldmodellen ze meestal beter mee. **Nog niet uitgeprobeerd:** pas ze aan waar ze niet werkt, en zet de betere versie hier.

## Werkwijze

1. **Start een nieuw gesprek** en voeg `cel-blind.png` en `lichaam-blind.png` toe als voorbeeld van de stijl. Voeg nooit een figuur uit een handboek of van een website toe.
2. **Plak de stijl** hieronder, met daaronder **één onderwerp**.
3. **Verbeter in hetzelfde gesprek,** één ding per keer: *"Keep everything the same, but ..."*. Lukt het na vier of vijf keer niet, begin dan opnieuw.
4. **Kijk de prent na** met de lijst onderaan, naast een betrouwbare bron.
5. **Vraag nooit namen of letters in de prent.** Beeldmodellen schrijven ze vaak fout. Wij zetten de namen er zelf bij, in ons lettertype, met `naam` uit `tekeningen/weefsel.js`.

## De stijl (plak dit)

```text
Create a scientific illustration for a secondary school biology textbook (students aged 14 to 18).
Use the attached images as reference for the STYLE only: line, colour, light. Make the result more realistic than they are.

STYLE
- A hand-made scientific illustration: ink line with rich, painted colour. Clearly drawn, not a photograph, not a glossy 3D render, not a flat vector icon, not a cartoon.
- Thin, dark blue-grey outlines (#2F3842), slightly irregular as if drawn by hand. Outer contours a little thicker, inner details finer.
- Soft, natural colours with smooth gradients that give volume. Neighbouring parts differ in hue AND in brightness, so they stay distinct in a greyscale photocopy.
- One soft light source from the upper left. Small, moist highlights on living tissue; soft shadows only where one part lies on another.
- Every tissue has its own subtle surface texture: spongy lung, finely grained liver, fibrous muscle, folded brain.
- Cut surfaces are clearly recognisable: a clean edge that shows the layers in cross-section.

COMPOSITION
- The whole subject centred, seen straight on, with nothing cropped unless I say so.
- Pure white background (#FFFFFF): no frame, no scenery, no shadow on the background.
- Empty white margins left and right, each about one fifth of the width, for labels that we add later.
- Calm and uncluttered: every part can be recognised at 12 cm wide.

ACCURACY
- Scientific accuracy comes before beauty. Correct number, position, shape and connections of all parts.
- Leave out anything you are unsure about. Do not invent structures.
- Neutral and respectful: no blood, no gore, no recognisable person.

NEVER include text, letters, numbers, labels, arrows, leader lines, logos or signatures.

SUBJECT
```

## De onderwerpen (plak er één onder)

**1. Dierlijke cel** (verhouding 7 : 5)

```text
A generalised animal cell, cut open at the top like a bowl, seen slightly from above. Aspect ratio 7:5.
Show: a double-layered cell membrane at the cut edge, with a few membrane proteins; the cytoplasm with thin cytoskeleton fibres;
one large nucleus with nuclear pores, partly cut open to show the double nuclear envelope, thread-like chromatin and one nucleolus;
rough endoplasmic reticulum as folded sheets connected to the nuclear envelope, with small ribosomes on it;
smooth endoplasmic reticulum as branching tubes without ribosomes, continuous with the rough part;
one Golgi apparatus as a stack of curved flat sacs with small vesicles around it;
four mitochondria, two of them cut open to show the folded inner membrane;
a few lysosomes; free ribosomes; one pair of centrioles at right angles to each other, near the nucleus.
Do NOT show a cell wall, chloroplasts or a large central vacuole.
```

**2. Menselijk lichaam** (verhouding 9 : 8)

```text
The human body seen from the front: head, trunk and arms, fading softly to white at the hips. Aspect ratio 9:8.
An adult with a calm, neutral face, eyes closed, no hair, in anatomical position. The front of the neck, chest and abdomen is opened as one window;
its edge shows skin, a thin yellow fat layer, muscle and the cut ends of the ribs. The skull is opened to show both halves of the brain.
The person's RIGHT side is on the LEFT side of the image. Show:
larynx and trachea with cartilage rings; the right lung (left in the image) with three lobes, cut open to show the branching bronchi;
the left lung (right in the image) with two lobes; the heart between the lungs, its tip pointing to the lower right of the image,
with aorta, pulmonary artery and superior vena cava; the dome-shaped diaphragm under the lungs;
the large liver mostly on the left side of the image, with the gallbladder under it; the stomach on the right side of the image, connected to the oesophagus
and the duodenum; the spleen at the far right behind the stomach; the pancreas partly behind the stomach;
the large intestine framing the small intestine: rising on the left side of the image, crossing under the stomach, descending on the right;
the appendix at the lower left; the bladder at the bottom centre. Do not show genitals.
```

**3. Een nieuw onderwerp:** beschrijf het op dezelfde manier. Eerst wat je ziet, van waar en in welke verhouding. Dan elk onderdeel met plaats, aantal en verbinding, telkens met *left/right side of the image*. Dan wat er niet op mag.

## Nakijken

- **Klopt het?** Tel de onderdelen, volg elke buis van begin tot eind, en controleer links en rechts. Beeldmodellen maken overtuigende fouten: een darm die nergens begint, een extra longkwab, een aorta uit de verkeerde kamer.
- **Past het bij de rest?** Leg ze naast onze eigen prent: zelfde lijn, licht en witte achtergrond.
- **Is het bruikbaar?** Bekijk ze op 12 cm breed en in grijs, en kijk of er geen letters in staan.
- **Een leerkracht biologie** kijkt elke prent na voor ze in een boek komt.

## Bewaren

Zet een goede prent in `afbeeldingen/`, met `-gemini` in de naam (bv. `cel-gemini.png`). Vermeld in `README.md` dat ze met Gemini gemaakt is, met het model, de datum en de volledige opdracht. Laat een watermerk staan.
