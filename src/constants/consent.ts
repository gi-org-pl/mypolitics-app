// The constants of cookie consent also reach the Playwright config, which
// runs outside Vite: they import by relative paths and hold no messages.
import { PATHS } from "./paths";

// Where the choice of a person is kept, in the storage of the browser.
export const CONSENT_STORAGE_KEY = "mypolitics:consent";

// The version of the privacy policy a choice is made under. A choice made
// under another version is asked for again. It follows `version` of the
// privacy policy (`content/legal/privacy.pl.md`, #299).
export const CONSENT_POLICY_VERSION = "1.0";

// How long a choice holds before the banner asks again.
export const CONSENT_VALIDITY_MONTHS = 12;

// What a person can allow or refuse: the scripts of the legacy app, under
// the keys it stored them by - kept as they were, the advertising ones
// included, by the owner's decision of 2026-12-05 - and PostHog, which only
// this app has (#1364). Each is stored; only those the app loads change
// anything - Google Analytics 4, the advertising signals of Consent Mode for
// Ads by Google (#304), and PostHog. The app's own cookies are always
// allowed. A choice that does not name exactly these is asked for again.
export const CONSENT_OPTIONAL_CATEGORIES = [
  "adsbygoogle",
  "abgoogle",
  "ga4",
  "metapixel",
  "hotjar",
  "amplitude",
  "posthog",
] as const;

// The cookies section of the privacy policy.
export const CONSENT_POLICY_PATH = `${PATHS.privacy}#cookies-used`;

// The pages a person reads before choosing: the cookie question waits
// until they leave them, so the dialog never covers what it refers to
// (owner, 2026-12-05).
export const CONSENT_QUESTION_FREE_PATHS: string[] = [
  PATHS.terms,
  PATHS.privacy,
  PATHS.gdpr,
];

// The row of buttons of the cookie dialog: one row to the right from the
// `md` width, one column on a phone. The buttons are written in the order of
// the row, "Akceptuję wszystkie" last, so it is the rightmost button on a
// desktop and the keyboard follows the row; the column on a phone is drawn
// the other way round, so it comes first there (owner, 2026-12-05).
export const CONSENT_DIALOG_BUTTONS_CLASS_NAME =
  "flex shrink-0 flex-col-reverse gap-2 md:flex-row md:justify-end";

// The title of each view of the cookie dialog. Each view sets its own size,
// as the legacy app did.
export const CONSENT_DIALOG_TITLE_CLASS_NAME =
  "leading-[1.3] font-bold text-gi-light-primary";
