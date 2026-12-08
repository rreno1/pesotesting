import {SearchField,FilterBar,PageHeading,SectionHeading,ContentCard,CardGrid,ReaderToolbar,ReaderHeading,EmptyState} from '../../shared/ui/SystemUI';
import {useCardBatch,BatchMore} from '../../shared/ui/CardBatch';
import {useDeferredValue,useMemo,useState} from 'react';
import {ReaderByline} from '../../shared/ui/ReaderByline';
import {ReaderRail} from '../../shared/ui/ReaderRail';
import {ReferenceCard} from '../../shared/reference/ReferenceCard';
import {searchReferences} from '../../shared/reference/references';
import {matchesTerms,searchTerms} from '../../shared/reference/search';
import {handymanEntries,handymanReviewed} from './content';
import './handyman.css';

export const handymanPath='#/handyman';
const categories=['All',...new Set(handymanEntries.map(entry=>entry.category))];
type HandymanEntry=(typeof handymanEntries)[number];

function HandymanArticle({entry}:{entry:HandymanEntry}){
 const sections=entry.sections.map((section,index)=>({...section,id:`handyman-topic-${index+1}`}));
 const photo=entry.photo;
 return <main className="module guide-reader editorial-reader handyman">
  <ReaderToolbar href={handymanPath} label="Handyman"/>
  <article className="editorial-article">
   <ReaderHeading title={entry.title} category={entry.category} description={entry.description}><ReaderByline detail={`Offline reference · Reviewed ${handymanReviewed}`}/></ReaderHeading>
   <div className="editorial-columns">
    <ReaderRail sections={[...sections,{id:'handyman-sources',title:'Sources'}]}/>
    <div className="editorial-body">
     <p className="editorial-safety">Reference only. Structural, mains electrical, gas and hazardous battery work require qualified help.</p>
     <figure className="handyman-photo">
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}/>
      <figcaption><a href={photo.source}>{photo.title}</a> by {photo.credit} · <a href={photo.license.url}>{photo.license.label}</a> · Resized and re-encoded for offline use.</figcaption>
     </figure>
     {sections.map(section=><section className="guide-section" id={section.id} tabIndex={-1} key={section.id}><h2>{section.title}</h2><p>{section.body}</p></section>)}
     <section className="guide-sources" id="handyman-sources" tabIndex={-1}><h2>Sources</h2><ul>{entry.sources.map(source=><li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul><p>Article and photo are available offline. External sources need a connection.</p></section>
    </div>
   </div>
  </article>
 </main>;
}

export function Handyman({id}:{id?:string}){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('All');
 const deferredQuery=useDeferredValue(query);
 const previousReferences=useMemo(()=>category==='All'?searchReferences(deferredQuery,'Handyman'):[],[category,deferredQuery]);
 const results=useMemo(()=>{const terms=searchTerms(deferredQuery);return handymanEntries.filter(entry=>(category==='All'||category===entry.category)&&(!terms.length||matchesTerms(terms,[entry.title,entry.category,entry.description,...entry.sections.flatMap(section=>[section.title,section.body])].join(' '))))},[category,deferredQuery]);
 const total=results.length+previousReferences.length,batch=useCardBatch(total,JSON.stringify([deferredQuery,category]),!id);const refLimit=Math.max(0,batch.limit-results.length);
 if(id){
  const entry=handymanEntries.find(item=>item.id===id);
  if(entry)return <HandymanArticle entry={entry} key={entry.id}/>;
  return <main className="module handyman"><h1>Article not found</h1><a href={handymanPath}>Return to Handyman</a></main>;
 }
 return <main className="module handyman" ref={batch.root} onScroll={batch.onScroll}>
  <PageHeading title="Handyman" kicker="The field library" description="Identify tools, understand fit and recognize when equipment is unsafe to use." note="Offline reference"/>
  <SearchField aria-label="Search Handyman" placeholder="Search Handyman…" value={query} onChange={event=>setQuery(event.target.value)}/>
  <FilterBar items={categories} value={category} onChange={setCategory} label="Handyman categories"/>
  <SectionHeading title={category==='All'?'Field articles':category} meta={results.length+' '+(results.length===1?'article':'articles')}/>
  <CardGrid>{results.slice(0,batch.limit).map(entry=><ContentCard key={entry.id} href={`${handymanPath}/${entry.id}`} title={entry.title} category={entry.category} description={entry.description} className="ui-card-contain-media" media={<img src={entry.photo.src} alt="" loading="lazy" decoding="async" width={entry.photo.width} height={entry.photo.height}/>}/>)}</CardGrid>
  {!results.length&&<EmptyState>No matching articles.</EmptyState>}
  {previousReferences.length>0&&refLimit>0&&<details className="handyman-references"><summary>More offline reference notes</summary><CardGrid>{previousReferences.slice(0,refLimit).map(reference=><ReferenceCard key={reference.url} item={reference}/>)}</CardGrid></details>}
  <BatchMore batch={batch} total={total}/>
 </main>;
}
