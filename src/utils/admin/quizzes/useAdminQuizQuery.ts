import { useRef } from "react";
import { useSearchParams } from "react-router";

import type { AdminQuizFilter } from "@/types/admin";

import { toAdminQuizFilter } from "./toAdminQuizFilter";
import { toAdminQuizParams } from "./toAdminQuizParams";

// The filter (?status=) and the search (?q=) of the quiz list, kept in the
// address: choosing a filter adds a step to the history, typing replaces
// it. Each change starts from the last address asked for, not from the one
// of the last render, so a search typed right after a filter is chosen
// keeps the filter.
export const useAdminQuizQuery = () => {
  const [params, setParams] = useSearchParams();
  const latest = useRef(params);
  const rendered = useRef(params);

  if (rendered.current !== params) {
    rendered.current = params;
    latest.current = params;
  }

  const go = (next: URLSearchParams, replace: boolean) => {
    latest.current = next;
    setParams(next, { replace });
  };

  return {
    filter: toAdminQuizFilter(params.get("status")),
    search: params.get("q") ?? "",
    setFilter: (filter: AdminQuizFilter) =>
      go(toAdminQuizParams(filter, latest.current.get("q") ?? ""), false),
    setSearch: (search: string) =>
      go(
        toAdminQuizParams(
          toAdminQuizFilter(latest.current.get("status")),
          search,
        ),
        true,
      ),
  };
};
