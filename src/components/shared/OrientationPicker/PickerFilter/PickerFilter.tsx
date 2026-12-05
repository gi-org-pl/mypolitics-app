import { useLingui } from "@lingui/react/macro";

import gridIcon from "@/assets/icons/grid.svg";
import { PickerKindIcon } from "../PickerKindIcon/PickerKindIcon";
import type { PickerFilterProps } from "./PickerFilter.types";
import { getChipClassName } from "./utils/getChipClassName";

// The kinds to narrow the picker to: "Wszystkie", then one chip per kind
// that has orientations, each with its icon. One is pressed at a time.
export const PickerFilter = ({
  groups,
  groupId,
  onChange,
}: PickerFilterProps) => {
  const { t } = useLingui();

  return (
    <div
      role="group"
      aria-label={t`Typ orientacji`}
      className="flex flex-wrap gap-2"
    >
      <button
        type="button"
        aria-pressed={groupId === undefined}
        onClick={() => onChange(undefined)}
        className={getChipClassName(groupId === undefined)}
      >
        <PickerKindIcon iconUrl={gridIcon} />
        {t`Wszystkie`}
      </button>
      {groups.map((group) => (
        <button
          key={group.id}
          type="button"
          aria-pressed={groupId === group.id}
          onClick={() => onChange(group.id)}
          className={getChipClassName(groupId === group.id)}
        >
          {group.iconUrl && <PickerKindIcon iconUrl={group.iconUrl} />}
          {group.label}
        </button>
      ))}
    </div>
  );
};
