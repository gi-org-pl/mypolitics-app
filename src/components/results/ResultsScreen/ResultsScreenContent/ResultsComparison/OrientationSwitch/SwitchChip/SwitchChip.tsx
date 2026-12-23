import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { SwitchChipProps } from "./SwitchChip.types";

// One orientation of the quick switch: its mark, its name and the agreement
// a comparison with it gives, as a toggle; the one compared now is pressed
// and outlined.
export const SwitchChip = ({
  choice: { orientation, score },
  isCurrent = false,
  onSwitch,
}: SwitchChipProps) => (
  <button
    type="button"
    aria-pressed={isCurrent}
    className={`flex h-8 min-w-0 cursor-pointer items-center gap-1.5 rounded-full border py-1 pr-3 pl-1 text-sm leading-5 font-bold text-gi-primary hover:bg-gi-ash ${isCurrent ? "border-gi-primary" : "border-gi-dark-ash"} ${FOCUS_CLASS_NAME}`}
    onClick={() => onSwitch(orientation.id)}
  >
    <OrientationAvatar
      imageUrl={orientation.imageUrl}
      avatar={orientation.avatar}
      color={orientation.color}
    />
    <span className="min-w-0 truncate">{toSingleLine(orientation.name)}</span>
    {score !== undefined && <span className="shrink-0">{score}%</span>}
  </button>
);
