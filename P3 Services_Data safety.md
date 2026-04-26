# P3 Services — Google Play Data safety form (guidance)

This note is for completing the **Data safety** section in Google Play Console for the Android build of **P3 Services** (companion app for **PAW PRINTS PET SERVICES LTD**). It is not legal advice. Align answers with how you actually operate the live app and any backend you add later.

## Summary recommendation

The app is built so that **trade catalogue content, order line drafts, optional profile fields, appearance preference, and onboarding completion** are handled **on the device** using local storage. The published build does **not** declare Android dangerous permissions in `app.json` (`permissions: []`). There is **no in-app analytics SDK**, no advertising ID usage, and **no account system** that sends profile or order data to your servers as part of normal app use.

If that remains true in production, you can generally treat **data that never leaves the device** in line with Google’s guidance: for many data types you may answer that the data is **not collected** (because collection implies transmission off-device for many categories). When Google asks whether data is **shared**, answer **No** unless you sell, transmit, or make user data available to third parties (including analytics providers) from the app.

If you later add cloud sync, accounts, crash reporting that uploads identifiers, or marketing SDKs, you must **revisit every answer**.

## Data types to consider (check each against your live build)

Work through Play Console’s categories and pick **Yes / No** consistently.

### Personal info (examples: name, email address, phone number)

- **Optional profile** in the app lets the user type **display name, email, phone, company, address line**. That content is used to **populate a PDF** the user generates and **shares through the system share sheet**. It is **not** uploaded to your servers by the app as shipped.
- If you **do not** receive those fields on your own infrastructure: for Data safety, this is typically **not collected** by the developer in the Play meaning, and **not shared**. If Google’s wording for a category still requires disclosure of on-device fields, choose **Collected** only if the form forces it for on-device personal data; then set **purpose** to **App functionality**, **optional** where offered, **not shared**, **encrypted in transit** only if it applies (local storage is not “transit”; use **in transit** only if you add network upload).

### Financial info

- The app does **not** collect bank card numbers or payment credentials in the shipped feature set. Answer **No** unless you add payments inside the app.

### App activity and diagnostics

- **No** third-party analytics or behaviour profiling in the codebase as described for this project. **App functionality** events are not logged to a remote dashboard by the app itself.
- **Crash data**: if you rely only on **Google Play’s pre-launch / vitals** reports and do not embed a crash SDK that sends events to you, you usually **do not** declare that as app-collected data in the form. If you add **Firebase Crashlytics** or similar, you must declare **Diagnostics** and the relevant purposes.

### Location, photos, microphone, contacts

- The build is intended **not** to request these permissions. Answer **No** for location, photos, microphone, contacts, and SMS unless you change the manifest or runtime requests.

### Device or other IDs

- If you do **not** read advertising ID, do **not** fingerprint devices for analytics, and do **not** send hardware IDs to your servers, answer **No** for collection of **Device or other IDs** unless Play or a dependency forces a different disclosure.

## Data handling attributes (when you must declare a type)

For any data type you mark as collected:

- **Purpose**: usually **App functionality** (order sheet, PDF, profile autofill in PDF).
- **Optional vs required**: profile is **optional**; order lines are optional until the user adds them.
- **Ephemeral**: generally **No** (data persists in local storage until cleared or app data removed).
- **User control**: describe **in-app delete profile**, **clear order**, and **system uninstall / clear data** as ways data is removed.

## Security practices (Console checklist)

- Declare whether data is **encrypted in transit** if any network call sends user content (not applicable if nothing is sent).
- **Encryption at rest** on device is largely governed by the OS; answer according to Play definitions when asked.
- **Account deletion**: if you have **no cloud account**, explain that **deleting app data or the app** removes local content; link or describe **contact for trade enquiries** outside the app if needed for GDPR-style requests to your company (separate from Play’s form fields).

## Children

- The app is a **B2B-style trade tool**, not a children’s service. Set the target audience and **Families** policies consistently with your marketing and IARC questionnaire.

## After updates

Any change that adds **network upload of personal data**, **analytics**, **ads**, or **new permissions** requires a **new Data safety submission** before rollout.
