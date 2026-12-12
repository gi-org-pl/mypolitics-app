import { useLingui } from "@lingui/react/macro";

import { AvatarParts } from "@/components/editor/AvatarParts/AvatarParts";
import { SymbolPicker } from "@/components/editor/SymbolPicker/SymbolPicker";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { AVATAR_SYMBOL_NAMES } from "@/constants/avatar/avatarSymbols";
import { withNameSymbol } from "@/utils/avatar/config/withNameSymbol";

import { AVATAR_HEADING_CLASS_NAME } from "../../OrientationForm.constants";
import type { OrientationAvatarDrawingProps } from "./OrientationAvatarDrawing.types";

const SYMBOL_COUNT = Object.keys(AVATAR_SYMBOL_NAMES).length;

// The figure of the avatar: the look of its parts, then "Symbol" with the
// 64 symbols. A symbol never chosen is the best match for the name and
// follows it; choosing one keeps it. The other choices keep the symbol as it
// is, chosen or not.
export const OrientationAvatarDrawing = ({
  name,
  avatar,
  color,
  usedSymbols,
  onChange,
}: OrientationAvatarDrawingProps) => {
  const { t } = useLingui();
  const shown = withNameSymbol(avatar, name);

  return (
    <>
      <AvatarParts
        config={shown}
        color={color}
        onChange={(next) => onChange({ ...next, symbol: avatar.symbol })}
      />
      <div className="flex items-center justify-between gap-3">
        <h3 className={AVATAR_HEADING_CLASS_NAME}>
          <GlossaryTerm entryId="symbol">{t`Symbol`}</GlossaryTerm>
        </h3>
        <span className="text-sm leading-4.5 text-gi-primary/50">
          {SYMBOL_COUNT}
        </span>
      </div>
      <SymbolPicker
        name={name}
        value={shown.symbol}
        usedSymbols={usedSymbols}
        onChange={(symbol) => onChange({ ...avatar, symbol })}
      />
    </>
  );
};
