function obj(v:unknown):v is Record<string,unknown>{return !!v&&typeof v==='object'&&!Array.isArray(v)}
function str(v:unknown):v is string{return typeof v==='string'}
function safeUrl(v:unknown){if(!str(v))return false;try{return new URL(v).protocol==='https:'}catch{return false}}
const validators:Record<string,(v:unknown)=>boolean>={
'checklist':str,
'knowledge-packs':v=>obj(v)&&str(v.id)&&str(v.title)&&str(v.version)&&Array.isArray(v.notes)&&v.notes.every(n=>obj(n)&&['id','title','category','body','publisher','source','reviewed'].every(k=>str(n[k]))&&safeUrl(n.source))
};
export function readLocal<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem('cyberscout:'+key);if(!raw)return fallback;const v:unknown=JSON.parse(raw);if(Array.isArray(fallback)){if(!Array.isArray(v))return fallback;const valid=validators[key];return (valid?v.filter(valid):v) as T}if(v===null||typeof v!==typeof fallback)return fallback;return v as T}catch{return fallback}}
export function writeLocal(key:string,v:unknown){try{localStorage.setItem('cyberscout:'+key,JSON.stringify(v));return true}catch{return false}}
