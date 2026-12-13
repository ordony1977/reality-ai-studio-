import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {models,publicModels} from '../model-catalog.mjs';
import {generateImage, generationRequest, WORKER_URL, decodeImageResponse} from '../gateway.mjs';
import {readLegacy} from '../gallery.mjs';
const schnell='@cf/black-forest-labs/flux-1-schnell';
const klein='@cf/black-forest-labs/flux-2-klein-4b';
const request={model:schnell,prompt:'  mountain landscape  ',size:'1024x1024'};
test('all 36 entries accounted for; unready models cannot generate',()=>{
  assert.equal(models.length,36);
  assert.equal(new Set(models.map(x=>x.id)).size,36);
  assert.deepEqual(models.filter(x=>x.state==='verified').map(x=>x.id),[schnell]);
  assert.throws(()=>generationRequest(klein,'landscape','512x512'),/غير متاح/);
  assert.throws(()=>generationRequest(schnell,'landscape','512x512'),/المقاس/);
});
test('public catalog excludes historical key-dependent and billable provider options',()=>{
  assert.deepEqual(publicModels.map(m=>m.id),[schnell,klein]);
  for (const m of models.filter(m=>m.state!=='verified')) {
    assert.throws(()=>generationRequest(m.id,'landscape','1024x1024'),/غير متاح/);
  }
});
test('Schnell request unchanged, one Worker call, no browser credential',async()=>{
  let n=0;
  const b=await generateImage(request,{fetcher:async (url,opt)=>{
    n++;
    assert.equal(url,WORKER_URL);
    assert.equal(opt.credentials,'omit');
    assert.deepEqual(opt.headers,{'Content-Type':'application/json'});
    assert.deepEqual(JSON.parse(opt.body),{provider:'cloudflare',model:schnell,prompt:'mountain landscape'});
    return Response.json({image:'data:image/jpeg;base64,/9j/2Q=='});
  }});
  assert.equal(n,1);
  assert.equal(b.type,'image/jpeg');
  assert.equal(b.size,4);
});
test('no fallback or raw error disclosure on 429 and auth failures',async()=>{
  for(const status of [429,403,502]){
    let n=0;
    await assert.rejects(generateImage(request,{fetcher:async()=>{
      n++;return Response.json({error:'private detail'},{status});
    }}),err=>!err.message.includes('private detail'));
    assert.equal(n,1);
  }
});
test('reject remote URLs, non-image responses and oversized bodies',async()=>{
  for(const r of [Response.json({url:'https://example.test/p'}),new Response('<html>'),new Response('a',{headers:{'content-type':'image/jpeg','content-length':'13000000'}})]) {
    await assert.rejects(decodeImageResponse(r));
  }
});
test('timeout aborts once instead of retrying',async()=>{
  let n=0;
  await assert.rejects(generateImage(request,{timeoutMs:5,fetcher:(_,opt)=>new Promise((_,reject)=>{
    n++;opt.signal.addEventListener('abort',()=>reject(new Error('end')),{once:true});
  })}),/مهلة/);
  assert.equal(n,1);
});
test('legacy gallery retains previous HTTPS items only',()=>{
  const items=readLegacy({getItem:()=>JSON.stringify([{url:'https://example.test/a.jpg'},{url:'javascript:alert(1)'},null])});
  assert.equal(items.length,1);
});
test('UI does not load third-party scripts or collect credentials',async()=>{
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  assert.doesNotMatch(html,/type="password"|<script src="https:|id="[^"]*(?:key|token)"/i);
  assert.match(html,/id="size"/);
});
