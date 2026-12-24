# LocalShare

انتقال فایل بین گوشی و لپ‌تاپ روی وای‌فای، بدون نصب. ساخته‌ی [AmirNrfox](https://github.com/AmirNrfox).

## دانلود

[LocalShare.exe](https://github.com/AmirNrfox/LocalShare-releases/releases/latest/download/LocalShare.exe) رو بگیر و بازش کن. نسخه‌های بعدی داخل خود برنامه خبر داده میشن.

فایل رو فقط از همین صفحه بگیر. ویندوز ممکنه بار اول هشدار ناشناس بودن سازنده بده.

## بررسی اصل بودن فایل

هر نسخه با کلید Ed25519 امضا شده. `LocalShare.exe`، `latest.json` و `latest.json.sig` رو کنار فایل‌های این ریپو بذار و اجرا کن:

```
node verify.js
```
