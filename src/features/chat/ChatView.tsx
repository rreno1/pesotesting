import {useEffect,useRef} from 'react';
import {ArrowUp,ArrowUpRight} from 'lucide-react';
import {modules} from '../../app/modules';
import {Spinner} from '../../shared/ui/Spinner';
import {ReferenceCard} from '../library/ReferenceCard';
import {getAIConfig} from './aiProvider';
import type {useChat} from './useChat';
export function ChatView({chat,go}:{chat:ReturnType<typeof useChat>;go:(name:string)=>void}){
const {input,setInput,messages,busy,saveError,clearChat,send,aiRequest}=chat;
const bottom=useRef<HTMLDivElement>(null);
useEffect(()=>{bottom.current?.scrollIntoView({behavior:'smooth',block:'end'})},[messages]);
return <main className="chat"><section className="chat-scroll">{messages.length===0?<div className="welcome"><img className="welcome-brand" src="/icon-192.png" width={192} height={192} alt="" aria-hidden="true"/><h1>Ready for the field.</h1><p>Your offline knowledge companion.</p><div className="quick">{modules.slice(1,5).map(({name,icon:Icon})=><button key={name} onClick={()=>go(name)}><Icon size={21}/>{name}<ArrowUpRight size={14}/></button>)}</div><small>{getAIConfig().provider==='none'?'Reference mode · AI not connected':'AI provider configured · see Settings'}</small></div>:<div className="messages">{messages.map((m,i)=><article key={i} className={m.role}><p>{m.position&&m.role==='assistant'?m.text.replace(/(\(accuracy approximately \d+ m\)\.).*$/,'$1'):m.text}</p>{m.references?.map(r=><ReferenceCard key={r.url} item={r}/>)}</article>)}{busy&&<div className="muted loading-inline"><Spinner label="Working"/> Working… {aiRequest.current&&<button className="action" onClick={()=>aiRequest.current?.abort()}>Stop</button>}</div>}<div ref={bottom}/></div>}</section><form className="composer" onSubmit={send}><input aria-label="Message" value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask CyberScout…" autoComplete="off"/><button aria-label="Send message" disabled={!input.trim()||busy}><ArrowUp size={20}/></button></form><div className="chat-footer"><span className={saveError?'state-error':undefined}>{saveError?"Chat storage unavailable":"Chat saved on this device"} · Web prototype</span><button onClick={clearChat} disabled={busy||!messages.length}>Clear chat</button></div></main>;
}
