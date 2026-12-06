import { useLingui } from "@lingui/react/macro";

import { SearchField } from "@/components/shared/SearchField/SearchField";
import { useAddressFieldDraft } from "@/utils/router/useAddressFieldDraft";

import type { QuizToolbarProps } from "./QuizToolbar.types";
import { QuizToolbarFilters } from "./QuizToolbarFilters/QuizToolbarFilters";
import { QuizToolbarSort } from "./QuizToolbarSort/QuizToolbarSort";
import { QuizToolbarTabs } from "./QuizToolbarTabs/QuizToolbarTabs";

// The one search and filter bar of the quiz lists (the home page and
// /quizzes), every control 40 px high. From the tablet up one row: the
// search, the category tabs, and at the right "Filtry" and the order. On a
// phone two rows: the search beside the "Filtry" icon, then the tabs, which
// scroll sideways when they do not fit; the order is in the filters there.
// It holds no state but the text of the search as it is typed: the filters
// come in and every change goes out.
export const QuizToolbar = ({
  filters,
  counts,
  resultCount,
  onChange,
}: QuizToolbarProps) => {
  const { t } = useLingui();
  const search = useAddressFieldDraft(filters.query, (query) =>
    onChange({ query }),
  );

  return (
    <div
      role="search"
      aria-label={t`Szukaj quizów`}
      className="flex w-full flex-wrap items-center gap-2"
    >
      <div className="min-w-0 flex-1 md:w-80 md:flex-none">
        <SearchField
          label={t`Szukaj`}
          value={search.draft}
          onChange={search.change}
        />
      </div>
      <div className="max-md:order-last max-md:w-full md:min-w-0 md:flex-1">
        <QuizToolbarTabs
          value={filters.category}
          onChange={(category) => onChange({ category })}
        />
      </div>
      <QuizToolbarFilters
        filters={filters}
        counts={counts}
        resultCount={resultCount}
        onChange={onChange}
      />
      <div className="max-md:hidden">
        <QuizToolbarSort
          value={filters.sort}
          onChange={(sort) => onChange({ sort })}
        />
      </div>
    </div>
  );
};
