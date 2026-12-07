import {Button} from './SystemUI';
import {useId,type ReactNode} from 'react';

export type ReaderSection = { id: string; title: string };

export function ReaderRail({sections,children}:{sections:ReaderSection[];children?:ReactNode}){
 const titleId=useId();
 function jump(id:string){
  const target=document.getElementById(id);
  if(!target)return;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:'auto'});
 }
 return <aside className="editorial-rail" aria-label="Article tools">
  {children}
  <nav className="editorial-toc" aria-labelledby={titleId}>
   <h2 id={titleId}>On this page</h2>
   {sections.map(({id,title})=><Button variant="plain" key={id} onClick={()=>jump(id)}>{title}</Button>)}
  </nav>
 </aside>
}
