import { useLingui } from "@lingui/react/macro";

import gridIcon from "@/assets/icons/grid.svg";
import { KindIcon } from "@/components/shared/KindIcon/KindIcon";

import type { FilterChipsProps } from "./FilterChips.types";
import { getChipClassName } from "./utils/getChipClassName";

// What to narrow a list to: "Wszystkie", then one chip per choice, each with
// its icon where it has one. One is pressed at a time.
export const FilterChips = ({
  label,
  chips,
  value,
  onChange,
}: FilterChipsProps) => {
  const { t } = useLingui();

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      <button
        type="button"
        aria-pressed={value === undefined}
        onClick={() => onChange(undefined)}
        className={getChipClassName(value === undefined)}
      >
        <KindIcon iconUrl={gridIcon} />
        {t`Wszystkie`}
      </button>
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          aria-pressed={value === chip.id}
          onClick={() => onChange(chip.id)}
          className={getChipClassName(value === chip.id)}
        >
          {chip.iconUrl && <KindIcon iconUrl={chip.iconUrl} />}
          {chip.label}
        </button>
      ))}
    </div>
  );
};
