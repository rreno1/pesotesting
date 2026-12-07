import {useEffect,useState} from 'react';
import {modules} from './modules';
const pages=modules.map(m=>m.name);
const slug=(s:string)=>s.toLowerCase().replace(/ /g,'-');
const routeFor=(page:string)=>'#/'+slug(page);
const encyclopediaRoute=/^#\/encyclopedia\/([a-z0-9-]+)$/;
const guideRoute=/^#\/survival-guides\/([a-z0-9-]+)$/;
const agricultureRoute=/^#\/agriculture\/([a-z0-9-]+)$/;
const aidRoute=/^#\/first-aid\/([a-z0-9-]+)$/;
const handymanRoute=/^#\/handyman\/([a-z0-9-]+)$/;
function pageFor(hash:string){return aidRoute.test(hash)?'First Aid':handymanRoute.test(hash)?'Handyman':agricultureRoute.test(hash)?'Agriculture': encyclopediaRoute.test(hash)?'Encyclopedia':guideRoute.test(hash)?'Survival Guides':pages.find(p=>routeFor(p)===hash)||'Chat'}
function canonical(hash:string){if(hash==='#/home'||hash==='#/ai-chats')return routeFor('Chat');if(hash==='#/personal-documents')return routeFor('Documents');if(hash==='#/engineering-repairs'||hash.startsWith('#/engineering-repairs/'))hash=hash.replace('#/engineering-repairs','#/handyman');if(hash==='#/plants-agriculture')return routeFor('Agriculture');if(hash==='#/encyclopedia/wikipedia')return routeFor('Encyclopedia');return (guideRoute.test(hash)||encyclopediaRoute.test(hash)||agricultureRoute.test(hash)||aidRoute.test(hash)||handymanRoute.test(hash))?hash:routeFor(pageFor(hash))}
export function useNavigation(){const [hash,setHash]=useState(()=>canonical(location.hash));useEffect(()=>{const initial=canonical(location.hash);if(!history.state?.cyberscout){history.replaceState({cyberscout:true},'',routeFor('Chat'));if(initial!==routeFor('Chat')){if(guideRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Survival Guides'));if(encyclopediaRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Encyclopedia'));if(agricultureRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Agriculture'));if(aidRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('First Aid'));if(handymanRoute.test(initial))history.pushState({cyberscout:true},'',routeFor('Handyman'));history.pushState({cyberscout:true},'',initial)}}const change=()=>{const route=canonical(location.hash);if(location.hash!==route||!history.state?.cyberscout)history.replaceState({cyberscout:true},'',route);setHash(route)};change();window.addEventListener('popstate',change);window.addEventListener('hashchange',change);return()=>{window.removeEventListener('popstate',change);window.removeEventListener('hashchange',change)}},[]);
function go(next:string){if(!pages.includes(next))return;const route=routeFor(next);if(location.hash!==route)history.pushState({cyberscout:true},'',route);setHash(route)}
return {page:pageFor(hash),guideId:hash.match(guideRoute)?.[1],encyclopediaId:hash.match(encyclopediaRoute)?.[1],agricultureId:hash.match(agricultureRoute)?.[1],aidId:hash.match(aidRoute)?.[1],handymanId:hash.match(handymanRoute)?.[1],go}}
