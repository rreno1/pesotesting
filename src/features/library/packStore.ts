import {matchesTerms,searchTerms} from './search';
import {readLocal} from '../../core/storage/localStorage';
type Note={id:string;title:string;category:string;body:string;publisher:string;source:string;reviewed:string};
type Pack={id:string;title:string;version:string;notes:Note[]};
export const STARTER_PACK_ID='cyberscout-starter';
const starter:Pack={id:STARTER_PACK_ID,title:'Field preparedness essentials',version:'1.0',notes:[
{id:'earthquake',title:'During an earthquake',category:'Natural calamities',body:'When shaking begins, get low, protect your head and neck under sturdy cover if available, and hold on until the shaking stops. Afterward, move to a safe area when it is safe to do so. Follow local authorities and be alert for aftershocks.',publisher:'PHIVOLCS',source:'https://www.phivolcs.dost.gov.ph/earthquake-advisory/',reviewed:'2026-12-06'},
{id:'water',title:'Safe drinking water after a disaster',category:'Food & water',body:'Prefer sealed safe bottled water. If the water is contaminated with germs, boiling is an effective treatment. Follow local boil-water instructions. Boiling or disinfecting water does not remove fuel, toxic chemicals or radioactive contamination; use a different safe supply if these are suspected.',publisher:'CDC',source:'https://www.cdc.gov/water-emergency/about/',reviewed:'2026-12-06'},
{id:'water-storage',title:'Emergency water storage',category:'Food & water',body:'Prepare a reserve of safe drinking water before emergencies. Use clean food-grade containers, keep them closed, label the storage date and store away from chemicals. Follow local public health advice for safe storage and replacement.',publisher:'CDC',source:'https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html',reviewed:'2026-12-06'}
]};
export function getPacks():Pack[]{return [starter,...readLocal<Pack[]>('knowledge-packs',[])]}
export function searchNotes(q:string){const words=searchTerms(q);return getPacks().flatMap(p=>p.notes.map(n=>({...n,pack:p.title,packId:p.id,imported:p.id!==starter.id}))).filter(n=>matchesTerms(words,n.title+' '+n.category+' '+n.body))}
