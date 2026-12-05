import {useEffect,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import type {Position} from '../../core/location/types';
import {getCurrentPosition} from '../../core/location/browserLocation';
import {locateAdministrative,adminDescription} from '../../core/location/administrative';
import {readLocal,writeLocal} from '../../core/storage/localStorage';
import {getAIConfig,askModel} from './aiProvider';
import {searchReferences} from '../library/references';
import type {Message} from './types';
const isLocationRequest=(q:string)=>/where (are|am) (we|i)|current location|my location|our location|coordinates|gps position/i.test(q);
export function useChat(setPosition:(position:Position|undefined)=>void){
 const [input,setInput]=useState(''),[messages,setMessages]=useState<Message[]>(()=>readLocal('chat-history',[])),[busy,setBusy]=useState(false);
 const aiRequest=useRef<AbortController|null>(null),inFlight=useRef(false);
 const [saveError,setSaveError]=useState(false);
 useEffect(()=>{setSaveError(!writeLocal('chat-history',messages.slice(-100)))},[messages]);
 function clearChat(){if(busy||inFlight.current||!confirm('Clear the conversation stored on this device?'))return;setMessages([]);setPosition(undefined)}



 async function send(e:FormEvent){e.preventDefault(); const q=input.trim().slice(0,8000);if(!q||busy||inFlight.current)return;inFlight.current=true;setInput('');setMessages(m=>[...m,{role:'user',text:q,tool:isLocationRequest(q)}].slice(-100) as Message[]);
 if(isLocationRequest(q)){
 setBusy(true); try {const p=await getCurrentPosition();setPosition(p);const admin=await locateAdministrative(p);const description=adminDescription(admin);setMessages(m=>[...m,{role:'assistant',text:(description?description+'\n':'')+'Device position: '+p.lat.toFixed(6)+'°, '+p.lon.toFixed(6)+'° (accuracy approximately '+Math.round(p.accuracy??0)+' m). Open the map to inspect the location.',position:p,tool:true}]);}catch{setMessages(m=>[...m,{role:'assistant',text:'No current position available. Check location permission and try again.',tool:true}])}finally{inFlight.current=false;setBusy(false)}
 }else {const terms=q.toLowerCase().match(/earthquake|cyclone|typhoon|zombie|war|wilderness|camping|first aid|plant|agriculture|engineering|power outage|nuclear|emergency|orienteering/g)??[];const matches=[...new Map(terms.flatMap(t=>searchReferences(t==='typhoon'?'cyclone':t)).map(r=>[r.url,r])).values()].slice(0,5);if(getAIConfig().provider==='none'||(!navigator.onLine&&getAIConfig().provider==='openrouter')){setMessages(m=>[...m,{role:'assistant',text:matches.length?'Relevant references from the local library. Tap a card to read its offline summary.':'Local reference mode is active. General AI conversation needs a configured, reachable model.',references:matches,tool:true}]);inFlight.current=false;return}setBusy(true);const c=new AbortController();aiRequest.current=c;const timeout=window.setTimeout(()=>c.abort(),60000);try{const answer=await askModel(q,messages.filter(x=>!x.tool&&!x.position),matches.map(r=>r.title+' — '+r.url),c.signal);setMessages(m=>[...m,{role:'assistant',text:answer,references:matches}])}catch(e){setMessages(m=>[...m,{role:'assistant',text:c.signal.aborted?'AI request stopped or timed out.':e instanceof Error?e.message:'AI unavailable.',references:matches,tool:true}])}finally{window.clearTimeout(timeout);aiRequest.current=null;inFlight.current=false;setBusy(false)}}}

return {input,setInput,messages,busy,saveError,clearChat,send,aiRequest};
}
