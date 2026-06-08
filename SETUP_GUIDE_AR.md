# 🚀 ConvertX - Setup & Installation Guide

## ✅ الخطوة الأولى: تثبيت المتطلبات الأساسية

### 1️⃣ تثبيت Node.js و npm

#### على Windows:
**الطريقة 1: من موقع Node.js الرسمي**
1. اذهب إلى https://nodejs.org/
2. حمّل الإصدار LTS (18 أو أحدث)
3. قم بتشغيل المثبت والضغط على Next حتى النهاية
4. أعد تشغيل الحاسوب أو الـ Terminal

**الطريقة 2: استخدام Chocolatey (إذا كان مثبتاً)**
```powershell
choco install nodejs
```

**الطريقة 3: استخدام Windows Package Manager**
```powershell
winget install OpenJS.NodeJS.LTS
```

#### على Mac:
```bash
# استخدام Homebrew
brew install node
```

#### على Linux:
```bash
# Ubuntu/Debian
sudo apt-get install nodejs npm

# Fedora
sudo dnf install nodejs npm
```

### 2️⃣ التحقق من التثبيت

بعد التثبيت، افتح PowerShell أو Command Prompt الجديد وتحقق:

```powershell
node --version
npm --version
```

يجب أن ترى إصدارات مثل:
- `v18.0.0` أو أعلى
- `9.0.0` أو أعلى

---

## 📦 تثبيت مشروع ConvertX

### الخطوة 1: فتح Terminal في VS Code

1. افتح المشروع في VS Code
2. اضغط: **Ctrl + `** أو **Cmd + `** (على Mac)
3. أو اذهب إلى **Terminal → New Terminal**

### الخطوة 2: التأكد من موقعك الصحيح

```powershell
cd "c:\Users\Tabraat-Sahafah\OneDrive - الجمعية الخيرية لرعاية الايتام انسان\المستندات\Fax\x2"
```

أو ببساطة:
```powershell
# إذا كنت بالفعل في المجلد
pwd
# يجب أن تحصل على مسار يحتوي على ConvertX
```

### الخطوة 3: تثبيت الحزم

```bash
npm install
```

⏳ هذا قد يستغرق 2-5 دقائق بناءً على سرعة الإنترنت.

### الخطوة 4: تشغيل المشروع

```bash
npm run dev
```

يجب أن ترى شيئاً مثل:
```
   ▲ Next.js 15.0.0
   - Local:        http://localhost:3000
   - Environments: .env.local

✓ Ready in 2.5s
```

### الخطوة 5: فتح المشروع في المتصفح

انقر على الرابط أو اكتب:
```
http://localhost:3000
```

---

## 🎨 اختبار المشروع

### اختبار المميزات:

1. **تبديل اللغة** 🌐
   - انقر على أيقونة الكرة الأرضية في أعلى اليسار
   - شاهد التغيير من العربية إلى الإنجليزية

2. **تبديل المظهر** 🌙
   - انقر على أيقونة القمر لتفعيل المظهر الداكن
   - انقر على الشمس للعودة إلى المظهر الفاتح

3. **تحميل الملفات** 📁
   - اسحب ملف إلى منطقة السحب والإفلات
   - أو انقر على المنطقة لاختيار ملف
   - يجب أن ترى الملف يظهر في القائمة

4. **التنقل** 🔗
   - انقر على الأدوات المختلفة في القائمة اليسرى
   - استكشف الأقسام المختلفة

---

## 🔧 أوامر مفيدة

### تطوير
```bash
npm run dev
# تشغيل خادم التطوير على http://localhost:3000
```

### البناء للإنتاج
```bash
npm run build
# تجميع المشروع للإنتاج
```

### تشغيل الإصدار المبني
```bash
npm start
# تشغيل النسخة المنتجة (بعد npm run build)
```

### فحص الأخطاء
```bash
npm run lint
# فحص أخطاء الكود
```

---

## 🐛 استكشاف الأخطاء الشائعة

### ❌ الخطأ: "npm: The term is not recognized"

**الحل:**
1. أعد تشغيل PowerShell كـ Administrator
2. أو قم بتثبيت Node.js مرة أخرى
3. أعد تشغيل الحاسوب بالكامل

### ❌ الخطأ: "Port 3000 already in use"

**الحل:**
```powershell
# استخدم منفذ مختلف
npm run dev -- -p 3001
```

### ❌ الخطأ: "Module not found"

**الحل:**
```bash
# احذف node_modules وأعد التثبيت
rm -r node_modules package-lock.json
npm install
```

### ❌ الخطأ: "Cannot find Python executable"

**الحل:**
```bash
# قد تحتاج إلى تثبيت Python للحزم المعينة
# على Windows:
winget install Python.Python.3.11

# ثم أعد التثبيت:
npm install
```

---

## 📁 بنية الملفات المهمة

```
x2/
├── src/
│   ├── app/              # الصفحات الرئيسية
│   ├── components/       # المكونات القابلة لإعادة الاستخدام
│   ├── store/           # إدارة الحالة (Zustand)
│   ├── lib/             # الوظائف المساعدة
│   └── globals.css      # الأنماط العامة
├── public/              # الملفات الثابتة
├── package.json         # تعريف المشروع والحزم
├── tsconfig.json        # إعدادات TypeScript
├── tailwind.config.ts   # إعدادات Tailwind CSS
└── next.config.js       # إعدادات Next.js
```

---

## 🌐 الميزات المتوفرة

✅ **التحويل الشامل**
- تحويل بين +1000 صيغة مختلفة
- دعم الفيديو والصوت والصور

✅ **متعدد اللغات**
- دعم العربية والإنجليزية
- تخطيط RTL/LTR ديناميكي

✅ **مظهران**
- مظهر فاتح (Light Theme)
- مظهر داكن (Dark Theme)

✅ **واجهة احترافية**
- تحريكات سلسة
- تصميم حديث واحترافي
- تجربة مستخدم ممتازة

---

## 📚 الموارد الإضافية

### التوثيق الرسمي
- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

### أدوات مفيدة
- VS Code Extension: ES7+ React/Redux/React-Native snippets
- VS Code Extension: Tailwind CSS IntelliSense
- VS Code Extension: Thunder Client (لاختبار API)

---

## 🎉 التالي؟

بعد التثبيت والتشغيل الناجح:

1. **استكشف الكود** - افتح الملفات وتعرّف على البنية
2. **عدّل الترجمات** - غيّر النصوص في `src/lib/translations.ts`
3. **أضف مميزات جديدة** - أنشئ مكونات جديدة في `src/components/`
4. **اختبر بلغات مختلفة** - تأكد من عمل كل شيء بالعربية والإنجليزية

---

## 💬 الدعم

إذا واجهت أي مشاكل:

1. تحقق من أن Node.js مثبت بشكل صحيح
2. تأكد من أن npm يعمل بشكل صحيح
3. جرب حذف `node_modules` وإعادة التثبيت
4. ابحث عن الخطأ على Google
5. تحقق من GitHub Issues

---

**تم إنشاء هذا الدليل: 2026-06-08**

**استمتع ببناء ConvertX! 🚀**
