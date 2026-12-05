export type SavedDocument={id:string;name:string;size:number;blob:Blob};
async function db():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open('cyberscout-local',1);r.onupgradeneeded=()=>r.result.createObjectStore('documents',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function tx<T>(mode:IDBTransactionMode,fn:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction('documents',mode),r=fn(t.objectStore('documents'));t.oncomplete=()=>{d.close();resolve(r.result)};t.onabort=t.onerror=()=>{d.close();reject(t.error??Error('Storage error'))}})}
export const listDocuments=async()=>{const rows=await tx<SavedDocument[]>('readonly',s=>s.getAll());return rows.filter(d=>d&&typeof d.id==='string'&&typeof d.name==='string'&&typeof d.size==='number'&&d.blob instanceof Blob)};
export const saveDocument=(f:File)=>tx('readwrite',s=>s.put({id:crypto.randomUUID(),name:f.name,size:f.size,blob:f}));
export const deleteDocument=(id:string)=>tx('readwrite',s=>s.delete(id));
