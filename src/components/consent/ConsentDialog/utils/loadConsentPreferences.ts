import { CONSENT_PREFERENCES_LOAD_ERROR } from "../ConsentDialog.constants";

// The preferences as a chunk of their own: most people answer the question
// without them. A failed download ends with an error of its own, told apart
// from an error inside the preferences.
export const loadConsentPreferences = () =>
  import("../ConsentPreferences/ConsentPreferences").then(
    ({ ConsentPreferences }) => ({ default: ConsentPreferences }),
    (cause: unknown) => {
      throw new Error(CONSENT_PREFERENCES_LOAD_ERROR, { cause });
    },
  );
