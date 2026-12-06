import { useLingui } from "@lingui/react/macro";

import { MY_QUIZZES_FILTERS } from "@/constants/my-quizzes";

import { MyQuizzesFilterPill } from "./MyQuizzesFilterPill/MyQuizzesFilterPill";
import { MyQuizzesSort } from "./MyQuizzesSort/MyQuizzesSort";
import type { MyQuizzesToolbarProps } from "./MyQuizzesToolbar.types";

// The status filters of the author's list, each with its count - only the
// statuses the author has - and the sort menu at the far end. On a phone the
// filters are one row that scrolls sideways, and the list keeps the order
// by status.
export const MyQuizzesToolbar = ({
  counts,
  filter,
  sort,
  onFilterChange,
  onSortChange,
}: MyQuizzesToolbarProps) => {
  const { t } = useLingui();

  return (
    <div className="flex w-full items-center gap-2">
      <div
        role="group"
        aria-label={t`Pokaż quizy`}
        className="-mx-4 flex min-w-0 flex-1 gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      >
        {MY_QUIZZES_FILTERS.filter(
          (each) => each === "all" || counts[each] > 0,
        ).map((each) => (
          <MyQuizzesFilterPill
            key={each}
            filter={each}
            count={counts[each]}
            isActive={each === filter}
            onSelect={onFilterChange}
          />
        ))}
      </div>
      <MyQuizzesSort sort={sort} onChange={onSortChange} />
    </div>
  );
};
