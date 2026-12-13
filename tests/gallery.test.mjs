import test from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {listGallery,saveImage,clearGallery} from '../gallery.mjs';

function fixture(i){return {id:String(i),prompt:'test',date:new Date(i*1000).toISOString(),blob:new Blob([Uint8Array.of(255,216,255,217)],{type:'image/jpeg'})};}
test('image bytes survive closing and reopening the database; displayed URL is not saved',async()=>{
  const idb=new IDBFactory();
  await saveImage(fixture(1),idb);
  const [reopened]=await listGallery(idb);
  assert.equal(reopened.id,'1');
  assert.deepEqual(new Uint8Array(await reopened.blob.arrayBuffer()),Uint8Array.of(255,216,255,217));
  assert.equal(reopened.blob.type,'image/jpeg');
  assert.equal('url' in reopened,false);
});
test('newest 12 entries retained and an explicit clear is persisted',async()=>{
  const idb=new IDBFactory();
  for(let i=1;i<=13;i++) await saveImage(fixture(i),idb);
  const items=await listGallery(idb);
  assert.equal(items.length,12);
  assert.equal(items[0].id,'13');
  assert.equal(items.at(-1).id,'2');
  await clearGallery(idb);
  assert.deepEqual(await listGallery(idb),[]);
});
