# P3 Services — Permissions (Android)

This document describes **what the project is configured to request** and what may still appear on end-user devices because of **the operating system or merged manifest defaults**. It matches the **Expo / React Native** app as configured with `"permissions": []` in `app.json` for Android.

## Declared dangerous / runtime permissions in project configuration

The Android section of the app configuration sets **`permissions` to an empty array**. In that configuration, the app **does not declare optional dangerous permission groups** such as:

- CAMERA  
- RECORD_AUDIO (microphone)  
- ACCESS_FINE_LOCATION / ACCESS_COARSE_LOCATION  
- READ_CONTACTS / WRITE_CONTACTS  
- READ_EXTERNAL_STORAGE / WRITE_EXTERNAL_STORAGE (legacy storage, where applicable)  
- READ_MEDIA_IMAGES / READ_MEDIA_VIDEO (where applicable)  

The app’s own feature set in this build is aligned with that choice: catalogue and journal imagery are **bundled**, profile uses **typed text**, and PDF output uses **printing / sharing** APIs without requesting camera or gallery access for those core flows.

## Network access

Android applications that use network stacks typically still have **network access** at the OS level. Depending on Expo, Gradle merge rules, and Play Console display, you may see **`INTERNET`** or equivalent wording in the merged manifest even when the `permissions` array in `app.json` is empty. That does **not** imply the app uploads your line sheet to our servers by itself; it means the binary can open network connections when **you** or the **system** trigger actions that use the network (for example opening a **mailto** link or a **web** link, or future features you add).

If you add explicit network-based features, update this document and the Play **Data safety** form together.

## Permissions you should not expect

You should **not** be prompted by this project configuration for:

- Location  
- Camera  
- Microphone  
- Contacts  
- Photo library / media library pickers as a requirement for core browsing  

If a device prompts for any of the above, compare the installed binary to your **published manifest** and check for **dependencies** that added permissions.

## Maintenance

After each native dependency upgrade or `expo prebuild` change, re-run:

- `./gradlew :app:mergeReleaseReleaseManifest` (or inspect the merged manifest in Android Studio)  
- Google Play **App content** and **Data safety** sections  

…and adjust this file and the store listing if anything new appears.
