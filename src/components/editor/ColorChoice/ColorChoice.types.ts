import type { RefObject } from "react";

export interface ColorChoiceProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  title?: string; // what the colour is for; the plain word for colour by default
  selectedId?: number; // the palette id of the current colour, if it has one
  variant?: "popover" | "sheet"; // sheet: the bottom sheet of a phone
  align?: "start" | "end"; // the popover's edge kept on the same edge of what it opens from; start by default
  onPick: (paletteId: number) => void;
  onClose: () => void; // the sheet's cross
}
