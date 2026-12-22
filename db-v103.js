'use strict';
const LCDB=(()=>{const NAME='LifeCarDB',VERSION=3,STORES=['vehicles','registrations','policies','modifications','services','maintenance','documents','fuel','vehiclePhotos','settings','snapshots'];let db;
function req(r){return new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function open(){return new Promise((ok,no)=>{const r=indexedDB.open(NAME,VERSION);r.onupgradeneeded=()=>{for(const n of STORES)if(!r.result.objectStoreNames.contains(n))r.result.createObjectStore(n,{keyPath:'id'})};r.onsuccess=()=>{db=r.result;db.onversionchange=()=>db.close();ok(db)};r.onerror=()=>no(r.error)})}
function tx(store,mode,fn){return new Promise((ok,no)=>{const t=db.transaction(store,mode);let value;t.oncomplete=()=>ok(value);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error||new Error('Transaction aborted'));try{value=fn(t.objectStore(store))}catch(e){t.abort();no(e)}})}
async function put(s,obj){await tx(s,'readwrite',o=>o.put(obj));const got=await get(s,obj.id);if(!got)throw Error('Save verification failed');return got}
function get(s,id){return req(db.transaction(s).objectStore(s).get(id))}
function all(s){return req(db.transaction(s).objectStore(s).getAll())}
function del(s,id){return tx(s,'readwrite',o=>o.delete(id))}
function bulkReplace(data){return new Promise((ok,no)=>{const t=db.transaction(STORES.filter(s=>s!=='snapshots'),'readwrite');t.oncomplete=ok;t.onerror=()=>no(t.error);t.onabort=()=>no(t.error||Error('Restore aborted'));try{for(const s of STORES.filter(s=>s!=='snapshots')){const o=t.objectStore(s);o.clear();for(const row of (data[s]||[]))o.put(row)}}catch(e){t.abort();no(e)}})}
return{open,put,get,all,del,bulkReplace,STORES,VERSION}})();
