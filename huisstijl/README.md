# Ba Vastgoed Landmeten

De huisstijl voor Jordy Vandenbussches studiewerk in de bachelor Vastgoed – Landmeten aan HOGENT: de visualisatie-app, verslagen, samenvattingen en presentaties.

**Uitgangspunt:** de HOGENT-huisstijl is de basis (zwart op wit, Montserrat, sober en vet). Daarbij komen één huiskleur, `blauw`, en een eigen woordmerk. Kleur en letterbouw komen uit een logo dat Jordy eerder zelf ontwierp; dat logo is enkel een stijlvoorbeeld, de naam wordt niet gebruikt.

## Principes

- **HOGENT eerst.** Wit papier, zwarte tekst, Montserrat. Bij twijfel: soberder.
- **Eén huiskleur.** `blauw` draagt de identiteit. Andere kleuren hebben een vaste betekenis en zijn geen decoratie.
- **Kleur betekent iets.** In tekeningen betekent een kleur altijd hetzelfde (zie *Kleur in visualisaties*).
- **Getallen zijn gereedschap.** Coördinaten en aflezingen staan in de mono-letter (`num`), met vaste cijferbreedte, zodat kolommen uitlijnen.
- **Nederlands, kort, met je.** "Sleep punt C", niet "De gebruiker kan punt C verslepen."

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
- Stijlvoorbeeld: Jordy's eerdere logo-ontwerp (groep *Stijlvoorbeeld*), waaruit de kleur (#1e32be) en de letterbouw komen.

De map `logos/` bevat het woordmerk en beeldmerk als SVG en PNG, plus de scripts (`glyphs.py`, `compose.py`) waarmee de letters getekend zijn. `stijlvoorbeeld/` bevat het oude logo, enkel als referentie.
