# Nova CRM PWA — نسخه 2.6.4

نسخه وب واکنش‌گرا و قابل نصب Nova CRM برای iPhone / iPad / Android / Desktop. این نسخه از همان پروژه Supabase نسخه Native استفاده می‌کند و پایگاه داده جداگانه‌ای ایجاد نمی‌کند.

## اجرای محلی

1. Node.js نسخه 20 یا جدیدتر نصب باشد.
2. در پوشه پروژه اجرا کنید:
   ```bash
   npm install
   npm run dev
   ```
3. برای خروجی نهایی:
   ```bash
   npm run build
   ```
   پوشه خروجی `dist` است.

## انتشار در Netlify

- کل ZIP را استخراج و پوشه پروژه را به GitHub متصل یا در Netlify وارد کنید.
- Build command: `npm run build`
- Publish directory: `dist`
- فایل `netlify.toml` همین تنظیمات و fallback مسیرهای SPA را دارد.
- سایت باید با HTTPS منتشر شود تا نصب PWA در iOS فعال باشد.

## نصب روی iPhone / iPad

1. سایت منتشرشده را با Safari باز کنید.
2. دکمه Share را بزنید.
3. گزینه Add to Home Screen را انتخاب کنید.
4. Add را بزنید. برنامه از صفحه اصلی، در حالت Standalone باز می‌شود.

## اطلاعات اتصال

پروژه از Supabase فعلی Nova CRM استفاده می‌کند:
- Project URL: `https://jxzgkitbnlehjggujpsx.supabase.co`
- ورود با نام کاربری از Edge Function `username-login`
- عضویت از `employee-signup`
- مدیریت اعضا و دسترسی‌ها از همان Edge Functions و RPCهای نسخه Native
- جداسازی داده‌ها به RLS پایگاه داده وابسته است؛ رابط وب جایگزین RLS نیست.

## نکته OAuth

ورود Google در نسخه وب به Redirect URL سایت نیاز دارد. در Supabase Auth → URL Configuration، آدرس دامنه نهایی سایت را به Redirect URLs اضافه کنید. همچنین آدرس callback باید با تنظیمات OAuth Provider هم‌خوان باشد.

## محدوده نسخه

این PWA شامل ورود/عضویت، داشبورد، پرونده مراجعه‌کنندگان، نوبت، سوابق پزشکی و یادداشت‌ها بر اساس مجوز، مالی، مدیریت اعضا، ارسال مجدد دعوت، تغییر سمت/دسترسی، فعال/غیرفعال‌سازی، پروفایل، تم روشن/تیره، رنگ accent و زبان فارسی/انگلیسی پایه است.

داده‌ها و حساب‌ها با Native مشترک‌اند؛ ترجیحات ظاهری وب در مرورگر همان دستگاه ذخیره می‌شوند.
