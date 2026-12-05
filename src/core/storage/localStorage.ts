export function readLocal<T>(key:string,fallback:T):T{try{const v=localStorage.getItem('cyberscout:'+key);return v?JSON.parse(v) as T:fallback}catch{return fallback}}
export function writeLocal(key:string,v:unknown){try{localStorage.setItem('cyberscout:'+key,JSON.stringify(v));return true}catch{return false}}
