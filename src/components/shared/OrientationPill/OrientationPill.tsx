import gripIcon from "@/assets/icons/grip.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { OrientationAvatar } from "../OrientationAvatar/OrientationAvatar";
import {
  DRAG_SOURCE_CLASS_NAME,
  PILL_MOTION_CLASS_NAMES,
  PILL_VARIANT_CLASS_NAMES,
  VARIANTS_WITH_GRIP,
} from "./OrientationPill.constants";
import type { OrientationPillProps } from "./OrientationPill.types";
import { OrientationPillRemove } from "./OrientationPillRemove/OrientationPillRemove";

// One orientation the way the editor shows it everywhere - in the pool, on
// an answer, at an axis end, in a module: its avatar and its name. The name
// is the accessible name; a long one is cut on screen only. What the drag
// layer gives it goes on the whole pill, so it is picked up anywhere on it;
// the grip only shows that it can be.
export const OrientationPill = ({
  orientation,
  variant = "readOnly",
  onRemove,
  handleProps,
}: OrientationPillProps) => {
  const name = toSingleLine(orientation.name);

  return (
    <span
      data-testid="orientation-pill"
      data-variant={variant}
      title={name}
      {...handleProps}
      className={`inline-flex h-10 max-w-full min-w-0 items-center gap-2 rounded-full ps-1.5 ${variant === "target" && onRemove ? "pe-1" : "pe-3"} ${PILL_VARIANT_CLASS_NAMES[variant]} ${PILL_MOTION_CLASS_NAMES[variant]} ${handleProps ? `${DRAG_SOURCE_CLASS_NAME} ${FOCUS_CLASS_NAME}` : ""}`}
    >
      {VARIANTS_WITH_GRIP.has(variant) && (
        <span
          aria-hidden
          data-testid="orientation-pill-grip"
          className={`${ICON_MASK_CLASS_NAME} h-4 w-3 shrink-0 mask-contain text-gi-gray`}
          style={getIconMaskStyle(gripIcon)}
        />
      )}
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        avatar={orientation.avatar}
        color={orientation.color}
        size="pill"
      />
      <span className="min-w-0 truncate text-base leading-6 font-bold text-gi-primary">
        {name}
      </span>
      {variant === "target" && onRemove && (
        <OrientationPillRemove name={name} onRemove={onRemove} />
      )}
    </span>
  );
};
