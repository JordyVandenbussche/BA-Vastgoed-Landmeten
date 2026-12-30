/* Kaarttoepassing: historische kaarten op een tijdlijn, met een schuifbalk naar de kaart van nu.
   Toont WMTS, WMS, WFS, XYZ-tegels en OpenHistoricalMap. De vaste lagen staan in lagen.js.
   index.html laadt dit bestand pas als je het tabblad Kaart opent. */
window.KAART={open(main){
const $=id=>document.getElementById(id),L72='EPSG:31370',L08='EPSG:3812',MERC='EPSG:3857';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nl=(v,d=0)=>{const s=Math.abs(v).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ');return (v<0?'−':'')+s.join(',')};

/* 1. Stelsels. Lambert 72 krijgt dezelfde zeven parameters als de Helmertpagina (EPSG 15929). */
const LCC='+proj=lcc +lat_0=90 +lon_0=4.36748666666667 +lat_1=51.1666672333333 +lat_2=49.8333339 +x_0=150000.013 +y_0=5400088.438 +ellps=intl +towgs84=-106.8686,52.2978,-103.7239,0.3366,-0.457,1.8422,-1.2747 +units=m +no_defs';
proj4.defs(L72,LCC);
proj4.defs(L08,'+proj=lcc +lat_0=50.797815 +lon_0=4.35921583333333 +lat_1=49.8333333333333 +lat_2=51.1666666666667 +x_0=649328 +y_0=665262 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs');
proj4.defs('EPSG:25831','+proj=utm +zone=31 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs');
proj4.defs('EPSG:4258','+proj=longlat +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +no_defs +axis=neu');
ol.proj.proj4.register(proj4);
/* eerst Web Mercator, het stelsel van de kaart; vectoren liever in Lambert 72, zo blijven ze zoals de dienst ze bijhoudt */
const VOORKEUR=[MERC,L72,L08,'EPSG:25831','EPSG:4258','EPSG:4326'],VVECTOR=[L72,...VOORKEUR];
const epsg=s=>{const m=/(?:EPSG|crs)[:/]+(?:[\d.]*[:/])?(\d+)$/i.exec((s||'').trim());return m?'EPSG:'+m[1]:/CRS:?84$/i.test(s||'')?'EPSG:4326':''};
const kies=(l,v=VOORKEUR)=>{const e=l.map(epsg);return v.find(c=>e.includes(c))};

/* 2. Bewaarde toestand. Elke laag is {spec,aan,tr,ol,status,fout}; tr = transparantie in procent */
const NU=new Date().getFullYear(),J0=1550,OUD=KAARTLAGEN.filter(l=>l.groep==='oud').sort((a,b)=>a.jaar-b.jaar);
const BEGIN={mid:ol.proj.transform([49050,214300],L72,MERC),zoom:15,jaar:1777,basis:'osm',balk:.5,balkAan:true,menu:innerWidth>820,aan:{ferraris:1},tr:{},eigen:[],uit:null,tempo:10};
let st={...BEGIN};try{const o=JSON.parse(localStorage.getItem('kaart2'));if(o&&Array.isArray(o.mid)&&o.mid.every(Number.isFinite)&&o.zoom>0&&o.jaar>=J0&&Array.isArray(o.eigen))st={...st,...o}}catch(e){}
const nieuw=spec=>({spec,aan:!!st.aan[spec.id],tr:st.tr[spec.id]||0,status:''});
let lagen=[...KAARTLAGEN.filter(l=>l.groep!=='basis'),...st.eigen].map(nieuw);
const bases=KAARTLAGEN.filter(l=>l.groep==='basis').map(nieuw),oud=OUD.map(s=>lagen.find(l=>l.spec===s));
let basis=bases.find(b=>b.spec.id===st.basis)||bases[0],jaar=Math.min(NU,st.jaar);
const periode=j=>j>=NU?null:oud.filter(l=>l.spec.jaar<=j).pop()||null;
const naam=l=>l.spec.kort||l.spec.t,badge=l=>l.spec.badge||l.spec.soort.toUpperCase();
const bewaar=()=>{const v=map.getView(),k=f=>Object.fromEntries(lagen.filter(f).map(l=>[l.spec.id,f(l)]));
  st={...st,mid:v.getCenter(),zoom:v.getZoom(),jaar,basis:basis.spec.id,aan:k(l=>l.aan?1:0),tr:k(l=>l.tr),eigen:lagen.filter(l=>l.spec.groep==='eigen').map(l=>l.spec)};try{localStorage.setItem('kaart2',JSON.stringify(st))}catch(e){}};

/* 3. Pagina */
const groep=(t,g)=>`<div class="sec">${t}</div><ul class="klg" data-g="${g}"></ul>`;
main.innerHTML=`<div class="kapp" id="kapp"><div class="kvak">
<div class="kkaart"><div id="kmap" tabindex="0" role="application" aria-label="Kaart. Pijltjes verschuiven, + en − zoomen."></div>
<div class="kswipe" id="kswipe"><span class="kzij l" id="kzl"></span><span class="kzij r" id="kzr"></span><button type="button" class="kgreep" id="kgreep" role="slider" aria-label="Schuifbalk tussen de oude kaart en de onderlaag" aria-valuemin="0" aria-valuemax="100">◁ ▷</button></div>
<div class="kknop"><button type="button" class="kk" id="knoord" title="Noorden boven" aria-label="Noorden boven"><svg viewBox="0 0 24 34" width="22" height="31" aria-hidden="true"><path d="M12 11 19 33 12 28 5 33Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 11V28L5 33Z" fill="currentColor"/><text x="12" y="8.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="currentColor">N</text></svg></button><button type="button" class="kk" id="klagen" aria-pressed="false"></button></div>
<div class="kinfo" id="kinfo" aria-live="polite" hidden></div>
<button type="button" class="kk kmk" id="kopen" aria-controls="kmenu" title="Kaartlagen tonen">☰ Kaartlagen</button></div>
<div class="ktijd"><div class="kjaar"><div class="kspeel"><button type="button" class="kk" id="kplay"></button><button type="button" class="kk" id="kmin" title="Een jaar terug" aria-label="Een jaar terug">‹</button><button type="button" class="kk" id="kplus" title="Een jaar verder" aria-label="Een jaar verder">›</button><select id="ktempo" aria-label="Snelheid van het afspelen">${[1,5,10,25].map(v=>`<option value="${v}">${v} jaar/s</option>`).join('')}</select></div><output class="num" id="kj"></output><span id="kjn"></span></div><div class="ktl"><div class="kticks" id="kticks"></div><div class="kas"><i id="kper"></i></div><input type="range" id="kt" min="${J0}" max="${NU}" step="1" aria-label="Jaar"><div class="keeuw" id="keeuw"></div></div></div>
<div class="kbalk"><span>Lambert 72 &nbsp;<span class="num" id="kxy">–</span></span><span>schaal ca. <span class="num" id="ksch"></span></span><span id="kwijs">Klik op de kaart voor coördinaten en gegevens</span></div></div>
<aside class="kmenu" id="kmenu" aria-label="Kaartlagen"><div class="kkop"><h2>Kaartlagen</h2><button type="button" class="kk" id="kdicht" aria-controls="kmenu" title="Kaartlagen verbergen" aria-label="Kaartlagen verbergen">☰ ▸</button></div>
<label class="sec" for="kbasis">Onderlaag</label><select id="kbasis">${bases.map(b=>`<option value="${b.spec.id}">${esc(b.spec.t)}</option>`).join('')}</select><div class="kst" id="kbst" role="status"></div>
<label class="kchk"><input type="checkbox" id="kbaan"><span>Schuifbalk: links oud, rechts de onderlaag</span></label>
${groep('Historische kaarten, op datum','oud')}${groep('Vectorgegevens','vector')}${groep('Eigen diensten','eigen')}
<form class="kform" id="kf"><input id="kurl" autocomplete="off" spellcheck="false" aria-label="Adres van een WMTS, WMS, WFS of tegeldienst" placeholder="Adres van WMTS, WMS, WFS of {z}/{x}/{y}"><button class="btn pri">Zoek</button></form>
<p class="kst" id="kfst" role="status">Plak het adres van een dienst en kies daarna een laag.</p>
<div id="kresw" hidden><input id="kfil" placeholder="Filter de lagen" aria-label="Filter de lagen"><div id="kres"></div></div>
<div class="sec">Ga naar Lambert 72</div>
<form class="kform" id="kga"><input id="kgx" inputmode="decimal" aria-label="X in meter" placeholder="X (m)"><input id="kgy" inputmode="decimal" aria-label="Y in meter" placeholder="Y (m)"><button class="btn">Ga</button></form>
<p class="kst fout" id="kgst" role="status"></p>
<button class="btn" id="kreset" type="button">Beginstand</button>
<p class="note">De kaart is getekend in Web Mercator (EPSG:3857), het stelsel van de meeste tegels. Coördinaten worden omgerekend met zeven parameters en zijn op enkele decimeters na juist: gebruik ze om te oriënteren, niet om uit te zetten. Oude kaarten zijn achteraf ingepast en kunnen tientallen meters afwijken.</p></aside></div>`;
const app=$('kapp'),maat=()=>app.style.setProperty('--kh',Math.max(420,innerHeight-Math.round(app.getBoundingClientRect().top+scrollY))+'px');
const rij=l=>app.querySelector(`.klg [data-l="${CSS.escape(l.spec.id)}"]`);
const doek=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
/* css-variabele (ook light-dark) naar een kleur die canvas begrijpt */
const kl=(v,a=1)=>{const p=$('probe');p.style.color=`var(${v})`;p.hidden=false;const c=getComputedStyle(p).color;p.hidden=true;doek.clearRect(0,0,1,1);doek.fillStyle=c;doek.fillRect(0,0,1,1);const d=doek.getImageData(0,0,1,1).data;return `rgba(${d[0]},${d[1]},${d[2]},${a})`};
const S=ol.style,kruis=new ol.layer.Vector({source:new ol.source.Vector(),zIndex:999,style:()=>new S.Style({image:new S.Circle({radius:7,fill:new S.Fill({color:kl('--blauw')}),stroke:new S.Stroke({color:'#fff',width:2})})})});
/* onFocusOnly uit: anders reageert OpenLayers pas op muis en wiel nadat je eerst op de kaart klikte. Het wiel regelt sectie 3b */
const map=new ol.Map({target:'kmap',layers:[kruis],interactions:ol.interaction.defaults.defaults({onFocusOnly:false,mouseWheelZoom:false}),
  controls:[new ol.control.Zoom({zoomInTipLabel:'Inzoomen',zoomOutTipLabel:'Uitzoomen'}),new ol.control.ScaleLine(),new ol.control.Attribution({collapsible:false})],
  view:new ol.View({center:st.mid,zoom:st.zoom,minZoom:7,maxZoom:21,extent:[150000,6200000,850000,6850000],constrainOnlyCenter:true})});
/* ware meters per pixel op het midden van de kaart (Web Mercator rekt uit met 1/cos φ) */
const res=()=>ol.proj.getPointResolution(MERC,map.getView().getResolution(),map.getView().getCenter());

/* 3b. Scrolwiel en trackpad: de kaart vertrekt meteen naar een doelzoom en glijdt ernaartoe; snelle tikken tellen op.
   150 = scrolafstand voor een zoomniveau (een tik van 100 is 2/3 niveau); knijpen op een trackpad komt binnen als ctrl + wiel met kleine stapjes */
const wiel={doel:null,px:null,t:0,raf:0};
const wielStop=()=>{if(wiel.doel==null)return;cancelAnimationFrame(wiel.raf);wiel.doel=null;map.getView().endInteraction(0)};
function wielStap(t){const v=map.getView(),z=v.getZoom(),rest=wiel.doel-z,d=Math.abs(rest)<.004?rest:rest*(1-Math.exp(-Math.min(50,Math.max(8,t-wiel.t))/60));wiel.t=t;
  if(d)v.adjustZoom(d,map.getCoordinateFromPixel(wiel.px));if(d===rest)return wielStop();wiel.raf=requestAnimationFrame(wielStap)}
$('kmap').addEventListener('wheel',e=>{e.preventDefault();const v=map.getView(),dy=e.deltaY*[1,40,300][e.deltaMode]*(e.ctrlKey&&Math.abs(e.deltaY)<50?3:1);if(!dy||!map.getSize())return;
  const nieuw=wiel.doel==null;if(nieuw){v.cancelAnimations();v.beginInteraction();wiel.t=performance.now()}
  wiel.px=map.getEventPixel(e);wiel.doel=Math.max(v.getMinZoom(),Math.min(v.getMaxZoom(),(nieuw?v.getZoom():wiel.doel)-dy/150));if(nieuw)wiel.raf=requestAnimationFrame(wielStap)},{passive:false});
$('kmap').addEventListener('pointerdown',wielStop,true);

/* 4. Diensten lezen */
const adres=(u,p)=>{const x=new URL(u);for(const [k,v] of Object.entries(p)){for(const q of [...x.searchParams.keys()])if(q.toLowerCase()===k.toLowerCase())x.searchParams.delete(q);x.searchParams.set(k,v)}return x.href};
const schoon=u=>{const x=new URL(u.replace(/^http:/i,'https:'));const weg=/^(service|request|version|layers?|styles?|crs|srs|bbox|width|height|format|transparent|tilematrixset|tilematrix|tilerow|tilecol|typenames?|outputformat|srsname|count|maxfeatures)$/i;for(const q of [...x.searchParams.keys()])if(weg.test(q))x.searchParams.delete(q);return x.href.replace(/\?$/,'')};
const kind=(e,n)=>e?[...e.children].filter(c=>c.localName===n):[],een=(e,...p)=>p.reduce((x,n)=>kind(x,n)[0],e),txt=(e,...p)=>een(e,...p)?.textContent.trim()||'';
const alleKind=(e,n)=>[...e.getElementsByTagNameNS('*',n)];
const href=e=>e&&(e.getAttributeNS('http://www.w3.org/1999/xlink','href')||e.getAttribute('xlink:href'))||'';
const caps={};
function leesCaps(url,soort){const k=soort+url;return caps[k]||(caps[k]=(async()=>{
  let r;try{r=await fetch(/\.xml$/i.test(url)?url:adres(url,{SERVICE:soort.toUpperCase(),REQUEST:'GetCapabilities'}))}catch(e){throw Error('De dienst antwoordt niet, of laat geen toegang toe vanuit een webpagina (CORS).')}
  if(!r.ok)throw Error('De dienst geeft fout '+r.status+'.');
  const t=await r.text(),d=new DOMParser().parseFromString(t,'text/xml'),e=d.documentElement,n=e.localName;
  if(/^WMT?_?(MS_)?.*Capabilities$/.test(n)&&n!=='Capabilities')return leesWms(d,url);
  if(n==='WFS_Capabilities')return leesWfs(d,url);
  if(n==='Capabilities'&&/wmts/.test(e.namespaceURI))return leesWmts(t,url);
  throw Error('Het antwoord is geen GetCapabilities van een '+soort.toUpperCase()+'.')})().catch(e=>{delete caps[k];throw e}))}
function leesWms(d,url){
  const e=d.documentElement,cap=een(e,'Capability'),uit=[];
  const loop=(l,crs)=>{const eigen=[...crs,...[...kind(l,'CRS'),...kind(l,'SRS')].flatMap(c=>c.textContent.trim().split(/\s+/))],n=txt(l,'Name');
    if(n)uit.push({soort:'wms',url,laag:n,t:txt(l,'Title')||n,crs:kies(eigen),versie:e.getAttribute('version'),vraagbaar:l.getAttribute('queryable')==='1'||l.getAttribute('queryable')==='true'});kind(l,'Layer').forEach(x=>loop(x,eigen))};
  kind(cap,'Layer').forEach(l=>loop(l,[]));
  return {soort:'wms',lagen:uit,info:kind(een(cap,'Request','GetFeatureInfo'),'Format').map(f=>f.textContent.trim())}}
function leesWfs(d,url){
  const e=d.documentElement,op=alleKind(d,'Operation').find(o=>o.getAttribute('name')==='GetFeature');
  const f=[...new Set([...(op?alleKind(op,'Parameter').filter(p=>/^outputFormat$/i.test(p.getAttribute('name'))).flatMap(p=>alleKind(p,'Value')):[]),...alleKind(d,'OutputFormats').flatMap(x=>alleKind(x,'Format'))].map(v=>v.textContent.trim()))];
  const v=e.getAttribute('version')||'1.1.0',get=(op&&href(alleKind(op,'Get')[0]))||url;
  return {soort:'wfs',versie:v,get:get.replace(/^http:/i,'https:'),formaat:f.find(x=>/json/i.test(x)&&!/jsonp|javascript/i.test(x)),
    lagen:alleKind(d,'FeatureType').map(t=>({soort:'wfs',url,laag:txt(t,'Name'),t:txt(t,'Title')||txt(t,'Name'),crs:kies([...t.children].filter(c=>/^(DefaultCRS|OtherCRS|DefaultSRS|OtherSRS|SRS)$/.test(c.localName)).map(c=>c.textContent),VVECTOR)||'EPSG:4326'}))}}
function leesWmts(t,url){
  const doc=new ol.format.WMTSCapabilities().read(t),set=Object.fromEntries(doc.Contents.TileMatrixSet.map(s=>[s.Identifier,epsg(s.SupportedCRS)]));
  return {soort:'wmts',doc,lagen:doc.Contents.Layer.map(l=>{const ms=(l.TileMatrixSetLink||[]).map(x=>x.TileMatrixSet),c=VOORKEUR.find(c=>ms.some(m=>set[m]===c));return {soort:'wmts',url,laag:l.Identifier,t:l.Title||l.Identifier,crs:c,matrix:ms.find(m=>set[m]===c)}})}}

/* 5. Kaartlagen maken */
const zet=(l,t,fout)=>{l.status=t||'';l.fout=!!fout;const e=l.spec.groep==='basis'?(l===basis&&$('kbst')):rij(l)?.querySelector('.kst');if(e){e.textContent=l.status;e.classList.toggle('fout',l.fout)}};
const volg=(l,src,a,b,c)=>{let bezig=0,mis=0,goed=0;const k=()=>{if(!bezig)zet(l,mis&&!goed?'Geen beeld ontvangen: de dienst weigert of er is hier geen kaart.':'',mis&&!goed);if(!bezig)mis=goed=0};
  src.on(a,()=>{bezig++;zet(l,'Laden…')});src.on(b,()=>{bezig--;goed++;k()});src.on(c,()=>{bezig--;mis++;k()})};
const TINT=['--tk-blauw','--tk-rood','--tk-groen','--tk-oranje','--tk-paars','--tk-magenta'];
async function maak(l){const s=l.spec,o={opacity:1-l.tr/100,visible:l.aan};let src;
  if(s.soort==='wfs')return maakWfs(l,o);if(s.soort==='ohm')return maakOhm(l,o);
  if(s.soort==='wms'){src=new ol.source.ImageWMS({url:s.url,params:{LAYERS:s.laag,VERSION:s.versie==='1.1.1'?'1.1.1':'1.3.0',FORMAT:'image/png',TRANSPARENT:'TRUE',STYLES:''},projection:s.crs||MERC,ratio:1.1,attributions:s.bron});
    volg(l,src,'imageloadstart','imageloadend','imageloaderror');l.src=src;return new ol.layer.Image({...o,source:src})}
  if(s.soort==='xyz')src=new ol.source.XYZ({url:s.url,minZoom:s.minZoom||0,maxZoom:s.maxZoom||19,attributions:s.bron});
  else{const c=await leesCaps(s.url,'wmts'),f=c.lagen.find(x=>x.laag===s.laag);if(!f)throw Error(`De laag ${s.laag} staat niet meer in deze dienst.`);if(!f.crs)throw Error('Deze laag heeft geen tegels in een stelsel dat de kaart kent.');
    const cfg=ol.source.WMTS.optionsFromCapabilities(c.doc,{layer:f.laag,matrixSet:f.matrix,projection:f.crs});if(!cfg)throw Error('De tegelindeling van deze laag is niet leesbaar.');
    cfg.urls=cfg.urls.map(u=>u.replace(/^http:/i,'https:'));src=new ol.source.WMTS({...cfg,attributions:s.bron})}
  volg(l,src,'tileloadstart','tileloadend','tileloaderror');return new ol.layer.Tile({...o,source:src})}

/* OpenHistoricalMap: vectortegels waarin elk object een begin- en einddatum heeft; de stijl toont enkel wat in het gekozen jaar bestond */
const bestaat=f=>{const a=f.get('start_decdate'),b=f.get('end_decdate');return !(a>=jaar+1)&&!(b<jaar)};
const VUL={water_areas:'#a9cfe6',buildings:'#c9a58f',landuse_areas:'#e4e6cf',place_areas:'#eee6d6',other_areas:'#d9cdbd'},
  LAND={residential:'#e9ddcf',military:'#dcc7bd',beach:'#f5ebc3',wetland:'#cfe0cd',meadow:'#d8e6c0',park:'#c9e2b9',forest:'#bcd6ab',wood:'#bcd6ab',farmland:'#efebd2',industrial:'#dfd6dd',cemetery:'#cddcc4'},
  WEG={motorway:['#d98a5b',4],trunk:['#d98a5b',3.6],primary:['#dba564',3.2],secondary:['#d8bd73',2.8],tertiary:['#c9bd9a',2.4],residential:['#b9b1a3',2],unclassified:['#b9b1a3',2]};
const stijlen={},maakSt=(k,f)=>stijlen[k]||(stijlen[k]=f());
function ohmStijl(f,r){if(!bestaat(f))return;const la=f.get('layer'),ty=f.get('type'),n=f.get('name_nl')||f.get('name');
  if(VUL[la]){const c=la==='landuse_areas'?LAND[ty]||VUL[la]:VUL[la];return maakSt('v'+c,()=>new S.Style({fill:new S.Fill({color:c}),stroke:la==='buildings'?new S.Stroke({color:'#8c6a56',width:1}):undefined,zIndex:{landuse_areas:1,place_areas:2,other_areas:3,water_areas:4,buildings:6}[la]}))}
  if(la==='water_lines')return maakSt('w',()=>new S.Style({stroke:new S.Stroke({color:'#7fb4d6',width:2}),zIndex:5}));
  if(la==='other_lines')return maakSt('o',()=>new S.Style({stroke:new S.Stroke({color:'#8c7a68',width:1.4}),zIndex:5}));
  if(la==='land_ohm_lines'){const g=f.get('admin_level')<=4;return maakSt('g'+g,()=>new S.Style({stroke:new S.Stroke({color:'#8a5a9c',width:g?1.8:1,lineDash:[6,4]}),zIndex:9}))}
  if(la==='transport_lines'){const sp=f.get('class')==='railway';if(sp)return maakSt('s'+ty,()=>new S.Style({stroke:new S.Stroke({color:ty==='tram'?'#a3444d':'#4a4a4a',width:ty==='tram'?1.4:2.2,lineDash:ty==='tram'?undefined:[8,3]}),zIndex:8}));
    const [c,w]=WEG[(ty||'').replace('_link','')]||['#c4bdb0',1.4],b=Math.max(1,w*Math.min(2,Math.sqrt(5/r)));
    const naam=n&&r<3?n:'';return maakSt('r'+c+b.toFixed(1)+naam,()=>new S.Style({stroke:new S.Stroke({color:c,width:b}),zIndex:7,text:naam?new S.Text({text:naam,placement:'line',font:'600 11px Montserrat,Arial,sans-serif',fill:new S.Fill({color:'#4b443a'}),stroke:new S.Stroke({color:'#fff',width:3})}):undefined}))}
  if(n){const groot=/city|town/.test(ty);if(la==='place_points_centroids'&&!(groot||r<40)||la!=='place_points_centroids'&&r>5)return;return maakSt('t'+groot+n,()=>new S.Style({zIndex:10,text:new S.Text({text:n,font:(groot?'700 14px':'600 11.5px')+' Montserrat,Arial,sans-serif',fill:new S.Fill({color:/water/.test(la)?'#2f6a8c':'#33302b'}),stroke:new S.Stroke({color:'#fff',width:3})})}))}}
function maakOhm(l,o){const teg=(m,layers,maxZoom)=>new ol.source.VectorTile({format:new ol.format.MVT({layers}),url:l.spec.url+m+'/{z}/{x}/{y}.pbf',maxZoom,attributions:l.spec.bron});
  const src=teg('ohm',[...Object.keys(VUL),'water_lines','other_lines','transport_lines','land_ohm_lines','place_points_centroids','water_name','landuse_points_centroids','buildings_points_centroids','other_points_centroids'],16);
  volg(l,src,'tileloadstart','tileloadend','tileloaderror');
  const land=new ol.layer.VectorTile({source:teg('osm_land',['land'],14),background:'#a9cfe6',style:new S.Style({fill:new S.Fill({color:'#f7f3ea'})})});
  l.vt=new ol.layer.VectorTile({source:src,style:ohmStijl,declutter:true,renderBuffer:60});return new ol.layer.Group({...o,layers:[land,l.vt]})}

const MAX=2000;
function maakWfs(l,o){const v=l.kleur=l.kleur||TINT[lagen.filter(x=>x.spec.soort==='wfs').indexOf(l)%6];
  const src=new ol.source.Vector({attributions:l.spec.bron});let c,s;const verf=()=>{const st=new ol.style.Stroke({color:kl(v),width:1.6}),fill=new ol.style.Fill({color:kl(v,.1)});s=new ol.style.Style({stroke:st,fill,image:new ol.style.Circle({radius:5,stroke:st,fill})})};verf();
  l.verf=()=>{verf();c.changed()};return c=new ol.layer.Vector({...o,source:src,style:()=>s})}
async function laadWfs(l){if(!l.aan||!l.ol)return;const s=l.spec,src=l.ol.getSource(),v=map.getView();l.stop?.abort();const mij=l.stop=new AbortController();
  if(s.maxRes&&res()>s.maxRes){src.clear(true);src.changed();return zet(l,'Zoom in tot ca. 1:'+nl(Math.floor(s.maxRes/.00028/100)*100)+' of dichter om deze laag te zien.')}
  zet(l,'Laden…');
  try{const c=await leesCaps(s.url,'wfs'),f=c.lagen.find(x=>x.laag===s.laag);if(!f)throw Error(`De laag ${s.laag} staat niet meer in deze dienst.`);
    const twee=c.versie[0]==='2',b=ol.proj.transformExtent(v.calculateExtent(map.getSize()),MERC,f.crs),geo=/^EPSG:4(326|258)$/.test(f.crs),nr=f.crs.slice(5),urn='urn:ogc:def:crs:EPSG::'+nr;
    /* vanaf WFS 1.1 staat bij een graadstelsel de breedte eerst */
    const om=geo&&c.versie!=='1.0.0',bb=(om?[b[1],b[0],b[3],b[2]]:b).join(',')+(c.versie==='1.0.0'?'':','+urn);
    const p={SERVICE:'WFS',VERSION:c.versie,REQUEST:'GetFeature',[twee?'TYPENAMES':'TYPENAME']:s.laag,SRSNAME:c.versie==='1.0.0'?f.crs:urn,BBOX:bb,[twee?'COUNT':'MAXFEATURES']:MAX};if(c.formaat)p.OUTPUTFORMAT=c.formaat;
    const r=await fetch(adres(c.get,p),{signal:mij.signal});if(!r.ok)throw Error('De dienst geeft fout '+r.status+'.');const t=await r.text();
    const melding=/ExceptionText>\s*([^<]*)|ServiceException[^>]*>\s*([^<]+)/.exec(t.slice(0,3000));if(melding&&t.trimStart()[0]==='<')throw Error('De dienst meldt: '+(melding[1]||melding[2]).trim().slice(0,160));
    const json=t.trimStart()[0]==='{',F=json?new ol.format.GeoJSON():twee?new ol.format.WFS({version:'2.0.0'}):new ol.format.WFS({version:c.versie==='1.0.0'?'1.0.0':'1.1.0'});
    /* GeoJSON vermeldt soms zijn eigen stelsel; dat gaat voor */
    let van=f.crs;if(json){const q=epsg(JSON.parse(t).crs?.properties?.name);if(q&&ol.proj.get(q))van=q}
    const fs=F.readFeatures(t,{dataProjection:van,featureProjection:MERC});if(mij.signal.aborted)return;
    src.clear(true);src.addFeatures(fs);zet(l,fs.length>=MAX?`Enkel de eerste ${nl(MAX)} objecten. Zoom in om alles te zien.`:fs.length?nl(fs.length)+(fs.length===1?' object':' objecten')+' in beeld':'Geen objecten in beeld')}
  catch(e){if(e.name!=='AbortError'&&!mij.signal.aborted){src.clear();zet(l,e instanceof TypeError?'De gegevens konden niet opgehaald worden (netwerk of CORS).':e.message,1)}}}

/* de oude kaarten worden afgeknipt links van de schuifbalk */
const knip=x=>{x.on('prerender',e=>{const c=e.context,s=map.getSize();c.save();c.beginPath();const w=balkZicht()?s[0]*st.balk:s[0];[[0,0],[w,0],[w,s[1]],[0,s[1]]].forEach((p,i)=>{const q=ol.render.getRenderPixel(e,p);i?c.lineTo(...q):c.moveTo(...q)});c.closePath();c.clip()});x.on('postrender',e=>e.context.restore())};
const Z={basis:0,oud:10,eigen:100,vector:200};
async function toon(l){if(l.aan&&!l.ol&&!l.bezig){l.bezig=true;try{const x=await maak(l);if(dood||!(lagen.includes(l)||bases.includes(l)))return;l.ol=x;x.setZIndex(Z[l.spec.groep]+(l.spec.groep==='oud'?oud.indexOf(l):lagen.indexOf(l)));if(l.spec.groep==='oud')knip(x);map.addLayer(x)}catch(e){zet(l,e.message,1)}finally{l.bezig=false}}
  if(l.ol){l.ol.setVisible(l.aan);l.ol.setOpacity(1-l.tr/100);if(l.spec.soort==='wfs')laadWfs(l)}if(!l.aan)zet(l,'')}

/* 6a. Menu */
const rijHtml=l=>{const s=l.spec,i=esc(s.id);return `<li data-l="${i}"><div class="krij"><label><input type="checkbox" data-a="aan"${l.aan?' checked':''}>${s.soort==='wfs'?`<i class="kswatch" style="border-color:var(${TINT[lagen.filter(x=>x.spec.soort==='wfs').indexOf(l)%6]})"></i>`:''}<span>${esc(s.t)}${s.periode?`<small>${s.periode}</small>`:''}</span></label><span class="kbadge">${badge(l)}</span><button type="button" class="kk" data-a="inst" aria-expanded="false" aria-label="Instellingen van ${esc(s.t)}" title="Instellingen">▽</button></div>
<div class="kinst" hidden><label>Transparantie <output class="num">${l.tr} %</output><input type="range" min="0" max="100" step="5" value="${l.tr}" data-a="tr"></label>${s.uitleg?`<p class="kst">${esc(s.uitleg)}</p>`:''}${s.groep==='eigen'?`<div class="kr">${s.soort==='wms'?'<button type="button" class="kk" data-a="leg">Legende</button>':''}<button type="button" class="kk" data-a="weg">Verwijderen</button></div>`:''}</div><div class="kst${l.fout?' fout':''}">${esc(l.status)}</div></li>`};
const teken=()=>app.querySelectorAll('.klg').forEach(u=>u.innerHTML=(u.dataset.g==='oud'?oud:lagen.filter(l=>l.spec.groep===u.dataset.g)).map(rijHtml).join(''));
const bij=e=>{const li=e.target.closest('[data-l]');return li&&lagen.find(l=>l.spec.id===li.dataset.l)};
/* alle lagen boven de onderlaag uit; st.uit onthoudt welke vectorlagen en eigen diensten terug moeten. Zolang het uit staat, wisselt de tijdlijn geen oude kaarten */
const lagenKnop=()=>{const b=$('klagen'),u=!!st.uit;b.setAttribute('aria-pressed',u);b.textContent=u?'Lagen aan':'Lagen uit';b.title=u?'De uitgezette lagen opnieuw tonen':'Alle lagen boven de onderlaag uitzetten'};
function lagenUit(){if(st.uit){const t=st.uit;st.uit=null;const p=periode(jaar);lagen.forEach(l=>{if(l.spec.groep==='oud'?l===p:t.includes(l.spec.id))zetAan(l,true)})}
  else{st.uit=lagen.filter(l=>l.aan&&l.spec.groep!=='oud').map(l=>l.spec.id);lagen.forEach(l=>l.aan&&zetAan(l,false))}lagenKnop();werkBij();bewaar()}
$('klagen').addEventListener('click',lagenUit);
const zetAan=(l,a)=>{if(a&&st.uit){st.uit=null;lagenKnop()}l.aan=a;const c=rij(l)?.querySelector('[data-a=aan]');if(c)c.checked=a;toon(l)};
function weg(l){l.stop?.abort();if(l.ol)map.removeLayer(l.ol);lagen=lagen.filter(x=>x!==l);rij(l)?.remove();bewaar()}
function voegToe(spec){const b=lagen.find(l=>l.spec.id===spec.id);if(b){zetAan(b,true);return bewaar()}st.uit=null;lagenKnop();const l={spec:{...spec,groep:'eigen'},aan:true,tr:0,status:''};lagen.push(l);app.querySelector('.klg[data-g=eigen]').insertAdjacentHTML('beforeend',rijHtml(l));toon(l);bewaar()}
$('kmenu').addEventListener('input',e=>{const l=bij(e),a=e.target.dataset.a;if(!l)return;
  if(a==='tr'){l.tr=+e.target.value;e.target.parentNode.querySelector('output').textContent=l.tr+' %';l.ol?.setOpacity(1-l.tr/100)}
  else if(a==='aan'){l.aan=e.target.checked;if(l.aan&&st.uit){st.uit=null;lagenKnop()}toon(l);if(l.spec.groep==='oud'){if(l.aan)zetJaar(l.spec.jaar,true);else werkBij()}}bewaar()});
$('kmenu').addEventListener('click',e=>{const b=e.target.closest('button'),a=b?.dataset.a,l=bij(e);if(!a||!l)return;const li=rij(l);
  if(a==='inst'){const p=li.querySelector('.kinst');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden);b.textContent=p.hidden?'▽':'△'}
  if(a==='weg')weg(l);
  if(a==='leg'){const im=li.querySelector('img');if(im)return im.remove();const n=new Image();n.alt='Legende van '+l.spec.t;n.onerror=()=>{n.remove();zet(l,'Deze dienst geeft geen legende.')};n.src=l.src?.getLegendUrl(map.getView().getResolution())||'';li.querySelector('.kinst').append(n)}});
const zetBasis=id=>{basis.aan=false;toon(basis);basis=bases.find(b=>b.spec.id===id);basis.aan=true;$('kbasis').value=id;zet(basis,'');toon(basis);werkBij();bewaar()};
$('kbasis').addEventListener('change',e=>zetBasis(e.target.value));
const zetMenu=o=>{st.menu=o;app.classList.toggle('dicht',!o);$('kopen').setAttribute('aria-expanded',o);$('kdicht').setAttribute('aria-expanded',o)};
$('kdicht').addEventListener('click',()=>{zetMenu(false);bewaar();$('kopen').focus()});$('kopen').addEventListener('click',()=>{zetMenu(true);bewaar();$('kdicht').focus()});

/* 6b. Tijdlijn: een oude kaart blijft staan tot de volgende begint; het laatste jaar toont enkel de onderlaag */
let vorige=periode(jaar);
function zetJaar(j,houd){jaar=Math.max(J0,Math.min(NU,j));const p=periode(jaar);if(p!==vorige&&!houd&&!st.uit)oud.forEach(l=>l.aan!==(l===p)&&zetAan(l,l===p));vorige=p;werkBij()}
let raf=0;
function werkBij(){const p=periode(jaar),i=oud.indexOf(p),f=j=>(j-J0)/(NU-J0)*100,zicht=oud.filter(l=>l.aan),t=$('kt');
  t.value=jaar;$('kj').textContent=jaar;$('kjn').textContent=p?.aan?naam(p):jaar>=NU?'vandaag':'geen oude kaart';t.setAttribute('aria-valuetext',jaar+', '+$('kjn').textContent);
  $('kper').hidden=!p;if(p){const e=oud[i+1]?.spec.jaar??NU;$('kper').style.left=f(p.spec.jaar)+'%';$('kper').style.width=f(e)-f(p.spec.jaar)+'%'}
  $('kticks').querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k<oud.length?oud[k].aan:jaar>=NU));
  $('kzl').textContent=zicht.length?zicht.map(l=>`${naam(l)} ${l.spec.periode}`).join(' + '):'';$('kzr').textContent=naam(basis)+(basis.spec.soort==='ohm'?' '+jaar:'');
  $('kswipe').hidden=!balkZicht();if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(basis.vt)basis.vt.changed();map.render()})}
$('kt').addEventListener('input',e=>{pauze();zetJaar(+e.target.value)});$('kt').addEventListener('change',bewaar);
$('kticks').innerHTML=[...oud.map(l=>`<button type="button" title="${esc(l.spec.t)}, ${l.spec.periode}"><i></i><span><b>${l.spec.jaar}</b> ${esc(naam(l))}</span></button>`),`<button type="button" title="Enkel de onderlaag"><i></i><span><b>${NU}</b> Vandaag</span></button>`].join('');
$('kticks').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pauze();const l=oud[[...$('kticks').children].indexOf(b)];oud.forEach(x=>x.aan!==(x===l)&&zetAan(x,x===l));zetJaar(l?l.spec.jaar:NU,true);bewaar()});
$('keeuw').innerHTML=[1600,1700,1800,1900,2000].map(j=>`<span style="left:${(j-J0)/(NU-J0)*100}%">${j}</span>`).join('');
/* labels schuiven opzij als ze te dicht bij elkaar staan; het streepje wijst naar het juiste jaar */
function legLabels(){const w=$('kticks').clientWidth,g=18,x=[...oud.map(l=>l.spec.jaar),NU].map(j=>(j-J0)/(NU-J0)*w),q=[...x];
  for(let i=1;i<q.length;i++)q[i]=Math.max(q[i],q[i-1]+g);q[q.length-1]=Math.min(q[q.length-1],w);for(let i=q.length-2;i>=0;i--)q[i]=Math.min(q[i],q[i+1]-g);
  [...$('kticks').children].forEach((b,i)=>{b.style.left=q[i]+'px';const d=x[i]-q[i],s=b.firstChild.style;s.height=Math.hypot(d,14)+'px';s.transform=`rotate(${-Math.atan2(d,14)}rad)`})}

/* 6b bis. Afspelen: het jaar volgt de klok, zodat een trage pc jaren overslaat in plaats van te vertragen */
let speelt=0,spT=0,spJ=0;
const speelKnop=()=>{const b=$('kplay'),a=!!speelt;b.innerHTML=`<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="${a?'M3 2h4v12H3zM9 2h4v12H9z':'M3 1.5 14 8 3 14.5z'}"/></svg>`;b.title=a?'Pauzeren':'Jaren afspelen';b.setAttribute('aria-label',b.title)};
function pauze(){if(!speelt)return;cancelAnimationFrame(speelt);speelt=0;speelKnop();bewaar()}
function speelStap(t){spJ+=Math.min(500,Math.max(0,t-spT))/1000*st.tempo;spT=t;const j=Math.min(NU,Math.floor(spJ));if(j!==jaar)zetJaar(j);if(j>=NU)return pauze();speelt=requestAnimationFrame(speelStap)}
$('kplay').addEventListener('click',()=>{if(speelt)return pauze();if(jaar>=NU)zetJaar(J0);
  /* zonder oude kaarten verandert enkel OpenHistoricalMap mee met het jaar */
  if(st.uit&&basis.spec.soort!=='ohm')zetBasis('ohm');
  spJ=jaar;spT=performance.now();speelt=requestAnimationFrame(speelStap);speelKnop()});
[['kmin',-1],['kplus',1]].forEach(([i,d])=>$(i).addEventListener('click',()=>{pauze();zetJaar(jaar+d);bewaar()}));
$('ktempo').addEventListener('change',e=>{st.tempo=+e.target.value;bewaar()});

/* 6b ter. Noordpijl: draait mee met de kaart (Alt + Shift + slepen, of met twee vingers) en zet het noorden terug boven */
const noord=()=>{const h=map.getView().getRotation();$('knoord').firstChild.style.transform=`rotate(${h}rad)`};
map.getView().on('change:rotation',noord);
$('knoord').addEventListener('click',()=>{wielStop();const v=map.getView(),h=v.getRotation();v.cancelAnimations();v.animate({rotation:Math.round(h/2/Math.PI)*2*Math.PI,duration:250},()=>v.setRotation(0))});

/* 6c. Schuifbalk */
function balkZicht(){return st.balkAan&&oud.some(l=>l.aan)}
const zetBalk=v=>{st.balk=Math.max(0,Math.min(1,v));$('kswipe').style.left=st.balk*100+'%';$('kgreep').setAttribute('aria-valuenow',Math.round(st.balk*100));$('kswipe').classList.toggle('lr',st.balk<.12);$('kswipe').classList.toggle('rr',st.balk>.88);map.render()};
{let d=null;const g=$('kswipe');g.addEventListener('pointerdown',e=>{const b=$('kmap').getBoundingClientRect();d=e.clientX-b.left-st.balk*b.width;g.setPointerCapture(e.pointerId);e.preventDefault();$('kgreep').focus()});
 g.addEventListener('pointermove',e=>{if(d==null)return;const b=$('kmap').getBoundingClientRect();zetBalk((e.clientX-b.left-d)/b.width)});
 const los=()=>{if(d!=null){d=null;bewaar()}};g.addEventListener('pointerup',los);g.addEventListener('pointercancel',los);
 $('kgreep').addEventListener('keydown',e=>{const v={ArrowLeft:st.balk-.02,ArrowRight:st.balk+.02,Home:0,End:1}[e.key];if(v==null)return;e.preventDefault();zetBalk(v);bewaar()})}
/* scrollen boven de schuifbalk zoomt ook de kaart */
$('kswipe').addEventListener('wheel',e=>{e.preventDefault();$('kmap').dispatchEvent(new WheelEvent('wheel',e))},{passive:false});
$('kbaan').addEventListener('change',e=>{st.balkAan=e.target.checked;werkBij();bewaar()});

/* 6d. Eigen dienst */
let gevonden=[];
const toonRes=()=>{const q=$('kfil').value.toLowerCase(),l=gevonden.filter(x=>(x.t+' '+x.laag).toLowerCase().includes(q));
  $('kres').innerHTML=l.slice(0,300).map(x=>`<button type="button" data-i="${gevonden.indexOf(x)}"${x.soort!=='wfs'&&!x.crs?' disabled title="Geen stelsel dat de kaart kent"':''}><span>${esc(x.t)}${x.t!==x.laag?`<br><small class="mono">${esc(x.laag)}</small>`:''}</span><span class="kbadge">${x.soort.toUpperCase()}</span></button>`).join('')||'<p class="kst">Geen laag met die naam.</p>'};
const eigen=x=>({...x,id:[x.soort,x.url,x.laag||''].join('|')});
$('kfil').addEventListener('input',toonRes);
$('kres').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const x=eigen(gevonden[b.dataset.i]);voegToe(x);$('kfst').textContent=x.t+' staat nu bij Eigen diensten.'});
$('kf').addEventListener('submit',async e=>{e.preventDefault();const m=$('kfst'),zeg=(t,f)=>{m.textContent=t;m.classList.toggle('fout',!!f)};$('kresw').hidden=true;
  let u=$('kurl').value.trim();if(!u)return zeg('Plak eerst een adres.',1);if(!/^https?:/i.test(u))u='https://'+u;
  try{new URL(u)}catch(x){return zeg('Dit is geen geldig adres.',1)}
  u=u.replace(/\{zoom\}/gi,'{z}');
  if(/\{z\}/i.test(u)&&/\{x\}/i.test(u)&&/\{-?y\}/i.test(u)){voegToe(eigen({soort:'xyz',badge:/wmts/i.test(u)?'WMTS':undefined,url:u.replace(/^http:/i,'https:'),t:/[?&]layer=([^&]+)/i.exec(u)?.[1]||'Tegels van '+new URL(u).hostname}));return zeg('De tegellaag staat nu bij Eigen diensten.')}
  const q=new URL(u).searchParams,par=n=>[...q].find(([k])=>k.toLowerCase()===n)?.[1],b=schoon(u);
  if(/getmap/i.test(par('request')||'')&&par('layers')){const c=epsg(par('crs')||par('srs'));voegToe(eigen({soort:'wms',url:b,laag:par('layers'),t:par('layers'),versie:par('version'),crs:VOORKEUR.includes(c)?c:MERC}));return zeg('De WMS-laag staat nu bij Eigen diensten.')}
  const wens=(par('service')||/wmts|wfs|wms/i.exec(u)?.[0]||'').toLowerCase(),soorten=/^(wmts|wms|wfs)$/.test(wens)?[wens]:['wmts','wms','wfs'];
  zeg('Bezig met de dienst te lezen…');const r=await Promise.allSettled(soorten.map(s=>leesCaps(b,s)));if(!$('kf'))return;
  const ok=[...new Map(r.filter(x=>x.status==='fulfilled').map(x=>[x.value.soort,x.value])).values()];if(!ok.length)return zeg(r[0].reason.message,1);
  gevonden=ok.flatMap(x=>x.lagen);$('kfil').value='';$('kresw').hidden=false;toonRes();zeg(`${gevonden.length} ${gevonden.length===1?'laag':'lagen'} gevonden. Klik op een laag om ze toe te voegen.`)});

/* 7. Coördinaten en gegevens op een punt */
const paar=p=>`${nl(p[0],1)} ; ${nl(p[1],1)}`,naarL=p=>ol.proj.transform(p,MERC,L72);
const rijen=o=>{const r=Object.entries(o).filter(([k,v])=>v!=null&&v!==''&&typeof v!=='object');return r.length?'<dl>'+r.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')+'</dl>':'<p class="kst">Geen gegevens op dit punt.</p>'};
map.on('pointermove',e=>{if(!e.dragging)$('kxy').textContent=paar(naarL(e.coordinate))+' m'});
let klik=0;
const sluit=()=>{klik++;$('kinfo').hidden=true;kruis.getSource().clear()};
function vraag(p){const nr=++klik,i=$('kinfo'),g=ol.proj.toLonLat(p),px=map.getPixelFromCoordinate(p);
  kruis.getSource().clear();kruis.getSource().addFeature(new ol.Feature(new ol.geom.Point(p)));
  i.innerHTML=`<button class="kx" type="button" aria-label="Sluiten">✕</button><h3>Punt</h3><dl><dt>Lambert 72</dt><dd class="num">${paar(naarL(p))} m</dd><dt>Lambert 2008</dt><dd class="num">${paar(ol.proj.transform(p,MERC,L08))} m</dd><dt>φ ; λ (WGS84)</dt><dd class="num">${g[1].toFixed(6).replace('.',',')}° ; ${g[0].toFixed(6).replace('.',',')}°</dd></dl>`;
  i.hidden=false;i.scrollTop=0;i.querySelector('.kx').onclick=sluit;
  const blok=(t,h)=>{const s=document.createElement('section');s.innerHTML=`<h3>${esc(t)}</h3><div>${h}</div>`;i.append(s);return s.lastChild};
  const raak=x=>px?map.getFeaturesAtPixel(px,{layerFilter:y=>y===x,hitTolerance:4}):[];
  if(basis.vt){const zien=new Set(),fs=raak(basis.vt).filter(f=>f.get('layer')!=='land_ohm_lines'&&!zien.has(f.get('osm_id'))&&zien.add(f.get('osm_id'))).slice(0,6);if(fs.length)blok('OpenHistoricalMap '+jaar,fs.map(f=>rijen({naam:f.get('name'),soort:[f.get('class'),f.get('type')].filter(Boolean).join(', ')||f.get('layer'),van:f.get('start_date'),tot:f.get('end_date')})).join('<hr>'))}
  for(const l of lagen){if(!l.aan||!l.ol)continue;
    if(l.spec.soort==='wfs'){const fs=raak(l.ol);if(fs.length)blok(l.spec.t,fs.slice(0,5).map(f=>{const {[f.getGeometryName()]:_,...a}=f.getProperties();return rijen(a)}).join('<hr>'));continue}
    if(l.spec.soort!=='wms'||l.spec.groep!=='eigen')continue;
    const uit=blok(l.spec.t,'<span class="kst">Laden…</span>');
    leesCaps(l.spec.url,'wms').then(async c=>{const f=c.lagen.find(x=>x.laag.toLowerCase()===l.spec.laag.toLowerCase());if(nr!==klik)return;if(!f?.vraagbaar)return uit.parentNode.remove();
      const fm=c.info.find(x=>/geo\+?json|application\/json/i.test(x))||c.info.find(x=>/^text\/html/i.test(x))||c.info.find(x=>/^text\/plain/i.test(x))||c.info[0];
      const r=await fetch(l.src.getFeatureInfoUrl(p,map.getView().getResolution(),MERC,{INFO_FORMAT:fm,FEATURE_COUNT:5}));if(!r.ok)throw 0;const t=(await r.text()).trim();if(nr!==klik)return;
      if(/json/i.test(fm)){uit.innerHTML=(JSON.parse(t).features||[]).map(x=>rijen(x.properties||{})).join('<hr>')||rijen({});return}
      if(/html/i.test(fm)){if(!t.replace(/<(style|title)[\s\S]*?<\/\1>|<[^>]+>/gi,'').trim()){uit.innerHTML=rijen({});return}uit.textContent='';const fr=document.createElement('iframe');fr.setAttribute('sandbox','');fr.title='Gegevens van '+l.spec.t;fr.srcdoc=t;uit.append(fr);return}
      uit.innerHTML=t?`<pre>${esc(t.slice(0,4000))}</pre>`:rijen({})}).catch(()=>{if(nr===klik)uit.textContent='De gegevens van dit punt konden niet opgehaald worden.'})}}
map.on('singleclick',e=>vraag(e.coordinate));
$('kga').addEventListener('submit',e=>{e.preventDefault();const g=v=>{v=v.replace(/\s/g,'').replace(',','.');return v===''?NaN:+v},x=g($('kgx').value),y=g($('kgy').value);
  if(!(x>=0&&x<=310000&&y>=0&&y<=272072)){$('kgst').textContent='Geef X en Y in meter, in Lambert 72. In België ligt X tussen 0 en 300 000 en Y tussen 20 000 en 250 000.';return}
  $('kgst').textContent='';const v=map.getView(),p=ol.proj.transform([x,y],L72,MERC);v.setCenter(p);if(v.getZoom()<17)v.setZoom(17);map.renderSync();vraag(p)});

/* 8. Start en stop */
let dood=false;
const schaal=()=>{const s=res()/.00028,r=10**Math.max(0,Math.floor(Math.log10(s))-1);$('ksch').textContent='1:'+nl(Math.round(s/r)*r)};
map.on('moveend',()=>{if(dood)return;schaal();bewaar();lagen.forEach(l=>l.spec.soort==='wfs'&&laadWfs(l))});
$('kreset').addEventListener('click',()=>{pauze();st.uit=null;lagenKnop();map.getView().setRotation(0);lagen.filter(l=>l.spec.groep==='eigen').forEach(weg);sluit();lagen.forEach(l=>{l.tr=0;l.aan=!!BEGIN.aan[l.spec.id];toon(l)});teken();
  basis.aan=false;toon(basis);basis=bases[0];basis.aan=true;toon(basis);$('kbasis').value=basis.spec.id;st.balkAan=$('kbaan').checked=true;zetBalk(BEGIN.balk);zetJaar(BEGIN.jaar,true);map.getView().setCenter(BEGIN.mid);map.getView().setZoom(BEGIN.zoom);bewaar()});
const ro=new ResizeObserver(()=>{maat();legLabels()});ro.observe(document.querySelector('header'));ro.observe($('kticks'));addEventListener('resize',maat);
maat();if(![1,5,10,25].includes(st.tempo))st.tempo=10;$('ktempo').value=st.tempo;speelKnop();lagenKnop();noord();zetMenu(st.menu);teken();legLabels();$('kbasis').value=basis.spec.id;$('kbaan').checked=st.balkAan;basis.aan=true;toon(basis);lagen.forEach(l=>l.aan&&toon(l));zetBalk(st.balk);werkBij();schaal();
return {redraw(){kruis.changed();lagen.forEach(l=>l.verf?.())},stop(){dood=true;klik++;cancelAnimationFrame(speelt);wielStop();cancelAnimationFrame(raf);lagen.forEach(l=>l.stop?.abort());removeEventListener('resize',maat);ro.disconnect();map.setTarget(null)},map}
}};
