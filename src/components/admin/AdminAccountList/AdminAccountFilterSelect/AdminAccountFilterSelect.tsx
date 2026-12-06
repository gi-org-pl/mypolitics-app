import { ActionList, Select } from "@gi-org-pl/athena";

import {
  FILTER_SELECT_CLASS_NAME,
  FILTER_SELECT_LIST_CLASS_NAME,
  FILTER_SELECT_WRAPPER_CLASS_NAME,
} from "./AdminAccountFilterSelect.constants";
import type { AdminAccountFilterSelectProps } from "./AdminAccountFilterSelect.types";

// One filter of the account list as Athena's select: the option chosen
// shows in the field and is named with the filter, the first option lets
// every account through.
export const AdminAccountFilterSelect = <T extends string>({
  label,
  options,
  value,
  onChange,
}: AdminAccountFilterSelectProps<T>) => {
  const current =
    options.find((option) => option.value === value) ?? options[0];

  return (
    <div className={FILTER_SELECT_WRAPPER_CLASS_NAME}>
      <Select
        aria-label={`${label}: ${current.label}`}
        value={current.label}
        className={FILTER_SELECT_CLASS_NAME}
      >
        <ActionList
          className={FILTER_SELECT_LIST_CLASS_NAME}
          items={options.map((option) => ({
            label: option.label,
            isSelected: option === current,
            onClick: () => onChange(option.value),
          }))}
        />
      </Select>
    </div>
  );
};
