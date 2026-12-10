const $=id=>document.getElementById(id);
const models=[
  {id:'flux',name:'FLUX.1 Schnell',provider:'Pollinations',status:'ready'},
  {id:'turbo',name:'FLUX Turbo',provider:'Pollinations',status:'ready'},
  ...['Z-Image Turbo','Z-Image','Z-Image Edit','Qwen Image','Qwen Image 2512','Qwen Image Edit','HunyuanImage 3.0','HunyuanImage Distil','ERNIE Image','ERNIE Image Turbo','LongCat Image','LongCat Image Edit','HiDream O1 Image'].map(name=>({id:'pending-'+name,name,provider:'Chinese models',status:'pending'}))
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
    o.textContent=`${m.name} · ${m.status==='ready'?'جاهز':'بانتظار الربط'}`;
    o.disabled=m.status!=='ready';
    $('model').append(o);
    const chip=document.createElement('span');
    chip.className='chip '+(m.status==='ready'?'ready':'');
    chip.textContent=`${m.name} · ${m.status==='ready'?'جاهز':'غير متصل'}`;
    $('catalog').append(chip);
  }
}
render(models);
function setStatus(s){$('status').textContent=s}
$('generate').onclick=()=>{
  const prompt=$('prompt').value.trim();
  if(!prompt){setStatus('أدخل وصف الصورة أولاً');return}
  const chosen=$('model').value;
  const model=chosen==='auto'||chosen.startsWith('pending-')?'flux':chosen;
  const fullPrompt=prompt+(styles[$('style').value]||styles.natural);
  const url='https://image.pollinations.ai/prompt/'+encodeURIComponent(fullPrompt)+'?width=1024&height=1280&model='+model+'&seed='+Math.floor(Math.random()*1000000)+'&nologo=true';
  const b=$('generate');
  b.disabled=true;
  setStatus('جاري توليد الصورة...');
  const img=new Image();
  img.onload=()=>{
    $('result').src=url;
    $('result').hidden=false;
    $('placeholder').hidden=true;
    $('download').href=url;
    $('download').hidden=false;
    setStatus('تم التوليد باستخدام '+(model==='turbo'?'FLUX Turbo':'FLUX.1 Schnell'));
    b.disabled=false;
  };
  img.onerror=()=>{
    setStatus('تعذر التوليد، جرّب مرة أخرى');
    b.disabled=false;
  };
  img.src=url;
};
