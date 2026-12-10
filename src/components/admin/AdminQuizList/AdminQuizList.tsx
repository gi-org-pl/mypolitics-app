import { Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import searchIcon from "@/assets/icons/search.svg";
import { FilterChips } from "@/components/shared/FilterChips/FilterChips";
import { PillTabs } from "@/components/shared/PillTabs/PillTabs";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";
import { toQuizTag } from "@/utils/quiz-tags/toQuizTag";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizListProps } from "./AdminQuizList.types";
import { AdminQuizListBody } from "./AdminQuizListBody/AdminQuizListBody";
import { toQuizFilterTabs } from "./utils/toQuizFilterTabs";
import { toQuizTagChips } from "./utils/toQuizTagChips";

// The quizzes of the panel: the filters by status as pills - what waits for
// a review first, with its count - a search by title within the page, the
// topics as chips, one at a time, and the page of the review queue the
// filters ask for.
export const AdminQuizList = ({
  outcome,
  isUpdating = false,
  filter,
  tag,
  search,
  waitingCount,
  onFilterChange,
  onTagChange,
  onSearchChange,
  onPageChange,
  onRetry,
}: AdminQuizListProps) => {
  const { t, i18n } = useLingui();
  const panel = getTabPanelIdentity(filter);

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <PillTabs
            label={t`Status quizów`}
            tabs={toQuizFilterTabs(waitingCount, (label) => i18n._(label))}
            value={filter}
            onChange={onFilterChange}
          />
        </div>
        <div className="w-full md:w-72">
          <Input
            type="search"
            aria-label={t`Szukaj quizu`}
            placeholder={t`Szukaj`}
            value={search}
            onChange={onSearchChange}
            LeftIcon={
              <span
                aria-hidden
                className={`${ICON_MASK_CLASS_NAME} size-4 bg-gi-primary/60 mask-contain`}
                style={getIconMaskStyle(searchIcon)}
              />
            }
          />
        </div>
      </div>
      <FilterChips
        label={t`Temat`}
        chips={toQuizTagChips((label) => i18n._(label))}
        value={tag}
        onChange={(chosen) => onTagChange(toQuizTag(chosen))}
      />
      <div role="tabpanel" id={panel.id} aria-labelledby={panel.labelledBy}>
        <AdminQuizListBody
          outcome={outcome}
          isUpdating={isUpdating}
          filter={filter}
          search={search}
          onPageChange={onPageChange}
          onRetry={onRetry}
        />
      </div>
    </div>
  );
};
