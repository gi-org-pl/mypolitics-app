import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { SearchField } from "@/components/shared/SearchField/SearchField";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useCategoryName } from "@/utils/editor/useCategoryName";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { QuestionsChip } from "./QuestionsChip/QuestionsChip";
import type { QuestionsFilterProps } from "./QuestionsFilter.types";

// Over the questions: the search by their text, then "Wszystkie n" and a
// chip per category with its count, and "Kategorie" at the far end, which
// opens the panel of categories. On a phone the chips and "Kategorie" are
// one row that scrolls sideways. A quiz with no question yet has only the
// search.
export const QuestionsFilter = ({
  filter,
  total,
  chips,
  canEditCategories,
  onSearchChange,
  onCategoryChange,
  onOpenCategories,
}: QuestionsFilterProps) => {
  const { t } = useLingui();
  const toName = useCategoryName();

  return (
    <div className="flex w-full flex-col gap-3">
      <SearchField
        label={t`Szukaj pytania`}
        value={filter.search}
        onChange={onSearchChange}
      />
      {total > 0 && (
        <div className="-mx-4 flex items-start gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0">
          <div
            role="group"
            aria-label={t`Pokaż pytania`}
            className="flex shrink-0 gap-2 md:min-w-0 md:flex-1 md:shrink md:flex-wrap"
          >
            <QuestionsChip
              name={t`Wszystkie`}
              count={total}
              isActive={filter.categoryId === null}
              onSelect={() => onCategoryChange(null)}
            />
            {chips.map((chip) => (
              <QuestionsChip
                key={chip.id}
                name={toName(chip)}
                count={chip.count}
                isActive={filter.categoryId === chip.id}
                onSelect={() => onCategoryChange(chip.id)}
              />
            ))}
          </div>
          {canEditCategories && (
            <button
              type="button"
              onClick={onOpenCategories}
              className={`flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-gi-dark-ash bg-white px-4 text-base leading-4.75 font-bold text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
            >
              <span
                aria-hidden
                className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain`}
                style={getIconMaskStyle(pencilIcon)}
              />
              {t`Kategorie`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
