import { useCallback, useRef, useState } from "react";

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

interface ActionsState {
  accountId: string;
  dialog?: AdminAccountDialog;
  isSending: boolean;
  failure?: AdminFailure;
  notice?: AdminAccountNotice;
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
// The state belongs to one account: the route stays mounted when a link of
// the history opens another account, so there nothing carries over - no
// dialog, notice or failure - and a request still running for the account
// left behind settles into nothing.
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
  const [stored, setStored] = useState<ActionsState>({
    accountId,
    isSending: false,
  });
  const state: ActionsState =
    stored.accountId === accountId ? stored : { accountId, isSending: false };
  const shownAccountId = useRef(accountId);

  shownAccountId.current = accountId;

  // Changes the state of this account, starting from nothing when the
  // stored one is of another account.
  const update = useCallback(
    (change: Partial<Omit<ActionsState, "accountId">>) =>
      setStored((previous) => ({
        ...(previous.accountId === accountId ? previous : { isSending: false }),
        ...change,
        accountId,
      })),
    [accountId],
  );

  const open = useCallback(
    (next: AdminAccountDialog) => update({ dialog: next, failure: undefined }),
    [update],
  );

  const close = useCallback(
    () => update({ dialog: undefined, failure: undefined }),
    [update],
  );

  const settle = (outcome: AdminFailure) => {
    if (outcome.kind === "conflict" && !toAccountConflictMessage(outcome)) {
      update({
        isSending: false,
        dialog: undefined,
        failure: undefined,
        notice: "conflict",
      });
      onStale();

      return;
    }

    update({ isSending: false, failure: outcome });

    if (
      outcome.kind === "conflict" &&
      outcome.message === MFA_NOT_ENABLED_MESSAGE
    )
      onStale();
  };

  const done = (step: AdminAccountDialog) =>
    update({
      isSending: false,
      dialog: undefined,
      failure: undefined,
      notice: step,
    });

  const confirm = async (step: AdminAccountDialog, reason: string) => {
    const isStillShown = () => shownAccountId.current === accountId;

    update({ isSending: true, failure: undefined });

    if (step === "mfa-reset") {
      const outcome = await requests.resetMfa(accountId, reason.trim());

      if (!isStillShown()) return;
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

    if (!isStillShown()) return;
    if (outcome.kind !== "changed") return settle(outcome);

    done(step);
    onChanged(outcome.account);
  };

  const { dialog, isSending, failure, notice } = state;

  return { dialog, isSending, failure, notice, open, close, confirm };
};
