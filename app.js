import {publicModels as models} from './model-catalog.mjs';
import {generateImage,imageExtension} from './gateway.mjs';
import {listGallery,saveImage,clearGallery,readLegacy,clearLegacy} from './gallery.mjs';
const $=id=>document.getElementById(id);
const styles={
  natural:', photorealistic, natural skin texture, 85mm lens, natural light, realistic photo',
  studio:', photorealistic studio portrait, soft studio lighting, clean background',
  cinematic:', photorealistic, cinematic lighting, film still, shallow depth of field',
  fashion:', photorealistic fashion editorial photography, professional lighting'
};
const setStatus=s=>{$('status').textContent=s;};
const selected=()=>models.find(model=>model.id===$('model').value);
function renderCatalog(){
  for(const m of models){
    const option=new Option(m.name+(m.state==='verified'?'':' · غير مفعّل'),m.id);
    option.disabled=m.state!=='verified';
    $('model').append(option);
    const chip=document.createElement('span');
    chip.className='chip '+(m.state==='verified'?'ready':'');
    chip.textContent=m.name+' · '+m.reason;
    $('catalog').append(chip);
  }
  const first=models.find(m=>m.state==='verified');
  if(first) $('model').value=first.id;
  else $('generate').disabled=true;
}
function showSizes(){
  const model=selected();
  $('size').replaceChildren(...(model?.sizes||[]).map(size=>new Option(size.replace('x',' × '),size)));
  $('model-hint').textContent=model?.sizes?.length===1?'المقاس المتحقق لهذا الموديل. الطلب يمر عبر البوابة دون مفتاح منك.':'اختر المقاس الذي يدعمه الموديل المتاح.';
}
let gallery=[];
let legacy=readLegacy();
let galleryURLs=[];
let currentURL;
function itemURL(item,urls){
  if(!item.blob) return item.url;
  const url=URL.createObjectURL(item.blob);
  urls.push(url);
  return url;
}
function display(item){
  if(currentURL) URL.revokeObjectURL(currentURL);
  const urls=[];
  const uri=itemURL(item,urls);
  currentURL=urls[0];
  $('result').src=uri;
  $('result').hidden=false;
  $('placeholder').hidden=true;
  const link=$('download');
  link.href=uri;
  link.download='reality-ai-studio.'+imageExtension(item.blob?.type);
  link.hidden=false;
}
function renderGallery(){
  galleryURLs.forEach(URL.revokeObjectURL);
  galleryURLs=[];
  const g=$('gallery');
  g.replaceChildren();
  const items=[...gallery,...legacy].slice(0,12);
  if(!items.length){
    const p=document.createElement('p'); p.className='hint'; p.textContent='المعرض فارغ.'; g.append(p); return;
  }
  for(const item of items){
    const figure=document.createElement('figure');
    figure.className='gallery-item';
    const button=document.createElement('button');
    button.type='button';
    button.className='gallery-open';
    button.setAttribute('aria-label','عرض صورة من المعرض');
    const img=document.createElement('img');
    img.src=itemURL(item,galleryURLs); img.alt=String(item.prompt||''); img.loading='lazy';
    button.append(img);
    button.onclick=()=>{display(item); $('prompt').value=item.prompt||''; setStatus('عرض صورة من المعرض');};
    const caption=document.createElement('figcaption');
    caption.textContent=String(item.prompt||'').slice(0,80);
    figure.append(button,caption);g.append(figure);
  }
}
function decode(blob){
  const url=URL.createObjectURL(blob);
  const image=new Image();
  image.src=url;
  return image.decode().then(()=>({width:image.naturalWidth,height:image.naturalHeight})).finally(()=>URL.revokeObjectURL(url));
}
renderCatalog();
showSizes();
$('model').onchange=showSizes;
const restored=listGallery().then(items=>{gallery=items;}).catch(()=>{}).finally(renderGallery);
$('clear-gallery').onclick=async()=>{
  if(!confirm('مسح صور المعرض من هذا المتصفح؟'))return;
  try{await restored;await clearGallery();clearLegacy();gallery=[];legacy=[];renderGallery();setStatus('تم مسح صور المعرض من هذا المتصفح.');}
  catch{setStatus('تعذر مسح المعرض.');}
};
$('generate').onclick=async()=>{
  const prompt=$('prompt').value.trim();
  if(!prompt){setStatus('أدخل وصف الصورة أولاً.');return;}
  const model=selected();
  if(!model)return;
  const size=$('size').value;
  const button=$('generate');
  button.disabled=true;
  $('clear-gallery').disabled=true;
  setStatus('جاري التوليد عبر البوابة…');
  try{
    const blob=await generateImage({model:model.id,prompt:prompt+(styles[$('style').value]||''),size});
    const {width,height}=await decode(blob);
    const entry={id:crypto.randomUUID(),blob,prompt,model:model.name,date:new Date().toISOString(),width,height};
    display(entry);
    await restored;
    try{
      gallery=await saveImage(entry);renderGallery();
      setStatus('تم التوليد والحفظ في هذا المتصفح ('+width+' × '+height+').');
    }catch{setStatus('تم التوليد ('+width+' × '+height+') لكن تعذر حفظ الصورة. نزّلها الآن.');}
  }catch(error){setStatus('تعذر التوليد: '+error.message);}
  finally{button.disabled=false;$('clear-gallery').disabled=false;}
};
