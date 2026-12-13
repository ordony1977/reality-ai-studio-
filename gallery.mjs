const DB = 'reality-image-gallery';
const KEY = 'reality_gallery'; // Previous URL-only gallery; never deleted during migration.
const MAX_ENTRIES = 12;
function openGallery(idb) {
  return new Promise((resolve,reject)=>{
    const request = idb.open(DB,1);
    request.onupgradeneeded=()=>request.result.createObjectStore('images',{keyPath:'id'});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
    request.onblocked=()=>reject(new Error('مخزن الصور محجوب بتبويب آخر.'));
  });
}
async function transact(idb, mode, work) {
  const db = await openGallery(idb);
  try {
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('images',mode);
      let result;
      tx.oncomplete=()=>resolve(result);
      tx.onabort=()=>reject(tx.error || new Error('لم تُحفظ الصورة.'));
      try { work(tx.objectStore('images'),data=>{result=data}); } catch (error) { tx.abort(); reject(error); }
    });
  } finally { db.close(); }
}
function order(rows) { return rows.sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id)); }
export function listGallery(idb = indexedDB) {
  return transact(idb,'readonly',(store,out)=>{
    const query=store.getAll(); query.onsuccess=()=>out(order(query.result));
  });
}
export function saveImage(entry,idb = indexedDB) {
  return transact(idb,'readwrite',(store,out)=>{
    const put=store.put(entry);
    put.onsuccess=()=>{
      const query=store.getAll();
      query.onsuccess=()=>{
        const records=order(query.result);
        for(const item of records.slice(MAX_ENTRIES)) store.delete(item.id);
        out(records.slice(0,MAX_ENTRIES));
      };
    };
  });
}
export function clearGallery(idb = indexedDB) {
  return transact(idb,'readwrite',store=>store.clear());
}
export function readLegacy(storage = localStorage) {
  try {
    const values=JSON.parse(storage.getItem(KEY)||'[]');
    return Array.isArray(values)?values.slice(0,MAX_ENTRIES).filter(x=>x&&typeof x.url==='string'&&/^https:\/\//i.test(x.url)): [];
  } catch { return []; }
}
export function clearLegacy(storage = localStorage) { storage.removeItem(KEY); }
