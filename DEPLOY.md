# 🚀 دليل رفع VolT ERP على GitHub

## الخطوة 1 — إنشاء Repository

1. افتح: https://github.com/new
2. **Repository name:** `volt-erp`
3. **Description:** نظام ERP POS لإدارة المبيعات والمخازن
4. اختر: **Public**
5. ✅ Add a README file: **لا** (عندنا واحد)
6. اضغط **Create repository**

---

## الخطوة 2 — رفع الملفات (بدون Git)

### الطريقة السهلة - Upload مباشر:
1. افتح الـ repository على GitHub
2. اضغط **Add file → Upload files**
3. ارفع كل الملفات:
   - `index.html`
   - مجلد `css/` (main.css)
   - مجلد `js/` (app.js)
   - `README.md`
4. اكتب في commit message: `🚀 First release`
5. اضغط **Commit changes**

---

## الخطوة 3 — تفعيل GitHub Pages

1. في الـ repository، اضغط **Settings**
2. من القائمة الجانبية اختر **Pages**
3. في **Source** اختر: `Deploy from a branch`
4. في **Branch** اختر: `main` → `/ (root)`
5. اضغط **Save**
6. انتظر دقيقة تقريباً

### رابط الموقع سيكون:
```
https://YOUR_USERNAME.github.io/volt-erp/
```

---

## الطريقة الاحترافية (Git Commands)

```bash
# افتح Terminal/CMD في مجلد المشروع
cd volt-erp

# إعداد Git
git init
git add .
git commit -m "🚀 VolT ERP - Initial release"

# ربط مع GitHub (غير YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/volt-erp.git
git branch -M main
git push -u origin main
```

---

## ✅ تحقق من النجاح

بعد التفعيل، افتح:
```
https://YOUR_USERNAME.github.io/volt-erp/
```

يجب أن تظهر شاشة تسجيل الدخول ✨

---

## 🔄 تحديث المشروع مستقبلاً

```bash
git add .
git commit -m "✨ إضافة ميزة جديدة"
git push
```

GitHub Pages تتحدث تلقائياً خلال دقيقة.

---

## 🆘 مشاكل شائعة

**المشكلة:** الموقع يظهر 404
**الحل:** تأكد أن الملف اسمه `index.html` بالضبط

**المشكلة:** CSS لا يظهر
**الحل:** تأكد أن مجلد `css/` مرفوع بنفس المستوى مع `index.html`

**المشكلة:** Pages لم تُفعَّل
**الحل:** انتظر 2-3 دقائق ثم refresh
