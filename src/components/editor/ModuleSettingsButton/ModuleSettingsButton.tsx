import { useLingui } from "@lingui/react/macro";

import cogIcon from "@/assets/icons/cog.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { ModuleSettingsButtonProps } from "./ModuleSettingsButton.types";

// The gear at the end of a result module's head in the editor: it selects
// the module and opens its settings, and is filled while they are open. On
// the grey header it is white.
export const ModuleSettingsButton = ({
  name,
  isSelected,
  isOnTint = false,
  onClick,
}: ModuleSettingsButtonProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-label={t`Ustawienia modułu: ${name}`}
      aria-expanded={isSelected}
      onClick={onClick}
      className={`${EDIT_ONLY_CLASS_NAME} flex size-8 shrink-0 items-center justify-center rounded-full ${isSelected ? "bg-gi-primary text-white" : `text-gi-primary hover:bg-gi-dark-ash ${isOnTint ? "bg-white" : "bg-gi-ash"}`} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
        style={getIconMaskStyle(cogIcon)}
      />
    </button>
  );
};
