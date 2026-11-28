/**
 * Everything that changes when the app is renamed or released lives here.
 * Translations use the tokens `{app}`, `{email}`, `{developer}` and `{ios}`, which `src/i18n/index.tsx`
 * fills in, and the HTML entries use `%APP_NAME%`, which `vite.config.ts` fills in.
 */

/** App name. Renaming the app = changing this line. */
export const APP_NAME = "Nubbo";
export const BUNDLE_ID = "com.ardasnturk.kids";
export const DEVELOPER = "Arda Şentürk";
export const SUPPORT_EMAIL = "support@ardasnturk.com";
/** Oldest supported iOS version, shown in the copy. */
export const MIN_IOS = "26";

/**
 * App Store page, e.g. "https://apps.apple.com/app/id6840215021".
 * `null` = not released yet: store buttons render as a "Coming soon" label.
 */
export const APP_STORE_URL: string | null = null;

/** Public address of the site without a trailing slash; must match `public/CNAME`. */
export const SITE_URL: string | null = "https://nubbo.ardasnturk.com";

export type ScreenSlot = "home" | "games" | "story" | "sleep" | "wonder" | "maker" | "gate" | "report";

/**
 * iPhone screens in `public/screens/<language>/<slot>.jpg` (603×1311, from the app's `-seedDemo` launch argument,
 * captured by `kids-app/tools/store_capture.sh`). A missing language falls back to English.
 */
export function screenshot(language: string, slot: ScreenSlot): string {
  return `/screens/${language}/${slot}.jpg`;
}
