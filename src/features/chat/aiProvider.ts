import {readLocal,writeLocal} from '../../core/storage/localStorage';
export type AIConfig={provider:'none'|'openrouter'|'local';model:string;port:string};
export const getAIConfig=()=>readLocal<AIConfig>('ai-config',{provider:'none',model:'',port:'8080'});
export const saveAIConfig=(c:AIConfig)=>writeLocal('ai-config',c);
let sessionKey='';
export function setSessionKey(s:string){sessionKey=s.trim()}
export function hasSessionKey(){return !!sessionKey}
export async function askModel(q:string,history:{role:string;text:string}[],references:string[],signal:AbortSignal){
 const c=getAIConfig();if(c.provider==='none')throw Error('No AI provider configured.');if(!c.model.trim())throw Error('Enter a model identifier in Settings.');
 if(c.provider==='openrouter'&&!sessionKey)throw Error('Enter your API key in Settings for this session.');
 const port=Number(c.port);if(c.provider==='local'&&(!Number.isInteger(port)||port<1||port>65535))throw Error('Invalid local server port.');
 const endpoint=c.provider==='openrouter'?'https://openrouter.ai/api/v1/chat/completions':'http://127.0.0.1:'+port+'/v1/chat/completions';
 const headers:Record<string,string>={'Content-Type':'application/json'};if(c.provider==='openrouter')headers.Authorization='Bearer '+sessionKey;
 const messages=[{role:'system',content:'You are CyberScout, an emergency reference companion. Be concise, state uncertainty, never invent locations or source contents. Reference titles and links are an index only, not full documents. For safety-critical questions defer to authoritative instructions, emergency services when available, and never determine wild plant edibility from an AI answer. You do not have direct access to sensors or private files. Reference index: '+references.join('\n')},...history.slice(-8).map(m=>({role:m.role,content:m.text.slice(0,4000)})),{role:'user',content:q.slice(0,8000)}];
 const res=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({model:c.model,messages,max_tokens:700,stream:false}),signal,credentials:'omit',redirect:'error',cache:'no-store'});if(!res.ok)throw Error('AI provider returned HTTP '+res.status+'. Check model access, key and limits.');const j=await res.json();const text=j.choices?.[0]?.message?.content;if(typeof text!=='string'||!text.trim())throw Error('The AI provider returned no text.');return text;
}
