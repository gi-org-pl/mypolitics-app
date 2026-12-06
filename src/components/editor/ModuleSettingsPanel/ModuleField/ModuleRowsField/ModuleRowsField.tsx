import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import minusIcon from "@/assets/icons/minus.svg";
import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import { readNumberValue } from "@/utils/result-modules/values/readNumberValue";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { ModuleRowsFieldProps } from "./ModuleRowsField.types";

const STEP_CLASS_NAME = `flex size-8 shrink-0 items-center justify-center rounded-full border border-gi-light-gray-dark bg-white text-gi-primary hover:bg-gi-ash disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`;

// The visible rows: how many rows a ranking shows before its fold, with a
// minus and a plus beside it on the label's line. The minus stops at one
// row, the least the key table takes.
export const ModuleRowsField = ({ module, onChange }: ModuleRowsFieldProps) => {
  const { t } = useLingui();
  const labelId = useId();
  const definition = RESULT_MODULE_VALUE_DEFINITIONS.visibleRows;
  const saved = findModuleValue(module, "visibleRows");
  // The key has no word for "off": it always reads as a number.
  const rows = readNumberValue(
    definition,
    typeof saved === "object" ? undefined : saved,
  ) as number;

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex w-full items-center gap-3"
    >
      <span
        id={labelId}
        className="min-w-0 flex-1 text-sm leading-5 font-medium text-gi-primary"
      >
        <Trans>Widoczne wiersze</Trans>
      </span>
      <button
        type="button"
        aria-label={t`Mniej wierszy`}
        disabled={rows <= definition.min}
        onClick={() => onChange(rows - 1)}
        className={STEP_CLASS_NAME}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
          style={getIconMaskStyle(minusIcon)}
        />
      </button>
      <output
        aria-live="polite"
        className="min-w-5 text-center text-base leading-5 font-bold text-gi-primary"
      >
        {rows}
      </output>
      <button
        type="button"
        aria-label={t`Więcej wierszy`}
        disabled={rows >= definition.max}
        onClick={() => onChange(rows + 1)}
        className={STEP_CLASS_NAME}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
          style={getIconMaskStyle(plusIcon)}
        />
      </button>
    </div>
  );
};
