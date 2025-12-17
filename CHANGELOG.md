# تغییرات پروژه

## نسخه 1.0.1 - رفع مشکل نمایش نقش‌ها

### 🐛 مشکلات رفع شده

#### ۱. مشکل نمایش نام نقش‌ها
**مشکل**: نام نقش‌ها بعد از tap کردن نمایش داده نمی‌شدند

**رفع شده**:
- تبدیل `Animated.Value` به `useRef` در RoleCard component
- اضافه کردن `key` prop به RoleCard برای ریست کامل state در هر بازیکن
- بهینه‌سازی استایل‌های fontWeight برای سازگاری با Android

#### ۲. بهبود استایل‌ها
- استفاده از `Platform.select` برای textShadow (فقط در iOS)
- جدا کردن shadow styles برای iOS و Android
- استفاده از fontWeight استاندارد ('600', '700') به جای '800', '900'

#### ۳. بهبود سازگاری Cross-platform
- رفع مشکلات رندرینگ فونت فارسی
- بهینه‌سازی برای عملکرد بهتر در اندروید

### 📝 فایل‌های تغییر یافته

```
src/components/RoleCard.tsx
  - رفع مشکل Animated.Value
  - بهبود styling
  - اضافه کردن Platform.select

src/screens/RoleRevealScreen.tsx
  - اضافه کردن key prop به RoleCard

src/components/GradientButton.tsx
  - بهینه‌سازی fontWeight
```

### 📚 مستندات جدید

- ✅ `DEBUG.md` - راهنمای کامل عیب‌یابی
- ✅ `CHANGELOG.md` - تاریخچه تغییرات

---

## نسخه 1.0.0 - نسخه اولیه

### ✨ ویژگی‌ها

- ۴ سناریو: بازپرس، نماینده، کاپو، کلاسیک
- پشتیبانی از ۱۰، ۱۲، ۱۳ بازیکن
- توزیع تصادفی نقش‌ها با الگوریتم Fisher-Yates
- UI مدرن با Glassmorphism
- پشتیبانی کامل از RTL و فارسی
- انیمیشن‌های روان
- Haptic feedback
- عملکرد آفلاین

### 📁 ساختار پروژه

```
MafiaGame/
├── src/
│   ├── components/      # کامپوننت‌های قابل استفاده مجدد
│   ├── screens/         # صفحات اصلی
│   ├── data/            # داده‌های سناریوها
│   ├── utils/           # توابع کمکی
│   ├── types/           # تایپ‌های TypeScript
│   └── constants/       # ثابت‌ها و تم
├── assets/              # تصاویر و آیکون‌ها
└── web/                 # فایل‌های وب
```

### 🛠️ تکنولوژی‌ها

- React Native + Expo
- TypeScript
- expo-linear-gradient
- expo-haptics
- NativeWind (Tailwind CSS)

---

## برنامه‌های آینده

### نسخه 1.1.0 (در دست بررسی)
- [ ] اضافه کردن صدا و موسیقی
- [ ] تاریخچه بازی‌ها
- [ ] سناریوهای سفارشی
- [ ] امکان ذخیره و بارگذاری بازی
- [ ] تم روشن (Light mode)
- [ ] زبان انگلیسی

### نسخه 1.2.0 (آینده)
- [ ] Multi-language support
- [ ] Custom role creator
- [ ] Game statistics
- [ ] Share results
- [ ] Tutorial mode

---

## نحوه مشارکت

اگر مشکلی پیدا کردید یا پیشنهادی دارید:

1. Issue جدید باز کنید
2. مشکل را با جزئیات شرح دهید
3. Screenshot یا video ارسال کنید
4. اطلاعات دستگاه و نسخه را ذکر کنید

---

**تاریخ آخرین بروزرسانی**: دسامبر ۲۰۲۴

