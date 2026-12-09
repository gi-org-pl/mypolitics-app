import { useLingui } from "@lingui/react/macro";
import type { KeyboardEvent } from "react";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { ColorChoice } from "@/components/editor/ColorChoice/ColorChoice";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { ORIENTATION_PALETTE } from "@/constants/color";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME, TURN_CLASS_NAME } from "@/constants/motion";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";
import { toPaletteId } from "@/utils/orientation/toPaletteId";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { CornerColorButtonProps } from "./CornerColorButton.types";

// The colour of one corner of the compass: a small pill with the colour's
// dot and a chevron, the corner's name under it. It opens the palette of
// the orientation colours, titled with the corner it paints - a popover on a
// computer, kept on the right edge of the row of corners so that it stays
// over the editor, a sheet from the bottom on a phone. Picking a colour
// closes it; so do Escape (which then does not close the settings around
// it), the sheet's cross and a press outside. A colour the palette does not
// have (the compass's own default) has no ring in it.
export const CornerColorButton = ({
  name,
  color,
  isPhone = false,
  onPick,
}: CornerColorButtonProps) => {
  const { t } = useLingui();
  const menu = useMenuPopover();
  const title = t`Kolor ćwiartki: ${name}`;
  const handleKeyDown = (event: KeyboardEvent) => {
    if (menu.isOpen && event.key === "Escape") event.stopPropagation();
    menu.onKeyDown(event);
  };
  const choice = (
    <ColorChoice
      menuId={menu.menuId}
      menuRef={menu.menuRef}
      title={title}
      selectedId={toPaletteId(color)}
      variant={isPhone ? "sheet" : "popover"}
      align="end"
      onPick={(paletteId) => {
        onPick(ORIENTATION_PALETTE[paletteId - 1]);
        menu.close();
      }}
      onClose={menu.close}
    />
  );

  return (
    <div className="flex flex-col items-center gap-1" onKeyDown={handleKeyDown}>
      <button
        ref={menu.buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? menu.menuId : undefined}
        aria-label={title}
        onClick={menu.toggle}
        className={`flex h-10 items-center gap-1 rounded-full border bg-white ps-1.75 pe-2.5 text-gi-primary hover:bg-gi-ash ${menu.isOpen ? "border-gi-primary ring-1 ring-gi-primary ring-inset" : "border-gi-light-gray-dark"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className="size-6 shrink-0 rounded-full forced-colors:border forced-colors:border-[CanvasText]"
          style={{ backgroundColor: color }}
        />
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain ${TURN_CLASS_NAME} ${menu.isOpen ? "rotate-180" : ""}`}
          style={getIconMaskStyle(chevronIcon)}
        />
      </button>
      <span aria-hidden className="text-xs leading-4 text-gi-primary/60">
        {name}
      </span>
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
