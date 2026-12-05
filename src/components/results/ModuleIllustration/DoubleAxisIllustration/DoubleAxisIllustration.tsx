import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import {
  ILLUSTRATION_STEP_MS,
  PLACEHOLDER_ORIENTATIONS,
} from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import {
  DOUBLE_AXIS_STEPS,
  SLIDER_CLASS_NAME,
} from "./DoubleAxisIllustration.constants";

// A bar between two poles that splits as the score moves from one side to
// the other. It moves by itself until the slider under it is touched; from
// then on the slider decides.
export const DoubleAxisIllustration = () => {
  const { t } = useLingui();
  const [chosen, setChosen] = useState<number | null>(null);
  const step = useAutoStep(
    DOUBLE_AXIS_STEPS.length,
    ILLUSTRATION_STEP_MS,
    chosen !== null,
  );
  const start = chosen ?? DOUBLE_AXIS_STEPS[step];

  return (
    <div
      role="group"
      aria-label={t`Pasek dzieli się między dwa bieguny osi: im bliżej Ci do jednego, tym większa jego część.`}
      className="flex w-full min-w-0 flex-col gap-3"
    >
      <div aria-hidden="true" className="w-full min-w-0">
        <UniversalAxis
          start={{ orientation: PLACEHOLDER_ORIENTATIONS.red, value: start }}
          end={{
            orientation: PLACEHOLDER_ORIENTATIONS.green,
            value: 100 - start,
          }}
          showValues={false}
        />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={start}
        aria-label={t`Przesuń wynik między biegunami`}
        onChange={(event) => setChosen(Number(event.target.value))}
        className={SLIDER_CLASS_NAME}
      />
    </div>
  );
};
