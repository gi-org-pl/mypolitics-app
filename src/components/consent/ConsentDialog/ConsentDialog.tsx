import { lazy, Suspense, useDeferredValue, useId, useState } from "react";
import { useLocation } from "react-router";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { CONSENT_QUESTION_FREE_PATHS } from "@/constants/consent";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentDialogFrame } from "./ConsentDialogFrame/ConsentDialogFrame";
import { ConsentQuestion } from "./ConsentQuestion/ConsentQuestion";
import { isConsentPreferencesLoadError } from "./utils/isConsentPreferencesLoadError";
import { loadConsentPreferences } from "./utils/loadConsentPreferences";

// `lazy` keeps what its download ended with, a failure too, so a failed one
// is replaced by a fresh `lazy` that downloads again.
const createPreferences = () => lazy(loadConsentPreferences);

// The cookie dialog of the legacy app, kept as it looked: on a first visit,
// or when the stored choice no longer holds, it asks about cookies and
// waits for an answer; its preferences button turns it into the
// preferences. On the legal documents the question waits, so the policy it
// links to can be read before choosing (owner, 2026-12-05). Opened from the
// footer by a person who has chosen, it shows the preferences with the close
// button of the legacy dialog, so a choice can be withdrawn (#303). Before the
// stored choice is read it shows nothing.
//
// The preferences are downloaded when they are first opened; until they are
// here the page stays as it was, with the question if it was asked. When the
// download fails they are closed, and the next press downloads them again. An
// error inside them goes on to the error screen of the route.
export const ConsentDialog = () => {
  const { state, isSettingsOpen, closeSettings } = useConsent();
  const { pathname } = useLocation();
  const titleId = useId();
  const [Preferences, setPreferences] = useState(createPreferences);
  const [innerError, setInnerError] = useState<{ error: unknown }>();
  const arePreferencesReady = useDeferredValue(isSettingsOpen);
  const arePreferencesShown = isSettingsOpen && arePreferencesReady;
  const isAsking =
    state.status === "undecided" &&
    !CONSENT_QUESTION_FREE_PATHS.includes(
      // As the router matched it: without trailing slashes, in any case.
      pathname.replace(/\/+$/, "").toLowerCase(),
    );

  const handleError = (error: unknown) => {
    if (isConsentPreferencesLoadError(error)) {
      closeSettings();
      setPreferences(createPreferences);
    } else {
      setInnerError({ error });
    }
  };

  if (innerError) throw innerError.error;
  if (!isAsking && !arePreferencesShown) return null;

  return (
    <Suspense fallback={null}>
      <ConsentDialogFrame
        titleId={titleId}
        onClose={isAsking ? undefined : closeSettings}
      >
        {arePreferencesShown ? (
          <ErrorBoundary onError={handleError}>
            <Preferences titleId={titleId} />
          </ErrorBoundary>
        ) : (
          <ConsentQuestion titleId={titleId} />
        )}
      </ConsentDialogFrame>
    </Suspense>
  );
};
