import { ACCOUNT_ROLE_LABELS, ACCOUNT_STATUS_LABELS } from "@/constants/admin";
import type {
  AccountRole,
  AccountStatus,
  AdminAccountFilters,
} from "@/types/admin";

const isStatus = (value: string): value is AccountStatus =>
  Object.hasOwn(ACCOUNT_STATUS_LABELS, value);

const isRole = (value: string): value is AccountRole =>
  Object.hasOwn(ACCOUNT_ROLE_LABELS, value);

// The filters of the account list read from its address: ?q=, ?status=
// (active, suspended), ?role= (creator, reviewer, admin) and ?page=. A
// value the list does not know is no filter, and a page that is not a
// whole number from 1 is the first.
export const toAdminAccountFilters = (
  params: URLSearchParams,
): AdminAccountFilters => {
  const status = params.get("status")?.toUpperCase() ?? "";
  const role = params.get("role")?.toUpperCase() ?? "";
  const page = Number(params.get("page"));

  return {
    search: params.get("q") ?? "",
    status: isStatus(status) ? status : undefined,
    role: isRole(role) ? role : undefined,
    page: Number.isSafeInteger(page) && page >= 1 ? page : 1,
  };
};
