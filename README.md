# 🎭 مافیا - اپلیکیشن توزیع نقش

یک اپلیکیشن React Native Expo برای توزیع تصادفی نقش‌های بازی مافیا

## ✨ ویژگی‌ها

- 🎲 **توزیع تصادفی**: الگوریتم Fisher-Yates برای توزیع عادلانه نقش‌ها
- 🎯 **۴ سناریو**: بازپرس، نماینده، کاپو، کلاسیک
- 👥 **۱۰ تا ۱۳ بازیکن**: پشتیبانی از تعداد مختلف بازیکنان
- 🌙 **طراحی مدرن**: تم تاریک با افکت‌های گلس مورفیسم
- 🇮🇷 **RTL و فارسی**: پشتیبانی کامل از زبان فارسی
- 📱 **بدون نیاز به اینترنت**: کاملا آفلاین
- 🎨 **انیمیشن‌های روان**: ترنزیشن‌های زیبا و حرفه‌ای
- 📳 **Haptic Feedback**: بازخورد لمسی در تعاملات

## 🎮 سناریوها

### بازپرس (۱۰، ۱۲، ۱۳ نفره)
نقش‌های تحقیقاتی با بازپرس، محقق، کارآگاه و...

### نماینده (۱۰، ۱۲ نفره)
نقش‌های دفاعی با محافظ، وکیل، مین‌گذار و...

### کاپو (۱۰، ۱۲، ۱۳ نفره)
نقش‌های قدرتمند با عطار، زره‌ساز، جلاد و...

### کلاسیک (۱۰ نفره)
سناریو ساده کلاسیک با نقش‌های اصلی

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها

```bash
# نصب Node.js و pnpm
brew install node
npm install -g pnpm

# نصب Expo CLI
npm install -g expo-cli
```

### نصب وابستگی‌ها

```bash
cd MafiaGame
pnpm install
```

### اجرای اپلیکیشن

```bash
# شروع سرور توسعه
pnpm start

# اجرا روی اندروید
pnpm android

# اجرا روی iOS
pnpm ios

# اجرا روی وب
pnpm web
```

## 📱 ساخت APK برای اندروید

### روش ۱: Expo Go (برای تست)

```bash
expo start
# اسکن QR code با اپلیکیشن Expo Go
```

### روش ۲: Build Production

```bash
# نصب EAS CLI
npm install -g eas-cli

# لاگین به حساب Expo
eas login

# کانفیگ پروژه
eas build:configure

# ساخت APK اندروید
eas build -p android --profile preview

# ساخت AAB برای Google Play
eas build -p android --profile production
```

## 📁 ساختار پروژه

```
MafiaGame/
├── App.tsx                 # کامپوننت اصلی و مدیریت navigation
├── src/
│   ├── components/        # کامپوننت‌های قابل استفاده مجدد
│   │   ├── GlassCard.tsx
│   │   ├── GradientButton.tsx
│   │   └── RoleCard.tsx
│   ├── constants/         # ثابت‌های اپلیکیشن
│   │   └── theme.ts
│   ├── data/             # داده‌های بازی
│   │   └── scenarios.ts
│   ├── screens/          # صفحات اپلیکیشن
│   │   ├── WelcomeScreen.tsx
│   │   ├── ScenarioScreen.tsx
│   │   ├── PlayerCountScreen.tsx
│   │   └── RoleRevealScreen.tsx
│   ├── types/            # تایپ‌های TypeScript
│   │   └── game.ts
│   └── utils/            # توابع کمکی
│       ├── haptics.ts
│       └── roleShuffler.ts
├── assets/               # تصاویر و آیکون‌ها
├── web/                  # فایل‌های وب
└── package.json
```

## 🎯 جریان کاربری

1. **صفحه خوش‌آمدگویی**: نمایش عنوان و دکمه شروع
2. **انتخاب سناریو**: انتخاب یکی از ۴ سناریو
3. **انتخاب تعداد بازیکن**: انتخاب تعداد بازیکنان بر اساس سناریو
4. **توزیع نقش‌ها**: الگوریتم تصادفی نقش‌ها را توزیع می‌کند
5. **نمایش نقش**: هر بازیکن با لمس، نقش خود را می‌بیند
6. **بازیکن بعدی**: انتقال به بازیکن بعدی با مخفی شدن نقش قبلی
7. **شروع بازی**: پس از نمایش همه نقش‌ها

## 🛠️ تکنولوژی‌ها

- **React Native**: فریمورک اصلی
- **Expo**: پلتفرم توسعه
- **TypeScript**: زبان برنامه‌نویسی
- **expo-linear-gradient**: گرادیانت‌های رنگی
- **expo-haptics**: بازخورد لمسی
- **NativeWind**: Tailwind CSS برای React Native

## 🎨 طراحی

- **رنگ پس‌زمینه**: `#0a0a0a` (مشکی تیره)
- **تم**: تاریک با لهجه‌های نئون
- **افکت‌ها**: Glassmorphism، Gradient، Glow
- **فونت**: پشتیبانی کامل از فارسی
- **چیدمان**: RTL (راست به چپ)

## 📝 توسعه

برای افزودن سناریو جدید، فایل `src/data/scenarios.ts` را ویرایش کنید:

```typescript
export const scenarios: Record<string, Scenario> = {
  yourScenario: {
    id: 'yourScenario',
    name: 'نام سناریو',
    description: 'توضیحات',
    playerCounts: [10, 12],
    roles: {
      10: [
        { name: 'نقش ۱', team: 'شهروند' },
        { name: 'نقش ۲', team: 'مافیا' },
        // ...
      ],
    },
  },
};
```

## 🐛 رفع مشکلات

### خطای RTL در iOS
```bash
# پاک کردن cache
expo start -c
```

### خطای Metro Bundler
```bash
# ریست کردن cache
pnpm start -- --reset-cache
```

### مشکل با Dependencies
```bash
# حذف و نصب مجدد
rm -rf node_modules
pnpm install
```

## 📄 لایسنس

MIT License - استفاده رایگان برای همه

## 👨‍💻 توسعه‌دهنده

ساخته شده با ❤️ برای جامعه بازیکنان مافیا

---

**نکته**: این اپلیکیشن فقط برای توزیع نقش‌ها طراحی شده و شامل منطق بازی نیست.

