import {useCardBatch,BatchMore} from '../../shared/ui/CardBatch';
import {ReaderByline} from '../../shared/ui/ReaderByline';
import {ReaderRail} from '../../shared/ui/ReaderRail';
import {memo,useDeferredValue,useEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,ArrowUpRight,Bookmark,Search} from 'lucide-react';
import {guides,guideFor,articlePath,type Guide} from './content';
import {Photo,Figure} from './Photo';
import {matchesTerms,searchTerms} from '../library/search';
const covers=import.meta.glob('./images/*.svg',{eager:true,query:'?url',import:'default'}) as Record<string,string>;
const cover=(g:Guide)=>covers['./images/'+g.art+'.svg'];
const key='cyberscout:guide-bookmarks';
function readBookmarks():string[]{try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value.filter(v=>typeof v==='string'):[]}catch{return []}}
const minutes=(g:Guide)=>Math.max(1,Math.ceil((g.description+' '+g.sections.map(s=>s.body).join(' ')+' '+g.checklist.join(' ')).split(/\s+/).length/200));
const Card=memo(function Card({guide:g,featured=false}:{guide:Guide;featured?:boolean}){return <a href={articlePath(g.id)} className={'guide-card'+(featured?' guide-featured':'')}><Photo id={g.id} fallback={cover(g)} decorative priority={featured}/><span className="guide-overlay"/><div className="guide-card-copy"><span className="guide-category">{g.category}{featured?' · Featured':''}</span><h2>{g.title}</h2><p>{g.description}</p><span className="guide-meta">{minutes(g)} min read <ArrowUpRight size={18}/></span></div></a>});
function Checklist({guide:g}:{guide:Guide}){const [done,setDone]=useState<number[]>([]);return <section className="guide-checklist"><h2>Field checklist</h2>{g.checklist.map((item,i)=><label key={item}><input type="checkbox" checked={done.includes(i)} onChange={()=>setDone(v=>v.includes(i)?v.filter(n=>n!==i):[...v,i])}/><span>{item}</span></label>)}</section>}
const inlinePhotos:Record<string,Record<string,string>>={
 water:{'Selecting a source':'bottle','Boiling':'boiling'},
 preparedness:{'Go-bag and home reserve':'food','Pack by system, not by shopping list':'aid-supplies'},
 typhoon:{'Understand the hazard':'haiyan','Floodwater and electricity':'flood'},
 earthquake:{'Coastal evacuation route rehearsal':'tsunami'},
 wilderness:{'Prevent an emergency':'trail','Navigation and signaling equipment':'communication'},
 shelter:{'Pitching in ordinary conditions':'shelter'},
 power:{'Battery inventory and runtime planning':'battery','Food and water':'food'},
 food:{'After flooding':'flood'},
 'first-aid':{'Prepare before an emergency':'aid-supplies'},
 heat:{'Prevent heat illness':'bottle'},
 flood:{'After exposure: clean-up and health precautions':'wash-station'},
 hygiene:{'Hand hygiene':'wash-station'},
 communication:{'Battery conservation':'battery'},
 radiological:{'Food, water and medicines':'food'},
 scenario:{'Review actual readiness':'preparedness'},
};
function paragraphs(body:string){const parts=body.trim().split(/(?<=[.!?])\s+(?=[A-Z*])/);if(parts.length<4)return [body.trim()];const chunks:string[]=[];for(let i=0;i<parts.length;i+=2)chunks.push(parts.slice(i,i+2).join(' '));return chunks}
function Inline({text}:{text:string}){return <>{text.split(/(\*\*[^*\n]+\*\*)/g).map((part,i)=>part.startsWith('**')&&part.endsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:part)}</>}
function GuideProse({body}:{body:string}){return <>{body.split(/\n\n+/).filter(b=>b.trim()).map((block,i)=>{const lines=block.trim().split('\n');if(lines.length>1&&lines.every((line,j)=>line.startsWith((j+1)+'. ')))return <ol className="guide-steps" key={i}>{lines.map((line,j)=><li key={j}><Inline text={line.replace(/^\d+\.\s+/,'')}/></li>)}</ol>;return paragraphs(block).map((p,j)=><p key={i+'-'+j}><Inline text={p}/></p>)})}</>}
function Reader({guide:g,bookmarks,toggle}:{guide:Guide;bookmarks:string[];toggle:(id:string)=>void}){
 const scroll=useRef<HTMLElement>(null);const [progress,setProgress]=useState(0);
 useEffect(()=>{scroll.current?.scrollTo(0,0);setProgress(0)},[g.id]);
 const related=guides.filter(x=>x.id!==g.id).sort((a,b)=>Number(b.category===g.category)-Number(a.category===g.category)).slice(0,3);
 const actions=g.quick;
 return <main ref={scroll} className="module guide-reader editorial-reader" onScroll={e=>{const el=e.currentTarget;setProgress(Math.round(el.scrollTop/Math.max(1,el.scrollHeight-el.clientHeight)*100))}}>
  <div className="guide-reader-bar"><a href="#/survival-guides"><ArrowLeft size={18}/> Survival Guides</a><button className="icon" aria-label={bookmarks.includes(g.id)?'Remove bookmark':'Bookmark guide'} aria-pressed={bookmarks.includes(g.id)} onClick={()=>toggle(g.id)}><Bookmark size={20} fill={bookmarks.includes(g.id)?'currentColor':'none'}/></button></div>
  <progress className="guide-progress" value={progress} max={100} aria-label="Reading progress"/>
  <article className="editorial-article">
   <div className="editorial-heading"><p className="guide-category">FIELD GUIDE <span> / </span> {g.category}</p><h1>{g.title}</h1><p className="guide-intro">{g.description}</p><ReaderByline detail={`06 Dec 2026 · ${minutes(g)} min read · Offline edition`}/></div>
   <Figure id={g.id} fallback={cover(g)} hero/>
   <div className="editorial-columns">
    <ReaderRail sections={[...g.sections.map((s,i)=>({id:'guide-section-'+i,title:s.title})),{id:'field-checklist',title:'Field checklist'},{id:'guide-sources',title:'Sources'}]}>
     <section className="guide-quick-actions" aria-label="Immediate actions"><h2>Immediate actions</h2><ol>{actions.map(a=><li key={a}>{a}</li>)}</ol></section>
    </ReaderRail>
    <div className="editorial-body">
     
     <p className="editorial-safety">Field reference, not a substitute for emergency services, local evacuation orders or practical training. Independent specialist review is pending.</p>
     {g.sections.map((s,i)=><section className="guide-section" id={'guide-section-'+i} tabIndex={-1} key={s.title}><h2>{s.title}</h2><GuideProse body={s.body}/>{inlinePhotos[g.id]?.[s.title]&&<Figure id={inlinePhotos[g.id][s.title]}/>}</section>)}
     <div id="field-checklist" tabIndex={-1}><Checklist guide={g}/></div>
     <section id="guide-sources" tabIndex={-1} className="guide-sources"><h2>Sources and further reading</h2><p>Original CyberScout field articles based on public guidance. External sources require connectivity. Editorial revision: 06 Dec 2026. Independent specialist review pending.</p>{g.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight size={14}/></a>)}</section>
    </div>
   </div>
  </article>
  <section className="guide-related editorial-related"><div className="editorial-section-label">CONTINUE READING</div><h2>Related field guides</h2><div className="guide-grid">{related.map(r=><Card key={r.id} guide={r}/>)}</div></section>
 </main>
}
export function SurvivalGuides({id}:{id?:string}){const [q,setQ]=useState(''),[cat,setCat]=useState('All'),[savedOnly,setSavedOnly]=useState(false),[bookmarks,setBookmarks]=useState(readBookmarks),[storageError,setStorageError]=useState(false);function toggle(id:string){const next=bookmarks.includes(id)?bookmarks.filter(x=>x!==id):[...bookmarks,id];setBookmarks(next);try{localStorage.setItem(key,JSON.stringify(next));setStorageError(false)}catch{setStorageError(true)}}const deferredQuery=useDeferredValue(q);const items=useMemo(()=>{const terms=searchTerms(deferredQuery);return guides.filter(g=>(cat==='All'||g.category===cat)&&(!savedOnly||bookmarks.includes(g.id))&&(!terms.length||matchesTerms(terms,[g.title,g.category,g.description,...g.sections.map(s=>s.title+' '+s.body),...g.quick,...g.checklist].join(' '))))},[deferredQuery,cat,savedOnly,bookmarks]);const batch=useCardBatch(items.length,JSON.stringify([deferredQuery,cat,savedOnly]),!id);const g=id?guideFor(id):undefined;if(id)return g?<><Reader key={g.id} guide={g} bookmarks={bookmarks} toggle={toggle}/>{storageError&&<div role="alert">Bookmark storage is unavailable.</div>}</>:<main className="module"><h1>Guide not found</h1><p>This article is not available in this edition.</p><a href="#/survival-guides">Return to survival guides</a></main>;const featured=cat==='All'&&!deferredQuery.trim()&&!savedOnly?items[0]:undefined;return <main className="module guides-library" ref={batch.root} onScroll={batch.onScroll}><div className="editorial-library-heading"><span className="editorial-section-label">THE FIELD LIBRARY</span><h1>Survival Guides</h1><p>Practical knowledge for the unexpected.</p></div><div className="guide-search"><div className="searchbar"><Search size={18}/><input aria-label="Search survival guides" placeholder="Search guides…" value={q} onChange={e=>setQ(e.target.value)}/></div><button className="icon guide-saved" aria-label="Show bookmarked guides" aria-pressed={savedOnly} onClick={()=>setSavedOnly(v=>!v)}><Bookmark size={20} fill={savedOnly?'currentColor':'none'}/></button></div><div className="filters">{['All',...new Set(guides.map(g=>g.category))].map(c=><button key={c} aria-pressed={cat===c} className={cat===c?'active':''} onClick={()=>setCat(c)}>{c}</button>)}</div>{featured&&<Card guide={featured} featured/>}<div className="editorial-list-heading"><h2>{featured?'Explore the library':savedOnly?'Saved guides':cat==='All'?'Search results':cat}</h2><span>{items.length} articles</span></div><div className="guide-grid">{items.slice(0,batch.limit).filter(g=>g!==featured).map(g=><Card key={g.id} guide={g}/>)}</div><BatchMore batch={batch} total={items.length}/>{!items.length&&<p className="empty">No matching guides.</p>}</main>}
