import { useLingui } from "@lingui/react/macro";
import type { KeyboardEvent } from "react";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { ColorChoice } from "@/components/editor/ColorChoice/ColorChoice";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { toPaletteId } from "@/utils/orientation/toPaletteId";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { OrientationColorFieldProps } from "./OrientationColorField.types";
import { getColorName } from "./utils/getColorName";

// "Kolor" of the orientation form: a 240 px button with the colour's dot and
// name, which opens the palette - a popover under it on a computer, a sheet
// from the bottom on a phone. Picking a colour closes the choice; so do
// Escape, the sheet's cross and a press outside, and the focus returns to
// the button. Escape closes only the choice, not the form around it. The
// sheet is drawn over the form, which is itself in the body: it comes later
// in the body, so it stands over the form at the same level.
export const OrientationColorField = ({
  labelId,
  value,
  isPhone = false,
  onChange,
}: OrientationColorFieldProps) => {
  const { i18n } = useLingui();
  const menu = useMenuPopover();
  const color = toOrientationColor(value);
  const nameId = `${labelId}-value`;
  const handleKeyDown = (event: KeyboardEvent) => {
    if (menu.isOpen && event.key === "Escape") event.stopPropagation();
    menu.onKeyDown(event);
  };
  const choice = (
    <ColorChoice
      menuId={menu.menuId}
      menuRef={menu.menuRef}
      selectedId={toPaletteId(value)}
      variant={isPhone ? "sheet" : "popover"}
      onPick={(paletteId) => {
        onChange(paletteId);
        menu.close();
      }}
      onClose={menu.close}
    />
  );

  return (
    <div className="relative w-full max-w-60" onKeyDown={handleKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-labelledby={`${labelId} ${nameId}`}
        onClick={menu.toggle}
        className={`flex h-12 w-full items-center gap-3 rounded-2xl border bg-white ps-2 pe-4 text-start text-base leading-5 text-gi-primary hover:bg-gi-ash ${menu.isOpen ? "border-gi-primary ring-1 ring-gi-primary ring-inset" : "border-gi-light-gray-dark"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`size-8 shrink-0 rounded-full forced-colors:border forced-colors:border-[CanvasText] ${color ? "" : "border border-dashed border-gi-light-gray-dark"}`}
          style={color ? { backgroundColor: color } : undefined}
        />
        <span id={nameId} className="min-w-0 flex-1 truncate">
          {i18n._(getColorName(value))}
        </span>
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      {menu.isOpen &&
        (isPhone ? (
          <DialogPortal>
            <div
              aria-hidden
              data-testid="color-choice-backdrop"
              className="fixed inset-0 z-50 bg-gi-dark-primary/40"
            />
            {choice}
          </DialogPortal>
        ) : (
          choice
        ))}
    </div>
  );
};
