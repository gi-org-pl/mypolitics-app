import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuestionMenuSheetHeadProps } from "./QuestionMenuSheetHead.types";

// The top of the phone's sheet of a question's menu: its handle, then
// "Pytanie n" and the round close button. The menu already carries the
// title as its name, so the title is for the eye only.
export const QuestionMenuSheetHead = ({
  title,
  onClose,
}: QuestionMenuSheetHeadProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-col gap-3">
      <span
        aria-hidden
        className="mx-auto h-1 w-10 shrink-0 rounded-xs bg-gi-dark-ash"
      />
      <div className="flex h-10 items-center gap-2">
        <p
          aria-hidden
          className="min-w-0 flex-1 text-base leading-4.75 font-bold text-gi-primary"
        >
          {title}
        </p>
        <button
          type="button"
          aria-label={t`Zamknij`}
          onClick={onClose}
          className={`flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <span
            aria-hidden
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
            style={getIconMaskStyle(closeIcon)}
          />
        </button>
      </div>
    </div>
  );
};
