import { useRef } from "react";
import { useSearchParams } from "react-router";

import type { AdminQuizFilter, AdminQuizFilters } from "@/types/admin";

import { toAdminQuizFilters } from "./toAdminQuizFilters";
import { toAdminQuizParams } from "./toAdminQuizParams";

// The filter (?status=), the search (?q=) and the page (?page=) of the quiz
// list, kept in the address: choosing a filter or a page adds a step to the
// history, typing replaces it, and `replacePage` corrects the page in place.
// A new filter starts again from the first page; the search keeps the page,
// as it looks only within the page shown. Each change starts from the last
// address asked for, not from the one of the last render, so a search typed
// right after a filter is chosen keeps the filter.
export const useAdminQuizQuery = () => {
  const [params, setParams] = useSearchParams();
  const latest = useRef(params);
  const rendered = useRef(params);

  if (rendered.current !== params) {
    rendered.current = params;
    latest.current = params;
  }

  const go = (change: Partial<AdminQuizFilters>, replace: boolean) => {
    const next = toAdminQuizParams({
      ...toAdminQuizFilters(latest.current),
      ...change,
    });

    latest.current = next;
    setParams(next, { replace });
  };

  return {
    filters: toAdminQuizFilters(params),
    setFilter: (filter: AdminQuizFilter) => go({ filter, page: 1 }, false),
    setSearch: (search: string) => go({ search }, true),
    setPage: (page: number) => go({ page }, false),
    replacePage: (page: number) => go({ page }, true),
  };
};
