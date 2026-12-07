import {Button} from './SystemUI';
import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import type {RefObject} from 'react';
const BATCH=7;
export function useCardBatch(total:number,filterKey:string,active=true){
 const root=useRef<HTMLElement>(null),sentinel=useRef<HTMLDivElement>(null),scrollTop=useRef(0),lastKey=useRef(filterKey);
 const [page,setPage]=useState({key:filterKey,limit:BATCH});
 const limit=Math.min(total,page.key===filterKey?page.limit:BATCH);
 const more=()=>setPage(previous=>({key:filterKey,limit:Math.min(total,(previous.key===filterKey?previous.limit:BATCH)+BATCH)}));
 useLayoutEffect(()=>{
  if(lastKey.current!==filterKey){lastKey.current=filterKey;scrollTop.current=0;setPage({key:filterKey,limit:BATCH});}
  if(active&&root.current)root.current.scrollTop=scrollTop.current;
 },[active,filterKey]);
 useEffect(()=>{
  const node=sentinel.current,container=root.current;
  if(!active||limit>=total||!node||!container||typeof IntersectionObserver==='undefined')return;
  let fired=false;
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry?.isIntersecting||fired)return;fired=true;observer.disconnect();
   setPage(previous=>({key:filterKey,limit:Math.min(total,(previous.key===filterKey?previous.limit:BATCH)+BATCH)}));
  },{root:container,rootMargin:'0px 0px 120px 0px'});
  observer.observe(node);return()=>observer.disconnect();
 },[active,filterKey,limit,total]);
 return {limit,root,sentinel,more,onScroll:()=>{if(root.current)scrollTop.current=root.current.scrollTop;}};
}
export function BatchMore({batch,total}:{batch:{limit:number;sentinel:RefObject<HTMLDivElement>;more:()=>void};total:number}){
 if(batch.limit>=total)return null;
 return <div className="batch-more" ref={batch.sentinel}><Button onClick={batch.more}>Show {Math.min(BATCH,total-batch.limit)} more</Button><span>{batch.limit} of {total}</span></div>;
}
