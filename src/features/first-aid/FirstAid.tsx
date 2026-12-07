import {useCardBatch,BatchMore} from '../../shared/ui/CardBatch';
import {useDeferredValue,useMemo,useState} from 'react';
import {ArrowLeft,ArrowUpRight,Search} from 'lucide-react';
import {ReaderByline} from '../../shared/ui/ReaderByline';
import {ReaderRail} from '../../shared/ui/ReaderRail';
import {ReferenceCard} from '../library/ReferenceCard';
import {searchReferences} from '../library/references';
import {matchesTerms,searchTerms} from '../library/search';
import {firstAidArticles,firstAidSources,type AidArticle,type AidStep} from './content';
import './first-aid.css';

const root='#/first-aid';
const section=(id:string)=>'aid-step-'+id;
function StepDiagram({step:{id,visual}}:{step:AidStep}){
 const phone=id==='dial-emergency';
 const warning=id==='get-help-now';
 const chain=id==='check-scene';
 const height=phone?170:58+32*visual.items.length;
 return <figure className="aid-diagram">
  <svg viewBox={`0 0 352 ${height}`} role="img" aria-label={visual.alt} width="352" height={height}>
   <rect x="1" y="1" width="350" height={height-2} rx="12" fill="#101311" stroke="#516458"/>
   <text x="20" y="28" fill="#fff" fontSize="17" fontWeight="700">{visual.heading}</text>
   {phone?<g aria-hidden="true">
    <rect x="132" y="45" width="88" height="111" rx="10" fill="none" stroke="#adbbaf" strokeWidth="2"/>
    <text x="176" y="75" textAnchor="middle" fill="#fff" fontSize="11">Phone dialer</text>
    <text x="176" y="112" textAnchor="middle" fill="#9cf5b5" fontSize="28" fontWeight="700">911</text>
    <path d="M164 139h24" stroke="#adbbaf" strokeWidth="3" strokeLinecap="round"/>
   </g>:<>
    {chain&&<path d="M24 56v22m-4-4 4 4 4-4" stroke="#9cf5b5" fill="none"/>}
    {warning&&<path d="M234 50h8v95h-8m8-63h-8m0 32h8" stroke="#9cf5b5" fill="none"/>}
    {visual.items.map((item,i)=>{
     const y=56+32*i;
     const action=warning&&i===visual.items.length-1;
     return <g aria-hidden="true" key={item}>
      {action&&<rect x="34" y={y-20} width="196" height="28" rx="7" fill="#263f2e"/>}
      <circle cx="24" cy={y-5} r="4" fill="#9cf5b5"/>
      <text x="40" y={y} fill={action?'#bbfac9':'#f0f5f1'} fontSize="15">{item}</text>
     </g>
    })}
   </>}
  </svg>
  <figcaption>Illustrative step diagram · RR:CyberScout Field Deck</figcaption>
 </figure>
}
function Reader({article:a}:{article:AidArticle}){
 return <main className="module guide-reader editorial-reader aid"><div className="guide-reader-bar"><a href={root}><ArrowLeft size={18}/> First Aid</a></div>
  <article className="editorial-article">
   <div className="editorial-heading"><h1>{a.title}</h1><p className="guide-intro">{a.summary}</p><ReaderByline detail={`Source-checked ${a.reviewed}`}/></div>
   <div className="editorial-columns">
    <ReaderRail sections={a.steps.map(s=>({id:section(s.id),title:s.title}))}/>
    <div className="editorial-body">
     <p className="editorial-safety">For a serious emergency in the Philippines, call 911. This reference does not replace a dispatcher or first-aid training.</p>
     {a.steps.map((s,i)=><section id={section(s.id)} key={s.id} tabIndex={-1} className="guide-section">
      <h2>{i+1}. {s.title}</h2><p>{s.body}</p><StepDiagram step={s}/>
      <ul className="aid-step-sources" aria-label={`Sources for step ${i+1}`}>{s.sources.map(key=><li key={key}><a href={firstAidSources[key].url} target="_blank" rel="noopener noreferrer">{firstAidSources[key].name}</a></li>)}</ul>
     </section>)}
     <p className="module-note">The guidance and step diagrams are bundled offline. Source websites need an internet connection.</p>
    </div>
   </div>
  </article>
 </main>
}
export function FirstAid({id}:{id?:string}){
 const [query,setQuery]=useState('');
 const deferredQuery=useDeferredValue(query);
 const guides=useMemo(()=>{const terms=searchTerms(deferredQuery);return firstAidArticles.filter(a=>!terms.length||matchesTerms(terms,[a.title,a.summary,...a.steps.flatMap(s=>[s.title,s.body])].join(' ')))},[deferredQuery]);
 const refs=useMemo(()=>searchReferences(deferredQuery,'First Aid'),[deferredQuery]);
 const total=guides.length+refs.length,batch=useCardBatch(total,deferredQuery,!id);const refLimit=Math.max(0,batch.limit-guides.length);
 if(id){
  const article=firstAidArticles.find(a=>a.id===id);
  return article?<Reader article={article}/>:<main className="module"><h1>First Aid article not found</h1><a href={root}>Return to First Aid</a></main>;
 }
 return <main className="module aid" ref={batch.root} onScroll={batch.onScroll}>
  <div className="editorial-library-heading"><h1>First Aid</h1><p>Recognize urgent situations and get help safely.</p><p className="module-note">Offline reference · Philippines</p></div>
  <div className="searchbar"><Search size={18} aria-hidden="true"/><input type="search" aria-label="Search first aid" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search first aid…"/></div>
  <p className="editorial-safety">For a serious emergency in the Philippines, call 911. This reference does not replace a dispatcher or first-aid training.</p>
  {!!guides.length&&<section aria-label="First Aid guides"><h2>Field guides</h2><div className="resource-grid">{guides.slice(0,batch.limit).map(a=><a className="resource-card aid-card" key={a.id} href={`${root}/${a.id}`}><strong>{a.title}</strong><span>{a.summary}</span><span className="aid-card-action">Read guide <ArrowUpRight size={16} aria-hidden="true"/></span></a>)}</div></section>}
  {!!refs.length&&refLimit>0&&<section aria-label="Additional First Aid reference notes"><h2>Reference notes</h2><div className="resource-grid">{refs.slice(0,refLimit).map(r=><ReferenceCard key={r.url} item={r}/>)}</div></section>}
  <BatchMore batch={batch} total={total}/>
  {(!guides.length&&!refs.length)&&<p className="empty">No matching first-aid guides or references.</p>}
 </main>
}
