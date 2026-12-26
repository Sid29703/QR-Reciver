# QR Slideshow Receiver — phone-only APK build

## Easiest method (Android phone only)

1. Download this ZIP and extract it on your phone.
2. In your browser, open https://github.com/new and create a **Public** repository (for example `qr-slideshow-receiver`).
3. Open the new repository, choose **Add file → Upload files**, and upload the *contents* of this extracted folder. Make sure `.github/workflows/build-apk.yml` is included. If GitHub's mobile page hides dot-folders, switch your browser to **Desktop site**.
4. Commit the upload.
5. Open the repository's **Actions** tab. If prompted, allow workflows.
6. Select **Build Android APK** → **Run workflow** → **Run workflow**.
7. Wait for the run to finish (green check), open it, scroll to **Artifacts**, and download `qr-slideshow-receiver-apk`.
8. Extract that downloaded artifact ZIP; install `app-debug.apk`. If Android asks, allow your browser/files app to install unknown apps.

The app requests camera permission at runtime. It scans continuously without requiring the shutter button; the shutter is also available for a manual scan. Ordinary QR codes are shown immediately. Slideshow QR frames are collected automatically and assembled when every frame has arrived. QR decoding, CRC checking, copy, and save are local. GitHub is used only to build and deliver the APK.

## Local build commands (Node 22 + Android SDK required)

```sh
npm install
npm run build:web
npx cap add android
# Add CAMERA permission to android/app/src/main/AndroidManifest.xml
npx cap sync android
cd android
./gradlew assembleDebug
```

APK: `android/app/build/outputs/apk/debug/app-debug.apk`

## Camera permission

Add this directly under the opening `<manifest ...>` element in `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.CAMERA" />
```

The GitHub workflow inserts this line automatically.
