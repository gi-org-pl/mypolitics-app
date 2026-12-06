import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";

import type { OrientationDetailsDialogTitleProps } from "../OrientationDetailsDialog.types";

// The head of the card: the chip a result module is titled with - the symbol
// of the orientation and its name, in its colour. The dialog is named by it.
export const OrientationDetailsDialogTitle = ({
  orientation,
  name,
}: OrientationDetailsDialogTitleProps) => (
  <span className="flex min-w-0 pr-2">
    <OrientationChip
      name={name}
      imageUrl={orientation.imageUrl}
      color={orientation.color}
      avatar={orientation.avatar}
    />
  </span>
);
