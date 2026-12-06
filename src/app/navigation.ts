import {useEffect,useState} from 'react';
import {modules} from './modules';
const pages=modules.map(m=>m.name);
const slug=(s:string)=>s==='AI Chats'?'home':s.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-');
const routeFor=(page:string)=>'#/'+slug(page);
const encyclopediaRoute=/^#\/encyclopedia\/([a-z0-9-]+)$/;
const guideRoute=/^#\/survival-guides\/([a-z0-9-]+)$/;
const agricultureRoute=/^#\/agriculture\/([a-z0-9-]+)$/;
function pageFor(hash:string){return agricultureRoute.test(hash)?'Agriculture': encyclopediaRoute.test(hash)?'Encyclopedia':guideRoute.test(hash)?'Survival Guides':pages.find(p=>routeFor(p)===hash)||'AI Chats'}
function canonical(hash:string){if(hash==='#/plants-agriculture')return routeFor('Agriculture');if(hash==='#/encyclopedia/wikipedia')return routeFor('Encyclopedia');return (guideRoute.test(hash)||encyclopediaRoute.test(hash)||agricultureRoute.test(hash))?hash:routeFor(pageFor(hash))}
export function useNavigation(){const [hash,setHash]=useState(()=>canonical(location.hash));useEffect(()=>{const initial=canonical(location.hash);if(!history.state?.cyberscout){history.replaceState({cyberscout:true},'',routeFor('AI Chats'));if(initial!==routeFor('AI Chats')){if(guideRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Survival Guides'));if(encyclopediaRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Encyclopedia'));if(agricultureRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Agriculture'));history.pushState({cyberscout:true},'',initial)}}const change=()=>{const route=canonical(location.hash);if(location.hash!==route||!history.state?.cyberscout)history.replaceState({cyberscout:true},'',route);setHash(route)};change();window.addEventListener('popstate',change);window.addEventListener('hashchange',change);return()=>{window.removeEventListener('popstate',change);window.removeEventListener('hashchange',change)}},[]);
function go(next:string){if(!pages.includes(next))return;const route=routeFor(next);if(location.hash!==route)history.pushState({cyberscout:true},'',route);setHash(route)}
return {page:pageFor(hash),guideId:hash.match(guideRoute)?.[1],encyclopediaId:hash.match(encyclopediaRoute)?.[1],agricultureId:hash.match(agricultureRoute)?.[1],go}}
