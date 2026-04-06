# جامع الكتب التسعة | Hadith Sciences App

موسوعة شاملة لكتب الحديث النبوي التسعة المعتمدة عند أهل السنة والجماعة مع الشروح والتخريج.

## المميزات

- ✅ الكتب التسعة المعتمدة عند أهل السنة
- ✅ تصفح هرمي: الكتاب > الأبواب > الفصول > الحديث > الشرح
- ✅ واجهة عربية بالكامل مع دعم RTL
- ✅ خط عربي واضح (Amiri + IBM Plex Sans Arabic)
- ✅ تصميم متجاوب (Mobile-first)
- ✅ بحث في نصوص الأحاديث
- ✅ المفضلة (حفظ محلي)
- ✅ التشكيل والتحكم بحجم الخط
- ✅ الوضع الليلي
- ✅ بيانات من API فقط - لا محتوى ملفق
- ✅ أداء سريع مع React Query caching

## البيانات والمصادر

| المصدر | الحالة | الكتب |
|--------|--------|-------|
| [Hadith API (fawazahmed0)](https://github.com/fawazahmed0/hadith-api) | ✅ متاح | البخاري، مسلم، أبو داود، الترمذي، النسائي، ابن ماجه، الموطأ |
| [Sunnah.com API](https://sunnah.com/developers) | ⏳ يتطلب مفتاح | مسند أحمد، سنن الدارمي |
| [HadeethEnc API](https://hadeethenc.com) | ⏳ بانتظار الربط | شرح الأحاديث |
| [جامع شروح السنة](https://hadithportal.com) | ⏳ بانتظار الربط | الشروح التفصيلية |

## التقنيات

- React 18 + TypeScript
- React Router v6
- TanStack React Query v5
- Zustand (State Management)
- Tailwind CSS
- Vite
- Lucide Icons

## التشغيل

```bash
# تثبيت التبعيات
npm install

# تشغيل بيئة التطوير
npm run dev

# بناء للإنتاج
npm run build
```

## إضافة مفاتيح API (اختياري)

```bash
cp .env.example .env
# أضف مفاتيح API في ملف .env
```

## البنية المعمارية

```
src/
├── api/            # خدمات الواجهات البرمجية
├── components/     # المكونات المشتركة
├── pages/          # صفحات التطبيق
├── store/          # إدارة الحالة (Zustand)
├── styles/         # أنماط CSS
└── utils/          # أدوات مساعدة وثوابت
```
