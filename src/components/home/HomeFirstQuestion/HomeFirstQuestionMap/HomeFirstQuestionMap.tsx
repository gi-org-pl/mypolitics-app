import { useLingui } from "@lingui/react/macro";

import { CompassMap } from "@/components/shared/CompassMap/CompassMap";
import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

import { CENTRE_POSITION } from "./HomeFirstQuestionMap.constants";

// The map of views of the result, with the person's dot and its halo in the
// middle. As wide as its parent, and square.
export const HomeFirstQuestionMap = () => {
  const { t } = useLingui();

  return (
    <CompassMap
      quadrants={DEFAULT_COMPASS_QUADRANTS}
      position={CENTRE_POSITION}
      description={t`Mapa poglądów z Twoją kropką na środku`}
    />
  );
};
