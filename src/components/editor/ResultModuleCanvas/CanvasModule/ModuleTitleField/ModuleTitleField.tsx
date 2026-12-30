import { useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { useTitleField } from "@/utils/editor/useTitleField";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { ModuleTitleFieldProps } from "./ModuleTitleField.types";

// A module's title typed in place, in the title box of the result card with
// a pencil after it. It is saved while typed, Escape puts the one from
// before back; with no title the type's name stands in it, dimmed.
export const ModuleTitleField = ({
  title,
  placeholder,
  onChange,
}: ModuleTitleFieldProps) => {
  const { t } = useLingui();
  const field = useTitleField(title, onChange);

  return (
    <label
      className={`flex h-8 min-w-0 flex-1 cursor-text items-center justify-center gap-2 rounded-lg border border-gi-ash bg-white px-4 text-gi-primary focus-within:border-gi-primary focus-within:ring-1 focus-within:ring-gi-primary focus-within:ring-inset ${TINT_CLASS_NAME}`}
    >
      <input
        type="text"
        aria-label={t`Tytuł modułu`}
        placeholder={placeholder}
        className="field-sizing-content max-w-full min-w-0 truncate bg-transparent text-center text-base leading-4.75 font-bold outline-none placeholder:text-gi-primary/50"
        {...field}
      />
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain ${EDIT_ONLY_CLASS_NAME}`}
        style={getIconMaskStyle(pencilIcon)}
      />
    </label>
  );
};
