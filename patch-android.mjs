// "npx cap add android" dan keyin: TV uchun manifestni sozlaydi va bannerni joylaydi.
import fs from 'node:fs';
import path from 'node:path';

const main = 'android/app/src/main';
const mf = path.join(main, 'AndroidManifest.xml');
let x = fs.readFileSync(mf, 'utf8');

if (!x.includes('android.software.leanback')) {
  x = x.replace('<application',
    '<uses-feature android:name="android.software.leanback" android:required="false" />\n' +
    '    <uses-feature android:name="android.hardware.touchscreen" android:required="false" />\n\n    <application');
}
if (!x.includes('usesCleartextTraffic')) {
  x = x.replace('<application', '<application\n        android:usesCleartextTraffic="true"');
}
if (!x.includes('android:banner')) {
  x = x.replace('<application', '<application\n        android:banner="@drawable/tv_banner"');
}
if (!x.includes('LEANBACK_LAUNCHER')) {
  const i = x.indexOf('</intent-filter>');
  if (i < 0) throw new Error('LAUNCHER intent-filter topilmadi');
  const end = i + '</intent-filter>'.length;
  x = x.slice(0, end) +
    '\n\n            <intent-filter>\n' +
    '                <action android:name="android.intent.action.MAIN" />\n' +
    '                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />\n' +
    '            </intent-filter>' + x.slice(end);
}
fs.writeFileSync(mf, x);

const dr = path.join(main, 'res/drawable');
fs.mkdirSync(dr, { recursive: true });
fs.copyFileSync('assets/tv_banner.png', path.join(dr, 'tv_banner.png'));
console.log('Manifest va banner tayyor.');
