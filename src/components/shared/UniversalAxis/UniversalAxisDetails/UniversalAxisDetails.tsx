import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { OrientationDetailsDialog } from "@/components/shared/OrientationDetailsDialog/OrientationDetailsDialog";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { Orientation } from "@/types/orientation";
import { useOrientationComparison } from "@/utils/comparison/useOrientationComparison";
import { getOrientationDetails } from "@/utils/orientation/getOrientationDetails";

import type { UniversalAxisDetailsProps } from "./UniversalAxisDetails.types";

// The marks at the ends of a bar, as buttons that open the details of their
// orientation. A button lies over its mark and draws nothing but its focus
// ring, so the bar looks the same; it is outside the image of the bar, which
// keeps its own description. An orientation with no details has no button.
// On a result screen the card also offers to compare the result with the
// orientation, where the comparison offers it.
export const UniversalAxisDetails = ({
  start,
  end,
}: UniversalAxisDetailsProps) => {
  const { t } = useLingui();
  const [open, setOpen] = useState<Orientation>();
  const comparison = useOrientationComparison();
  const sides = [
    { side: "start", orientation: start, place: "left-0" },
    { side: "end", orientation: end, place: "right-0" },
  ] as const;
  const openDetails = getOrientationDetails(open);

  return (
    <>
      {sides.map(({ side, orientation, place }) => {
        const details = getOrientationDetails(orientation);

        return (
          details && (
            <button
              key={side}
              type="button"
              data-testid={`universal-axis-details-${side}`}
              aria-label={t`Szczegóły: ${details.name}`}
              aria-haspopup="dialog"
              onClick={() => setOpen(orientation)}
              className={`absolute top-0 ${place} size-8 cursor-pointer rounded-full ${FOCUS_CLASS_NAME}`}
            />
          )
        );
      })}
      {open && openDetails && (
        <OrientationDetailsDialog
          orientation={open}
          details={openDetails}
          isOpen
          onClose={() => setOpen(undefined)}
          onCompare={
            comparison?.canCompare(open.id)
              ? () => {
                  setOpen(undefined);
                  comparison.compare(open.id);
                }
              : undefined
          }
        />
      )}
    </>
  );
};
