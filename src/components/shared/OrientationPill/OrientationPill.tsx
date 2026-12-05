import gripIcon from "@/assets/icons/grip.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { OrientationAvatar } from "../OrientationAvatar/OrientationAvatar";
import {
  PILL_VARIANT_CLASS_NAMES,
  VARIANTS_WITH_GRIP,
} from "./OrientationPill.constants";
import type { OrientationPillProps } from "./OrientationPill.types";
import { OrientationPillRemove } from "./OrientationPillRemove/OrientationPillRemove";

// One orientation the way the editor shows it everywhere - in the pool, on
// an answer, at an axis end, in a module: its avatar and its name. The name
// is the accessible name; a long one is cut on screen only.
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
      className={`inline-flex h-10 max-w-full min-w-0 items-center gap-2 rounded-full ps-1.5 ${variant === "target" && onRemove ? "pe-1" : "pe-3"} ${PILL_VARIANT_CLASS_NAMES[variant]}`}
    >
      {VARIANTS_WITH_GRIP.has(variant) && (
        <span
          data-testid="orientation-pill-grip"
          {...handleProps}
          className={`${ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain text-gi-gray ${variant === "pool" || variant === "panel" ? "cursor-grab" : ""}`}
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
