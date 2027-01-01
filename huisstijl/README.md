# Ba Vastgoed Landmeten

De huisstijl voor Jordy Vandenbussches studiewerk in de bachelor Vastgoed – Landmeten aan HOGENT: de visualisatie-app, verslagen, samenvattingen en presentaties.

**Uitgangspunt:** de HOGENT-huisstijl is de basis (zwart op wit, Montserrat, sober en vet). Daarbij komen één huiskleur, `blauw`, en een eigen woordmerk.

## Principes

- **HOGENT eerst.** Wit papier, zwarte tekst, Montserrat. Bij twijfel: soberder.
- **Eén huiskleur.** `blauw` draagt de identiteit. Andere kleuren hebben een vaste betekenis en zijn geen decoratie.
- **Kleur betekent iets.** In tekeningen betekent een kleur altijd hetzelfde (zie *Kleur in visualisaties*).
- **Getallen zijn gereedschap.** Coördinaten en aflezingen staan in de mono-letter (`num`), met vaste cijferbreedte, zodat kolommen uitlijnen.
- **Nederlands, kort, onpersoonlijk.** "Sleep punt C" en "De kaarthoek wordt gemeten vanaf het noorden", zonder "je" of "jouw".
- **Uitleg bij elke visual.** Bovenaan de rechterkolom staat "Hoe het werkt" met daaronder de bediening. Geen verwijzingen naar cursusbestanden, slides of hoofdstukken.

## Woordmerk

**βa vastgoed landmeten**, met daaronder **Jordy Vandenbussche**. "Ba" staat voor bachelor; de B is een β waarvan de stok doorloopt tot onder de naam, als een meetbaak die rechtop staat.

De letters zijn geen bestaand lettertype maar zelf getekend volgens vaste bouwregels:

- één lijndikte, recht afgesneden uiteinden;
- kommen rond aan de linkerkant en recht in een stok aan de rechterkant (a, c, d, e, g; gespiegeld bij b);
- bogen bovenaan afgerond rechtsboven (n, m, h, r), onderaan linksonder (u, y); l, t en J krijgen een afgerond voetje;
- waar een lijn een stok raakt, blijft de hoek vierkant.

| Variant | Gebruik |
| --- | --- |
| `woordmerk` | Kop van de app, titelblad van verslagen en presentaties. |
| `beeldmerk` (βa) | Klein formaat: favicon, app-icoon, hoek van een dia. |

- Blauw (#1e32be) op licht, wit op `blauw` of op donker. SVG voor drukwerk en grote formaten.
- Vrije ruimte rond het merk: minstens de hoogte van de "a".
- Niet vervormen, geen letters vervangen door een lettertype, geen andere kleuren dan blauw, wit of `ink`.
- **Samen met HOGENT:** het eigen woordmerk staat links, het officiële HOGENT-logo rechts, ongewijzigd, zwart (of wit op donker), ongeveer even hoog als het woordmerk.

## Kleur

| Token | Licht | Donker | Rol |
| --- | --- | --- | --- |
| `paper` | #ffffff | #0b0d14 | Achtergrond |
| `paper-2` | #f4f5f8 | #161a26 | Panelen, zijbalk |
| `line` | #d9dce3 | #2c3244 | Haarlijnen, raster |
| `ink` | #040707 | #f3f4f7 | Tekst, HOGENT-zwart |
| `ink-muted` | #555b66 | #a7aebc | Bijschriften |
| `blauw` | #1e32be | #8e9bff | Huiskleur |
| `op-blauw` | #ffffff | #0b0d14 | Tekst op blauw |
| `blauw-tint` | #e8ebfa | #1c2353 | Selectie, uitgelicht |
| `hogent-cyaan` | #3caae9 | #3caae9 | Accent uit het HOGENT-sjabloon (enkel vlakken en lijnen) |
| `cyaan-tekst` | #0b6fa8 | #6cc4f2 | Tekstvariant van het cyaan |
| `meetrood` | #d7261e | #ff6b5e | Fout, sluitfout |
| `controle` | #1e7d46 | #4cc283 | Gecontroleerd, OK |

Alle tekstkleuren halen minstens 4,5:1 op `paper` en `paper-2`, in beide thema's. `hogent-cyaan` haalt dat op licht niet (2,6:1): gebruik het daar nooit voor tekst, wel `cyaan-tekst`.

### Kleur in visualisaties

| Kleur | Betekenis | Voorbeeld |
| --- | --- | --- |
| `ink` | Gegeven, vast | Gekende punten, basislijn, de driehoek zelf |
| `blauw` | Gemeten of berekend, het onderwerp | Hoogte h, kaarthoek, het nieuwe punt |
| `hogent-cyaan` / `cyaan-tekst` | Hulp: assen, projecties, tweede grootheid | Assenstelsel, loodlijn, tweede reeks |
| `meetrood` | Fout of afwijking | Sluitfout, collimatiefout, uitschieter |
| `controle` | Klopt, binnen tolerantie | Sluitfout onder de toegelaten fout |
| `ink-muted` + `line` | Achtergrond | Raster, hulplabels |

Versleepbare punten zijn gevulde blauwe cirkels van 14px met een witte rand van 2px.

### Projectietekeningen (cilinder, azimutaal, kegel, bol)

Deze kleuren en lijndiktes gelden voor alle projectievisualisaties. Ze staan op één plaats: het blok `--vis-*` bovenaan `index.html` (in de eerste `:root`-regel), en dezelfde waarden in `tokens.json` (groep *visualisatie*) en `tokens.css`. Pas je een waarde aan in `index.html`, dan volgen alle tekeningen.

| Variabele | Waarde (licht) | Dikte | Betekenis |
| --- | --- | --- | --- |
| `--vis-aarde` | #a9bdec, transparantie `--vis-aarde-alfa` 0,07 | rand `--vis-w-aarde` 1,2 | de aarde, zeer licht en doorzichtig |
| `--vis-evenaar` | #8a8f99 | `--vis-w-evenaar` 1,6 | evenaar, grijs en iets dikker dan de parallellen; loopt in zijaanzichten door |
| `--vis-evenaarsvlak` | #9aa0aa, transparantie 0,14 | – | evenaarsvlak in 3D, lichtgrijs en doorzichtig |
| `--vis-as` | `ink` | `--vis-w-as` 1 | noord-zuidas, dun gestippeld |
| `--vis-pool` | `ink` | – | NP, ZP, middelpunt O en projectiepunt |
| `--vis-vlak` | `ink` | `--vis-w-vlak` 1,6 | projectievlak: vlak, cilinderwand, kegelmantel |
| `--vis-raak` | `meetrood` | `--vis-w-raak` 2,4 | raak- en snijlijnen (schaalfactor 1) |
| `--vis-toon` | `blauw` | `--vis-w-toon` 1,8 | wat geprojecteerd wordt: boog, koorde, straal naar P, r of y |
| `--vis-straal` | `blauw` | `--vis-w-straal` 1,1, gestippeld | projectielijnen |
| (hoekbogen) | `blauw` | `--vis-w-hoek` 1,4 | hoeken φ, D, D/2 |
| `--vis-punt` | `blauw` | – | P en P′ |
| `--vis-meridiaan0` | `ink` | `--vis-w-meridiaan` 1,4 | centrale meridiaan λ₀: zwart, zoals de evenaar |
| `--vis-meridiaan` | #1e8f4e | `--vis-w-meridiaan` 1,4 | meridiaan λ van P: groen |
| `--vis-parallelbeeld` | #8fd0f2 (licht cyaan) | `--vis-w-raster` 0,6 (ook parallel van P) | beelden van de parallellen op vlak, cilinder of kegel |
| (boog Δλ) | `cyaan-tekst` | `--vis-w-boog` 1,2 | de boog langs de parallel van P tussen λ₀ en λ |

Het raster op de aarde (overige meridianen en parallellen) is `line`, met dikte `--vis-w-raster` 0,6: dezelfde variabele als alle cyaanlijnen, zodat ze altijd even dun zijn. Lijnen binnen de bol (stralen, stralen naar P, koorde) worden volledig getekend, omdat de aarde transparant is; enkel lijnen op de achterkant van het boloppervlak zijn gestippeld en vager.

### Tekenkleuren per onderwerp

Sommige tekeningen tonen drie tot zes grootheden naast elkaar. Daarvoor zijn er zes tekenkleuren, `--tk-*` bovenaan `index.html` (in de eerste `:root`-regel), met dezelfde waarden in `tokens.json` (groep *tekenkleuren*) en `tokens.css`.

| Variabele | Licht | Donker |
| --- | --- | --- |
| `--tk-blauw` | #1e32be | #8e9bff |
| `--tk-rood` | #9e0301 | #ff2f16 |
| `--tk-groen` | #045634 | #75f77e |
| `--tk-oranje` | #a65f00 | #e7a375 |
| `--tk-paars` | #983ce9 | #be48ff |
| `--tk-magenta` | #b52c92 | #f378b7 |

Binnen een onderwerp heeft een kleur overal dezelfde betekenis:

| Onderwerp | blauw | rood | groen | oranje | paars | magenta |
| --- | --- | --- | --- | --- | --- | --- |
| Goniometrie | cos | sin | tan | | | cotan |
| Discriminant | b | | c | a | | |
| Stralen | straal 1 | | straal 2 | straal 3 | beeld | |
| Hemelsfeer | hemelequator | hemelas | horizon, h | verticaal, z | lokale meridiaan, A | ster, δ |
| Waterpassing | H_B, vizierlijn | | h_a | h_b | | |
| Kaarthoek | β, nieuwe zijde | | β − 200 | φ vorig | φ nieuw | |

Alle zes halen minstens 4,5:1 op `paper` en `paper-2`, in beide thema's. Kleur is nooit de enige drager: elke lijn, hoek en maat krijgt ook een label. `meetrood` blijft voor fouten en voor de sleepgreep.

## Typografie

- **Montserrat** (Google Fonts), de letter van HOGENT, voor alle tekst. Titels in 800 of 700, tekst in 400, labels in 600.
- **JetBrains Mono** (Google Fonts) voor getallen: coördinaten, aflezingen, resultaten.
- De eigen letterbouw van het woordmerk is enkel voor het merk, niet voor lopende tekst.
- Stijlen: `display` 48/52, `h1` 34/38, `h2` 24/30, `h3` 18/24, `body` 16/26, `small` 14/20, `label` 13/16, `num` 14/20.
- Hoeken in **gon** tonen met "gon", graden met "°". Decimale komma in tekst.

In Word: Montserrat 9 pt voor tekst en Kop 1 vet 20 pt, zoals het HOGENT-sjabloon `Sjabloon.dotx`.

## Ruimte en vorm

- Ruimte in stappen van `space-1` (4px) tot `space-6` (64px); `space-3` (16px) is de basisstap.
- Hoeken: `radius-md` (8px) voor knoppen en kaarten; `radius-pill` voor statusbadges.
- Geen schaduwen en geen kleurverlopen: vlakken en haarlijnen, zoals een kaart of een meetplan.

## Iconografie

Er zijn nog geen eigen iconen. Gebruik waar nodig eenvoudige lijniconen in `ink` of `blauw`, 1,5px lijn, en liever een woord dan een icoon.

## Bronnen

- HOGENT: logo (positief en negatief, RGB) en het Word-sjabloon `Sjabloon.dotx` uit de map *3. Sjablonen* (Montserrat, accent #3caae9).

De map `logos/` bevat het woordmerk en beeldmerk als SVG en PNG, plus de scripts (`glyphs.py`, `compose.py`) waarmee de letters getekend zijn.
