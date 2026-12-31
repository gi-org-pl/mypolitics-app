import { useCallback, useLayoutEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router";

import {
  DEFAULT_QUIZ_FILTERS,
  QUIZ_FILTER_PARAMS,
} from "@/constants/quiz-filters";
import type { QuizFilters } from "@/types/quiz-filters";
import { sendPosthogOnce } from "@/utils/analytics/sendPosthogOnce";
import { useIsHydrated } from "@/utils/router/useIsHydrated";

import { readQuizFilters } from "./readQuizFilters";
import { renameLegacyQuizParams } from "./renameLegacyQuizParams";
import { toQuizFilterParams } from "./toQuizFilterParams";

// The filters of a quiz list, kept in the address: read from it, and every
// change written back to it in place of the current entry of the history (a
// search does not leave a step per letter), without scrolling the page.
// Parameters that are not filters stay as they are. A list is prerendered
// without filters, so while the browser hydrates that HTML the filters are
// the defaults too; those of the address follow in the next render (React
// would otherwise throw the HTML away and render the page again).
//
// The router writes the address a moment after a change, so a second change
// can come before the first one is in the address (a search typed, then a
// topic chosen at once). Until the address has caught up, a change is made to
// the filters last written, not to those the address still shows; a value of
// the address that none of the writes gave (back, a link) wins.
export const useQuizFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useIsHydrated();
  const search = hydrated ? searchParams.toString() : "";
  const filters = useMemo(
    () => readQuizFilters(new URLSearchParams(search)),
    [search],
  );
  const shown = toQuizFilterParams(filters).toString();
  const written = useRef(filters);
  const pending = useRef<string[]>([]);

  useLayoutEffect(() => {
    const index = pending.current.indexOf(shown);

    pending.current = index === -1 ? [] : pending.current.slice(index + 1);
  }, [shown]);

  // What an earlier version kept in the address (a shared link) is written
  // as the filters of today, in place of the current entry.
  useLayoutEffect(() => {
    if (!hydrated) return;

    const renamed = renameLegacyQuizParams(new URLSearchParams(search));

    if (renamed)
      setSearchParams(renamed, { replace: true, preventScrollReset: true });
  }, [hydrated, search, setSearchParams]);

  const write = useCallback(
    (next: QuizFilters) => {
      written.current = next;
      pending.current.push(toQuizFilterParams(next).toString());
      setSearchParams(
        (params) => {
          for (const name of Object.values(QUIZ_FILTER_PARAMS))
            params.delete(name);
          for (const [name, value] of toQuizFilterParams(next))
            params.set(name, value);

          return params;
        },
        { replace: true, preventScrollReset: true },
      );
    },
    [setSearchParams],
  );

  return {
    filters,
    // Changes the given filters and keeps the others. Analytics is told which
    // control was used, once until the page is loaded anew, never its value.
    changeFilters: useCallback(
      (change: Partial<QuizFilters>) => {
        write({
          ...(pending.current.length > 0 ? written.current : filters),
          ...change,
        });

        for (const filter of Object.keys(change) as (keyof QuizFilters)[])
          sendPosthogOnce("quiz-list", "quiz_list_filtered", { filter });
      },
      [filters, write],
    ),
    // Every filter back to its default: the search, the options and the
    // order.
    clearFilters: useCallback(() => write(DEFAULT_QUIZ_FILTERS), [write]),
  };
};
