function obj(v:unknown):v is Record<string,unknown>{return !!v&&typeof v==='object'&&!Array.isArray(v)}
function str(v:unknown):v is string{return typeof v==='string'}
function finite(v:unknown):v is number{return typeof v==='number'&&Number.isFinite(v)}
function position(v:unknown){return obj(v)&&finite(v.lat)&&finite(v.lon)&&Math.abs(v.lat)<=90&&Math.abs(v.lon)<=180&&(v.accuracy==null||finite(v.accuracy))&&(v.altitude==null||finite(v.altitude))}
function reference(v:unknown){return obj(v)&&['title','publisher','category','description','url','module'].every(k=>str(v[k]))&&safeUrl(v.url)}
function safeUrl(v:unknown){if(!str(v))return false;try{return new URL(v).protocol==='https:'}catch{return false}}
const validators:Record<string,(v:unknown)=>boolean>={
'chat-history':v=>obj(v)&&(v.role==='user'||v.role==='assistant')&&str(v.text)&&(v.position===undefined||position(v.position))&&(v.references===undefined||(Array.isArray(v.references)&&v.references.every(reference))),
'waypoints':v=>obj(v)&&str(v.id)&&str(v.name)&&position(v.position),
'articles':v=>obj(v)&&finite(v.pageid)&&str(v.title)&&(v.extract===undefined||str(v.extract)),
'checklist':str,
'knowledge-packs':v=>obj(v)&&str(v.id)&&str(v.title)&&str(v.version)&&Array.isArray(v.notes)&&v.notes.every(n=>obj(n)&&['id','title','category','body','publisher','source','reviewed'].every(k=>str(n[k]))&&safeUrl(n.source))
};
export function readLocal<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem('cyberscout:'+key);if(!raw)return fallback;const v:unknown=JSON.parse(raw);if(Array.isArray(fallback)){if(!Array.isArray(v))return fallback;const valid=validators[key];return (valid?v.filter(valid):v) as T}if(key==='ai-config'){if(!obj(v)||!['none','openrouter','local'].includes(String(v.provider))||!str(v.model)||!str(v.port))return fallback;}else if(v===null||typeof v!==typeof fallback)return fallback;return v as T}catch{return fallback}}
export function writeLocal(key:string,v:unknown){try{localStorage.setItem('cyberscout:'+key,JSON.stringify(v));return true}catch{return false}}
