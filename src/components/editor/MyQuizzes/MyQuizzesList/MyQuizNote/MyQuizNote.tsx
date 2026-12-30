import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizNoteProps } from "./MyQuizNote.types";

// What the reviewer wrote about a returned quiz, under its card or row on
// the light panel the card sits on: "Uwagi ze sprawdzenia" as in the
// editor's banner, the note (three lines at most - the editor shows it in
// full) and "Popraw", the way into the editor.
export const MyQuizNote = ({
  note,
  title,
  layout,
  isCopying = false,
  onFix,
}: MyQuizNoteProps) => {
  const { t } = useLingui();

  return (
    <div
      className={`flex flex-col gap-2 text-gi-primary ${layout === "card" ? "px-5 pt-3 pb-5" : "px-4 pt-2 pb-4"}`}
    >
      <p className="flex items-center gap-2 text-sm leading-5 font-bold">
        <span
          aria-hidden="true"
          className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain text-mp-orange forced-colors:bg-[color:CanvasText]`}
          style={getIconMaskStyle(warningIcon)}
        />
        <Trans>Uwagi ze sprawdzenia</Trans>
      </p>
      <p className="line-clamp-3 text-sm leading-5 whitespace-pre-line wrap-break-word">
        {note}
      </p>
      {onFix && (
        <Button
          type="primary"
          variant="primary"
          aria-label={t`Popraw: ${title}`}
          isLoading={isCopying}
          onClick={onFix}
          LeftIcon={
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
              style={getIconMaskStyle(pencilIcon)}
            />
          }
          className={`h-10 gap-2 self-start px-4 text-sm leading-5 font-bold ${FOCUS_CLASS_NAME}`}
        >
          <Trans>Popraw</Trans>
        </Button>
      )}
    </div>
  );
};
