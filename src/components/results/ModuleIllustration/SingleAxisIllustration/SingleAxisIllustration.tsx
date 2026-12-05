import { useLingui } from "@lingui/react/macro";

import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import {
  ILLUSTRATION_STEP_MS,
  PLACEHOLDER_ORIENTATIONS,
} from "@/constants/illustration";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import { SINGLE_AXIS_VALUES } from "./SingleAxisIllustration.constants";

// One bar that fills up to a score, then to another: a single axis shows how
// close the taker is to one orientation.
export const SingleAxisIllustration = () => {
  const { t } = useLingui();
  const step = useAutoStep(SINGLE_AXIS_VALUES.length, ILLUSTRATION_STEP_MS);

  return (
    <div
      role="img"
      aria-label={t`Pasek wypełnia się do Twojego wyniku na osi.`}
      className="w-full min-w-0"
    >
      <UniversalAxis
        start={{
          orientation: PLACEHOLDER_ORIENTATIONS.blue,
          value: SINGLE_AXIS_VALUES[step],
        }}
        marker={false}
        showValues={false}
      />
    </div>
  );
};
