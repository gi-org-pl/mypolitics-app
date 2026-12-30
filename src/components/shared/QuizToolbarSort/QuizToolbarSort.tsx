import { ActionList, Select } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { SORT_SELECT_CLASS_NAME } from "./QuizToolbarSort.constants";
import type { QuizToolbarSortProps } from "./QuizToolbarSort.types";

// The order of a quiz list: Athena's select with the orders of the list, the
// chosen one named on the control ("Sortuj: Najpopularniejsze").
export const QuizToolbarSort = <Value extends string>({
  value,
  options,
  onChange,
}: QuizToolbarSortProps<Value>) => {
  const { t, i18n } = useLingui();
  const chosen = options.find((option) => option.value === value) ?? options[0];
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
        items={options.map((option) => ({
          label: i18n._(option.label),
          isSelected: option.value === value,
          onClick: () => onChange(option.value),
        }))}
      />
    </Select>
  );
};
