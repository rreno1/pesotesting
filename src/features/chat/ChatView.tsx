import {useEffect,useRef} from 'react';
import {Compass,ArrowUp,ArrowUpRight,LocateFixed} from 'lucide-react';
import {modules} from '../../app/modules';
import {Spinner} from '../../shared/ui/Spinner';
import {ReferenceCard} from '../library/ReferenceCard';
import {getAIConfig} from './aiProvider';
import type {useChat} from './useChat';
import type {Position} from '../../core/location/types';
export function ChatView({chat,go,openLocation}:{chat:ReturnType<typeof useChat>;go:(name:string)=>void;openLocation:(position:Position)=>void}){
const {input,setInput,messages,busy,saveError,clearChat,send,aiRequest}=chat;
const bottom=useRef<HTMLDivElement>(null);
useEffect(()=>{bottom.current?.scrollIntoView({behavior:'smooth',block:'end'})},[messages]);
return <main className="chat"><section className="chat-scroll">{messages.length===0?<div className="welcome"><Compass size={55} strokeWidth={1.2}/><h1>Ready for the field.</h1><p>Your navigation and knowledge companion.</p><div className="quick">{modules.slice(1,5).map(({name,icon:Icon})=><button key={name} onClick={()=>go(name)}><Icon size={21}/>{name}<ArrowUpRight size={14}/></button>)}</div><small>{getAIConfig().provider==='none'?'Reference mode · AI not connected':'AI provider configured · see Settings'}</small></div>:<div className="messages">{messages.map((m,i)=><article key={i} className={m.role}><p>{m.text}</p>{m.references?.map(r=><ReferenceCard key={r.url} item={r}/>)}{m.position&&<button className="action" onClick={()=>{openLocation(m.position!)}}><LocateFixed size={16}/> View current location</button>}</article>)}{busy&&<div className="muted loading-inline"><Spinner label="Working"/> Working… {aiRequest.current&&<button className="action" onClick={()=>aiRequest.current?.abort()}>Stop</button>}</div>}<div ref={bottom}/></div>}</section><form className="composer" onSubmit={send}><input aria-label="Message" value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask CyberScout…" autoComplete="off"/><button aria-label="Send message" disabled={!input.trim()||busy}><ArrowUp size={20}/></button></form><div className="chat-footer"><span>{saveError?"Chat storage unavailable":"Chat saved on this device"} · Web prototype</span><button onClick={clearChat} disabled={busy||!messages.length}>Clear chat</button></div></main>;
}
