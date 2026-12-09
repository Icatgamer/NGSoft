# دانلودسنتر من - راهنمای نصب روی گیت‌هاب

## ساختار پوشه‌ها
- index.html
- style.css
- script.js
- files / : برنامه‌ها و فایل‌های زیپ، apk و pdf را اینجا بگذار
- images / : عکس کاور هر فایل را اینجا بگذار

## مراحل انتشار
1. ساخت ریپو جدید در github.com
2. آپلود این 3 فایل + پوشه‌های files و images
3. رفتن به Settings > Pages > Deploy from a branch > main / root
4. باز شدن سایت با آدرس https://USERNAME.github.io/REPO/

## افزودن فایل جدید
فایل script.js را باز کن و به آرایه files این را اضافه کن:
title: اسم برنامه
category: نرم‌افزار / بازی / موبایل / ابزار / قالب / سند
desc: توضیح کوتاه
image: آدرس عکس مثلا images/myapp.jpg
file: آدرس فایل مثلا files/myapp.zip
version و size: نسخه و حجم

لینک دانلود مستقیم است و فایل داخل گیت‌هاب را دانلود می‌کند.
برای تغییر نام سایت، تگ title و h1 داخل index.html را عوض کن.