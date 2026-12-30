import { useMemo, useRef } from "react";
import { useSearchParams } from "react-router";

import type { AdminQuizFilters } from "@/types/admin-quizzes";

import { readAdminQuizFilters } from "./readAdminQuizFilters";
import { toAdminQuizFilterParams } from "./toAdminQuizFilterParams";

// The filters of the panel's quiz list, kept in the address. A choice adds a
// step to the history, typing a search replaces it, and any change but one
// of the page starts from the first page. Each change starts from the last
// address asked for, not from the one of the last render, so a search typed
// right after a filter is chosen keeps the filter.
export const useAdminQuizFilters = () => {
  const [params, setParams] = useSearchParams();
  const latest = useRef(params);
  const rendered = useRef(params);

  if (rendered.current !== params) {
    rendered.current = params;
    latest.current = params;
  }

  return {
    filters: useMemo(() => readAdminQuizFilters(params), [params]),
    changeFilters: (change: Partial<AdminQuizFilters>) => {
      const next = toAdminQuizFilterParams({
        ...readAdminQuizFilters(latest.current),
        page: 1,
        ...change,
      });

      latest.current = next;
      setParams(next, {
        replace: "query" in change,
        preventScrollReset: !("page" in change),
      });
    },
  };
};
