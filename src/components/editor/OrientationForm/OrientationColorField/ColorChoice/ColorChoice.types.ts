import type { RefObject } from "react";

export interface ColorChoiceProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  selectedId?: number; // the palette id of the current colour, if it has one
  variant?: "popover" | "sheet"; // sheet: the bottom sheet of a phone
  onPick: (paletteId: number) => void;
  onClose: () => void; // the sheet's cross
}
