import { useLingui } from "@lingui/react/macro";

import type { SurveyDebugAxesProps } from "./SurveyDebugAxes.types";
import { toAxisLabel } from "./utils/toAxisLabel";

// The axes of the quiz, each with the value of its sides. A quiz with no axis
// has none.
export const SurveyDebugAxes = ({ axes }: SurveyDebugAxesProps) => {
  const { t } = useLingui();

  if (axes.length === 0) return null;

  return (
    <ul aria-label={t`Osie`} className="flex flex-col gap-0.5">
      {axes.map((axis) => (
        <li key={axis.id} className="wrap-break-word tabular-nums">
          {toAxisLabel(axis)}
        </li>
      ))}
    </ul>
  );
};
