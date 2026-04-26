# EAS Build Errors & Solutions

This document lists errors encountered during EAS builds and the fixes applied in this repository.

## 1. EAS credentials permission error
**Error:** `Entity not authorized` when running `eas credentials`  
**Cause:** Wrong Expo account or missing project link.  
**Fix:** Run `eas login`, then `eas init` in this repo root so `extra.eas.projectId` is written into **app.json** (or link an existing project). Do not commit service credentials.

## 1b. `Cannot read properties of undefined (reading 'projectId')` after `eas init`
**Cause:** **app.config.js** used a shallow merge of `config.expo`, so an `extra` object from the evaluation step **replaced** the whole `extra` block from **app.json** and dropped **`extra.eas`**, leaving `config.exp.extra.eas` undefined.  
**Fix:** Deep-merge **`extra`** and **`extra.eas`** (see **app.config.js** in this repo). Ensure **app.json** contains:
```json
"extra": {
  "eas": {
    "projectId": "<uuid from eas init / Expo dashboard>"
  }
}
```
If linking already created a project, copy the UUID from the Expo URL or run **`eas project:info`** after fixing the config.

## 2. `expo-build-properties` plugin resolution
**Error:** `PluginError: Failed to resolve plugin for module "expo-build-properties"`  
**Fix:** Keep **`expo-build-properties` in `dependencies`** (not only devDependencies). Run `npx expo install expo-build-properties` to match the SDK.

## 3. Path alias `@/` not resolving on EAS
**Error:** `Unable to resolve module @/…`  
**Fix:**  
- Set **`compilerOptions.baseUrl": "."`** and **`paths`** in **tsconfig.json**.  
- Enable **`experiments.tsconfigPaths": true`** in **app.json**.  
- Add **babel.config.js** with **`babel-plugin-module-resolver`** (also in **dependencies**), with **`react-native-reanimated/plugin` last**.

## 4. Blog / stray top-level code
**Error:** `SyntaxError: 'import' and 'export' may only appear at the top level`  
**Fix:** Remove any pasted data or duplicate blocks after refactors in route files.

## 5. `expo doctor` / version skew
**Fix:** Run `npx expo install --fix` and `npx expo doctor` before shipping a build.

## 5b. `@react-navigation/drawer` vs Expo’s pinned range
If `expo-doctor` reports a **minor** drawer mismatch while you intentionally use a newer **7.x** patch, add **`expo.install.exclude`** in **package.json** (this repo excludes **`@react-navigation/drawer`** so `expo-doctor` passes).

## 6. `NODE_ENV=production` in `eas.json`
**Warning:** Production-only install quirks.  
**Fix:** Do **not** set `env.NODE_ENV` in **eas.json** profiles unless you intend to; EAS sets the environment appropriately.

## 7. `versionCode` ignored (`appVersionSource: remote`)
**Fix:** **eas.json** sets **`"appVersionSource": "local"`**. Manage **`android.versionCode`** in **app.json** and bump for each Play upload.

## 8. `babel-plugin-module-resolver` missing on workers
**Fix:** Keep it in **dependencies**, not devDependencies.

## 9. Android SDK 35 + R8 (release)
**Goal:** `compileSdkVersion` / `targetSdkVersion` 35, minify on, shrink resources, ProGuard rules.  
**Fix:** **app.config.js** appends **`expo-build-properties`** with SDK **35**, **`enableMinifyInReleaseBuilds`**, **`enableShrinkResourcesInReleaseBuilds`**, and reads **`proguard-rules.pro`** into **`extraProguardRules`**. Release **`debuggable`** remains **false** (Gradle default for `release`).

## 10. Application ID
**Fix:** **Android package** is **`com.pawprintspetservicesltd.p3services`** (see **app.json** and **app.config.js**).

## 11. Cursor / VS Code sockets in the EAS archive
**Fix:** **`.easignore`** excludes **`.cursor/**`, `.vscode/**`, `*.sock`, logs, and similar. **`.gitignore`** matches so they are not committed. EAS respects **`.easignore`** for the project upload tarball.

## 12. Offline assets & image metadata
**Fix:** All in-app imagery uses **`require()`** of files under **assets/images** (see **constants/images.ts**). Run **`npm run strip-metadata`** before release if **exiftool** is installed, to strip EXIF/metadata from PNG/JPEG/WebP under **assets/images**.

---

## Build AAB (Play Store)

1. `npm install`
2. `eas login`
3. `eas init` (once) — adds **`extra.eas.projectId`**
4. `eas build:configure` if prompted
5. **`eas build -p android --profile production`** (or **`npm run eas:build:android`**)

Output is an **AAB** when **`android.buildType`** is **`app-bundle`** (see **eas.json** → **production**).

---

## Git repository

This app is intended to be its **own** git root (not nested under a parent monorepo `.git` unless you choose otherwise). Initialize once:

```bash
git init
git add -A
git commit -m "Initial commit: P3 Services"
```
