import { useLingui } from "@lingui/react/macro";

import { AvatarParts } from "@/components/editor/AvatarParts/AvatarParts";
import { AvatarPreview } from "@/components/editor/AvatarPreview/AvatarPreview";
import { AvatarStyleSelect } from "@/components/editor/AvatarStyleSelect/AvatarStyleSelect";
import { SymbolPicker } from "@/components/editor/SymbolPicker/SymbolPicker";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { AVATAR_SYMBOL_NAMES } from "@/constants/avatar/avatarSymbols";
import { withNameSymbol } from "@/utils/avatar/config/withNameSymbol";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";

import { AVATAR_HEADING_CLASS_NAME } from "../OrientationForm.constants";
import type { OrientationAvatarSectionProps } from "./OrientationAvatarSection.types";

const SYMBOL_COUNT = Object.keys(AVATAR_SYMBOL_NAMES).length;

// "Awatar" of the orientation form: the style as three tiles, the avatar
// where takers will see it, the look of the figure for styles 01 and 04,
// then "Symbol" with the 60 symbols. A symbol never chosen is the best match
// for the name and follows it; choosing one keeps it. The other choices keep
// the symbol as it is, chosen or not.
export const OrientationAvatarSection = ({
  idPrefix,
  name,
  color,
  avatar,
  usedSymbols = [],
  className = "",
  onChange,
}: OrientationAvatarSectionProps) => {
  const { t } = useLingui();
  const shown = withNameSymbol(avatar, name);
  const discColor = toOrientationColor(color);
  const keepSymbol = (next: typeof avatar) =>
    onChange({ ...next, symbol: avatar.symbol });

  return (
    <section
      aria-labelledby={`${idPrefix}-avatar`}
      className={`flex w-full min-w-0 flex-col gap-4 ${className}`}
    >
      <h3 id={`${idPrefix}-avatar`} className={AVATAR_HEADING_CLASS_NAME}>
        <GlossaryTerm entryId="avatar">{t`Awatar`}</GlossaryTerm>
      </h3>
      <AvatarStyleSelect
        labelledBy={`${idPrefix}-avatar`}
        config={shown}
        color={discColor}
        onChange={(style) => onChange({ ...avatar, style })}
      />
      <AvatarPreview
        config={shown}
        color={discColor}
        name={name.trim() || t`Nazwa orientacji`}
      />
      <AvatarParts config={shown} color={discColor} onChange={keepSymbol} />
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
    </section>
  );
};
