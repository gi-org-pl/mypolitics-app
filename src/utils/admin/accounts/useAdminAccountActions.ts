import { useCallback, useState } from "react";

import { MFA_NOT_ENABLED_MESSAGE } from "@/constants/admin";
import { changeAccountStatus } from "@/services/admin/client/changeAccountStatus";
import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { resetAccountMfa } from "@/services/admin/client/resetAccountMfa";
import type {
  AccountMfaResetOutcome,
  AccountStatus,
  AccountStatusOutcome,
  AdminAccount,
  AdminAccountDialog,
  AdminAccountNotice,
  AdminFailure,
} from "@/types/admin";

import { toAccountConflictMessage } from "./toAccountConflictMessage";

export interface AdminAccountRequests {
  changeStatus: (
    accountId: string,
    status: AccountStatus,
    reason: string,
  ) => Promise<AccountStatusOutcome>;
  resetMfa: (
    accountId: string,
    reason: string,
  ) => Promise<AccountMfaResetOutcome>;
}

const REQUESTS: AdminAccountRequests = {
  changeStatus: (accountId, status, reason) =>
    changeAccountStatus(getAdminHttpClient(), accountId, status, reason),
  resetMfa: (accountId, reason) =>
    resetAccountMfa(getAdminHttpClient(), accountId, reason),
};

// The steps of the account view: one dialog open at a time, one request at
// a time, the dialog open until the API answers. Done, the dialog closes
// and the view says what happened: a status change puts the account the API
// answered in place, a two-step reset has the account read again; both
// start the history over. A refusal the view words itself (the own account,
// the last admin, two-step sign-in off already) stays in the dialog; for
// the last one the account is read again too, as it changed meanwhile. Any
// other refusal (409) means the account changed meanwhile: the dialog
// closes, the account is read again and the view says so. Any other
// failure stays in the dialog, so the step can be tried again.
export const useAdminAccountActions = ({
  accountId,
  onChanged,
  onReset,
  onStale,
  requests = REQUESTS,
}: {
  accountId: string;
  onChanged: (account: AdminAccount) => void;
  onReset: () => void;
  onStale: () => void;
  requests?: AdminAccountRequests;
}) => {
  const [dialog, setDialog] = useState<AdminAccountDialog>();
  const [isSending, setIsSending] = useState(false);
  const [failure, setFailure] = useState<AdminFailure>();
  const [notice, setNotice] = useState<AdminAccountNotice>();

  const open = useCallback((next: AdminAccountDialog) => {
    setFailure(undefined);
    setDialog(next);
  }, []);

  const close = useCallback(() => {
    setDialog(undefined);
    setFailure(undefined);
  }, []);

  const settle = (outcome: AdminFailure) => {
    setIsSending(false);

    if (outcome.kind === "conflict" && !toAccountConflictMessage(outcome)) {
      close();
      setNotice("conflict");
      onStale();

      return;
    }

    setFailure(outcome);

    if (
      outcome.kind === "conflict" &&
      outcome.message === MFA_NOT_ENABLED_MESSAGE
    )
      onStale();
  };

  const done = (step: AdminAccountDialog) => {
    setIsSending(false);
    close();
    setNotice(step);
  };

  const confirm = async (step: AdminAccountDialog, reason: string) => {
    setIsSending(true);
    setFailure(undefined);

    if (step === "mfa-reset") {
      const outcome = await requests.resetMfa(accountId, reason.trim());

      if (outcome.kind !== "reset") return settle(outcome);

      done(step);
      onReset();

      return;
    }

    const outcome = await requests.changeStatus(
      accountId,
      step === "suspend" ? "SUSPENDED" : "ACTIVE",
      reason.trim(),
    );

    if (outcome.kind !== "changed") return settle(outcome);

    done(step);
    onChanged(outcome.account);
  };

  return { dialog, isSending, failure, notice, open, close, confirm };
};
