import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { settleRequest } from "@/utils/account/request/settleRequest";
import { useAccountRequestErrorText } from "@/utils/account/request/useAccountRequestErrorText";
import { useAuthSession } from "@/utils/auth/useAuthSession";

// "Wyloguj wszędzie": the confirmation, then the request that ends every
// session of the account, this one too. Once it is done the session is read
// again, which finds none: the person is signed out, and the page sends them
// to sign in. What went wrong stays in the confirmation.
export const useSignOutEverywhere = () => {
  const { t } = useLingui();
  const { client, refresh } = useAuthSession();
  const errorText = useAccountRequestErrorText(
    t`Nie udało się wylogować. Spróbuj jeszcze raz.`,
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string>();

  const confirm = async () => {
    if (isBusy) return;

    setIsBusy(true);
    setError(undefined);
    const outcome = await settleRequest(() => client.signOutEverywhere());

    if (outcome.kind === "done" || outcome.kind === "signed-out") {
      await refresh();
      setIsBusy(false);
      setIsOpen(false);
      return;
    }

    setIsBusy(false);
    setError(errorText(outcome));
  };

  return {
    isOpen,
    isBusy,
    error,
    open: () => {
      setError(undefined);
      setIsOpen(true);
    },
    close: () => {
      if (!isBusy) setIsOpen(false);
    },
    confirm,
  };
};
