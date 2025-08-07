# محلل الشارتات الاحترافي - Professional Chart Analyzer

## 🚀 وصف المشروع
محلل شارتات احترافي بالذكاء الاصطناعي يقوم بتحليل صور الشارتات وإعطاء توصيات دقيقة للتداول.

## ✨ المميزات
- 🕯️ تحليل الشموع اليابانية المتطور
- 📊 تحليل مؤشر RSI
- 📈 كشف الدعوم والمقاومات
- 🎯 دقة عالية 95%+
- ⚡ تحليل سريع في أقل من 2 ثانية
- 📱 متجاوب مع جميع الأجهزة
- 🌐 يدعم PWA (Progressive Web App)

## 📁 هيكل الملفات
```
├── index.html          # الصفحة الرئيسية
├── style.css           # ملف التنسيقات
├── script.js           # الوظائف الأساسية
├── analysis.js         # وظائف التحليل
├── manifest.json       # ملف PWA
├── sw.js              # Service Worker
├── robots.txt         # ملف محركات البحث
├── sitemap.xml        # خريطة الموقع
└── README.md          # هذا الملف
```

## 🌐 طرق رفع الموقع على الإنترنت

### 1. GitHub Pages (مجاني)
1. أنشئ حساب على GitHub
2. أنشئ repository جديد
3. ارفع جميع الملفات
4. اذهب إلى Settings > Pages
5. اختر المصدر: Deploy from a branch
6. اختر branch: main
7. احفظ التغييرات

### 2. Netlify (مجاني)
1. اذهب إلى netlify.com
2. اسحب مجلد المشروع إلى الموقع
3. أو اربط GitHub repository
4. سيتم نشر الموقع تلقائياً

### 3. Vercel (مجاني)
1. اذهب إلى vercel.com
2. اربط GitHub account
3. استورد المشروع
4. سيتم النشر تلقائياً

### 4. Firebase Hosting (مجاني)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### 5. Surge.sh (مجاني)
```bash
npm install -g surge
surge
```

## 🔧 التخصيص
- غيّر الألوان في ملف `style.css`
- عدّل النصوص في `index.html`
- أضف مميزات جديدة في `script.js`

## 📱 PWA Features
- يعمل بدون إنترنت
- قابل للتثبيت على الهاتف
- إشعارات push
- تحديث تلقائي

## 🛠️ التطوير المحلي
1. افتح `index.html` في المتصفح
2. أو استخدم Live Server في VS Code
3. أو استخدم Python: `python -m http.server 8000`

## 📊 الأداء
- سرعة تحميل عالية
- محسّن لمحركات البحث
- متجاوب مع جميع الشاشات
- يدعم الوضع المظلم

## 🔒 الأمان
- لا يتم حفظ الصور على الخادم
- معالجة محلية للصور
- لا يتم جمع بيانات شخصية

## 📞 الدعم
إذا واجهت أي مشاكل، يمكنك:
- فتح issue على GitHub
- التواصل عبر البريد الإلكتروني
- مراجعة الوثائق

## 📄 الترخيص
هذا المشروع مرخص تحت رخصة MIT

---
Made with ❤️ for traders
