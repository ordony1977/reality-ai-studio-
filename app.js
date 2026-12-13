const $ = (id) => document.getElementById(id);

const MODEL = {
  id: '@cf/black-forest-labs/flux-1-schnell',
  name: 'FLUX.1 Schnell (Cloudflare Workers AI)'
};

const styles = {
  natural: ', photorealistic, natural skin texture, 85mm lens, natural light, realistic photo',
  studio: ', photorealistic studio portrait, soft studio lighting, clean background',
  cinematic: ', photorealistic, cinematic lighting, film still, shallow depth of field',
  fashion: ', photorealistic fashion editorial photography, professional lighting'
};

$('model').innerHTML = '<option value="' + MODEL.id + '">' + MODEL.name + '</option>';

const GALLERY_KEY = 'reality_gallery';
let gallery = [];
try {
  gallery = JSON.parse(localStorage.getItem(GALLERY_KEY) || '[]');
  if (!Array.isArray(gallery)) gallery = [];
} catch (_) {
  gallery = [];
}

function setStatus(message) {
  $('status').textContent = message;
}

function saveGallery() {
  try {
    localStorage.setItem(
      GALLERY_KEY,
      JSON.stringify(gallery.filter((item) => item && typeof item.url === 'string' && item.url.startsWith('http')).slice(0, 12))
    );
  } catch (_) {}
}

function renderGallery() {
  const target = $('gallery');
  target.innerHTML = '';

  if (!gallery.length) {
    target.innerHTML = '<p class="hint">لسه ما ولّدت صور، المعرض فاضي.</p>';
    return;
  }

  for (const item of gallery) {
    const figure = document.createElement('figure');
    figure.className = 'gallery-item';

    const image = document.createElement('img');
    image.src = item.url;
    image.alt = item.prompt || 'صورة مولّدة';
    image.loading = 'lazy';
    image.onclick = () => {
      $('result').src = item.url;
      $('result').hidden = false;
      $('placeholder').hidden = true;
      $('download').href = item.url;
      $('download').hidden = false;
      $('prompt').value = item.prompt || '';
      setStatus('عرض صورة محفوظة في المعرض.');
    };

    const caption = document.createElement('figcaption');
    caption.textContent = (item.prompt || '').slice(0, 80);
    figure.append(image, caption);
    target.append(figure);
  }
}

function showResult(url, prompt) {
  $('result').src = url;
  $('result').hidden = false;
  $('placeholder').hidden = true;
  $('download').href = url;
  $('download').hidden = false;
  setStatus('تم التوليد باستخدام ' + MODEL.name + '.');

  gallery.unshift({
    url,
    prompt,
    model: MODEL.name,
    date: new Date().toISOString()
  });
  gallery = gallery.slice(0, 12);
  saveGallery();
  renderGallery();
}

async function generateWithFreeQuota(prompt) {
  const response = await fetch('https://reality-ai-studio-proxy.ordony2026.workers.dev/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      provider: 'cloudflare',
      model: MODEL.id,
      prompt
    })
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error((data && data.error) || ('Worker HTTP ' + response.status));
  }

  if (data && data.image) return data.image;
  if (data && data.url) return data.url;
  throw new Error('خدمة التوليد لم تُرجع ملف صورة صالحاً.');
}

$('clear-gallery').onclick = () => {
  gallery = [];
  saveGallery();
  renderGallery();
  setStatus('تم مسح المعرض المحلي.');
};

renderGallery();

$('generate').onclick = async () => {
  const prompt = $('prompt').value.trim();
  if (!prompt) {
    setStatus('أدخل وصف الصورة أولاً.');
    return;
  }

  const selectedModel = $('model').value;
  if (selectedModel !== MODEL.id) {
    setStatus('هذا الموديل غير مسموح به في النسخة المجانية.');
    return;
  }

  const fullPrompt = prompt + (styles[$('style').value] || styles.natural);
  const button = $('generate');
  button.disabled = true;
  setStatus('جاري التوليد عبر الحصة المجانية لـCloudflare...');

  try {
    const url = await generateWithFreeQuota(fullPrompt);
    showResult(url, prompt);
  } catch (error) {
    setStatus(
      'تعذر التوليد: ' + (error && error.message ? error.message : 'خطأ غير معروف') +
      '. لم يتم تحويل الطلب إلى أي مزوّد آخر أو خدمة مدفوعة.'
    );
  } finally {
    button.disabled = false;
  }
};