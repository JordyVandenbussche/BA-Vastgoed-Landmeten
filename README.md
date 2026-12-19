# Landmeetkunde visueel

Interactieve visualisaties bij de bachelor Vastgoed – Landmeten (HOGENT), per vak gebundeld in één webpagina.

- Bovenaan kies je een vak, links verschijnen de visualisaties van dat vak, gegroepeerd per hoofdstuk.
- Een gevuld bolletje betekent dat de visualisatie klaar is, een leeg bolletje dat ze gepland is.
- Elke visualisatie heeft een eigen link, bijvoorbeeld `#bol-sinusregel`.

## Bekijken

Open de site via GitHub Pages, of open `index.html` rechtstreeks in een browser. Het is één bestand zonder build-stap; enkel het lettertype Overpass wordt van Google Fonts geladen.

## Huisstijl

De map `huisstijl/` bevat de huisstijl *Ba Vastgoed Landmeten*: HOGENT als basis (zwart op wit, Montserrat) met één eigen blauw en een zelf getekend woordmerk. Zie `huisstijl/README.md` voor logo-gebruik, kleuren en de kleurbetekenis in visualisaties; `tokens.css` bevat de kleuren als CSS-variabelen.

## Structuur

Alles staat in `index.html`:

- `mods`: de uitgewerkte visualisaties (HTML en tekencode per onderdeel).
- `vakken`: de vakken, hoofdstukken en geplande visualisaties met hun bronbestand.

Een nieuwe visualisatie toevoegen = een object toevoegen aan `mods` met hetzelfde `id` als in `vakken`.
