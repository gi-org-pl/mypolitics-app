import type { MetaArgs } from "react-router";

import { AdminAccountList } from "@/components/admin/AdminAccountList/AdminAccountList";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminAccountQuery } from "@/utils/admin/accounts/useAdminAccountQuery";
import { useAdminAccounts } from "@/utils/admin/accounts/useAdminAccounts";
import { useLastAccountPage } from "@/utils/admin/accounts/useLastAccountPage";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: ADMIN_HEAD, path: PATHS.adminAccounts, noIndex: true },
    matches,
  );

// The accounts of the panel at /admin/accounts: the search (?q=), the status
// (?status=), the role (?role=) and the page (?page=) live in the address,
// so going back keeps them; a page past the last one moves to the last. The
// API searches, filters and pages. A reading the API refuses (the session
// ended, the role was taken away) goes to the guard of the panel.
export default function AdminAccountsRoute() {
  const { filters, setSearch, setStatus, setRole, setPage, replacePage } =
    useAdminAccountQuery();
  const { outcome, isUpdating, retry } = useAdminAccounts(filters);

  useLastAccountPage(outcome, filters.page, replacePage);

  useAdminRefusal(outcome && toAdminRefusal(outcome.kind));

  return (
    <AdminAccountList
      outcome={outcome}
      isUpdating={isUpdating}
      filters={filters}
      onSearchChange={setSearch}
      onStatusChange={setStatus}
      onRoleChange={setRole}
      onPageChange={setPage}
      onRetry={retry}
    />
  );
}
