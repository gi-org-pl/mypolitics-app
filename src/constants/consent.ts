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

// The cookies section of the privacy policy.
export const CONSENT_POLICY_PATH = `${PATHS.privacy}#uzywane-pliki-cookies`;

// The third-party scripts each category lets in, by their names. The
// necessary category has none: its cookies and storage are the app's own.
// Analytics loads Google Analytics 4 through Google Tag Manager (#304).
export const CONSENT_SCRIPTS: Record<ConsentCategory, string[]> = {
  necessary: [],
  analytics: ["Google Tag Manager", "Google Analytics 4"],
};
