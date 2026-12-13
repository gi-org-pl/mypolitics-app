import { useLingui } from "@lingui/react/macro";

import { AvatarParts } from "@/components/editor/AvatarParts/AvatarParts";
import { IconPicker } from "@/components/editor/IconPicker/IconPicker";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import { withNameSymbol } from "@/utils/avatar/config/withNameSymbol";

import { AVATAR_HEADING_CLASS_NAME } from "../../OrientationForm.constants";
import type { OrientationAvatarDrawingProps } from "./OrientationAvatarDrawing.types";

const SYMBOL_COUNT = Object.keys(ORIENTATION_ICONS).length;

// The figure of the avatar: the look of its parts, then "Symbol" - the
// badge - chosen from the icons of the app's set, drawn as the badge draws
// it, on the orientation's colour. A symbol never chosen is the best match
// for the name and follows it; choosing one keeps it. The other choices keep
// the symbol as it is, chosen or not.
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
      <IconPicker
        name={name}
        color={color}
        value={shown.symbol}
        usedIcons={usedSymbols}
        onChange={(symbol) => onChange({ ...avatar, symbol })}
      />
    </>
  );
};
