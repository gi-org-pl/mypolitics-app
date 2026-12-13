import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { OrientationOptionProps } from "./OrientationOption.types";

// An orientation as the select names it: its avatar, then its name in bold.
export const OrientationOption = ({ orientation }: OrientationOptionProps) => (
  <span className="flex min-w-0 items-center gap-3 text-gi-primary">
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      avatar={orientation.avatar}
      color={orientation.color}
      size="small"
    />
    <span className="truncate font-bold">{toSingleLine(orientation.name)}</span>
  </span>
);
