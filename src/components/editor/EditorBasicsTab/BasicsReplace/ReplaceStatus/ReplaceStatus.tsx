import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import undoIcon from "@/assets/icons/undo.svg";
import { COMPACT_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { ReplaceStatusProps } from "./ReplaceStatus.types";

// Which content the draft has since a file replaced it, read out when it
// changes, and the button to the other one: back to the content before, and
// again to the file's. Before the first replacement only the empty live
// region is there, taking no space.
export const ReplaceStatus = ({ replacement, onSwap }: ReplaceStatusProps) => (
  <div
    className={
      replacement
        ? "flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
        : "sr-only"
    }
  >
    <p
      role="status"
      className="min-w-0 text-sm leading-5 wrap-anywhere text-gi-primary"
    >
      {replacement &&
        (replacement.isUndone ? (
          <Trans>Wróciła poprzednia treść.</Trans>
        ) : (
          <Trans>Quiz ma teraz treść z pliku {replacement.fileName}.</Trans>
        ))}
    </p>
    {replacement && (
      <Button
        type="outlined"
        variant="primary"
        onClick={onSwap}
        LeftIcon={
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain ${replacement.isUndone ? "-scale-x-100" : ""}`}
            style={getIconMaskStyle(undoIcon)}
          />
        }
        className={COMPACT_BUTTON_CLASS_NAME}
      >
        {replacement.isUndone ? (
          <Trans context="redo an edit">Ponów</Trans>
        ) : (
          <Trans>Cofnij</Trans>
        )}
      </Button>
    )}
  </div>
);
