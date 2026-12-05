import { useId } from "react";
import { useLocation } from "react-router";

import { CONSENT_QUESTION_FREE_PATHS } from "@/constants/consent";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentDialogFrame } from "./ConsentDialogFrame/ConsentDialogFrame";
import { ConsentPreferences } from "./ConsentPreferences/ConsentPreferences";
import { ConsentQuestion } from "./ConsentQuestion/ConsentQuestion";

// The cookie dialog of the legacy app, kept as it looked: on a first visit,
// or when the stored choice no longer holds, it asks about cookies and
// waits for an answer; its preferences button turns it into the
// preferences. On the legal documents the question waits, so the policy it
// links to can be read before choosing (owner, 2026-12-05). Opened from the footer by a person who has chosen, it
// shows the preferences with the close button of the legacy dialog, so a
// choice can be withdrawn (#303). Before the stored choice is read it shows nothing.
export const ConsentDialog = () => {
  const { state, isSettingsOpen, closeSettings } = useConsent();
  const { pathname } = useLocation();
  const titleId = useId();
  const isAsking =
    state.status === "undecided" &&
    !CONSENT_QUESTION_FREE_PATHS.includes(
      // As the router matched it: without trailing slashes, in any case.
      pathname.replace(/\/+$/, "").toLowerCase(),
    );

  if (!isAsking && !isSettingsOpen) return null;

  return (
    <ConsentDialogFrame
      titleId={titleId}
      onClose={isAsking ? undefined : closeSettings}
    >
      {isSettingsOpen ? (
        <ConsentPreferences titleId={titleId} />
      ) : (
        <ConsentQuestion titleId={titleId} />
      )}
    </ConsentDialogFrame>
  );
};
