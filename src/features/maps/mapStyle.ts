import type {StyleSpecification} from 'maplibre-gl';
export function loadStyle():StyleSpecification{return {version:8,name:'CyberScout monochrome',glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',sources:{osm:{type:'vector',url:'https://tiles.openfreemap.org/planet',attribution:'© OpenStreetMap contributors · OpenFreeMap'}},layers:[
{id:'background',type:'background',paint:{'background-color':'#14191c'}},
{id:'water',type:'fill',source:'osm','source-layer':'water',paint:{'fill-color':'#090b0c','fill-outline-color':'#78858d'}},
{id:'waterways',type:'line',source:'osm','source-layer':'waterway',minzoom:8,paint:{'line-color':'#78858d','line-width':1}},
{id:'boundaries',type:'line',source:'osm','source-layer':'boundary',paint:{'line-color':'#b5bfc4','line-width':['interpolate',['linear'],['zoom'],0,.7,12,1.2]}},
{id:'roads-minor',type:'line',source:'osm','source-layer':'transportation',minzoom:9,paint:{'line-color':'#7e8b93','line-width':['interpolate',['linear'],['zoom'],9,.3,15,1.2,18,3]}},
{id:'roads-major',type:'line',source:'osm','source-layer':'transportation',filter:['in','class','motorway','trunk','primary','secondary'],paint:{'line-color':'#e5e9eb','line-width':['interpolate',['linear'],['zoom'],4,.4,12,1.8,18,5]}},
{id:'country-label',type:'symbol',source:'osm','source-layer':'place',maxzoom:7,filter:['==','class','country'],layout:{'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':['Noto Sans Regular'],'text-size':12},paint:{'text-color':'#e5e9eb','text-halo-color':'#090b0c','text-halo-width':1.2}},
{id:'place-label',type:'symbol',source:'osm','source-layer':'place',minzoom:3,filter:['!=','class','country'],layout:{'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],3,10,13,13]},paint:{'text-color':'#dce2e5','text-halo-color':'#090b0c','text-halo-width':1.2}},
{id:'street-label',type:'symbol',source:'osm','source-layer':'transportation_name',minzoom:11,layout:{'symbol-placement':'line','text-field':['coalesce',['get','name:en'],['get','name']],'text-font':['Noto Sans Regular'],'text-size':11},paint:{'text-color':'#dce2e5','text-halo-color':'#090b0c','text-halo-width':1.2}}
]}}
