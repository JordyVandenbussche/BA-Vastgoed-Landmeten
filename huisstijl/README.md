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
| `blauw` | Gemeten of berekend, het onderwerp | Hoogte h, het nieuwe punt |
| `hogent-cyaan` / `cyaan-tekst` | Hulp: projecties, tweede grootheid | Loodlijn, tweede reeks |
| `meetrood` | Fout of afwijking | Sluitfout, collimatiefout, uitschieter |
| `controle` | Klopt, binnen tolerantie | Sluitfout onder de toegelaten fout |
| `ink-muted` + `line` | Achtergrond | Raster, hulplabels |

Versleepbare punten zijn gevulde blauwe cirkels van 14px met een witte rand van 2px.

### Lijnstijl: fijn en elegant

Geldt voor alle tekeningen in de app. De boldriehoek (`parallel-vs-grootcirkel`) is het voorbeeld.

- Dunne lijnen, veel wit. Een lijn valt op door haar kleur en label, niet door haar dikte.
- `setupCanvas` maakt elke lijn boven 1 px vanzelf fijner: getekend = 1 + (dikte − 1) · `--vis-fijn`. Dus 2 wordt 1,4 en 4 wordt 2,2. De diktes in deze tabellen en in de code zijn de waarden vóór die stap. De rangorde dik–dun blijft.
- Vaste punten hebben een straal van 3 tot 4,5 px. Enkel een versleepbaar punt is groter (14 px doormeter).
- Vlakken zijn doorzichtig (5 tot 15 %).
- Is de dikte zelf een gegeven, zoals bij de kansboom, zet dan `ctx.ruw = true` rond het tekenen.
- Teken je in SVG of CSS, neem dan hoogstens 2,6 px voor het accent en 1 tot 1,4 px voor de rest.

### Vaste kleur per begrip, over alle vakken

Een begrip heeft op elke pagina dezelfde kleur, ook als het in een ander vak een andere naam krijgt. De Y-as van een kaart wijst naar het noorden zoals de aardas, en de X-as loopt naar het oosten zoals de evenaar.

| Begrip | Kleur | Variabele | In code | Op de bol | Aan de hemel | In het kaartvlak |
| --- | --- | --- | --- | --- | --- | --- |
| Noord-zuid | zwart | `--vis-as`, `--vis-pool` | `k.as` | aardas, NP, ZP | hemelas, hemelpolen | Y-as, noordpijl, ΔY |
| Oost-west | blauw | `--vis-evenaar` | `--tk-blauw` | `--vis-w-evenaar` 1,6 | evenaar, iets dikker dan de parallellen; loopt in zijaanzichten door |
| Aarde | lichtblauw, doorzichtig | `--vis-aarde` | `AB(…)` | bol, ellipsoïde, doorsnede | kleine aarde in het midden | – |
| Breedte | oranje | `--vis-breedte` | `k.fi` | φ, straal naar P | φ | – |
| Verticaal | oranje | `--vis-verticaal` | `k.ve` | normaal | zenit, nadir, z | – |
| Lengte | groen | `--vis-lengte`, `--vis-meridiaan` | `k.la`, `k.mp` | λ, Δλ, meridiaan van P | lokale meridiaan | Θ, θ op de waaier |
| Nulmeridiaan | zwart | `--vis-meridiaan0` | `k.m0` | λ₀, Greenwich | Greenwich | λ₀ |
| Vanaf de pool | paars | `--vis-poolafstand` | `k.pa` | D = 90° − φ | – | – |
| Hoek vanaf het noorden | paars | `--vis-noordhoek` | `k.nh` | koers β | azimut A | kaarthoek, zijde (d, ℓ) die erbij hoort |
| Kortste weg | paars | `--vis-grootcirkel` | `k.gc` | d, orthodroom | – | – |
| Horizon | cyaan | `--vis-horizon` | `k.hz` | horizon van de waarnemer | hemelhorizon, h | – |
| Ster | magenta | `--vis-ster` | `k.st` | – | ster, δ, GHA | – |
| Loxodroom | magenta | `--vis-loxodroom` | `k.lx` | loxodroom | – | loxodroom |
| Zon | geel, stralen oranje | `--vis-zon` | `k.zo` | zonlicht | zon, baan | – |
| Raak- en snijlijn, d_parr | rood | `--vis-raak`, `--tk-rood` | `k.raak`, `k.tr` | schaal 1, d_parr | – | schaal 1 |

Regels:

1. Gebruik in een tekening de naam van het begrip (`k.ev`), nooit de kleur (`k.tb`). Zo wijzig je een kleur op één plaats.
2. Twee kaarthoeken in één tekening: de gezochte is paars, de gekende oranje.
3. Een versleepbaar punt is blauw en het is altijd een stip, nooit een lijn.
4. Uitzonderingen, omdat de kleur daar iets anders moet onderscheiden: de goniometrische cirkel (eigen kleuren van Jordy voor sin, cos, tan en cotan), Helmert (stelsel 1 blauw, stelsel 2 zwart) en het bovenaanzicht van de azimutale projectie (x loopt daar langs λ₀, niet naar het oosten).

### Projectietekeningen (cilinder, azimutaal, kegel, bol)

Deze kleuren en lijndiktes gelden voor alle projectievisualisaties. Ze staan op één plaats: het blok `--vis-*` bovenaan `index.html` (in de eerste `:root`-regel), en dezelfde waarden in `tokens.json` (groep *visualisatie*) en `tokens.css`. Pas je een waarde aan in `index.html`, dan volgen alle tekeningen.

| Variabele | Waarde (licht) | Dikte | Betekenis |
| --- | --- | --- | --- |
| `--vis-aarde` | #a9bdec, transparantie `--vis-aarde-alfa` 0,07 | rand `--vis-w-aarde` 1,2 | de aarde, zeer licht en doorzichtig |
| `--vis-evenaar` | `--tk-blauw` | `--vis-w-evenaar` 1,6 | evenaar, iets dikker dan de parallellen; loopt in zijaanzichten door |
| `--vis-evenaarsvlak` | `--tk-blauw`, transparantie 0,06 | – | evenaarsvlak in 3D, doorzichtig |
| `--vis-as` | `ink` | `--vis-w-as` 1 | noord-zuidas, dun gestippeld |
| `--vis-pool` | `ink` | – | NP, ZP, middelpunt O en projectiepunt |
| `--vis-vlak` | `ink` | `--vis-w-vlak` 1,6 | projectievlak: vlak, cilinderwand, kegelmantel |
| `--vis-raak` | `meetrood` | `--vis-w-raak` 2,4 | raak- en snijlijnen (schaalfactor 1) |
| `--vis-toon` | `blauw` | `--vis-w-toon` 1,8 | wat geprojecteerd wordt: boog, koorde, straal naar P, r of y |
| `--vis-straal` | `blauw` | `--vis-w-straal` 1,1, gestippeld | projectielijnen |
| (hoekbogen) | per begrip | `--vis-w-hoek` 1,4 | φ oranje, D en D/2 paars |
| `--vis-punt` | `blauw` | – | P en P′ |
| `--vis-meridiaan0` | `ink` | `--vis-w-meridiaan` 1,4 | centrale meridiaan λ₀: zwart |
| `--vis-meridiaan` | `--tk-groen` | `--vis-w-meridiaan` 1,4 | meridiaan λ van P: groen |
| `--vis-parallelbeeld` | #8fd0f2 (licht cyaan) | `--vis-w-raster` 0,6 (ook parallel van P) | beelden van de parallellen op vlak, cilinder of kegel |
| (boog Δλ) | `--vis-lengte` | `--vis-w-boog` 1,2 | de boog langs de parallel van P tussen λ₀ en λ |
| (alle lijnen) | – | `--vis-fijn` 0,4 | hoe fijn lijnen boven 1 px getekend worden, zie *Lijnstijl* |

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

Aarde, hemel en kaartvlak volgen *Vaste kleur per begrip*. Voor de andere onderwerpen geldt:

| Onderwerp | blauw | rood | groen | oranje | paars | magenta |
| --- | --- | --- | --- | --- | --- | --- |
| Goniometrie | cos | sin | tan | | | cotan |
| Discriminant | b | | c | a | | |
| Stralen | straal 1 | | straal 2 | straal 3 | beeld | |
| Waterpassing | H_B, vizierlijn | | h_a | h_b | | |
| Kaarthoek | β, nieuwe zijde | | β − 200 | φ vorig | φ nieuw (hoek vanaf het noorden) | |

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
