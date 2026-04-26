# P3 Services (Expo)

Wholesale ordering companion app: **P3 Services** (`com.pawprintspetservicesltd.p3services`).

## Development

```bash
npm install
npx expo start
```

## Android release (AAB) with EAS

1. Install the EAS CLI: `npm install -g eas-cli` (or use `npx eas-cli`).
2. `eas login` then `eas init` once (writes `extra.eas.projectId` into **app.json**).
3. Production AAB: `npm run eas:build:android` or `eas build -p android --profile production`.

See **EAS_BUILD_ERRORS.md** for troubleshooting, **.easignore** for upload hygiene, and **proguard-rules.pro** for R8 rules.

## Image metadata (optional)

With [ExifTool](https://exiftool.org/) installed:

```bash
npm run strip-metadata
```
