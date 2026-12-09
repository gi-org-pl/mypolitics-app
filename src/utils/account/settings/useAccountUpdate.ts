import { useCallback } from "react";

import type { AccountChanges, UpdateAccountOutcome } from "@/types/auth";
import { settleRequest } from "@/utils/account/request/settleRequest";
import { useAuthSession } from "@/utils/auth/useAuthSession";

// Saves a change of the account from the account page. The account the API
// answers with becomes the session's, so the header and the page show it at
// once; a session that ended in the meantime is read again, which signs the
// person out.
export const useAccountUpdate = () => {
  const { client, setSignedIn, refresh } = useAuthSession();

  return useCallback(
    async (changes: AccountChanges): Promise<UpdateAccountOutcome> => {
      const outcome = await settleRequest(() => client.updateAccount(changes));

      if (outcome.kind === "done") setSignedIn(outcome.account);
      if (outcome.kind === "signed-out") void refresh();

      return outcome;
    },
    [client, setSignedIn, refresh],
  );
};
