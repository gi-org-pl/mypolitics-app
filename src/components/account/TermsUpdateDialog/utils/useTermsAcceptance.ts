import { useState } from "react";
import { ACCOUNT_TERMS_VERSION } from "@/constants/auth";
import { settleRequest } from "@/utils/account/request/settleRequest";
import { useAuthSession } from "@/utils/auth/useAuthSession";

export type TermsAcceptanceError = "terms-outdated" | "failed";

// The answer to the changed terms: "Akceptuję" sends the version the app
// knows and reads the session again, which then says the terms are current
// and the dialog goes; a session that has ended is read again too, and the
// dialog goes with it. A version the API no longer holds as current asks for
// a reload. When the session read again still says the terms are outdated
// (the read failed, or the API did not take it), the dialog says it did not
// work instead of staying as it was. Signing out ends the session instead.
export const useTermsAcceptance = () => {
  const { session, client, refresh, signOut } = useAuthSession();
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<TermsAcceptanceError>();
  const [isSettled, setIsSettled] = useState(false);
  const isOutdated =
    session.status === "signed-in" && !session.account.termsUpToDate;

  const accept = async () => {
    if (isBusy) return;
    setIsBusy(true);
    setError(undefined);
    setIsSettled(false);

    const outcome = await settleRequest(() =>
      client.acceptTerms(ACCOUNT_TERMS_VERSION),
    );

    if (outcome.kind === "done" || outcome.kind === "signed-out") {
      await refresh();
      setIsSettled(true);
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

  return {
    isBusy,
    error: error ?? (isSettled && isOutdated ? "failed" : undefined),
    accept,
    leave,
  };
};
