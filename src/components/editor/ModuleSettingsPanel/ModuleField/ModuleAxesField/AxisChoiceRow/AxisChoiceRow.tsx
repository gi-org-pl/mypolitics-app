import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AxisChoiceRowProps } from "./AxisChoiceRow.types";

// An axis a set of axes shows: its name in bold in a white row with a grey
// edge, and a round cross at the end that takes it out of the set.
export const AxisChoiceRow = ({ name, onRemove }: AxisChoiceRowProps) => {
  const { t } = useLingui();

  return (
    <li className="flex min-h-10 items-center gap-2 rounded-full border border-gi-light-gray-dark bg-white py-1 ps-4 pe-1">
      <span className="min-w-0 flex-1 text-base leading-5 font-bold wrap-break-word text-gi-primary">
        {name}
      </span>
      <button
        type="button"
        aria-label={t`Usuń oś z modułu: ${name}`}
        onClick={onRemove}
        className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-gi-ash text-gi-primary hover:bg-gi-ash-hover ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
          style={getIconMaskStyle(closeIcon)}
        />
      </button>
    </li>
  );
};
