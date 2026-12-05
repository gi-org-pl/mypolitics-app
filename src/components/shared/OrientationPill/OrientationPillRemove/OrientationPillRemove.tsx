import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationPillRemoveProps } from "./OrientationPillRemove.types";

// The remove button of a placed pill: a 32 px target with a 20 px cross.
export const OrientationPillRemove = ({
  name,
  onRemove,
}: OrientationPillRemoveProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Usuń: ${name}`}
      onClick={onRemove}
      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
    >
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
        style={getIconMaskStyle(closeIcon)}
      />
    </button>
  );
};
