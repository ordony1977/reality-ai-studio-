const $=id=>document.getElementById(id);
const models=[
  {id:'flux',name:'FLUX.1 Schnell',provider:'pollinations',providerLabel:'Pollinations مجاني',status:'ready'},
  {id:'turbo',name:'FLUX Turbo',provider:'pollinations',providerLabel:'Pollinations مجاني',status:'ready'},
  {id:'sana',name:'Sana',provider:'pollinations',providerLabel:'Pollinations مجاني',status:'ready'},
  {id:'qwen/qwen-image',name:'Qwen Image (Puter)',provider:'puter',providerLabel:'Puter — حساب مجاني',status:'ready'},
  {id:'google/gemini-2.5-flash-image',name:'Nano Banana (Puter)',provider:'puter',providerLabel:'Puter — حساب مجاني',status:'ready'},
  {id:'openai/gpt-image-2.6-flare',name:'GPT Image 2.6 (Puter)',provider:'puter',providerLabel:'Puter — حساب مجاني',status:'ready'},
  {id:'black-forest-labs/flux-2-pro',name:'FLUX.2 Pro (Puter)',provider:'puter',providerLabel:'Puter — حساب مجاني',status:'ready'},
  {id:'x-ai/grok-imagine-image-2.0',name:'Grok Imagine 2.0 (Puter)',provider:'puter',providerLabel:'Puter — حساب مجاني',status:'ready'},
  {id:'stabilityai/stable-diffusion-xl-base-1.0',name:'Stable Diffusion XL (Puter)',provider:'puter',providerLabel:'Puter — حساب مجاني',status:'ready'},
  {id:'@cf/black-forest-labs/flux-1-schnell',name:'FLUX.1 Schnell (Cloudflare)',provider:'cloudflare',providerLabel:'Cloudflare — مجاني 10,000 neurons/يوم',status:'ready'},
  {id:'@cf/black-forest-labs/flux-2-klein-4b',name:'FLUX.2 Klein 4B (Cloudflare)',provider:'cloudflare',providerLabel:'Cloudflare — مجاني 10,000 neurons/يوم',status:'ready'},
  {id:'@cf/black-forest-labs/flux-2-dev',name:'FLUX.2 Dev (Cloudflare)',provider:'cloudflare',providerLabel:'Cloudflare — مجاني 10,000 neurons/يوم',status:'ready'},
  {id:'@cf/leonardo/phoenix-1.0',name:'Leonardo Phoenix 1.0 (Cloudflare)',provider:'cloudflare',providerLabel:'Cloudflare — مجاني 10,000 neurons/يوم',status:'ready'},
  {id:'@cf/leonardo/lucid-origin',name:'Leonardo Lucid Origin (Cloudflare)',provider:'cloudflare',providerLabel:'Cloudflare — مجاني 10,000 neurons/يوم',status:'ready'},
  {id:'ovh-sdxl',name:'Stable Diffusion XL (OVHcloud)',provider:'generic',providerLabel:'OVHcloud — مجاني بدون مفتاح',status:'ready',endpoint:'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/images/generations',apiModel:'stable-diffusion-xl-base-v10',keyId:'',size:'1024x1024'},
  {id:'together-flux-free',name:'FLUX.1 Schnell Free (Together)',provider:'generic',providerLabel:'Together — مجاني',status:'ready',endpoint:'https://api.together.xyz/v1/images/generations',apiModel:'black-forest-labs/FLUX.1-schnell-Free',keyId:'together-key',size:'1024x1024'},
  {id:'zhipu-cogview',name:'CogView-3-Flash (Zhipu)',provider:'generic',providerLabel:'Zhipu — مجاني',status:'ready',endpoint:'https://open.bigmodel.cn/api/paas/v4/images/generations',apiModel:'cogview-3-flash',keyId:'zhipu-key',size:'1024x1024'},
  {id:'agnes-image',name:'Agnes Image 2.1 Flash',provider:'generic',providerLabel:'Agnes — مجاني',status:'ready',endpoint:'https://apihub.agnes-ai.com/v1/images/generations',apiModel:'agnes-image-2.1-flash',keyId:'agnes-key'},
  {id:'modelscope-zimage-turbo',name:'Z-Image Turbo (ModelScope)',provider:'modelscope',providerLabel:'ModelScope — رصيد يومي مجاني',status:'ready',endpoint:'https://api-inference.modelscope.cn/v1/images/generations',apiModel:'Tongyi-MAI/Z-Image-Turbo',keyId:'modelscope-key'},
  {id:'modelscope-zimage',name:'Z-Image (ModelScope)',provider:'modelscope',providerLabel:'ModelScope — رصيد يومي مجاني',status:'ready',endpoint:'https://api-inference.modelscope.cn/v1/images/generations',apiModel:'Tongyi-MAI/Z-Image',keyId:'modelscope-key'},
  {id:'stability-core',name:'Stable Image Core (Stability)',provider:'stability',providerLabel:'Stability — 25 رصيد مرة وحدة',status:'ready',keyId:'stability-key'},
  {id:'Qwen/Qwen-Image',name:'Qwen Image',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'Qwen/Qwen-Image-2512',name:'Qwen Image 2512',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'Qwen/Qwen-Image-Edit',name:'Qwen Image Edit',provider:'hf',providerLabel:'Hugging Face — تعديل، بيحتاج صورة',status:'ready',edit:true},
  {id:'Tongyi-MAI/Z-Image-Turbo',name:'Z-Image Turbo',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'Tongyi-MAI/Z-Image',name:'Z-Image',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'Tongyi-MAI/Z-Image-Edit',name:'Z-Image Edit',provider:'hf',providerLabel:'Hugging Face — تعديل، بيحتاج صورة',status:'ready',edit:true},
  {id:'tencent/HunyuanImage-3.0',name:'HunyuanImage 3.0',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'tencent/HunyuanImage-2.1',name:'HunyuanImage Distil',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'HiDream-ai/HiDream-I1-Full',name:'HiDream O1 Image',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'black-forest-labs/FLUX.1-schnell',name:'FLUX.1 Schnell (HF)',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'baidu/ERNIE-Image',name:'ERNIE Image',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'baidu/ERNIE-Image-Turbo',name:'ERNIE Image Turbo',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'meituan-longcat/LongCat-Image',name:'LongCat Image',provider:'hf',providerLabel:'Hugging Face — بيحتاج رصيد',status:'ready'},
  {id:'meituan-longcat/LongCat-Image-Edit',name:'LongCat Image Edit',provider:'hf',providerLabel:'Hugging Face — تعديل، بيحتاج صورة',status:'ready',edit:true},
  {id:'gpt-image-1',name:'GPT Image 1',provider:'openai',providerLabel:'OpenAI',status:'ready'}
];
const styles={
  natural:', photorealistic, natural skin texture, 85mm lens, natural light, realistic photo',
  studio:', photorealistic studio portrait, soft studio lighting, clean background',
  cinematic:', photorealistic, cinematic lighting, film still, shallow depth of field',
  fashion:', photorealistic fashion editorial photography, professional lighting'
};
function render(list){
  $('model').innerHTML='<option value="auto">Auto — أفضل موديل مجاني متصل</option>';
  $('catalog').innerHTML='';
  for(const m of list){
    const o=document.createElement('option');
    o.value=m.id;
    o.textContent=`${m.name} · ${m.providerLabel} · ${m.status==='ready'?'جاهز':'بانتظار الربط'}`;
    o.disabled=m.status!=='ready';
    $('model').append(o);
    const chip=document.createElement('span');
    chip.className='chip '+(m.status==='ready'?'ready':'');
    chip.textContent=`${m.name} · ${m.status==='ready'?'جاهز':'غير متصل'}`;
    $('catalog').append(chip);
  }
}
render(models);
const GALLERY_KEY='reality_gallery';
let gallery=[];
try{gallery=JSON.parse(localStorage.getItem(GALLERY_KEY)||'[]')}catch(e){gallery=[]}
function saveGallery(){try{localStorage.setItem(GALLERY_KEY,JSON.stringify(gallery.filter(i=>i.url.startsWith('http')).slice(0,12)))}catch(e){}}
function renderGallery(){
  const g=$('gallery');if(!g)return;g.innerHTML='';
  if(!gallery.length){g.innerHTML='<p class="hint">لسه ما ولّدت صور، المعرض فاضي.</p>';return}
  for(const item of gallery){
    const figure=document.createElement('figure');
    figure.className='gallery-item';
    const img=document.createElement('img');
    img.src=item.url;img.alt=item.prompt;img.loading='lazy';
    img.onclick=()=>{
      $('result').src=item.url;$('result').hidden=false;
      $('placeholder').hidden=true;$('download').href=item.url;$('download').hidden=false;
      $('prompt').value=item.prompt;setStatus('عرض صورة من المعرض — '+(item.model||''));
    };
    const cap=document.createElement('figcaption');
    cap.textContent=(item.prompt||'').slice(0,80);
    figure.append(img,cap);g.append(figure);
  }
}
renderGallery();
$('clear-gallery').onclick=()=>{gallery=[];saveGallery();renderGallery();setStatus('تم مسح المعرض')};
function setStatus(s){$('status').textContent=s}
function showResult(url,prompt,modelName){
  $('result').src=url;$('result').hidden=false;
  $('placeholder').hidden=true;$('download').href=url;$('download').hidden=false;
  setStatus('تم التوليد باستخدام '+modelName);
  gallery.unshift({url,prompt,model:modelName,date:new Date().toISOString()});
  gallery=gallery.slice(0,12);saveGallery();renderGallery();
}
function getKey(id){return ($(id)?$(id).value.trim():'')}
const WORKER_URL='https://reality-ai-studio-proxy.ordony2026.workers.dev';
function workerRouteFor(model){
  if(model.provider==='cloudflare')return {provider:'cloudflare',model:model.id};
  if(model.id==='together-flux-free')return {provider:'together'};
  if(model.id==='agnes-image')return {provider:'agnes'};
  if(model.id==='stability-core')return {provider:'stability'};
  if(model.provider==='modelscope')return {provider:'modelscope',model:model.apiModel};
  if(model.id==='ovh-sdxl')return {provider:'ovh'};
  return null;
}
async function generateViaWorker(provider,modelId,prompt,size){
  const r=await fetch(WORKER_URL+'/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider,model:modelId,prompt,size})});
  const data=await r.json().catch(()=>null);
  if(!r.ok)throw new Error((data&&data.error)||('Worker HTTP '+r.status));
  if(data.image)return data.image;
  if(data.url)return data.url;
  throw new Error('الـ Worker ما رجّع صورة');
}
async function generateViaWorkerOrDirect(model,fullPrompt){
  const route=workerRouteFor(model);
  if(!route)return null;
  try{
    return await generateViaWorker(route.provider,route.model,fullPrompt,model.size);
  }catch(we){
    const hasDirectKey=model.provider==='cloudflare'
      ?(getKey('cf-account')&&getKey('cf-token'))
      :model.keyId?getKey(model.keyId):true;
    if(!hasDirectKey)throw new Error('الـ Worker ما قدر يولّد ('+we.message+') — تأكد إن المفاتيح مضافة كـ Secrets بالـ Worker، أو أدخل المفتاح بإعدادات المفاتيح تحت');
    if(model.provider==='cloudflare')return await generateCloudflare(model.id,fullPrompt);
    if(model.provider==='generic')return await generateGeneric(model,fullPrompt);
    if(model.provider==='modelscope')return await generateModelScope(model,fullPrompt);
    if(model.provider==='stability')return await generateStability(model,fullPrompt);
    throw we;
  }
}
async function generateCloudflare(modelId,prompt){
  const account=getKey('cf-account');
  const token=getKey('cf-token');
  if(!account||!token){setStatus('أدخل Account ID و API Token تبع Cloudflare في إعدادات المفاتيح أولاً');return}
  const r=await fetch('https://api.cloudflare.com/client/v4/accounts/'+account+'/ai/run/'+modelId,{
    method:'POST',
    headers:{'Authorization':'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({prompt})
  });
  if(!r.ok){const t=await r.text();throw new Error('Cloudflare HTTP '+r.status+' — '+t.slice(0,200))}
  const ct=r.headers.get('Content-Type')||'';
  if(ct.includes('application/json')){
    const data=await r.json();
    const b64=data.result&&data.result.image;
    if(!b64)throw new Error('Cloudflare ما رجّع صورة');
    return 'data:image/jpeg;base64,'+b64;
  }
  const blob=await r.blob();
  if(!blob.type.startsWith('image/')){const t=await blob.text();throw new Error('Cloudflare ما رجّع صورة — '+t.slice(0,200))}
  return URL.createObjectURL(blob);
}
async function generateHF(modelId,prompt){
  const key=getKey('hf-key');
  if(!key){setStatus('أدخل مفتاح Hugging Face في إعدادات المفاتيح أولاً');return}
  const r=await fetch('https://router.huggingface.co/hf-inference/models/'+modelId,{
    method:'POST',
    headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify({inputs:prompt})
  });
  if(!r.ok){const t=await r.text();throw new Error('Hugging Face HTTP '+r.status+' — '+t.slice(0,200))}
  const blob=await r.blob();
  return URL.createObjectURL(blob);
}
async function generatePuter(modelId,prompt){
  if(typeof puter==='undefined'||!puter.ai||!puter.ai.txt2img)throw new Error('مكتبة Puter مش محمّلة، تأكد من الاتصال بالإنترنت');
  const img=await puter.ai.txt2img(prompt,{model:modelId});
  return img.src||img.currentSrc||'';
}
async function generateGeneric(model,prompt){
  const key=model.keyId?getKey(model.keyId):'';
  if(model.keyId&&!key){setStatus('أدخل مفتاح '+model.name+' في إعدادات المفاتيح أولاً');return}
  const headers={'Content-Type':'application/json'};
  if(key)headers['Authorization']='Bearer '+key;
  const body={model:model.apiModel,prompt};
  if(model.size)body.size=model.size;
  const r=await fetch(model.endpoint,{method:'POST',headers,body:JSON.stringify(body)});
  const data=await r.json().catch(()=>null);
  if(!r.ok)throw new Error((data&&data.error&&data.error.message)||('HTTP '+r.status));
  const item=data&&data.data&&data.data[0];
  if(!item)throw new Error('ما رجّع صورة');
  if(item.b64_json)return 'data:image/png;base64,'+item.b64_json;
  if(item.url)return item.url;
  throw new Error('ما رجّع صورة');
}
async function generateModelScope(model,prompt){
  const key=getKey('modelscope-key');
  if(!key){setStatus('أدخل توكن ModelScope في إعدادات المفاتيح أولاً');return}
  const r=await fetch(model.endpoint,{
    method:'POST',
    headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json','X-ModelScope-Async-Mode':'true'},
    body:JSON.stringify({model:model.apiModel,prompt})
  });
  const data=await r.json().catch(()=>null);
  if(!r.ok)throw new Error((data&&data.message)||('ModelScope HTTP '+r.status));
  const taskId=data&&data.task_id;
  if(!taskId)throw new Error('ModelScope ما رجّع task_id');
  for(let i=0;i<20;i++){
    await new Promise(res=>setTimeout(res,3000));
    const pr=await fetch('https://api-inference.modelscope.cn/v1/tasks/'+taskId,{headers:{'Authorization':'Bearer '+key}});
    const pd=await pr.json().catch(()=>null);
    const out=pd&&(pd.output||pd.result||pd.data);
    const imgs=out&&(out.images||out.image_urls||out.urls);
    if(imgs&&imgs.length)return typeof imgs[0]==='string'?imgs[0]:imgs[0].url;
    const status=pd&&(pd.task_status||pd.status);
    if(status==='FAILED'||status==='failed')throw new Error('ModelScope فشل التوليد');
  }
  throw new Error('ModelScope ما خلص التوليد خلال دقيقة، جرّب مرة تانية');
}
async function generateStability(model,prompt){
  const key=getKey('stability-key');
  if(!key){setStatus('أدخل مفتاح Stability في إعدادات المفاتيح أولاً');return}
  const fd=new FormData();
  fd.append('prompt',prompt);
  fd.append('output_format','jpeg');
  const r=await fetch('https://api.stability.ai/v2beta/stable-image/generate/core',{
    method:'POST',
    headers:{'Authorization':'Bearer '+key,'Accept':'image/*'},
    body:fd
  });
  if(!r.ok){const t=await r.text();throw new Error('Stability HTTP '+r.status+' — '+t.slice(0,200))}
  const blob=await r.blob();
  return URL.createObjectURL(blob);
}
async function generateOpenAI(prompt){
  const key=getKey('openai-key');
  if(!key){setStatus('أدخل مفتاح OpenAI في إعدادات المفاتيح أولاً');return}
  const r=await fetch('https://api.openai.com/v1/images/generations',{
    method:'POST',
    headers:{'Authorization':'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify({model:'gpt-image-1',prompt,size:'1024x1536'})
  });
  const data=await r.json();
  if(!r.ok)throw new Error(data.error&&data.error.message?data.error.message:'فشل التوليد من OpenAI');
  return 'data:image/png;base64,'+data.data[0].b64_json;
}
$('generate').onclick=async()=>{
  const prompt=$('prompt').value.trim();
  if(!prompt){setStatus('أدخل وصف الصورة أولاً');return}
  let chosen=$('model').value;
  if(chosen==='auto'||chosen.startsWith('pending-'))chosen='flux';
  const model=models.find(m=>m.id===chosen)||models[0];
  if(model.edit){setStatus('موديلات التعديل بتحتاج صورة ترفعها أولاً، ولسه ما في رفع صور في الاستوديو');return}
  const fullPrompt=prompt+(styles[$('style').value]||styles.natural);
  const b=$('generate');b.disabled=true;setStatus('جاري توليد الصورة...');
  try{
    if(workerRouteFor(model)){
      const url=await generateViaWorkerOrDirect(model,fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else if(model.provider==='puter'){
      const url=await generatePuter(model.id,fullPrompt);
      if(!url)throw new Error('Puter ما رجّع صورة');
      showResult(url,prompt,model.name);
    }else if(model.provider==='generic'){
      const url=await generateGeneric(model,fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else if(model.provider==='modelscope'){
      const url=await generateModelScope(model,fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else if(model.provider==='stability'){
      const url=await generateStability(model,fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else if(model.provider==='cloudflare'){
      const url=await generateCloudflare(model.id,fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else if(model.provider==='hf'){
      const url=await generateHF(model.id,fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else if(model.provider==='openai'){
      const url=await generateOpenAI(fullPrompt);
      if(url)showResult(url,prompt,model.name);
    }else{
      const url='https://image.pollinations.ai/prompt/'+encodeURIComponent(fullPrompt)+'?width=1024&height=1280&model='+model.id+'&seed='+Math.floor(Math.random()*1000000)+'&nologo=true';
      await new Promise((resolve,reject)=>{
        const img=new Image();
        img.onload=()=>{showResult(url,prompt,model.name);resolve()};
        img.onerror=()=>reject(new Error('تعذر التوليد، جرّب مرة أخرى بعد 45 ثانية'));
        img.src=url;
      });
    }
  }catch(e){setStatus('تعذر التوليد: '+e.message)}
  finally{b.disabled=false}
};
