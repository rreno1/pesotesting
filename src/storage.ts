export type SavedDocument={id:string;name:string;size:number;blob:Blob};
async function db():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open('cyberscout-local',1);r.onupgradeneeded=()=>r.result.createObjectStore('documents',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function tx<T>(mode:IDBTransactionMode,fn:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction('documents',mode),r=fn(t.objectStore('documents'));t.oncomplete=()=>{d.close();resolve(r.result)};t.onabort=t.onerror=()=>{d.close();reject(t.error??Error('Storage error'))}})}
export const listDocuments=()=>tx<SavedDocument[]>('readonly',s=>s.getAll());
export const saveDocument=(f:File)=>tx('readwrite',s=>s.put({id:crypto.randomUUID(),name:f.name,size:f.size,blob:f}));
export const deleteDocument=(id:string)=>tx('readwrite',s=>s.delete(id));
export function readLocal<T>(key:string,fallback:T):T{try{const v=localStorage.getItem('cyberscout:'+key);return v?JSON.parse(v) as T:fallback}catch{return fallback}}
export function writeLocal(key:string,v:unknown){try{localStorage.setItem('cyberscout:'+key,JSON.stringify(v));return true}catch{return false}}
