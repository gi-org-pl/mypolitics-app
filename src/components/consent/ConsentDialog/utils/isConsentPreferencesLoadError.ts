import { CONSENT_PREFERENCES_LOAD_ERROR } from "../ConsentDialog.constants";

// Whether an error is a failed download of the preferences
// (`loadConsentPreferences`), not an error inside them.
export const isConsentPreferencesLoadError = (error: unknown): boolean =>
  error instanceof Error && error.message === CONSENT_PREFERENCES_LOAD_ERROR;
