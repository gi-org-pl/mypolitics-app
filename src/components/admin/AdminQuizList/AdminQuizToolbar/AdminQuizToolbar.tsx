import { useLingui } from "@lingui/react/macro";

import { QuizToolbarSort } from "@/components/shared/QuizToolbarSort/QuizToolbarSort";
import { SearchField } from "@/components/shared/SearchField/SearchField";
import { listAdminQuizSortOptions } from "@/utils/admin/quiz-list/listAdminQuizSortOptions";
import { useAddressFieldDraft } from "@/utils/router/useAddressFieldDraft";
import { AdminQuizTabs } from "./AdminQuizTabs/AdminQuizTabs";
import type { AdminQuizToolbarProps } from "./AdminQuizToolbar.types";
import { AdminQuizToolbarFilters } from "./AdminQuizToolbarFilters/AdminQuizToolbarFilters";
import { AdminQuizToolbarMenus } from "./AdminQuizToolbarMenus/AdminQuizToolbarMenus";
import { useAdminQuizFilterGroups } from "./utils/useAdminQuizFilterGroups";

// The statuses, the search and the filters of the panel's list, built of the
// controls of the public one. The heads of the table order it on a wide
// screen, so the menu of the order is there only below it; on a phone the
// search comes first and the menus are the sheet beside it.
export const AdminQuizToolbar = ({
  filters,
  counts,
  resultCount,
  hasSolves,
  onChange,
}: AdminQuizToolbarProps) => {
  const { t } = useLingui();
  const groups = useAdminQuizFilterGroups(filters, counts, hasSolves);
  const search = useAddressFieldDraft(filters.query, (query) =>
    onChange({ query }),
  );

  return (
    <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-3">
      <AdminQuizTabs
        tab={filters.tab}
        counts={counts?.tabs}
        onChange={(tab) => onChange({ tab })}
      />
      <div
        role="search"
        aria-label={t`Szukaj quizów`}
        className="flex w-full gap-2 md:w-80 xl:ml-auto"
      >
        <div className="min-w-0 flex-1 max-md:[&_input]:h-11">
          <SearchField
            label={t`Tytuł lub adres`}
            value={search.draft}
            onChange={search.change}
          />
        </div>
        <AdminQuizToolbarFilters
          filters={filters}
          groups={groups}
          resultCount={resultCount}
          onChange={onChange}
        />
      </div>
      <div className="ml-auto max-md:hidden xl:hidden">
        <QuizToolbarSort
          value={filters.sort}
          options={listAdminQuizSortOptions(hasSolves)}
          onChange={(sort) => onChange({ sort })}
        />
      </div>
      <AdminQuizToolbarMenus
        filters={filters}
        groups={groups}
        onChange={onChange}
      />
    </div>
  );
};
