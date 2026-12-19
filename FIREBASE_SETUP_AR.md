# إعداد Firebase (متغيرات البيئة)

## 1) جلب القيم
1. ادخل https://console.firebase.google.com واختر مشروعك (أو أنشئ مشروع جديد).
2. الترس ⚙️ ← Project settings ← General.
3. انزل لقسم "Your apps": إذا ما فيه تطبيق ويب اضغط `</>` وسجّله، ثم انسخ قيم `firebaseConfig`.

| القيمة في Firebase | المتغير |
|---|---|
| apiKey | VITE_FIREBASE_API_KEY |
| authDomain | VITE_FIREBASE_AUTH_DOMAIN |
| projectId | VITE_FIREBASE_PROJECT_ID |
| storageBucket | VITE_FIREBASE_STORAGE_BUCKET |
| messagingSenderId | VITE_FIREBASE_MESSAGING_SENDER_ID |
| appId | VITE_FIREBASE_APP_ID |
| (اتركه فاضي لقاعدة default) | VITE_FIREBASE_DATABASE_ID |

## 2) تفعيل الخدمات
- Build ← Authentication ← Sign-in method ← فعّل Email/Password.
- Authentication ← Settings ← Authorized domains ← أضف دومين Vercel.
- Build ← Firestore Database ← Create database (وضع Production)، ثم الصق محتوى `firestore.rules` في تبويب Rules واضغط Publish.

## 3) Vercel
- Project ← Settings ← Environment Variables ← أضف المتغيرات السبعة أعلاه (بدون علامات تنصيص)، وحدد Production و Preview.
- Deployments ← ⋯ على آخر نشر ← Redeploy (المتغيرات تتطبق على النشر الجديد فقط).

## 4) محلياً
انسخ `.env.example` إلى `.env` واملأ القيم، ثم `npm install` و `npm run dev`.
