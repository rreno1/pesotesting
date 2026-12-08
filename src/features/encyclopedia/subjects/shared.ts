import type {Entry} from '../catalog';

type Refs = Entry['sources'];
export type CoreRow={id:string;title:string;topic:string;category:string;group:string;aliases:string[];summary:string;body:string;example:string;facts:[string,string,string];refs:Refs;related:string[];};
export const reference=(label:string,url:string)=>[{label,url}];
export const plate=reference('NOAA Ocean Exploration · Plate boundaries','https://oceanexplorer.noaa.gov/ocean-fact/plate-boundaries/');
export const quake=reference('USGS · Magnitude versus intensity','https://www.usgs.gov/faqs/what-difference-between-earthquake-magnitude-and-earthquake-intensity-what-modified-mercalli');
export const chem=(label:string,section:string)=>reference('OpenStax Chemistry 2e · '+label,'https://openstax.org/books/chemistry-2e/pages/'+section);
export const heritage=(name:string,id:string)=>reference('UNESCO World Heritage Centre · '+name,'https://whc.unesco.org/en/list/'+id+'/');
export const mech=reference('OpenStax Physics · Simple machines','https://openstax.org/books/physics/pages/9-3-simple-machines');
export const si=reference('BIPM · International System of Units','https://www.bipm.org/en/publications/si-brochure');


const scienceSources = {
 eclipse:{label:'NASA · Why do eclipses happen?',url:'https://science.nasa.gov/eclipses/geometry/'},
 solarSafety:{label:'NASA · Eclipse viewing safety',url:'https://science.nasa.gov/eclipses/safety/'},
 types:{label:'NASA · Types of solar eclipses',url:'https://science.nasa.gov/eclipses/types/'},
 moon:{label:'NASA · Eclipses and the Moon',url:'https://science.nasa.gov/moon/eclipses/'},
 parallax:{label:'OpenStax Astronomy 2e · Surveying the Stars',url:'https://openstax.org/books/astronomy-2e/pages/19-2-surveying-the-stars'},
 buoyancy:{label:'OpenStax University Physics · Archimedes’ Principle and Buoyancy',url:'https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy'},
 heat:{label:'OpenStax Physics · Heat, Specific Heat, and Heat Transfer',url:'https://openstax.org/books/physics/pages/11-2-heat-specific-heat-and-heat-transfer'},
 air:{label:'NOAA JetStream · Air Pressure',url:'https://www.noaa.gov/jetstream/atmosphere/air-pressure'},
 humidity:{label:'NOAA National Data Buoy Center · Automated Data Quality Control Handbook',url:'https://www.ndbc.noaa.gov/publications/NDBCHandbookofAutomatedDataQualityControl2023.pdf#page=43'},
 heritage:{label:'National Museum of the Philippines · Archaeological evidence of maritime relations',url:'https://www.nationalmuseum.gov.ph/2022/09/20/the-9th-to-10th-century-archaeological-evidence-of-maritime-relations-between-the-philippines-and-the-islands-of-southeast-asia/'},
 baybayin:{label:'National Museum of the Philippines · Baybayin gallery',url:'https://www.nationalmuseum.gov.ph/exhibitions/anthropology/baybayin/'},
 postma:{label:'Antoon Postma · Laguna Copper-Plate Inscription: Text and Commentary',url:'https://www.sealang.net/oldmalay/archives/postma1992laguna.pdf#page=6'},
 museum:{label:'National Museum Library · Baybayin exhibition catalogue',url:'https://library.nationalmuseum.gov.ph/cgi-bin/koha/opac-detail.pl?biblionumber=135'},
 jikji:{label:'UNESCO · Jikji Memory of the World nomination',url:'https://media.unesco.org/sites/default/files/webform/mow001/korea_buljo_jikj_simch_yo_jeol.pdf'},
 gutenberg:{label:'Library of Congress · The Gutenberg Bible',url:'https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html'},
 GutenbergGuide:{label:'Library of Congress · Gutenberg Bible research guide',url:'https://guides.loc.gov/gutenberg/introduction'}
};
export type ScienceRow={id:string;title:string;scientific:string;category:Entry['category'];group:string;aliases:string[];refs:(keyof typeof scienceSources)[];summary:string;body:string;context:string;facts:[string,string,string];related:string[];safety?:string};

export const coreEntries=(rows:CoreRow[]):Entry[]=>rows.map(r=>({id:r.id,title:r.title,scientific:r.topic,category:r.category,group:r.group,aliases:r.aliases,summary:r.summary,classification:r.category+' · '+r.group,safety:'Educational reference.',food:'not-applicable',sections:[{title:'How it works',body:r.body},{title:'Example and limits',body:r.example}],facts:r.facts,sources:r.refs,photo:null,related:r.related}));

export const scienceEntries=(rows:ScienceRow[]):Entry[]=>rows.map(r=>({
 id:r.id,title:r.title,scientific:r.scientific,category:r.category,group:r.group,aliases:r.aliases,
 summary:r.summary,classification:r.category+' · '+r.group,
 safety:r.safety??'Educational reference.',
 food:'not-applicable',sections:[{title:'Overview',body:r.summary},{title:'Key details',body:r.body},{title:'How to interpret it',body:r.context}],
 facts:r.facts,sources:r.refs.map(k=>scienceSources[k]),photo:null,related:r.related
}));
