import {contentFor} from './offlineContent';
export type Reference={title:string;publisher:string;category:string;description:string;url:string;module:string};
const s='Survival Guides',p='Plants & Agriculture',f='First Aid',e='Engineering & Repairs';
export const references:Reference[]=[
{title:'Wilderness Survival',publisher:'Scouting America',category:'Wilderness',description:'Official merit badge resources and pamphlet.',url:'https://www.scouting.org/merit-badges/wilderness-survival/',module:s},
{title:'Emergency Preparedness',publisher:'Scouting America',category:'Preparedness',description:'Disaster planning and emergency kits.',url:'https://www.scouting.org/merit-badges/emergency-preparedness/',module:s},
{title:'Camping',publisher:'Scouting America',category:'Wilderness',description:'Camping skills and equipment.',url:'https://www.scouting.org/merit-badges/camping/',module:s},
{title:'Orienteering',publisher:'Scouting America',category:'Navigation',description:'Map and compass navigation.',url:'https://www.scouting.org/merit-badges/orienteering/',module:s},
{title:'Earthquake Preparedness',publisher:'PHIVOLCS',category:'Natural calamities',description:'Philippine earthquake preparedness resources.',url:'https://www.phivolcs.dost.gov.ph/earthquake-advisory/',module:s},
{title:'Tropical Cyclones',publisher:'PAGASA',category:'Natural calamities',description:'Typhoon and storm surge information.',url:'https://bagong.pagasa.dost.gov.ph/information/storm-surge',module:s},
{title:'Explosive Remnants of War',publisher:'ICRC',category:'Civilian conflict safety',description:'Civilian awareness of unexploded ordnance hazards.',url:'https://www.icrc.org/en/law-and-policy/explosive-remnants-war',module:s},
{title:'Preparedness 101: Zombie Pandemic',publisher:'CDC · 2011',category:'Fictional scenarios',description:'Fictional graphic novel for real-world disaster preparedness.',url:'https://stacks.cdc.gov/view/cdc/6023',module:s},
{title:'Power Outages',publisher:'Ready.gov',category:'Infrastructure',description:'Preparing for power interruptions.',url:'https://www.ready.gov/power-outages',module:s},
{title:'Nuclear Explosion',publisher:'Ready.gov',category:'Radiological emergencies',description:'Civilian emergency preparedness.',url:'https://www.ready.gov/nuclear-explosion',module:s},
{title:'International First Aid Guidelines 2025',publisher:'IFRC',category:'Medical reference',description:'First aid, resuscitation and education guidelines.',url:'https://www.ifrc.org/document/ifrc-international-first-aid-resuscitation-and-education-guidelines-2025',module:f},
{title:'First Aid Merit Badge',publisher:'Scouting America',category:'Training',description:'Official first aid learning resources.',url:'https://www.scouting.org/merit-badges/first-aid/',module:f},
{title:'Plants of the World Online',publisher:'Royal Botanic Gardens, Kew',category:'Identification',description:'Scientific plant names and botanical descriptions.',url:'https://powo.science.kew.org/',module:p},
{title:'Agricultural Training Institute',publisher:'Philippine Department of Agriculture',category:'Cultivation',description:'Agricultural training and learning resources.',url:'https://ati.da.gov.ph/',module:p},
{title:'Poison Control',publisher:'National Capital Poison Center',category:'Toxicity',description:'Poison prevention and exposure reference; US-based service.',url:'https://www.poison.org/',module:p},
{title:'Practical Action',publisher:'Practical Action',category:'Appropriate technology',description:'Engineering and sustainable development resources.',url:'https://practicalaction.org/',module:e},
{title:'Engineering Merit Badge',publisher:'Scouting America',category:'Engineering',description:'Engineering fundamentals and educational resources.',url:'https://www.scouting.org/merit-badges/engineering/',module:e}
];
export function searchReferences(q:string,module?:string){const words=q.toLowerCase().trim().split(/\s+/).filter(Boolean);return references.filter(r=>(!module||r.module===module)&&words.every(w=>(r.title+' '+r.publisher+' '+r.category+' '+r.description+' '+contentFor(r.title).join(' ')).toLowerCase().includes(w)));}
