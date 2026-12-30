import { useLingui } from "@lingui/react";

import checkIcon from "@/assets/icons/check.svg";
import deviceIcon from "@/assets/icons/device.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { SAVED_STATUS_TEXTS } from "./SurveySavedNote.constants";
import type { SurveySavedNoteProps } from "./SurveySavedNote.types";

// Whether the answers are saved, in words, with a mark that turns green for a
// moment after a save. The words on screen are plain text: a screen reader is
// told of a save by a region of its own, only when there is news.
export const SurveySavedNote = ({
  status,
  isFresh,
  announced,
}: SurveySavedNoteProps) => {
  const { i18n } = useLingui();

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden="true"
        data-testid="survey-saved-mark"
        data-fresh={isFresh}
        className={`flex size-5 shrink-0 items-center justify-center rounded-full ${TINT_CLASS_NAME} ${
          isFresh
            ? "bg-gi-green text-white"
            : "bg-gi-primary/10 text-gi-primary"
        }`}
      >
        <span
          className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain forced-colors:bg-[CanvasText]`}
          style={getIconMaskStyle(status === "saved" ? checkIcon : deviceIcon)}
        />
      </span>
      <p className="min-w-0">{i18n._(SAVED_STATUS_TEXTS[status])}</p>
      <p role="status" className="sr-only">
        {announced && i18n._(SAVED_STATUS_TEXTS[announced])}
      </p>
    </div>
  );
};
