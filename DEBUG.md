# 🔍 راهنمای عیب‌یابی

## مشکل: نقش‌ها نمایش داده نمی‌شوند

### تغییرات انجام شده:

#### ۱. رفع مشکل انیمیشن در RoleCard
- ✅ تبدیل `new Animated.Value(0)` به `useRef(new Animated.Value(0)).current`
- ✅ اضافه کردن `key={currentPlayerIndex}` به RoleCard برای ریست کامل state

#### ۲. بهینه‌سازی استایل‌ها
- ✅ تبدیل `fontWeight: '800'` به `fontWeight: '700'` (سازگار با اندروید)
- ✅ استفاده از `Platform.select` برای textShadow (فقط iOS)
- ✅ جدا کردن shadow styling برای iOS و Android

#### ۳. رفع مشکلات احتمالی
- ✅ استفاده از `#FFFFFF` به جای `colors.white` برای اطمینان از نمایش
- ✅ حذف type assertion های غیرضروری

---

## تست عملکرد

### ۱. تست سریع در Expo Go
```bash
cd /Users/pouriakhazaei/Projects/Don/MafiaGame
pnpm start
```

سپس با Expo Go اسکن کنید و:
1. روی "شروع بازی" بزنید
2. یک سناریو انتخاب کنید (مثلا "بازپرس")
3. تعداد بازیکن انتخاب کنید (مثلا ۱۰)
4. روی کارت اول tap کنید
5. **باید نام نقش نمایش داده شود** (مثل "بازپرس"، "دن مافیا"، و غیره)

### ۲. تست با Chrome DevTools (Web)
```bash
pnpm web
```

بعد از باز شدن در مرورگر:
- F12 برای باز کردن DevTools
- Console tab را چک کنید (نباید خطایی باشد)
- مراحل بالا را تکرار کنید

### ۳. چک کردن داده‌ها
اگر هنوز نقش‌ها نمایش داده نمی‌شوند، console.log اضافه کنید:

در `src/components/RoleCard.tsx` خط ۱۷:
```typescript
const handleReveal = () => {
  console.log('Role:', role.name, '| Team:', role.team); // اضافه کنید
  triggerMedium();
  // ...
```

---

## مشکلات رایج و راه‌حل

### ❌ نقش‌ها به صورت blank نمایش داده می‌شوند

**علت**: فونت فارسی در دستگاه پشتیبانی نمی‌شود

**راه‌حل**:
```bash
# نصب فونت فارسی
expo install expo-font @expo-google-fonts/vazirmatn
```

سپس در `App.tsx`:
```typescript
import { useFonts, Vazirmatn_400Regular, Vazirmatn_700Bold } from '@expo-google-fonts/vazirmatn';

// در داخل App component:
const [fontsLoaded] = useFonts({
  Vazirmatn_400Regular,
  Vazirmatn_700Bold,
});

if (!fontsLoaded) {
  return null;
}
```

و در `src/components/RoleCard.tsx`:
```typescript
roleName: {
  fontSize: 36,
  fontFamily: 'Vazirmatn_700Bold', // اضافه کنید
  // ...
}
```

### ❌ کارت نقش کلیک نمی‌شود

**راه‌حل**: cache را پاک کنید
```bash
expo start -c
```

### ❌ انیمیشن کار نمی‌کند

**راه‌حل**: در `RoleCard.tsx` خط ۲۱-۲۴:
```typescript
Animated.timing(fadeAnim, {
  toValue: 1,
  duration: 500,
  useNativeDriver: true, // اگر مشکل داشت false کنید
}).start();
```

### ❌ نقش بعد از tap نمایش داده نمی‌شود

**بررسی**: console را چک کنید. اگر این خطا را دیدید:
```
Warning: Failed prop type: Invalid prop `colors`...
```

**راه‌حل**: در `src/constants/theme.ts` چک کنید که gradients درست تعریف شده‌اند.

---

## بررسی ساختار داده

### چک کردن نقش‌ها در سناریو

در `src/data/scenarios.ts` خط ۱۰-۲۰:
```typescript
10: [
  { name: 'بازپرس', team: 'شهروند' },  // ✅ فرمت صحیح
  { name: 'دکتر', team: 'شهروند' },
  // ...
]
```

**نکته**: مطمئن شوید تعداد نقش‌ها با تعداد بازیکنان مطابقت دارد:
- سناریو ۱۰ نفره → باید ۱۰ نقش داشته باشد
- سناریو ۱۲ نفره → باید ۱۲ نقش داشته باشد
- سناریو ۱۳ نفره → باید ۱۳ نقش داشته باشد

---

## تست دستی کامل

```bash
# ۱. پاک کردن cache و node_modules
rm -rf node_modules .expo
pnpm install

# ۲. شروع fresh
pnpm start -- --reset-cache

# ۳. تست
# - باز کردن Expo Go
# - اسکن QR code
# - انجام فلو کامل بازی
```

---

## اگر همچنان کار نکرد...

### ۱. چک کردن React Native Debugger

```bash
# نصب React Native Debugger
brew install --cask react-native-debugger

# یا
# دانلود از: https://github.com/jhen0409/react-native-debugger/releases
```

### ۲. Enable Remote Debugging
- در Expo Go: shake کنید → "Debug Remote JS"
- React Native Debugger خودکار باز می‌شود
- Console را چک کنید

### ۳. بررسی Component با Inspect Element
- در React Native Debugger → Component tab
- پیدا کردن `RoleCard`
- چک کردن props: `role.name` و `role.team` باید مقدار داشته باشند

---

## ✅ Checklist نهایی

- [ ] `pnpm install` اجرا شده
- [ ] `pnpm start` بدون خطا اجرا می‌شود
- [ ] در Expo Go اپلیکیشن باز می‌شود
- [ ] می‌توان سناریو انتخاب کرد
- [ ] می‌توان تعداد بازیکن انتخاب کرد
- [ ] کارت نقش نمایش داده می‌شود
- [ ] با tap کردن، نام نقش و تیم نمایش داده می‌شود
- [ ] گرادیانت بر اساس تیم تغییر می‌کند (آبی برای شهروند، قرمز برای مافیا)
- [ ] دکمه "بازیکن بعدی" کار می‌کند
- [ ] نقش قبلی hide می‌شود

---

## 📞 اگر مشکل همچنان پابرجاست

لطفا اطلاعات زیر را ارسال کنید:
- نسخه Node.js: `node --version`
- نسخه Expo: `expo --version`
- سیستم‌عامل موبایل (iOS/Android) و نسخه
- Screenshot از صفحه مشکل‌دار
- خروجی console (اگر خطا دارد)

