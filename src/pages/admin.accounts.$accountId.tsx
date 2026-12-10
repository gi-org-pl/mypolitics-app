import { type MetaArgs, useOutletContext, useParams } from "react-router";

import { AdminAccountDialog } from "@/components/admin/AdminAccountDialog/AdminAccountDialog";
import { AdminAccountView } from "@/components/admin/AdminAccountView/AdminAccountView";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminAccount, AdminOutletContext } from "@/types/admin";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminAccount } from "@/utils/admin/accounts/useAdminAccount";
import { useAdminAccountActions } from "@/utils/admin/accounts/useAdminAccountActions";
import { useAdminAccountHistory } from "@/utils/admin/accounts/useAdminAccountHistory";
import { useAdminAccountSessions } from "@/utils/admin/accounts/useAdminAccountSessions";
import { useAdminAccountSignIns } from "@/utils/admin/accounts/useAdminAccountSignIns";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches, params }: MetaArgs) =>
  getPageMeta(
    {
      head: ADMIN_HEAD,
      path: PATHS.adminAccount(params.accountId ?? ""),
      noIndex: true,
    },
    matches,
  );

// One account at /admin/accounts/:accountId: who it is, its steps and their
// dialogs, its recent sign-ins and active sessions, and its history. A
// status change puts the account the API answered in place, a two-step
// reset reads it again; both start the history over, where the step is, and
// read the sessions again. The suspension shown is the one the API tells of
// the account, or the one its history tells where the account has none. On the admin's own account the steps are
// held. A reading the API refuses (the session ended, the role was taken
// away) goes to the guard of the panel.
export default function AdminAccountRoute() {
  const { accountId = "" } = useParams();
  const ownAccountId = useOutletContext<AdminOutletContext | undefined>()
    ?.account?.id;
  const account = useAdminAccount(accountId);
  const history = useAdminAccountHistory(accountId);
  const signIns = useAdminAccountSignIns(accountId);
  const sessions = useAdminAccountSessions(accountId);
  const readAgain = () => {
    account.refresh();
    history.reload();
    sessions.reload();
  };
  const actions = useAdminAccountActions({
    accountId,
    onChanged: (changed: AdminAccount) => {
      account.apply(changed);
      history.reload();
      sessions.reload();
    },
    onReset: readAgain,
    onStale: readAgain,
  });
  const { dialog } = actions;

  useAdminRefusal(
    (account.state.kind === "failed" ? account.state.refusal : undefined) ??
      (history.state.kind === "failed" ? history.state.refusal : undefined) ??
      (signIns.state.kind === "failed" ? signIns.state.refusal : undefined) ??
      (sessions.state.kind === "failed" ? sessions.state.refusal : undefined),
  );

  return (
    <>
      <AdminAccountView
        state={account.state}
        history={history.state}
        signIns={signIns.state}
        sessions={sessions.state}
        suspension={
          (account.state.kind === "ready"
            ? account.state.account.suspension
            : undefined) ?? history.suspension
        }
        isOwn={ownAccountId === accountId}
        notice={actions.notice}
        onRetry={account.reload}
        onOpen={actions.open}
        onHistoryPageChange={history.setPage}
        onHistoryRetry={history.retry}
        onSignInsPageChange={signIns.setPage}
        onSignInsRetry={signIns.retry}
        onSessionsPageChange={sessions.setPage}
        onSessionsRetry={sessions.retry}
      />
      {dialog && (
        <AdminAccountDialog
          key={dialog}
          step={dialog}
          isSending={actions.isSending}
          failure={actions.failure}
          onConfirm={(reason) => actions.confirm(dialog, reason)}
          onCancel={actions.close}
        />
      )}
    </>
  );
}
