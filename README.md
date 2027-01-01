# Landmeetkunde visueel

Interactieve visualisaties bij de bachelor Vastgoed – Landmeten (HOGENT), per vak gebundeld in één webpagina.

- Bovenaan kies je een vak, links verschijnen de visualisaties van dat vak, gegroepeerd per hoofdstuk.
- Een gevuld bolletje betekent dat de visualisatie klaar is, een leeg bolletje dat ze gepland is.
- Elke visualisatie heeft een eigen link, bijvoorbeeld `#bol-sinusregel`.

## Bekijken

Open de site via GitHub Pages, of open `index.html` rechtstreeks in een browser. Er is geen build-stap. De visualisaties zitten in dat ene bestand; enkel de lettertypes Montserrat en JetBrains Mono worden van Google Fonts geladen. Het tabblad Kaart heeft daarnaast de map `kaart/` en een internetverbinding nodig.

## Huisstijl

De map `huisstijl/` bevat de huisstijl *Ba Vastgoed Landmeten*: HOGENT als basis (zwart op wit, Montserrat) met één eigen blauw en een zelf getekend woordmerk. Zie `huisstijl/README.md` voor logo-gebruik, kleuren en de kleurbetekenis in visualisaties; `tokens.css` bevat de kleuren als CSS-variabelen.

## Bediening

- De kop heeft twee rijen. Bovenaan staan logo, vaknaam en zoekveld. De tabbalk met de vakken klapt open als je met de muis over de vaknaam gaat (op een tablet: tikken); met "Vastzetten" blijft hij open. De zijbalk links met de visualisaties staat standaard ingeklapt tot een strip aan de linkerrand en schuift open als je erover gaat (of op ☰ tikt); met "Vastzetten" blijft hij staan.
- De bedieningskolom rechts (knoppen, formules, tabel) staat standaard open. Met "Losmaken" klapt ze in tot een strip aan de rechterrand die openschuift als je erover gaat.
- De projectiepagina's (cilindrisch, azimutaal, kegel) tonen drie gekoppelde aanzichten: 3D, zijaanzicht en kaart. Wat je in één aanzicht versleept, beweegt mee in de andere. De grijze balkjes tussen de vakken zijn versleepbaar (dubbelklik zet terug), het vergrootglas maakt een vak groot en "Volledige breedte" verbergt beide zijbalken.
- De waterpassing (`#waterpassing-taw`) toont één slag, het traject en het kijkerbeeld. Sleep het toestel: de hoogte van punt B blijft gelijk.
- De kaarthoek (`#kaarthoek-nieuw-punt`) toont in vier stappen hoe je van de vorige kaarthoek naar die van een nieuw punt gaat, in gon of graden.
- Wiskunde en fysica: `#merkwaardige-getallen`, `#discriminant`, `#afgeleide`, `#spiegels` en `#lenzen`. In elke tekening kun je slepen of stap voor stap gaan.
- Astronomie: `#sterrendag-zonnedag`, `#hemelsfeer` (de oude link `#hemelbol` blijft werken), `#plaatselijke-coordinaten` en `#culminatie-zon`. De 3D-figuren draai je door te slepen.
- `#helmert` toont de zeven parameters apart en rekent de volledige keten BD72 → ETRS89. `#orthodroom-loxodroom` toont één loxodroom op de bol en op zes kaarten.
- De familieboom (`#erfrecht`) is klikbaar: een kaart toont het pad en de graad, † zet iemand op overleden. Met Tab, de pijltjes en Enter werkt ze ook zonder muis.

## Kaart

Het tabblad **Kaart** (`#kaart`) legt historische kaarten naast de kaart van nu.

- **Tijdlijn** onderaan: een oude kaart blijft staan tot de volgende begint. Helemaal rechts zie je enkel de onderlaag. ▶ speelt de jaren af (1 tot 25 jaar per seconde), ‹ en › gaan een jaar terug of verder.
- **Noordpijl**: draait mee met de kaart; klikken zet het noorden terug boven. **Lagen uit** zet alles boven de onderlaag uit en daarna weer aan.
- **Schuifbalk**: links de oude kaart, rechts de onderlaag.
- **Kaartlagen** rechts, gesorteerd op datum en te verbergen met de knop bovenaan. ▽ opent de transparantie van een laag.
- **Onderlaag**: OpenStreetMap, OpenHistoricalMap (toont enkel wat in het gekozen jaar bestond), GRB, luchtfoto of NGI.
- **Eigen diensten**: plak het adres van een WMTS, WMS, WFS of `{z}/{x}/{y}`-dienst en kies een laag. De dienst moet toegang vanuit een webpagina toelaten (CORS).
- Klik op de kaart voor de coördinaten in Lambert 72, Lambert 2008 en WGS84.

Bestanden: `kaart/lagen.js` (de vaste lagen, één regel per laag), `kaart/kaart.js`, `kaart/kaart.css` en `kaart/lib/` met OpenLayers 10.11.0 (BSD-2) en proj4js 2.23.1 (MIT), ongewijzigd overgenomen van npm.

## Structuur

De visualisaties staan in `index.html`:

- `mods`: de uitgewerkte visualisaties (HTML en tekencode per onderdeel).
- `vakken`: de vakken, hoofdstukken en geplande visualisaties.
- `UITLEG`: per visualisatie "Hoe het werkt" en de bediening, bovenaan in de rechterkolom.

Een nieuwe visualisatie toevoegen = een object toevoegen aan `mods` met hetzelfde `id` als in `vakken`, plus een uitleg in `UITLEG`.
