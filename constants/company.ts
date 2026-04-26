/** In-app information only. No data leaves the device except user-initiated share. */

import { AppImages } from '@/constants/images';

export const APP_NAME = 'P3 Services';
export const LEGAL_NAME = 'PAW PRINTS PET SERVICES LTD';
export const SECTOR = 'Non-specialised wholesale trade';

export const COMPANY_EMAIL = 'orders@pawprintspet.services';

export const WORKING_HOURS = {
  label: 'Working hours (UK time)',
  lines: [
    'Monday – Friday: 8:00 – 18:00',
    'Saturday: 9:00 – 14:00',
    'Sunday & bank holidays: Closed',
  ],
} as const;

export const WELCOME_MESSAGE = `Thank you for choosing ${APP_NAME} — the ordering channel for ${LEGAL_NAME}. We supply wholesale products and services with a focus on reliability, clear communication, and long-term trade relationships.`;

export const PDF_THANK_YOU = `We have received your order request. A member of the team will review the details and contact you at the email on your profile if we need to clarify anything. Thank you for your business.`;

export const PRIVACY_POLICY = `
${APP_NAME} does not request device permissions (no camera, microphone, location, contacts, or photo library access in this build). We do not collect analytics or run third-party trackers.

If you choose to use Profile or the order sheet, that information is saved only in local storage on your device so the app can remember your entries. It is not uploaded to our servers. If you generate a PDF or use “share”, you decide where that file goes.

For trade correspondence, you may use the contact email shown in the app.
`.trim();

export const APP_INFO_BODY = `Version information is shown on this screen. ${LEGAL_NAME} operates in ${SECTOR} through this companion app to simplify repeat ordering and information access.

This build does not request OS permissions for camera, microphone, location, contacts, or photo library. Optional profile and order lines are kept in on-device storage only unless you export and share a file yourself.`;

/** Bundled local images (offline). Onboarding + home only — catalog/blog use AppImages directly. */
export const IMAGES = {
  hero: AppImages.onboarding1,
  wholesale: AppImages.homeHero,
  logistics: AppImages.onboarding2,
  team: AppImages.onboarding3,
} as const;
