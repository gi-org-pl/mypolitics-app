import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { getOrientationDetails } from "@/utils/orientation/getOrientationDetails";

import type { UniversalAxisDetailsMarkProps } from "../UniversalAxisDetails.types";

// The button over the mark at one end of a bar: it draws nothing but its
// focus outline, and opens the card of its orientation. An orientation with
// no details has none.
export const UniversalAxisDetailsMark = ({
  side,
  orientation,
  onOpen,
}: UniversalAxisDetailsMarkProps) => {
  const { t } = useLingui();
  const details = getOrientationDetails(orientation);

  if (!orientation || !details) return null;

  return (
    <button
      type="button"
      data-testid={`universal-axis-details-${side}`}
      aria-label={t`Szczegóły: ${details.name}`}
      aria-haspopup="dialog"
      onClick={() => onOpen(orientation)}
      className={`absolute top-0 ${side === "start" ? "left-0" : "right-0"} size-8 cursor-pointer rounded-full ${FOCUS_CLASS_NAME}`}
    />
  );
};
