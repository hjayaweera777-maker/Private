const fs = require('fs');
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
if (!x.includes('RECORD_AUDIO')) {
  x = x.replace('</manifest>',
    '    <uses-permission android:name="android.permission.RECORD_AUDIO" />\n' +
    '    <queries>\n        <intent>\n            <action android:name="android.speech.RecognitionService" />\n        </intent>\n    </queries>\n</manifest>');
  fs.writeFileSync(p, x);
}
console.log('Manifest ready: microphone permission added.');
