import { useLingui } from "@lingui/react";

import { QUADRANT_NAMES } from "../NolanIllustration.constants";
import type { NolanIllustrationQuadrantProps } from "../NolanIllustration.types";

// A quadrant of the illustrated compass, as a control over the map: pressing
// it sends the dot there. It draws nothing but its focus ring.
export const NolanIllustrationQuadrant = ({
  quadrant,
  isCurrent,
  onChoose,
}: NolanIllustrationQuadrantProps) => {
  const { i18n } = useLingui();

  return (
    <button
      type="button"
      aria-label={i18n._(QUADRANT_NAMES[quadrant])}
      aria-pressed={isCurrent}
      onClick={() => onChoose(quadrant)}
      className="cursor-pointer rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-gi-secondary/50 focus-visible:ring-inset"
    />
  );
};
