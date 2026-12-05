import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { AXIS_KINDS } from "@/constants/quiz-draft";
import { AxisTypeOption } from "./AxisTypeOption/AxisTypeOption";
import type { AxisTypeSelectProps } from "./AxisTypeSelect.types";

// The kind of an axis as three icons on a grey track: a regular axis, the
// horizontal and the vertical axis of a compass. Each icon is named, and its
// name shows as a tooltip on hover and on keyboard focus. The kinds and their
// icons come from the axis kind table, so a new kind is a new segment.
export const AxisTypeSelect = ({
  value,
  onChange,
  isDisabled = false,
}: AxisTypeSelectProps) => {
  const { t, i18n } = useLingui();
  const nameId = useId();

  return (
    <div className="w-fit">
      <span id={nameId} className="sr-only">
        {t`Typ osi`}
      </span>
      <div className="w-29">
        <SegmentedChoice
          labelledBy={nameId}
          value={value}
          onChange={onChange}
          isDisabled={isDisabled}
          options={Object.entries(AXIS_KINDS).map(([kind, definition]) => ({
            id: kind,
            label: (
              <AxisTypeOption
                name={i18n._(definition.label)}
                icon={definition.icon}
              />
            ),
          }))}
        />
      </div>
    </div>
  );
};
