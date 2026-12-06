import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import type { AccountLanguage } from "@/types/auth";
import { useAccountRequestErrorText } from "@/utils/account/request/useAccountRequestErrorText";
import { useAccountUpdate } from "@/utils/account/settings/useAccountUpdate";

// The language of the e-mails, saved as soon as it is chosen. The choice
// shows the new language while it is saved and cannot be changed again until
// the API answers; when it is not saved, it goes back and says why.
export const useLanguageChoice = (language: AccountLanguage) => {
  const { t } = useLingui();
  const update = useAccountUpdate();
  const failureText = useAccountRequestErrorText(
    t`Nie udało się zmienić języka. Spróbuj jeszcze raz.`,
  );
  const [pending, setPending] = useState<AccountLanguage>();
  const [error, setError] = useState<string>();

  const choose = async (next: AccountLanguage) => {
    if (pending || next === language) return;

    setPending(next);
    setError(undefined);
    const outcome = await update({ language: next });
    setPending(undefined);

    // A language the API refuses is a failure of the app, not of the person.
    setError(
      failureText(outcome.kind === "invalid" ? { kind: "failed" } : outcome),
    );
  };

  return {
    value: pending ?? language,
    isSaving: pending !== undefined,
    error,
    choose,
  };
};
