import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { OrientationChoiceRow } from "@/components/shared/OrientationChoiceRow/OrientationChoiceRow";
import { AXIS_KINDS } from "@/constants/quiz-draft";

import type { KeepOrientationEndProps } from "./KeepOrientationEnd.types";

// One crowded end in the question which orientation stays: the end's name
// ("Lewa strona", "Góra") over its orientations as radio rows.
export const KeepOrientationEnd = ({
  kind,
  end,
  keptId,
  onKeep,
}: KeepOrientationEndProps) => {
  const { i18n } = useLingui();
  const groupName = useId();
  const label = AXIS_KINDS[kind]?.sideLabels[end.side];

  return (
    <fieldset className="flex min-w-0 flex-col gap-1">
      <legend className="pb-1 text-sm leading-4.5 font-bold text-gi-dark-gray">
        {label ? i18n._(label) : end.side}
      </legend>
      {end.orientations.map((orientation) => (
        <OrientationChoiceRow
          key={orientation.id}
          orientation={orientation}
          type="radio"
          groupName={groupName}
          isChecked={orientation.id === keptId}
          onChange={() => onKeep(orientation.id)}
        />
      ))}
    </fieldset>
  );
};
