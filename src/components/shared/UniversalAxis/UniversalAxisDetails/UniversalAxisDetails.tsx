import { useState } from "react";

import { OrientationDetailsDialog } from "@/components/shared/OrientationDetailsDialog/OrientationDetailsDialog";
import type { Orientation } from "@/types/orientation";
import { useOrientationComparison } from "@/utils/comparison/useOrientationComparison";
import { getOrientationDetails } from "@/utils/orientation/getOrientationDetails";

import type { UniversalAxisDetailsProps } from "./UniversalAxisDetails.types";
import { UniversalAxisDetailsMark } from "./UniversalAxisDetailsMark/UniversalAxisDetailsMark";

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
  const [open, setOpen] = useState<Orientation>();
  const comparison = useOrientationComparison();
  const openDetails = getOrientationDetails(open);

  return (
    <>
      <UniversalAxisDetailsMark
        side="start"
        orientation={start}
        onOpen={setOpen}
      />
      <UniversalAxisDetailsMark side="end" orientation={end} onOpen={setOpen} />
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
