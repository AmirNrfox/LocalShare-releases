// node verify.js : امضای latest.json و هش LocalShare.exe رو می‌سنجه
const crypto = require('crypto'), fs = require('fs');
const bytes = fs.readFileSync('latest.json'), sig = Buffer.from(fs.readFileSync('latest.json.sig', 'utf8').trim(), 'base64');
if (!crypto.verify(null, bytes, fs.readFileSync('public-key.pem'), sig)) throw new Error('امضا درست نیست');
const hash = crypto.createHash('sha256').update(fs.readFileSync('LocalShare.exe')).digest('hex');
if (hash !== JSON.parse(bytes).sha256) throw new Error('فایل exe با امضا یکی نیست');
console.log('OK', hash);
