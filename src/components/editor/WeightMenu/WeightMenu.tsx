import { Trans, useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import {
  FADE_IN_CLASS_NAME,
  TINT_CLASS_NAME,
  TURN_CLASS_NAME,
} from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { WEIGHT_PRESETS } from "./WeightMenu.constants";
import type { WeightMenuProps } from "./WeightMenu.types";
import { WeightMenuOptions } from "./WeightMenuOptions/WeightMenuOptions";

// "Waga ×n" on an answer, and the menu of weights it opens. The menu floats
// over the list under the pill, aligned to its right edge, so nothing on the
// page moves when it opens; its chevron turns, and a new weight fades in.
export const WeightMenu = ({ value, onChange }: WeightMenuProps) => {
  const { t, i18n } = useLingui();
  const menu = useMenuPopover();
  const shown = i18n.number(value, { maximumFractionDigits: 2 });

  return (
    <div className="relative inline-flex" onKeyDown={menu.onKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={t`Waga odpowiedzi: ×${shown}`}
        onClick={menu.toggle}
        className={`flex h-8 items-center gap-1 rounded-full border border-gi-light-gray-dark bg-white px-2.5 text-sm leading-5 text-gi-dark-gray hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Waga</Trans>
        <span
          key={shown}
          className={`font-bold text-gi-primary ${FADE_IN_CLASS_NAME}`}
        >
          ×{shown}
        </span>
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""} ${EDIT_ONLY_CLASS_NAME}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {menu.isOpen && (
        <WeightMenuOptions
          menuId={menu.menuId}
          menuRef={menu.menuRef}
          presets={WEIGHT_PRESETS}
          value={value}
          onPick={(weight) => {
            onChange(weight);
            menu.close();
          }}
        />
      )}
    </div>
  );
};
