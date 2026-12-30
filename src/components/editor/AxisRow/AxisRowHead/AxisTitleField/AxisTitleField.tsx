import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { useTitleField } from "@/utils/editor/useTitleField";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AxisTitleFieldProps } from "./AxisTitleField.types";

// An axis's title typed in place: bold text with a pencil after it, a white
// box with a primary edge while it is typed in, the pencil gone. It is
// saved while typed, Escape puts the one from before back. A long title
// wraps: the text area takes its height, and on a computer its width, from
// an invisible copy of its text in the same grid cell. An axis with no
// title says "Nazwa osi", dimmed.
export const AxisTitleField = ({ title, onRename }: AxisTitleFieldProps) => {
  const { t } = useLingui();
  const field = useTitleField(title, onRename);
  const placeholder = t`Nazwa osi`;

  return (
    <label
      className={`group flex min-h-10 min-w-0 flex-1 cursor-text items-center gap-2 rounded-xl border-2 border-transparent px-2 text-gi-primary focus-within:border-gi-primary hover:not-focus-within:bg-gi-ash focus-within:bg-white md:flex-initial ${TINT_CLASS_NAME}`}
    >
      <span
        data-value={field.value || placeholder}
        className="grid max-w-full min-w-12 text-base leading-4.75 font-bold wrap-anywhere after:invisible after:py-2 after:whitespace-pre-wrap after:content-[attr(data-value)] after:[grid-area:1/1]"
      >
        <textarea
          rows={1}
          cols={1}
          aria-label={placeholder}
          placeholder={placeholder}
          className="w-full min-w-0 resize-none overflow-hidden bg-transparent py-2 outline-none [grid-area:1/1] placeholder:text-gi-primary/50"
          {...field}
        />
      </span>
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-3 shrink-0 mask-contain group-focus-within:hidden ${EDIT_ONLY_CLASS_NAME}`}
        style={getIconMaskStyle(pencilIcon)}
      />
    </label>
  );
};
