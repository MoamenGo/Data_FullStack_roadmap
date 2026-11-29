# Senior Full Stack Developer Roadmap

A personal study tracker for a Senior Full Stack Developer role at Vodafone / VOIS Egypt: 8 phases, 35 modules, 200+ topics, milestone projects, interview questions and free resources. Progress and notes are saved on the device.

## Install on Android

**[⬇ Download the latest APK](https://github.com/MoamenGo/Data_FullStack_roadmap/releases/download/senior-roadmap-latest/Senior-FS-Roadmap.apk)**

Tap the link on your phone, then open the downloaded file (allow "Install unknown apps" for your browser the first time). This link always gets the newest build.

## How it's built

- `src/data.js` — all roadmap content. Edit this to change modules, topics or resources.
- `src/App.jsx` — the app (React + Tailwind).
- `./build.sh` — bundles everything into one file, `dist/index.html`.
- `android/` — Capacitor 6 Android shell. GitHub Actions (`.github/workflows/android.yml`) builds a signed APK on every push to the `senior-roadmap-app` branch and publishes it as a release.

Local build: `npm ci && ./build.sh && npx cap sync android && cd android && ./gradlew assembleRelease`.
