# 🚀 راهنمای سریع

## نصب و اجرا (۳ دقیقه)

### ۱. نصب وابستگی‌ها
```bash
cd /Users/pouriakhazaei/Projects/Don/MafiaGame
pnpm install
```

### ۲. اجرای اپلیکیشن
```bash
# شروع سرور توسعه
pnpm start

# یا مستقیم روی اندروید/iOS
pnpm android   # برای اندروید
pnpm ios       # برای iOS
pnpm web       # برای وب
```

### ۳. تست در موبایل (بدون بیلد)
1. اپلیکیشن **Expo Go** را از Google Play یا App Store دانلود کنید
2. دستور `pnpm start` را اجرا کنید
3. QR code را با Expo Go اسکن کنید

---

## ساخت APK برای اندروید

### روش ۱: بیلد محلی (نیاز به Android Studio)
```bash
# نصب EAS CLI
npm install -g eas-cli

# بیلد APK
eas build -p android --profile preview --local
```

### روش ۲: بیلد ابری (راحت‌تر - نیاز به اکانت Expo)
```bash
# لاگین به Expo
eas login

# ساخت APK
eas build -p android --profile preview
```

فایل APK پس از ساخت قابل دانلود خواهد بود.

---

## ساختار سریع پروژه

```
MafiaGame/
├── App.tsx              → Navigation و State Management
├── src/
│   ├── screens/        → ۴ صفحه اصلی
│   ├── components/     → GlassCard, Button, RoleCard
│   ├── data/           → سناریوها و نقش‌ها
│   └── utils/          → Shuffle و Haptics
└── package.json
```

---

## مشکلات رایج

### ❌ Error: Metro bundler failed
```bash
pnpm start -- --reset-cache
```

### ❌ RTL کار نمی‌کند
```bash
# پاک کردن cache و شروع مجدد
expo start -c
```

### ❌ Dependencies نصب نمی‌شود
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## افزودن سناریو جدید

فایل `src/data/scenarios.ts`:

```typescript
newScenario: {
  id: 'newScenario',
  name: 'نام سناریو جدید',
  description: 'توضیح کوتاه',
  playerCounts: [10, 12],
  roles: {
    10: [
      { name: 'نقش ۱', team: 'شهروند' },
      { name: 'نقش ۲', team: 'مافیا' },
      // ... ادامه نقش‌ها
    ]
  }
}
```

---

## تست کامل اپلیکیشن

1. ✅ صفحه خوش‌آمدگویی → دکمه "شروع بازی"
2. ✅ انتخاب سناریو → یکی از ۴ سناریو
3. ✅ انتخاب تعداد بازیکن → ۱۰، ۱۲ یا ۱۳
4. ✅ نمایش نقش → لمس برای نمایش
5. ✅ بازیکن بعدی → انتقال با مخفی شدن
6. ✅ اتمام → دکمه "بازی جدید" یا "بازگشت به منو"

---

## 🎉 آماده است!

اپلیکیشن شما آماده استفاده است. برای تست سریع:

```bash
pnpm start
```

سپس اپلیکیشن Expo Go را باز کرده و QR code را اسکن کنید.

برای ساخت APK نهایی:

```bash
eas build -p android --profile preview
```

---

**نکته**: برای بیلد iOS از مک استفاده کنید و برای اندروید می‌توانید از مک یا ویندوز استفاده کنید.

