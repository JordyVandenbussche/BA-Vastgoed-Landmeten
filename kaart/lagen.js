/* Vaste lagen van de kaart. Een laag toevoegen = een regel toevoegen.
   groep  basis: onderlaag · oud: historische kaart (op de tijdlijn, links van de schuifbalk) · vector: gegevens bovenop
   soort  xyz: tegels met {z}/{x}/{y} in Web Mercator · wmts, wms: laagnaam uit de GetCapabilities · wfs: featuretype · ohm: vectortegels met datums
   jaar   beginpunt op de tijdlijn (bij een lange opmaakperiode ongeveer het midden) · periode: wat het menu toont · kort: naam op de tijdlijn
   badge  het protocol in het menu als dat afwijkt van de soort · crs: stelsel van een WMS (standaard EPSG:3857) · maxRes: tonen vanaf zoveel m per pixel */
window.KAARTLAGEN=(()=>{
  const VL='https://geo.api.vlaanderen.be/',DV='© Digitaal Vlaanderen',NGI='© NGI-IGN';
  const hist=l=>VL+'HISTCART/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER='+l+'&STYLE=&FORMAT=image/png&TILEMATRIXSET=GoogleMapsVL&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}';
  const ngi=n=>'https://wmts.ngi.be/arcgis/rest/services/seamless_carto__default__3857__'+n+'/MapServer/tile/{z}/{y}/{x}';
  return [
    {groep:'basis',id:'osm',t:'OpenStreetMap',soort:'xyz',url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',maxZoom:19,bron:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-bijdragers</a>'},
    {groep:'basis',id:'ohm',t:'OpenHistoricalMap (volgt het jaar)',kort:'OpenHistoricalMap',soort:'ohm',url:'https://vtiles.openhistoricalmap.org/maps/',bron:'<a href="https://www.openhistoricalmap.org/copyright" target="_blank" rel="noopener">OpenHistoricalMap</a>'},
    {groep:'basis',id:'grb',t:'GRB-basiskaart',soort:'wmts',url:VL+'GRB/wmts',laag:'grb_bsk',bron:DV},
    {groep:'basis',id:'grbgrijs',t:'GRB-basiskaart, grijs',soort:'wmts',url:VL+'GRB/wmts',laag:'grb_bsk_grijs',bron:DV},
    {groep:'basis',id:'ortho',t:'Luchtfoto, meest recent',soort:'wmts',url:VL+'OMWRGBMRVL/wmts',laag:'omwrgbmrvl',bron:DV},
    {groep:'basis',id:'ngi',t:'NGI CartoWeb, topografisch',soort:'wmts',url:'https://cartoweb.wmts.ngi.be/1.0.0/WMTSCapabilities.xml',laag:'topo',bron:NGI},

    {groep:'oud',jaar:1560,periode:'ca. 1560',id:'deventer',t:'Deventer',soort:'xyz',url:'https://mapwarper.net/mosaics/tile/2567/{z}/{x}/{y}.png',bron:'mapwarper.net',uitleg:'Losse stadsplannen, dus enkel beeld rond enkele steden.'},
    {groep:'oud',jaar:1601,periode:'1601',id:'claeissens',t:'Claeissens',soort:'wms',url:VL+'histcart/wms',laag:'claeissens',bron:DV,uitleg:'Enkel het Brugse Vrije.'},
    {groep:'oud',jaar:1746,periode:'1745-1748',id:'villaret',t:'Villaret',soort:'wms',url:VL+'histcart/wms',laag:'Villaret',versie:'1.1.1',bron:DV,uitleg:'Van Gent-Doornik tot Maastricht-Luik, dus niet aan de kust.'},
    {groep:'oud',jaar:1777,periode:'1777',id:'ferraris',t:'Ferraris',soort:'xyz',badge:'WMTS',url:hist('ferraris'),bron:DV,uitleg:'Schaal ca. 1:11 520.'},
    {groep:'oud',jaar:1840,periode:'ca. 1840',id:'abw',t:'Atlas der Buurtwegen',kort:'Buurtwegen',soort:'xyz',badge:'WMTS',url:hist('abw'),bron:DV,uitleg:'Stadskernen zoals Oostende ontbreken.'},
    {groep:'oud',jaar:1850,periode:'1846-1854',id:'vandermaelen',t:'Vandermaelen',soort:'wms',url:VL+'histcart/wms',laag:'vandermaelen',bron:DV,uitleg:'Schaal 1:20 000.'},
    {groep:'oud',jaar:1860,periode:'1842-1879',id:'popp',t:'Popp',soort:'xyz',badge:'WMTS',url:hist('popp'),bron:DV,uitleg:'Kadasterkaart, schaal 1:1 250 tot 1:5 000.'},
    {groep:'oud',jaar:1873,periode:'1873',id:'ngi1873',t:'NGI-basiskaart 1873',kort:'NGI',soort:'xyz',badge:'WMTS',url:ngi(140),minZoom:7,maxZoom:17,bron:NGI},
    {groep:'oud',jaar:1904,periode:'1904',id:'ngi1904',t:'NGI-basiskaart 1904',kort:'NGI',soort:'xyz',badge:'WMTS',url:ngi(450),minZoom:7,maxZoom:17,bron:NGI},
    {groep:'oud',jaar:1939,periode:'1939',id:'ngi1939',t:'NGI-basiskaart 1939',kort:'NGI',soort:'xyz',badge:'WMTS',url:ngi(800),minZoom:7,maxZoom:17,bron:NGI},
    {groep:'oud',jaar:1960,periode:'1950-1970',id:'mow',t:'Ministerie Openbare Werken',kort:'MOW',soort:'wms',url:'https://geoserver.gis.cloud.mow.vlaanderen.be/geoserver/wms',laag:'ato:topokaarten',versie:'1.1.1',bron:'© Departement MOW',uitleg:'Enkel Vlaanderen.'},

    {groep:'vector',id:'adp',t:'Administratieve percelen',soort:'wfs',url:VL+'GRB/wfs',laag:'GRB:ADP',maxRes:1,bron:DV},
    {groep:'vector',id:'gbg',t:'Gebouwen aan de grond',soort:'wfs',url:VL+'GRB/wfs',laag:'GRB:GBG',maxRes:1,bron:DV}
  ];
})();
