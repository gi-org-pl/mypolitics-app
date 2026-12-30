import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useOrientationComparison } from "@/utils/comparison/useOrientationComparison";
import { getOrientationDetails } from "@/utils/orientation/getOrientationDetails";

import type { UniversalAxisDetailsMarkProps } from "../UniversalAxisDetails.types";

// The button over the mark at one end of a bar: it darkens the
// mark under the pointer, draws its focus outline, and opens the card of its
// orientation. It is there where the card has something to offer: a
// description, or "Porównaj" on a result screen that can compare with the
// orientation.
export const UniversalAxisDetailsMark = ({
  side,
  orientation,
  onOpen,
}: UniversalAxisDetailsMarkProps) => {
  const { t } = useLingui();
  const details = getOrientationDetails(orientation);
  const comparison = useOrientationComparison();

  if (!orientation || !details) return null;
  if (!details.shortText && !comparison?.canCompare(orientation.id)) {
    return null;
  }

  return (
    <button
      type="button"
      data-testid={`universal-axis-details-${side}`}
      aria-label={t`Szczegóły: ${details.name}`}
      aria-haspopup="dialog"
      onClick={() => onOpen(orientation)}
      className={`absolute top-0 ${side === "start" ? "left-0" : "right-0"} size-8 cursor-pointer rounded-full hover:bg-gi-primary/20 ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    />
  );
};
