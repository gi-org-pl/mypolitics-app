// The constants of cookie consent also reach the Playwright config, which
// runs outside Vite: they import by relative paths and hold no messages.
import type { ConsentCategory } from "../types/consent";
import { PATHS } from "./paths";

// Where the choice of a person is kept, in the storage of the browser.
export const CONSENT_STORAGE_KEY = "mypolitics:consent";

// The version of the privacy policy a choice is made under. A choice made
// under another version is asked for again. It follows `version` of the
// privacy policy (`src/assets/legal/privacy.pl.md`, #299).
export const CONSENT_POLICY_VERSION = "1.0";

// How long a choice holds before the banner asks again.
export const CONSENT_VALIDITY_MONTHS = 12;

// The categories a person can allow or refuse; the necessary one is always
// on. A choice that does not name exactly these is asked for again.
export const CONSENT_OPTIONAL_CATEGORIES = ["analytics"] as const;

// The pages a person reads before choosing: the cookie question waits
// until they leave them, so the dialog never covers what it refers to.
export const CONSENT_QUESTION_FREE_PATHS: string[] = [
  PATHS.terms,
  PATHS.privacy,
  PATHS.gdpr,
];

// The cookies section of the privacy policy.
export const CONSENT_POLICY_PATH = `${PATHS.privacy}#uzywane-pliki-cookies`;

// The row of buttons of the cookie dialog, as in the legacy app: one column
// on a phone, one row to the right from the `md` width.
export const CONSENT_DIALOG_BUTTONS_CLASS_NAME =
  "flex shrink-0 flex-col gap-2 md:flex-row md:justify-end";

// The title of each view of the cookie dialog.
export const CONSENT_DIALOG_TITLE_CLASS_NAME =
  "font-(family-name:--font-family-poppins) text-xl leading-tight font-bold text-gi-light-primary";

// The third-party scripts each category lets in, by their names. The
// necessary category has none: its cookies and storage are the app's own.
// Analytics loads Google Analytics 4 through Google Tag Manager (#304).
export const CONSENT_SCRIPTS: Record<ConsentCategory, string[]> = {
  necessary: [],
  analytics: ["Google Tag Manager", "Google Analytics 4"],
};
