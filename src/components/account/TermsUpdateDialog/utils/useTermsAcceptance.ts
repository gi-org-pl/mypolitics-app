import { useState } from "react";
import { ACCOUNT_TERMS_VERSION } from "@/constants/auth";
import { settleRequest } from "@/utils/account/settleRequest";
import { useAuthSession } from "@/utils/auth/useAuthSession";

export type TermsAcceptanceError = "terms-outdated" | "failed";

// The answer to the changed terms: "Akceptuję" sends the version the app
// knows and reads the session again, which then says the terms are current
// and the dialog goes; a version the API no longer holds as current asks
// for a reload. "Wyloguj się" ends the session instead.
export const useTermsAcceptance = () => {
  const { client, refresh, signOut } = useAuthSession();
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<TermsAcceptanceError>();

  const accept = async () => {
    if (isBusy) return;
    setIsBusy(true);
    setError(undefined);

    const outcome = await settleRequest(() =>
      client.acceptTerms(ACCOUNT_TERMS_VERSION),
    );

    if (outcome.kind === "done") {
      await refresh();
    } else {
      setError(outcome.kind === "terms-outdated" ? "terms-outdated" : "failed");
    }
    setIsBusy(false);
  };

  const leave = async () => {
    if (isBusy) return;
    setIsBusy(true);
    const isSignedOut = await signOut();
    if (!isSignedOut) setError("failed");
    setIsBusy(false);
  };

  return { isBusy, error, accept, leave };
};
