import {useCardBatch,BatchMore} from '../../shared/ui/CardBatch';
import {useDeferredValue,useMemo,useState} from 'react';
import {ArrowLeft,ArrowUpRight,Search} from 'lucide-react';
import {ReaderByline} from '../../shared/ui/ReaderByline';
import {ReaderRail} from '../../shared/ui/ReaderRail';
import {ReferenceCard} from '../library/ReferenceCard';
import {searchReferences} from '../library/references';
import {matchesTerms,searchTerms} from '../library/search';
import {repairEntries,repairsReviewed} from './content';
import './engineering.css';

export const engineeringPath='#/engineering-repairs';
const categories=['All',...new Set(repairEntries.map(entry=>entry.category))];
type RepairEntry=(typeof repairEntries)[number];

function RepairArticle({entry}:{entry:RepairEntry}){
 const sections=entry.sections.map((section,index)=>({...section,id:`engineering-topic-${index+1}`}));
 const photo=entry.photo;
 return <main className="module guide-reader editorial-reader engineering">
  <div className="guide-reader-bar"><a href={engineeringPath}><ArrowLeft size={18}/> Engineering &amp; Repairs</a></div>
  <article className="editorial-article">
   <div className="editorial-heading"><p className="guide-category">{entry.category}</p><h1>{entry.title}</h1><p className="guide-intro">{entry.description}</p><ReaderByline detail={`Offline reference · Reviewed ${repairsReviewed}`}/></div>
   <div className="editorial-columns">
    <ReaderRail sections={[...sections,{id:'engineering-sources',title:'Sources'}]}/>
    <div className="editorial-body">
     <p className="editorial-safety">Reference only. Structural, mains electrical, gas and hazardous battery work require qualified help.</p>
     <figure className="engineering-photo">
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}/>
      <figcaption><a href={photo.source}>{photo.title}</a> by {photo.credit} · <a href={photo.license.url}>{photo.license.label}</a> · Resized and re-encoded for offline use.</figcaption>
     </figure>
     {sections.map(section=><section className="guide-section" id={section.id} tabIndex={-1} key={section.id}><h2>{section.title}</h2><p>{section.body}</p></section>)}
     <section className="guide-sources" id="engineering-sources" tabIndex={-1}><h2>Sources</h2><ul>{entry.sources.map(source=><li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul><p>Article and photo are available offline. External sources need a connection.</p></section>
    </div>
   </div>
  </article>
 </main>;
}

export function EngineeringRepairs({id}:{id?:string}){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('All');
 const deferredQuery=useDeferredValue(query);
 const previousReferences=useMemo(()=>category==='All'?searchReferences(deferredQuery,'Engineering & Repairs'):[],[category,deferredQuery]);
 const results=useMemo(()=>{const terms=searchTerms(deferredQuery);return repairEntries.filter(entry=>(category==='All'||category===entry.category)&&(!terms.length||matchesTerms(terms,[entry.title,entry.category,entry.description,...entry.sections.flatMap(section=>[section.title,section.body])].join(' '))))},[category,deferredQuery]);
 const total=results.length+previousReferences.length,batch=useCardBatch(total,JSON.stringify([deferredQuery,category]),!id);const refLimit=Math.max(0,batch.limit-results.length);
 if(id){
  const entry=repairEntries.find(item=>item.id===id);
  if(entry)return <RepairArticle entry={entry} key={entry.id}/>;
  return <main className="module engineering"><h1>Article not found</h1><a href={engineeringPath}>Return to Engineering &amp; Repairs</a></main>;
 }
 return <main className="module engineering" ref={batch.root} onScroll={batch.onScroll}>
  <div className="editorial-library-heading"><h1>Engineering &amp; Repairs</h1><p>Identify tools, understand fit and recognize when equipment is unsafe to use.</p><p className="module-note">Offline reference</p></div>
  <div className="guide-search"><div className="searchbar"><Search size={18} aria-hidden="true"/><input type="search" aria-label="Search engineering and repairs" placeholder="Search engineering and repairs…" value={query} onChange={event=>setQuery(event.target.value)}/></div></div>
  <div className="filters" aria-label="Engineering categories">{categories.map(item=><button type="button" key={item} className={category===item?'active':''} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div>
  <div className="editorial-list-heading"><h2>{category==='All'?'Field articles':category}</h2><span role="status">{results.length} {results.length===1?'article':'articles'}</span></div>
  <div className="engineering-grid">{results.slice(0,batch.limit).map(entry=><a className="engineering-card" key={entry.id} href={`${engineeringPath}/${entry.id}`}><img src={entry.photo.src} alt="" loading="lazy" decoding="async" width={entry.photo.width} height={entry.photo.height}/><div><span>{entry.category}</span><h2>{entry.title}</h2><p>{entry.description}</p><ArrowUpRight size={17} aria-hidden="true"/></div></a>)}</div>
  {!results.length&&<p className="empty">No matching articles.</p>}
  {previousReferences.length>0&&refLimit>0&&<details className="engineering-references"><summary>More offline reference notes</summary><div className="resource-grid">{previousReferences.slice(0,refLimit).map(reference=><ReferenceCard key={reference.url} item={reference}/>)}</div></details>}
  <BatchMore batch={batch} total={total}/>
 </main>;
}
