import {models, publicModels} from './model-catalog.mjs';
import {generateImage, imageExtension} from './gateway.mjs';
import {listGallery, saveImage, clearGallery, readLegacy, clearLegacy} from './gallery.mjs';

const $ = id => document.getElementById(id);
const stylePrompts = {
  natural: ', photorealistic, natural skin texture, realistic camera photography, natural light',
  studio: ', photorealistic studio portrait, soft studio lighting, clean background',
  cinematic: ', photorealistic, cinematic lighting, film still, shallow depth of field',
  fashion: ', photorealistic fashion editorial photography, professional lighting'
};

let previewUrl = null;
let galleryObjectUrls = [];

function modelStateLabel(state) {
  if (state === 'verified') return 'متاح ومختبَر';
  if (state === 'preview') return 'تجريبي — غير مفعّل';
  return 'غير متاح';
}

function renderModels() {
  const select = $('model');
  select.replaceChildren();
  for (const model of publicModels) {
    const option = document.createElement('option');
    option.value = model.id;
    option.textContent = model.name + ' — ' + modelStateLabel(model.state);
    option.disabled = model.state !== 'verified';
    select.append(option);
  }

  const verified = publicModels.find(model => model.state === 'verified');
  if (verified) select.value = verified.id;
  select.disabled = !verified;
  $('generate').disabled = !verified;

  const catalog = $('catalog');
  catalog.replaceChildren();
  for (const model of models) {
    const chip = document.createElement('span');
    chip.className = 'chip ' + (model.state === 'verified' ? 'ready' : model.state === 'preview' ? 'preview' : 'unavailable');
    chip.textContent = model.name + ' · ' + modelStateLabel(model.state);
    catalog.append(chip);
  }
  updateSizes();
}

function updateSizes() {
  const model = models.find(item => item.id === $('model').value);
  const sizeSelect = $('size');
  sizeSelect.replaceChildren();
  for (const size of (model && model.sizes) || []) {
    const option = document.createElement('option');
    option.value = size;
    option.textContent = size;
    sizeSelect.append(option);
  }
  sizeSelect.disabled = !model || model.state !== 'verified';
}

function setStatus(message, isError = false) {
  $('status').textContent = message;
  $('status').classList.toggle('error', isError);
}

function showPreview(url, prompt, modelName, extension = 'jpg') {
  if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
  previewUrl = url;
  $('result').src = url;
  $('result').alt = 'الصورة الناتجة عن ' + modelName;
  $('result').hidden = false;
  $('placeholder').hidden = true;
  $('download').href = url;
  $('download').download = 'reality-ai-studio.' + extension;
  $('download').hidden = false;
  $('preview-caption').textContent = modelName + ' — ' + prompt;
}

async function renderGallery() {
  const gallery = $('gallery');
  gallery.replaceChildren();
  for (const url of galleryObjectUrls) URL.revokeObjectURL(url);
  galleryObjectUrls = [];

  let saved = [];
  try {
    saved = await listGallery();
  } catch (error) {
    setStatus('تعذر فتح معرض الصور المحلي: ' + error.message, true);
  }
  const legacy = readLegacy();
  const entries = saved.map(item => ({...item, legacy: false}))
    .concat(legacy.map((item, index) => ({...item, id: 'legacy-' + index, legacy: true})))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'hint';
    empty.textContent = 'لم تُنشأ صور بعد. ستظهر الصور الجديدة هنا.';
    gallery.append(empty);
    return;
  }

  for (const item of entries) {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-open';
    button.setAttribute('aria-label', 'عرض الصورة: ' + (item.prompt || 'صورة مولدة'));
    const img = document.createElement('img');
    img.alt = item.prompt || 'صورة مولدة';
    img.loading = 'lazy';
    const sourceUrl = item.blob ? URL.createObjectURL(item.blob) : item.url;
    if (item.blob) galleryObjectUrls.push(sourceUrl);
    img.src = sourceUrl;
    button.append(img);
    button.addEventListener('click', () => {
      const url = item.blob ? URL.createObjectURL(item.blob) : item.url;
      showPreview(url, item.prompt || '', item.model || 'المعرض', item.blob ? imageExtension(item.blob.type) : 'jpg');
      setStatus('تعرض الآن صورة محفوظة في المعرض.');
    });
    const caption = document.createElement('figcaption');
    caption.textContent = (item.prompt || 'صورة مولدة').slice(0, 90);
    figure.append(button, caption);
    gallery.append(figure);
  }
}

async function generate() {
  const prompt = $('prompt').value.trim();
  if (!prompt) {
    setStatus('اكتب وصف الصورة أولاً.', true);
    return;
  }

  const model = models.find(item => item.id === $('model').value);
  if (!model || model.state !== 'verified') {
    setStatus('هذا الموديل غير معتمد للتوليد حالياً. اختر موديل متاحاً.', true);
    return;
  }

  const fullPrompt = prompt + (stylePrompts[$('style').value] || stylePrompts.natural);
  if (fullPrompt.length > 2000) {
    setStatus('اختصر وصف الصورة قليلاً؛ الحد الأقصى 2000 حرف مع أسلوب التصوير.', true);
    return;
  }

  const button = $('generate');
  button.disabled = true;
  setStatus('جارٍ إرسال طلب التوليد إلى الخدمة…');
  try {
    const blob = await generateImage({
      model: model.id,
      prompt: fullPrompt,
      size: $('size').value
    });
    const extension = imageExtension(blob.type);
    showPreview(URL.createObjectURL(blob), prompt, model.name, extension);

    const entry = {
      id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(16).slice(2)),
      prompt,
      model: model.name,
      date: new Date().toISOString(),
      blob
    };
    try {
      await saveImage(entry);
      await renderGallery();
      setStatus('نجح التوليد وحُفظت الصورة في المعرض باستخدام ' + model.name + '.');
    } catch (storageError) {
      setStatus('نجح التوليد، لكن تعذر حفظ الصورة في المعرض: ' + storageError.message, true);
    }
  } catch (error) {
    setStatus('تعذر التوليد: ' + error.message, true);
  } finally {
    button.disabled = false;
  }
}

$('model').addEventListener('change', updateSizes);
$('generate').addEventListener('click', generate);
$('clear-gallery').addEventListener('click', async () => {
  if (!window.confirm('هل تريد مسح جميع الصور المحفوظة في هذا المتصفح؟')) return;
  try {
    await clearGallery();
    clearLegacy();
    await renderGallery();
    setStatus('تم مسح معرض الصور المحلي.');
  } catch (error) {
    setStatus('تعذر مسح المعرض: ' + error.message, true);
  }
});

renderModels();
renderGallery();
