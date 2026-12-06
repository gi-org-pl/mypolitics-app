import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { toAvatarSymbolImage } from "@/utils/avatar/symbols/toAvatarSymbolImage";

import type { SymbolTileProps } from "./SymbolTile.types";

// One symbol to choose: its drawing in a white circle, the chosen one with a
// dark edge. A symbol another orientation has is faded, and its name says so.
export const SymbolTile = ({
  symbol,
  label,
  isChosen,
  isUsed,
  onChoose,
}: SymbolTileProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      aria-label={isUsed ? t`${label} (ma go inna orientacja)` : label}
      title={label}
      onClick={() => onChoose(symbol)}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-white ${isChosen ? "border-2 border-gi-primary" : "border border-gi-dark-ash hover:bg-gi-ash"} ${FOCUS_CLASS_NAME}`}
    >
      <img
        src={toAvatarSymbolImage(symbol)}
        alt=""
        className={`size-6.5 ${isUsed && !isChosen ? "opacity-40" : ""}`}
      />
    </button>
  );
};
