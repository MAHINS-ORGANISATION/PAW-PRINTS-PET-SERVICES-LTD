# Release artefacts

## `PAW-PRINTS-PET-SERVICES-LTD-upload-keystore.zip`

Contains the Android upload keystore used for Play signing (`@paw-prints__p3-services.jks` inside the archive).

**Treat this like a password.** Restrict who can clone this repository. If the repo is ever made public, remove this archive from the default branch and rotate signing credentials per Google Play guidance. Prefer [Expo Application Services credentials](https://docs.expo.dev/app-signing/app-credentials/) or CI secrets for day-to-day builds instead of sharing the keystore via Git.

The raw `*.jks` file in the repo root remains gitignored to avoid accidental duplicate commits; only this zip is versioned here as requested for backup.
