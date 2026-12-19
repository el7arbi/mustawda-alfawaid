# معين المعرفة ومداد العقل v3 — خطوات التفعيل

التطبيق يعمل فور رفعه (وضع محلي). كل خدمة أدناه اختيارية وتُفعَّل بالترتيب.

## 1) رفع الملفات
في مستودع GitHub (mustawda-alfawaid): Add file ← Upload files، وارفع كل الملفات **مع مجلد api** (index.html, config.js, manifest.json, sw.js, الأيقونتان, مجلد api/ai.js). Vercel ينشر وحده.

## 2) الحساب والمزامنة (Supabase)
القاعدة جاهزة ومربوطة (مشروع mustawda-alfawaid في مومباي)، ولا تحتاج تنفيذ setup.sql.
- في Supabase: Authentication ← URL Configuration ← Site URL = https://mustawda-alfawaid.vercel.app
- في الموقع: الإعدادات ← الحساب والمزامنة ← أنشئ حسابك وأكّد بريدك.

## 2-ب) متغيرات Vercel الأساسية
في Vercel: المشروع ← Settings ← Environment Variables، ثم Redeploy بعد أي إضافة:
- ALLOWED_EMAIL = بريدك الذي أنشأت به حسابك في الموقع (إلزامي: يمنع أي غريب من استعمال الذكاء الاصطناعي أو قراءة تقويمك)

## 2-ج) ربط التقويم (بطاقة اليوم)
- تقويم Google: افتح calendar.google.com من الحاسوب ← الترس ← الإعدادات ← اختر تقويمك من «إعدادات تقاويمي» ← «دمج التقويم» ← انسخ «العنوان السري بتنسيق iCal».
- أضفه في Vercel باسم CAL_ICS_URL ثم Redeploy.
- الرابط السري لا يصل إلى المتصفح أبداً؛ تقرؤه دالة الخادم فقط بعد التحقق من أنك صاحب الحساب.

## 3) نسخة Google Drive
- console.cloud.google.com ← مشروع جديد ← APIs & Services ← Library ← فعّل Google Drive API.
- OAuth consent screen: External، أضف بريدك Test user (الصلاحية drive.file غير حساسة).
- Credentials ← Create OAuth client ID ← Web application ← Authorized JavaScript origins: رابط موقعك https://mustawda-alfawaid.vercel.app
- انسخ Client ID إلى GOOGLE_CLIENT_ID في config.js.
- من الإعدادات داخل التطبيق: «احفظ نسخة الآن». يُنشأ مجلد «معين المعرفة» في درايفك فيه فوائد.json وفوائد.md ويتحدثان تلقائياً أثناء فتح التطبيق.

## 4) الذكاء الاصطناعي (مدفوع، يتطلب ALLOWED_EMAIL)
- console.anthropic.com ← أنشئ API key (برصيد منفصل عن اشتراك Claude).
- Vercel ← المشروع ← Settings ← Environment Variables، أضف:
  ANTHROPIC_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY, ALLOWED_EMAIL (بريدك، حتى لا يستخدمه غيرك), AI_MODEL (اختياري)
- Redeploy. يظهر زر «صنّف بالذكاء» وتوليد المحتوى في الاستوديو.
