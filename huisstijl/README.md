# Baak landmeten

De huisstijl voor Jordy's studiewerk in de bachelor Vastgoed – Landmeten aan HOGENT: de visualisatie-app, verslagen, samenvattingen en presentaties.

**Uitgangspunt:** de HOGENT-huisstijl is de basis (zwart op wit, Montserrat, sober en vet). Het eigen Baak-logo voegt één huiskleur toe, baak-blauw, en een vriendelijke, afgeronde vorm. Een *baak* is de meetlat van de landmeter: het logo maakt van de B een β en eindigt in een lange stok, als een baak die rechtop staat.

## Principes

- **HOGENT eerst.** Wit papier, zwarte tekst, Montserrat. Bij twijfel: soberder.
- **Eén huiskleur.** Baak-blauw (`baak`) draagt de identiteit. Andere kleuren hebben een vaste betekenis en zijn geen decoratie.
- **Kleur betekent iets.** In tekeningen betekent een kleur altijd hetzelfde (zie *Kleur in visualisaties*).
- **Getallen zijn gereedschap.** Coördinaten en aflezingen staan in de mono-letter (`num`), met vaste cijferbreedte, zodat kolommen uitlijnen en je ze kan overnemen.
- **Nederlands, kort, met je.** "Sleep punt C", niet "De gebruiker kan punt C verslepen."

## Logo

Drie varianten, telkens in baak-blauw (op licht) en wit (op baak-blauw of donker). De bestanden zijn uitgesneden uit Jordy's eigen ontwerp, niet nagetekend.

| Variant | Gebruik |
| --- | --- |
| `baak-horizontaal` (vet onderschrift) | Hoofdlogo: kop van de app, titelblad van verslagen. |
| `baak-horizontaal-licht` (dun onderschrift) | Rustigere plaatsen: voettekst, tweede pagina's. |
| `baak-beeldmerk` (βa / ak) | Klein formaat: favicon, app-icoon, avatar, hoek van een dia. |

- Vrije ruimte rond het logo: minstens de hoogte van de "a".
- Niet vervormen, niet hertekenen, geen andere kleuren dan baak-blauw, wit of `ink`.
- **Samen met HOGENT:** het HOGENT-logo staat zwart (of wit op donker), even hoog als de "Baak"-regel, gescheiden door een `line`-haarlijn. HOGENT links of bovenaan in schoolwerk, Baak rechts of onderaan.

## Kleur

| Token | Licht | Donker | Rol |
| --- | --- | --- | --- |
| `paper` | #ffffff | #0b0d14 | Achtergrond |
| `paper-2` | #f4f5f8 | #161a26 | Panelen, zijbalk |
| `line` | #d9dce3 | #2c3244 | Haarlijnen, raster |
| `ink` | #040707 | #f3f4f7 | Tekst, HOGENT-zwart |
| `ink-muted` | #555b66 | #a7aebc | Bijschriften |
| `baak` | #1e32be | #8e9bff | Huiskleur |
| `baak-tint` | #e8ebfa | #1c2353 | Selectie, uitgelicht |
| `hogent-cyaan` | #3caae9 | #3caae9 | Accent uit het HOGENT-sjabloon (enkel vlakken en lijnen) |
| `cyaan-tekst` | #0b6fa8 | #6cc4f2 | Tekstvariant van het cyaan |
| `meetrood` | #d7261e | #ff6b5e | Fout, sluitfout |
| `controle` | #1e7d46 | #4cc283 | Gecontroleerd, OK |

Alle tekstkleuren halen minstens 4,5:1 op `paper` en `paper-2`, in beide thema's. `hogent-cyaan` haalt dat op licht niet (2,6:1): gebruik het daar nooit voor tekst, wel `cyaan-tekst`.

### Kleur in visualisaties

| Kleur | Betekenis | Voorbeeld |
| --- | --- | --- |
| `ink` | Gegeven, vast | Gekende punten, basislijn, de driehoek zelf |
| `baak` | Gemeten of berekend, het onderwerp | Hoogte h, peiling, het nieuwe punt |
| `hogent-cyaan` / `cyaan-tekst` | Hulp: assen, projecties, tweede grootheid | Assenstelsel, loodlijn, tweede reeks |
| `meetrood` | Fout of afwijking | Sluitfout, collimatiefout, uitschieter |
| `controle` | Klopt, binnen tolerantie | Sluitfout onder de toegelaten fout |
| `ink-muted` + `line` | Achtergrond | Raster, hulplabels |

Versleepbare punten zijn gevulde baak-cirkels van 14px met een witte rand van 2px.

## Typografie

- **Montserrat** (Google Fonts), de letter van HOGENT. Titels in 800 of 700, tekst in 400, labels in 600.
- **JetBrains Mono** (Google Fonts) voor getallen: coördinaten, aflezingen, resultaten.
- Stijlen: `display` 48/52, `h1` 34/38, `h2` 24/30, `h3` 18/24, `body` 16/26, `small` 14/20, `label` 13/16, `num` 14/20.
- Hoeken in **gon** tonen met het symbool "gon", graden met "°". Decimale komma in tekst; in invoervelden zijn punt en komma allebei goed.

In Word: Montserrat 9 pt voor tekst en Kop 1 vet 20 pt, zoals het HOGENT-sjabloon `Sjabloon.dotx`.

## Ruimte en vorm

- Ruimte in stappen van `space-1` (4px) tot `space-6` (64px); `space-3` (16px) is de basisstap.
- Hoeken: `radius-md` (8px) voor knoppen en kaarten, als de ronde hoeken van het logo; `radius-pill` voor statusbadges.
- Geen schaduwen en geen kleurverlopen: vlakken en haarlijnen, zoals een kaart of een meetplan.

## Iconografie

Er zijn nog geen eigen iconen. Gebruik waar nodig eenvoudige lijniconen in `ink` of `baak`, 1,5px lijn, en liever een woord dan een icoon.

## Bronnen

- HOGENT: logo (positief en negatief, RGB) en het Word-sjabloon `Sjabloon.dotx` uit de map *3. Sjablonen* (Montserrat, accent #3caae9).
- Baak landmeten: Jordy's eigen logo-ontwerp (drie varianten).
- De kleur baak-blauw (#1e32be) is uit het logo gemeten.

