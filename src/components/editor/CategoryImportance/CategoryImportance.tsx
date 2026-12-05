import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";

import {
  IMPORTANCE_OPTIONS,
  IMPORTANCE_TOLERANCE,
  IMPORTANCE_VALUES,
} from "./CategoryImportance.constants";
import type { CategoryImportanceProps } from "./CategoryImportance.types";
import { findImportanceOption } from "./utils/findImportanceOption";

// How much a whole category counts: one of ¼×, ⅔×, 1×, 2×, on a segmented
// track as the V8 design draws it. An imported
// value outside them stays selected-as-nothing and is written beside the
// control, until a preset is picked.
export const CategoryImportance = ({
  value,
  onChange,
  label,
}: CategoryImportanceProps) => {
  const { i18n } = useLingui();
  const labelId = useId();
  const selected = findImportanceOption(
    value,
    IMPORTANCE_OPTIONS,
    IMPORTANCE_TOLERANCE,
  );

  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span
          id={labelId}
          className="text-sm leading-4.5 font-bold text-gi-primary"
        >
          {label ?? <Trans>Znaczenie kategorii</Trans>}
        </span>
        {!selected && (
          <span
            data-testid="category-importance-custom"
            className="text-sm leading-5 text-gi-dark-gray"
          >
            <Trans>
              Teraz {i18n.number(value, { maximumFractionDigits: 2 })}×
            </Trans>
          </span>
        )}
      </div>
      <SegmentedChoice
        labelledBy={labelId}
        options={IMPORTANCE_OPTIONS.map(({ id, text }) => ({
          id,
          label: text,
        }))}
        value={selected?.id}
        onChange={(id) => onChange(IMPORTANCE_VALUES[id])}
      />
    </div>
  );
};
