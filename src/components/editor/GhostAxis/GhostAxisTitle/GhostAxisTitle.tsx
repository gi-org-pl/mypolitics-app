import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { GhostAxisTitleProps } from "./GhostAxisTitle.types";

// The title of the outline axis: "Nowa oś" in a dashed box with a pencil,
// dimmed. The first character typed creates the axis with it, and the
// typing goes on in the new axis's own title.
export const GhostAxisTitle = ({ onType }: GhostAxisTitleProps) => {
  const { t } = useLingui();

  return (
    <label
      className={`flex h-10 max-w-full min-w-0 cursor-text items-center gap-2 rounded-xl border border-dashed border-gi-primary/30 px-2.5 text-gi-primary/50 focus-within:border-solid focus-within:border-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME}`}
    >
      <input
        type="text"
        aria-label={t`Tytuł nowej osi`}
        placeholder={t`Nowa oś`}
        value=""
        onChange={(event) => {
          const name = event.target.value.trimStart();

          if (name) onType(name);
        }}
        className="field-sizing-content max-w-full min-w-0 bg-transparent text-base leading-4.75 text-gi-primary outline-none placeholder:text-gi-primary/50"
      />
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-3 shrink-0 mask-contain`}
        style={getIconMaskStyle(pencilIcon)}
      />
    </label>
  );
};
