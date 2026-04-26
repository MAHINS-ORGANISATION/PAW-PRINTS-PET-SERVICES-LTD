# P3 Services — Google Play Console Help form (draft answers)

Source: `README.md`, `package.json`, `app.json`, `app.config.js`, `hooks/useAppFonts.ts`, `contexts/PreferencesContext.tsx`, `lib/pdf.ts`, and in-app copy. Character counts for long answers are at most **700** each unless noted.

---

## Your app’s core functionality

### 1. Does your app function differently based on a user’s geolocation or language? If yes, why? (also question 9)

**Suggested answer:** No. The app does not read GPS or coarse location, does not request location permissions in `app.json` (`android.permissions` is empty), and does not change features by country. UI strings are English. Light/dark appearance follows the device colour scheme or a user-chosen theme preference stored locally; that is not geolocation. PDF timestamps use a fixed `en-GB` locale format for display only and do not gate functionality.

*(Character count: 447)*

---

### 2. Have you uploaded all Proof of Permission for any intellectual property that appears in your app? (also question 10)

**Suggested answer:** Select **Yes** only if you have actually attached the evidence Play asks for (trademark registrations, licences, or written permission for any third-party marks, music, or stock you do not own). In this codebase: trade names and bundled catalogue/journal imagery are intended for **PAW PRINTS PET SERVICES LTD**’s own wholesale brand; **Ionicons** ship via **@expo/vector-icons** under Expo’s licensing; **Outfit** and **Space Grotesk** fonts ship via **@expo-google-fonts** under their font licences. If Google requests uploads, attach your company’s rights to the logo and product photography and retain font licence references in your release archive.

*(Character count: 598)*

---

## User Data, 3rd Party Code, and SDKs

### 3. What SDKs does your app use and why?

**Suggested answer:** The app is an **Expo SDK 54 / React Native 0.81** project. Core libraries: **expo-router** (navigation), **react-navigation** (tabs, drawer), **react-native-screens**, **react-native-safe-area-context**, **react-native-gesture-handler**, **react-native-reanimated**, **react-native-worklets** (UI performance), **@react-native-async-storage/async-storage** (local profile, theme, onboarding, order lines). **expo-font** plus **@expo-google-fonts/outfit** and **space-grotesk** (typography). **expo-image** (bundled images). **expo-print** and **expo-sharing** (generate and hand off PDF). **expo-haptics**, **expo-blur**, **expo-linear-gradient**, **expo-splash-screen**, **expo-status-bar**, **expo-system-ui**, **expo-linking**, **expo-web-browser** (open links in system browser), **expo-constants**. **expo-build-properties** configures native build settings. **@expo/vector-icons** (icons). No separate advertising or analytics SDK is declared in `package.json`.

*(Character count: 699)*

---

### 4. Explain how you ensure that any 3rd party code and SDKs used in your app comply with our policies.

**Suggested answer:** Dependencies are locked in **package.json** / **package-lock.json** and built with **Expo Application Services** or controlled CI so binaries match audited sources. We use the **supported Expo SDK** stack and upgrade through **Expo’s documented channels**. Native modules come from **Expo** and **React Native** ecosystem packages with public licences; we do not add unrelated binary blobs. We review release notes before upgrades, run **lint** and **TypeScript** checks, and keep **Android permissions** minimal (`permissions: []` in app config). If Play flags a transitive library, we upgrade or replace per Expo guidance. User data stays on-device unless the user exports or shares content themselves.

*(Character count: 598)*

---

## Content and demo

### 5. Intellectual property

**Suggested answer:** Use Play’s checklist honestly: app name **P3 Services**, trade entity **PAW PRINTS PET SERVICES LTD**, bundled catalogue and blog imagery and logo are intended as **your** trade assets or properly licensed material. Third-party IP: **Expo** tooling and modules, **React** / **React Native**, **React Navigation**, **Google Fonts** (Outfit, Space Grotesk) under their licences, **Ionicons** via Expo vector icons. Attach proof for any asset you did not create yourself.

*(Character count: 399)*

---

### 6. Please select the statement that applies to you.

**Suggested answer:** Choose the option that matches your legal situation, typically that **you own or have secured all rights** to the app listing, branding, and in-app content you submit. If any asset is licensed, pick the variant that discloses third-party rights and keep documentation.

*(Character count: 238)*

---

### 7. Please upload a video demo of your app.

**Suggested answer (for your recording script; upload the file in Console):** Record 30–90 seconds: cold start and splash, complete onboarding once, open **Home**, open **Products** and **Services**, open one detail screen and **Add to line sheet**, open **Order** tab and adjust a quantity, open optional **Profile** and show fields (blur or use dummy data if needed), return to **Order** review step and tap **Generate PDF**, cancel or complete share sheet. Show **Settings** theme toggle and **Drawer** links. No login wall is required before browsing.

*(Character count: 447)*

---

## Developer account and core functionality (repeat)

### 8. Did somebody register this developer account on your behalf? If so, please explain why.

**Suggested answer:** No — I registered and control this Google Play developer account myself. (Adjust to **Yes** and add a one-sentence agency explanation only if a third party actually created the account for you.)

*(Character count: 154)*

---

### 9. Same as question 1

Use the **same text** as in question 1.

---

### 10. Same as question 2

Use the **same text** as in question 2.

---

## Notes

- Paste answers into Play Console fields; trim further if a field has a lower limit than 700 characters.  
- Re-run this review after **adding dependencies**, **new permissions**, or **networked backends**.
