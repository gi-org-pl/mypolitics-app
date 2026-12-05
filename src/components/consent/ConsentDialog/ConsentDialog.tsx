import { useId } from "react";

import { useConsent } from "@/utils/consent/useConsent";

import { ConsentDialogFrame } from "./ConsentDialogFrame/ConsentDialogFrame";
import { ConsentPreferences } from "./ConsentPreferences/ConsentPreferences";
import { ConsentQuestion } from "./ConsentQuestion/ConsentQuestion";

// The cookie dialog of the legacy app, kept as it looked: on a first visit,
// or when the stored choice no longer holds, it asks about cookies and
// waits for an answer; "Ustawienia preferencji" turns it into the
// preferences. Opened from the footer by a person who has chosen, it shows
// the preferences and can be closed without a change. Before the stored
// choice is read it shows nothing.
export const ConsentDialog = () => {
  const { state, isSettingsOpen, closeSettings } = useConsent();
  const titleId = useId();
  const isAsking = state.status === "undecided";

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
