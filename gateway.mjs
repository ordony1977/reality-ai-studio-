import {publicModels as models} from './model-catalog.mjs';

export const WORKER_URL = 'https://reality-ai-studio-proxy.ordony2026.workers.dev/generate';
export const MAX_IMAGE = 12 * 1024 * 1024;
const MAX_PROMPT = 2000;
const allowedTypes = new Set(['image/jpeg','image/png','image/webp']);

export function generationRequest(modelId, prompt, size) {
  const model = models.find(row => row.id === modelId);
  if (!model || model.state !== 'verified' || model.provider !== 'cloudflare' || model.mode === 'edit') {
    throw new Error('الموديل غير متاح للتوليد الآن.');
  }
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.trim().length > MAX_PROMPT) {
    throw new Error('اكتب وصفاً بين 1 و2000 حرف.');
  }
  if (!model.sizes.includes(size)) throw new Error('المقاس غير مدعوم لهذا الموديل.');
  // Schnell keeps the existing request shape; the displayed 1024 is its verified default.
  return {provider: 'cloudflare', model: model.id, prompt: prompt.trim(), ...(model.sizes.length > 1 ? {size} : {})};
}

async function readBounded(response, cap) {
  if (Number(response.headers.get('content-length')) > cap || !response.body) throw new Error('ردّ الصورة غير صالح أو كبير جداً.');
  const chunks = [];
  let bytes = 0;
  const reader = response.body.getReader();
  try {
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > cap) { await reader.cancel(); throw new Error('حجم الصورة يتجاوز الحد.'); }
      chunks.push(value);
    }
    return new Blob(chunks);
  } finally { reader.releaseLock(); }
}

export async function decodeImageResponse(response) {
  const ct = (response.headers.get('content-type') || '').split(';')[0].toLowerCase();
  let image;
  if (allowedTypes.has(ct)) {
    const blob = await readBounded(response, MAX_IMAGE);
    image = new Blob([blob], {type: ct});
  } else if (ct === 'application/json') {
    const raw = await readBounded(response, 4 * Math.ceil(MAX_IMAGE / 3) + 512);
    const payload = JSON.parse(await raw.text());
    const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(payload?.image || '');
    if (!match || match[2].length > 4 * Math.ceil(MAX_IMAGE / 3)) throw new Error('البوابة لم ترجع ملف صورة مدعوماً.');
    const bytes = Uint8Array.from(atob(match[2]), c => c.charCodeAt(0));
    image = new Blob([bytes], {type: match[1]});
  } else {
    throw new Error('البوابة لم ترجع صورة.');
  }
  if (!image.size || image.size > MAX_IMAGE) throw new Error('حجم الصورة غير صالح.');
  return image;
}

export async function generateImage({model, prompt, size}, {fetcher = fetch, timeoutMs = 95_000} = {}) {
  const body = generationRequest(model, prompt, size);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const response = await fetcher(WORKER_URL, {
      method:'POST', headers:{'Content-Type':'application/json'}, credentials:'omit', redirect:'error',
      signal:ctrl.signal, body:JSON.stringify(body)
    });
    if (!response.ok) {
      if (response.status === 429) throw new Error('الحصة ممتلئة أو الخدمة مشغولة. جرّب لاحقاً.');
      if (response.status === 401 || response.status === 403) throw new Error('اتصال بوابة التوليد غير مصرح به.');
      throw new Error('تعذر التوليد عبر البوابة (HTTP '+response.status+').');
    }
    return await decodeImageResponse(response);
  } catch (error) {
    if (ctrl.signal.aborted) throw new Error('انتهت مهلة التوليد دون نتيجة. لم يُعد إرسال الطلب.');
    throw error;
  } finally { clearTimeout(timer); }
}

export function imageExtension(mime) {
  return {'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[mime] || 'jpg';
}
