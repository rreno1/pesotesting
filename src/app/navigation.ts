import {useEffect,useState} from 'react';
import {modules} from './modules';
const pages=modules.map(m=>m.name);
const slug=(s:string)=>s==='AI Chat'?'chat':s.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-');
export const routeFor=(page:string)=>'#/'+slug(page);
export function pageFor(hash:string){return pages.find(p=>routeFor(p)===hash)||'AI Chat'}
export function useNavigation(){const [page,setPage]=useState(()=>pageFor(location.hash));useEffect(()=>{const current=pageFor(location.hash);if(!history.state?.cyberscout){history.replaceState({cyberscout:true},'',routeFor('AI Chat'));if(current!=='AI Chat')history.pushState({cyberscout:true},'',routeFor(current))}else if(location.hash!==routeFor(current))history.replaceState({cyberscout:true},'',routeFor(current));const change=()=>{const next=pageFor(location.hash);const route=routeFor(next);if(location.hash!==route)history.replaceState({cyberscout:true},'',route);setPage(next)};window.addEventListener('popstate',change);window.addEventListener('hashchange',change);return()=>{window.removeEventListener('popstate',change);window.removeEventListener('hashchange',change)}},[]);
function go(next:string){if(!pages.includes(next))return;if(location.hash!==routeFor(next))history.pushState({cyberscout:true},'',routeFor(next));setPage(next)}
return {page,go}}
