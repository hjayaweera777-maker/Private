# Rupee Voice: build the Android APK

An offline expense and budget app with voice input (English and Sinhala).
All data stays on the phone. This project wraps the web app (www/index.html) with Capacitor.

## What you need on your computer (Windows, Mac or Linux)
- Node.js 18 or newer (https://nodejs.org)
- Android Studio (https://developer.android.com/studio). It includes the Java 17+ and Android SDK that the build needs.

## Build steps
1. Unzip this folder and open a terminal inside it.
2. `npm install`
3. `npm run setup`   (creates the android folder, adds the microphone permission, copies the app)
4. `npm run open`   (opens the project in Android Studio; let it finish "Gradle sync" the first time)
5. In Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s).
   When it finishes, click "locate". The file is android/app/build/outputs/apk/debug/app-debug.apk

   Without Android Studio's window you can also run, inside the android folder:
   Linux/Mac: `./gradlew assembleDebug`    Windows: `gradlew.bat assembleDebug`

## Install on the phone
1. Copy app-debug.apk to the phone (USB, Drive or WhatsApp to yourself).
2. Open it and allow "Install unknown apps" for that app when Android asks.
3. First time you tap the mic, allow microphone access.

## Notes
- Voice uses Android's own speech recognition (Google speech services). It works offline only if the
  language pack is downloaded: Settings > Google > (Speech / Voice) or Gboard > Voice typing > Offline.
  English is widely available offline; check whether Sinhala is offered on your phone.
  If voice fails, the keyboard mic in the text box always works.
- Use "Save backup" (Plan tab) now and then. It opens Android's share sheet so you can save the
  backup file to Drive, Files or WhatsApp. "Restore backup" loads that file again.
- Updating the app later: replace www/index.html, run `npm run sync`, then rebuild the APK.
  Install the new APK over the old one to keep your data (do not uninstall first).
- This is a debug build for personal use. Publishing to Google Play would need a signed release build.
