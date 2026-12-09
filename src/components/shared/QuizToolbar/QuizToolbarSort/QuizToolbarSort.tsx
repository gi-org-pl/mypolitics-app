import { ActionList, Select } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { QUIZ_SORT_OPTIONS } from "@/constants/quiz-filters";

import { SORT_SELECT_CLASS_NAME } from "./QuizToolbarSort.constants";
import type { QuizToolbarSortProps } from "./QuizToolbarSort.types";

// The order of a quiz list: Athena's select with the three orders, the
// chosen one named on the control ("Sortuj: Najpopularniejsze").
export const QuizToolbarSort = ({ value, onChange }: QuizToolbarSortProps) => {
  const { t, i18n } = useLingui();
  const chosen =
    QUIZ_SORT_OPTIONS.find((option) => option.value === value) ??
    QUIZ_SORT_OPTIONS[0];
  const label = i18n._(chosen.label);

  return (
    <Select
      aria-label={t`Sortuj: ${label}`}
      value={
        <span className="flex gap-1.5">
          <span className="font-normal">
            <Trans>Sortuj:</Trans>
          </span>
          {label}
        </span>
      }
      className={SORT_SELECT_CLASS_NAME}
    >
      <ActionList
        items={QUIZ_SORT_OPTIONS.map((option) => ({
          label: i18n._(option.label),
          isSelected: option.value === value,
          onClick: () => onChange(option.value),
        }))}
      />
    </Select>
  );
};
