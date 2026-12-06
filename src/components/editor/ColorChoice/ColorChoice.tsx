import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";

import closeIcon from "@/assets/icons/close.svg";
import {
  ORIENTATION_PALETTE,
  ORIENTATION_PALETTE_NAMES,
} from "@/constants/color";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import {
  POP_IN_CLASS_NAME,
  SLIDE_UP_CLASS_NAME,
  TINT_CLASS_NAME,
} from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { ColorChoiceProps } from "./ColorChoice.types";

// The palette to pick a colour from (an orientation's, a compass corner's),
// every colour a swatch named by its colour. On a computer a popover under
// the field: its title (the plain word for colour unless it says what the
// colour is for),
// then rows of 13 - light, middle and dark tones of the same hues - and the
// neutrals. On a phone a sheet from the bottom with its grab bar, the
// title and a cross, in rows of 7 larger swatches. The current colour has a ring;
// it takes the focus when the choice opens, and a click picks a colour.
export const ColorChoice = ({
  menuId,
  menuRef,
  title,
  selectedId,
  variant = "popover",
  align = "start",
  onPick,
  onClose,
}: ColorChoiceProps) => {
  const { t, i18n } = useLingui();
  const isSheet = variant === "sheet";
  const name = title ?? t`Kolor`;

  useEffect(() => {
    const items = menuRef.current?.querySelectorAll<HTMLButtonElement>(
      "[role=menuitemradio]",
    );
    const selected = menuRef.current?.querySelector<HTMLButtonElement>(
      "[aria-checked=true]",
    );

    (selected ?? items?.[0])?.focus();
  }, [menuRef]);

  return (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={name}
      aria-orientation="horizontal"
      className={
        isSheet
          ? `fixed inset-x-0 bottom-0 z-50 flex flex-col gap-3 rounded-t-3xl bg-white px-4 pt-3 pb-6 ${SLIDE_UP_CLASS_NAME}`
          : `absolute top-full z-20 mt-1 flex flex-col ${align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left"} gap-2 rounded-2xl border border-gi-light-gray-dark bg-white p-4 shadow-lg ${POP_IN_CLASS_NAME}`
      }
    >
      {isSheet ? (
        <>
          <span
            aria-hidden
            className="mx-auto h-1 w-10 rounded-full bg-gi-light-gray-dark"
          />
          <div className="flex h-10 items-center justify-between gap-2">
            <span
              aria-hidden
              className="text-base leading-5 font-bold text-gi-primary"
            >
              {name}
            </span>
            <button
              type="button"
              aria-label={t`Zamknij`}
              onClick={onClose}
              className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
            >
              <span
                className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
                style={getIconMaskStyle(closeIcon)}
              />
            </button>
          </div>
        </>
      ) : (
        <span
          aria-hidden
          className="text-sm leading-4.5 font-bold text-gi-primary/60"
        >
          {name}
        </span>
      )}
      <div
        className={
          isSheet
            ? "grid grid-cols-[repeat(7,2.75rem)] gap-0.5"
            : "grid grid-cols-[repeat(13,2rem)] gap-1"
        }
      >
        {ORIENTATION_PALETTE.map((color, index) => {
          const paletteId = index + 1;
          const isSelected = paletteId === selectedId;

          return (
            <button
              key={color}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              aria-label={i18n._(ORIENTATION_PALETTE_NAMES[index])}
              onClick={() => onPick(paletteId)}
              className={`flex items-center justify-center rounded-full border-2 ${isSheet ? "size-11" : "size-8"} ${isSelected ? "border-gi-primary" : "border-transparent hover:border-gi-light-gray-dark"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
            >
              <span
                aria-hidden
                className={`rounded-full forced-colors:border forced-colors:border-[CanvasText] ${isSheet ? "size-9" : "size-6"}`}
                style={{ backgroundColor: color }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
