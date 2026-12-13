export const models = [
  {
    "id": "flux",
    "name": "FLUX.1 Schnell",
    "provider": "pollinations",
    "state": "unavailable",
    "reason": "المسار القديم غير متحقق؛ الربط الجديد يحتاج مفتاح خادم"
  },
  {
    "id": "turbo",
    "name": "FLUX Turbo",
    "provider": "pollinations",
    "state": "unavailable",
    "reason": "المسار القديم غير متحقق؛ الربط الجديد يحتاج مفتاح خادم"
  },
  {
    "id": "sana",
    "name": "Sana",
    "provider": "pollinations",
    "state": "unavailable",
    "reason": "المسار القديم غير متحقق؛ الربط الجديد يحتاج مفتاح خادم"
  },
  {
    "id": "qwen/qwen-image",
    "name": "Qwen Image (Puter)",
    "provider": "puter",
    "state": "unavailable",
    "reason": "يتطلب جلسة المستخدم وحصته؛ لا يوجد مسار خادم موثّق هنا"
  },
  {
    "id": "google/gemini-2.5-flash-image",
    "name": "Nano Banana (Puter)",
    "provider": "puter",
    "state": "unavailable",
    "reason": "يتطلب جلسة المستخدم وحصته؛ لا يوجد مسار خادم موثّق هنا"
  },
  {
    "id": "openai/gpt-image-2.6-flare",
    "name": "GPT Image 2.6 (Puter)",
    "provider": "puter",
    "state": "unavailable",
    "reason": "يتطلب جلسة المستخدم وحصته؛ لا يوجد مسار خادم موثّق هنا"
  },
  {
    "id": "black-forest-labs/flux-2-pro",
    "name": "FLUX.2 Pro (Puter)",
    "provider": "puter",
    "state": "unavailable",
    "reason": "يتطلب جلسة المستخدم وحصته؛ لا يوجد مسار خادم موثّق هنا"
  },
  {
    "id": "x-ai/grok-imagine-image-2.0",
    "name": "Grok Imagine 2.0 (Puter)",
    "provider": "puter",
    "state": "unavailable",
    "reason": "يتطلب جلسة المستخدم وحصته؛ لا يوجد مسار خادم موثّق هنا"
  },
  {
    "id": "stabilityai/stable-diffusion-xl-base-1.0",
    "name": "Stable Diffusion XL (Puter)",
    "provider": "puter",
    "state": "unavailable",
    "reason": "يتطلب جلسة المستخدم وحصته؛ لا يوجد مسار خادم موثّق هنا"
  },
  {
    "id": "@cf/black-forest-labs/flux-1-schnell",
    "name": "FLUX.1 Schnell (Cloudflare)",
    "provider": "cloudflare",
    "state": "verified",
    "reason": "توليد من النص · بدون مفتاح من الزائر · يخضع لحصة Cloudflare",
    "sizes": [
      "1024x1024"
    ]
  },
  {
    "id": "@cf/black-forest-labs/flux-2-klein-4b",
    "name": "FLUX.2 Klein 4B (Cloudflare)",
    "provider": "cloudflare",
    "state": "preview",
    "reason": "نجح اختبار التوليد بالمقاسين؛ غير مفعّل على هذا الموقع",
    "sizes": [
      "512x512",
      "1024x1024"
    ]
  },
  {
    "id": "@cf/black-forest-labs/flux-2-dev",
    "name": "FLUX.2 Dev (Cloudflare)",
    "provider": "cloudflare",
    "state": "unavailable",
    "reason": "بانتظار اختبار المسار والصورة فعلياً"
  },
  {
    "id": "@cf/leonardo/phoenix-1.0",
    "name": "Leonardo Phoenix 1.0 (Cloudflare)",
    "provider": "cloudflare",
    "state": "unavailable",
    "reason": "بانتظار اختبار المسار والصورة فعلياً"
  },
  {
    "id": "@cf/leonardo/lucid-origin",
    "name": "Leonardo Lucid Origin (Cloudflare)",
    "provider": "cloudflare",
    "state": "unavailable",
    "reason": "بانتظار اختبار المسار والصورة فعلياً"
  },
  {
    "id": "ovh-sdxl",
    "name": "Stable Diffusion XL (OVHcloud)",
    "provider": "generic",
    "state": "unavailable",
    "reason": "مسار غير متحقق؛ النموذج مقرر إيقافه"
  },
  {
    "id": "together-flux-free",
    "name": "FLUX.1 Schnell Free (Together)",
    "provider": "generic",
    "state": "unavailable",
    "reason": "المفتاح وتوفر المعرّف المجاني غير مثبتين"
  },
  {
    "id": "zhipu-cogview",
    "name": "CogView-3-Flash (Zhipu)",
    "provider": "generic",
    "state": "unavailable",
    "reason": "بانتظار التحقق من المفتاح والمسار"
  },
  {
    "id": "agnes-image",
    "name": "Agnes Image 2.1 Flash",
    "provider": "generic",
    "state": "unavailable",
    "reason": "مفتاح الإصدار وصلاحية التوليد غير مثبتين"
  },
  {
    "id": "modelscope-zimage-turbo",
    "name": "Z-Image Turbo (ModelScope)",
    "provider": "modelscope",
    "state": "unavailable",
    "reason": "مفتاح الخادم والحصة غير مثبتين"
  },
  {
    "id": "modelscope-zimage",
    "name": "Z-Image (ModelScope)",
    "provider": "modelscope",
    "state": "unavailable",
    "reason": "مفتاح الخادم والحصة غير مثبتين"
  },
  {
    "id": "stability-core",
    "name": "Stable Image Core (Stability)",
    "provider": "stability",
    "state": "unavailable",
    "reason": "مفتاح الإصدار وصلاحية التوليد غير مثبتين"
  },
  {
    "id": "Qwen/Qwen-Image",
    "name": "Qwen Image",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "Qwen/Qwen-Image-2512",
    "name": "Qwen Image 2512",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "Qwen/Qwen-Image-Edit",
    "name": "Qwen Image Edit",
    "provider": "hf",
    "state": "unavailable",
    "reason": "لا يوجد مسار تعديل ورفع مرجع متحقق منه",
    "mode": "edit"
  },
  {
    "id": "Tongyi-MAI/Z-Image-Turbo",
    "name": "Z-Image Turbo",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "Tongyi-MAI/Z-Image",
    "name": "Z-Image",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "Tongyi-MAI/Z-Image-Edit",
    "name": "Z-Image Edit",
    "provider": "hf",
    "state": "unavailable",
    "reason": "لا يوجد مسار تعديل ورفع مرجع متحقق منه",
    "mode": "edit"
  },
  {
    "id": "tencent/HunyuanImage-3.0",
    "name": "HunyuanImage 3.0",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "tencent/HunyuanImage-2.1",
    "name": "HunyuanImage Distil",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "HiDream-ai/HiDream-I1-Full",
    "name": "HiDream O1 Image",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "black-forest-labs/FLUX.1-schnell",
    "name": "FLUX.1 Schnell (HF)",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "baidu/ERNIE-Image",
    "name": "ERNIE Image",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "baidu/ERNIE-Image-Turbo",
    "name": "ERNIE Image Turbo",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "meituan-longcat/LongCat-Image",
    "name": "LongCat Image",
    "provider": "hf",
    "state": "unavailable",
    "reason": "مسار مزوّد الاستدلال Cloud غير مثبت في بوابة المشروع"
  },
  {
    "id": "meituan-longcat/LongCat-Image-Edit",
    "name": "LongCat Image Edit",
    "provider": "hf",
    "state": "unavailable",
    "reason": "لا يوجد مسار تعديل ورفع مرجع متحقق منه",
    "mode": "edit"
  },
  {
    "id": "gpt-image-1",
    "name": "GPT Image 1",
    "provider": "openai",
    "state": "unavailable",
    "reason": "المعرّف السابق متوقف؛ لم يُربط بديل فعلياً"
  }
];

// Legacy, billable and key-dependent routes stay in the inventory, not the public UI.
export const publicModels = models.filter(model =>
  model.id === '@cf/black-forest-labs/flux-1-schnell' ||
  model.id === '@cf/black-forest-labs/flux-2-klein-4b'
);
