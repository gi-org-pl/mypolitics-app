import { useRef } from "react";
import { useSearchParams } from "react-router";

import type {
  AccountRole,
  AccountStatus,
  AdminAccountFilters,
} from "@/types/admin";

import { toAdminAccountFilters } from "./toAdminAccountFilters";
import { toAdminAccountParams } from "./toAdminAccountParams";

// The filters of the account list, kept in the address: typing replaces the
// address, a status, a role or a page adds a step to the history. A new
// search, status or role starts again from the first page; `replacePage`
// corrects the page in place. Each change
// starts from the last address asked for, not from the one of the last
// render, so changes made one right after another all stay.
export const useAdminAccountQuery = () => {
  const [params, setParams] = useSearchParams();
  const latest = useRef(params);
  const rendered = useRef(params);

  if (rendered.current !== params) {
    rendered.current = params;
    latest.current = params;
  }

  const go = (change: Partial<AdminAccountFilters>, replace: boolean) => {
    const next = toAdminAccountParams({
      ...toAdminAccountFilters(latest.current),
      page: 1,
      ...change,
    });

    latest.current = next;
    setParams(next, { replace });
  };

  return {
    filters: toAdminAccountFilters(params),
    setSearch: (search: string) => go({ search }, true),
    setStatus: (status?: AccountStatus) => go({ status }, false),
    setRole: (role?: AccountRole) => go({ role }, false),
    setPage: (page: number) => go({ page }, false),
    replacePage: (page: number) => go({ page }, true),
  };
};
