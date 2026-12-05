import type { RefObject } from "react";

export interface WeightMenuOptionsProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  presets: readonly number[];
  value: number;
  onPick: (weight: number) => void;
}
