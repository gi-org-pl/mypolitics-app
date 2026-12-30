import { useLingui } from "@lingui/react/macro";

import { QuizToolbarMenu } from "@/components/shared/QuizToolbarMenu/QuizToolbarMenu";
import { QuizToolbarSort } from "@/components/shared/QuizToolbarSort/QuizToolbarSort";
import { SearchField } from "@/components/shared/SearchField/SearchField";
import { QUIZ_SORT_OPTIONS } from "@/constants/quiz-filters";
import { toggleItem } from "@/utils/array/toggleItem";
import { useAddressFieldDraft } from "@/utils/router/useAddressFieldDraft";

import type { QuizToolbarProps } from "./QuizToolbar.types";
import { QuizToolbarFilters } from "./QuizToolbarFilters/QuizToolbarFilters";
import { QuizToolbarTopics } from "./QuizToolbarTopics/QuizToolbarTopics";
import { useQuizFilterGroups } from "./utils/useQuizFilterGroups";

// The search and the filters of a quiz list, the same on the home page and
// on /quizzes, with the heading of the list among them. The first row has
// the heading and the search, the second the topics and the menus of the
// other filters and the order, each second part at the right end. Below the
// xl breakpoint the menus take a row of their own; on a phone the search
// goes under the heading, and the menus and the order are a sheet that the
// button beside the search opens. It holds no state but the text of the
// search as it is typed: the filters come in and every change goes out.
export const QuizToolbar = ({
  filters,
  counts,
  resultCount,
  children,
  onChange,
}: QuizToolbarProps) => {
  const { t } = useLingui();
  const groups = useQuizFilterGroups(filters, counts);
  const search = useAddressFieldDraft(filters.query, (query) =>
    onChange({ query }),
  );

  return (
    <div className="flex w-full flex-col gap-3 md:gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {children}
        <div
          role="search"
          aria-label={t`Szukaj quizów`}
          className="flex w-full gap-2 md:ml-auto md:w-80"
        >
          <div className="min-w-0 flex-1 max-md:[&_input]:h-11">
            <SearchField
              label={t`Szukaj`}
              value={search.draft}
              onChange={search.change}
            />
          </div>
          <QuizToolbarFilters
            filters={filters}
            groups={groups}
            resultCount={resultCount}
            onChange={onChange}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="max-xl:w-full">
          <QuizToolbarTopics
            topics={groups.tags}
            onChange={(tags) => onChange({ tags })}
          />
        </div>
        <div className="flex flex-wrap gap-2 max-md:hidden xl:ml-auto">
          <QuizToolbarMenu
            label={t`Wynik`}
            options={groups.resultKinds}
            onToggle={(kind) =>
              onChange({ resultKinds: toggleItem(filters.resultKinds, kind) })
            }
          />
          <QuizToolbarMenu
            label={t`Czas`}
            options={groups.lengths}
            onToggle={(length) =>
              onChange({ lengths: toggleItem(filters.lengths, length) })
            }
          />
          <QuizToolbarSort
            value={filters.sort}
            options={QUIZ_SORT_OPTIONS}
            onChange={(sort) => onChange({ sort })}
          />
        </div>
      </div>
    </div>
  );
};
